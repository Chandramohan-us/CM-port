import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { getWhatsAppHref, PROFILE } from '../data/profile';
import { CMMonogram } from './CMMonogram';

function isSafeExternalUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = getWhatsAppHref(PROFILE.social);
  const hasLinkedin = isSafeExternalUrl(PROFILE.social.linkedinUrl);
  const hasGithub = isSafeExternalUrl(PROFILE.social.githubUrl);

  return (
    <footer className="border-t border-slate-800/80 bg-[#070B14] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <CMMonogram className="h-9 w-9" />
              <div>
                <p className="font-display text-base font-bold text-[#F8FAFC]">
                  {PROFILE.monogram} – {PROFILE.name}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  &ldquo;{PROFILE.heroHeadline}&rdquo;
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.social.email}`}
              aria-label="Email Chandramohan M"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1422] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Chat with Chandramohan M"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1422] text-[#94A3B8] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
            >
              <MessageCircle className="h-4 w-4" />
            </a>

            {hasLinkedin && (
              <a
                href={PROFILE.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chandramohan M on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1422] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}

            {hasGithub && (
              <a
                href={PROFILE.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chandramohan M on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1422] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-800/70 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono tabular-nums">
            © {year} {PROFILE.name}. All rights reserved.
          </p>
          <p>{PROFILE.social.location}</p>
        </div>
      </div>
    </footer>
  );
}
