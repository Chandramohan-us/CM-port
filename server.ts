import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { CM_BOT_SYSTEM_INSTRUCTION } from './src/data/knowledgeBase.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Lightweight in-memory per-IP rate limiter for API endpoints
interface RateEntry {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateEntry>();

function isRateLimited(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const current = rateBuckets.get(key);
  if (!current || now > current.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  current.count += 1;
  return current.count > maxRequests;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface IncomingChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface StoredContactSubmission {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

const recentSubmissions: StoredContactSubmission[] = [];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(createGeminiClient()),
      contactWebhookConfigured: Boolean(
        process.env.CONTACT_WEBHOOK_URL && isSafeHttpsUrl(process.env.CONTACT_WEBHOOK_URL.trim()),
      ),
    });
  });

  // CM's Bot — Server-side Gemini API endpoint
  app.post('/api/chat', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(`chat:${ip}`, 30, 60_000)) {
      res.status(429).json({
        error: 'Too many requests. Please wait a moment before sending another message.',
      });
      return;
    }

    const rawMessages = req.body?.messages;
    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      res.status(400).json({ error: 'Please provide a message to start the conversation.' });
      return;
    }

    const sanitizedHistory: IncomingChatMessage[] = [];
    for (const item of rawMessages.slice(-14)) {
      if (
        item &&
        typeof item === 'object' &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string'
      ) {
        const trimmed = item.content.trim().slice(0, 1000);
        if (trimmed.length > 0) {
          sanitizedHistory.push({ role: item.role, content: trimmed });
        }
      }
    }

    const lastMessage = sanitizedHistory[sanitizedHistory.length - 1];
    if (!lastMessage || lastMessage.role !== 'user') {
      res.status(400).json({ error: 'The latest message must be a non-empty user question.' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'AI_UNCONFIGURED',
        error:
          "Live AI responses require a server-side GEMINI_API_KEY in Settings > Secrets. Meanwhile, you can explore Chandramohan's verified profile facts below or reach him directly via email or WhatsApp.",
      });
      return;
    }

    try {
      const contents = sanitizedHistory.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: CM_BOT_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error:
            "CM's Bot received an empty response from the model. Please try asking again or contact Chandramohan directly.",
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err && typeof err.status === 'number'
          ? err.status
          : 500;

      if (status === 400 || status === 403) {
        res.status(status).json({
          code: 'API_KEY_INVALID',
          error:
            'The configured Gemini API key could not be authenticated. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (status === 429) {
        res.status(429).json({
          code: 'QUOTA_EXCEEDED',
          error: 'The AI service is currently rate-limited. Please retry in a few seconds.',
        });
        return;
      }

      console.error('[CM Bot] Gemini request failed:', err instanceof Error ? err.message : err);
      res.status(502).json({
        error:
          "CM's Bot encountered a temporary issue connecting to Gemini. Please retry shortly or message Chandramohan directly.",
      });
    }
  });

  // Contact form backend endpoint
  app.post('/api/contact', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(`contact:${ip}`, 8, 10 * 60_000)) {
      res.status(429).json({
        error: 'Too many submissions in a short period. Please try again later or email directly.',
      });
      return;
    }

    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ error: 'Please enter your name (2–100 characters).' });
      return;
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (subject.length > 140) {
      res.status(400).json({ error: 'Subject must be 140 characters or fewer.' });
      return;
    }
    if (message.length < 10 || message.length > 2500) {
      res.status(400).json({ error: 'Please enter a message between 10 and 2,500 characters.' });
      return;
    }

    const record: StoredContactSubmission = {
      id: `msg_${Date.now().toString(36)}`,
      receivedAt: new Date().toISOString(),
      name,
      email,
      subject: subject || 'Portfolio Inquiry',
      message,
    };

    recentSubmissions.unshift(record);
    if (recentSubmissions.length > 100) {
      recentSubmissions.length = 100;
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    let forwarded = false;

    if (webhookUrl && isSafeHttpsUrl(webhookUrl)) {
      try {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            source: 'CM Portfolio Contact Form',
            ...record,
          }),
          signal: AbortSignal.timeout(8000),
        });
        forwarded = webhookRes.ok;
      } catch (err) {
        console.error('[Contact] Webhook forwarding error:', err instanceof Error ? err.message : err);
      }
    }

    res.status(200).json({
      ok: true,
      id: record.id,
      forwarded,
      message: forwarded
        ? 'Your message has been delivered to Chandramohan M.'
        : 'Your inquiry has been received by the portfolio server. For an immediate reply, you can also reach Chandramohan directly via Email or WhatsApp.',
    });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CM Portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
