import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { getWhatsAppHref, PROFILE } from '../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isSafeExternalUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [socialNotice, setSocialNotice] = useState('');
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const whatsappHref = getWhatsAppHref(PROFILE.social);
  const hasLinkedin = isSafeExternalUrl(PROFILE.social.linkedinUrl);
  const hasGithub = isSafeExternalUrl(PROFILE.social.githubUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.social.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setSocialNotice(`Email address: ${PROFILE.social.email}`);
    }
  };

  const handleSocialFallback = (e: React.MouseEvent, network: 'LinkedIn' | 'GitHub') => {
    const configured = network === 'LinkedIn' ? hasLinkedin : hasGithub;
    if (configured) return;
    e.preventDefault();
    setSocialNotice(
      `${network} profile URL can be set in src/data/profile.ts. Meanwhile, connect directly via Email or WhatsApp.`,
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSuccessMessage('');

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (message.length < 10) {
      setFormError('Please share a brief message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setFormError(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to submit your message right now. Please use Email or WhatsApp directly.',
        );
        return;
      }

      setSuccessMessage(
        typeof data?.message === 'string'
          ? data.message
          : 'Your inquiry has been received successfully.',
      );
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setFormError(
        'Could not reach the portfolio backend. You can email chandramohan.cm.in@gmail.com or start a WhatsApp chat directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 border-t border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs tabular-nums text-[#38BDF8]">08 · Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Have an Idea? Let&apos;s Build Something Intelligent.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              I&apos;m always interested in connecting with developers, recruiters, innovators, and
              people working on meaningful technology projects.
            </p>

            {/* Direct Contact Metadata */}
            <dl className="mt-8 space-y-4 border-t border-slate-800/80 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <dt className="text-xs text-[#94A3B8]">Email</dt>
                  <dd className="mt-0.5 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${PROFILE.social.email}`}
                      className="break-all font-medium text-[#F8FAFC] hover:text-[#38BDF8] transition-colors"
                    >
                      {PROFILE.social.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0D1422] px-2 py-1 text-[11px] font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#F8FAFC] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
                          <span className="text-[#22D3EE]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#94A3B8]">Phone / WhatsApp</dt>
                  <dd className="mt-0.5 font-mono tabular-nums text-[#F8FAFC]">
                    <a
                      href={`tel:+${PROFILE.social.phoneRaw}`}
                      className="hover:text-[#38BDF8] transition-colors"
                    >
                      {PROFILE.social.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#94A3B8]">Location</dt>
                  <dd className="mt-0.5 text-[#F8FAFC]">{PROFILE.social.location}</dd>
                </div>
              </div>
            </dl>

            {/* Four Requested Quick Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={`mailto:${PROFILE.social.email}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-[#070B14] transition-colors hover:bg-[#7DD3FC] whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#0D1422] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/70 hover:text-[#22D3EE] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>WhatsApp Chat</span>
              </a>

              <a
                href={hasLinkedin ? PROFILE.social.linkedinUrl : '#contact'}
                target={hasLinkedin ? '_blank' : undefined}
                rel={hasLinkedin ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialFallback(e, 'LinkedIn')}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#0D1422] px-4 py-2.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F8FAFC] whitespace-nowrap"
              >
                <Linkedin className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={hasGithub ? PROFILE.social.githubUrl : '#contact'}
                target={hasGithub ? '_blank' : undefined}
                rel={hasGithub ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialFallback(e, 'GitHub')}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#0D1422] px-4 py-2.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F8FAFC] whitespace-nowrap"
              >
                <Github className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>

            {socialNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 rounded-lg border border-slate-800 bg-[#0D1422] px-3.5 py-2.5 text-xs text-[#94A3B8]"
              >
                {socialNotice}
              </p>
            )}
          </motion.div>

          {/* Right Column: Validated Contact Form Connected to /api/contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/80 bg-[#0D1422] p-6 sm:p-8"
            >
              <div className="border-b border-slate-800/80 pb-4">
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Send a Direct Message
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Share project details, hiring opportunities, or collaboration ideas.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#94A3B8]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#94A3B8]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#94A3B8]">
                  Subject (optional)
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={140}
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Generative AI Role / Project Collaboration / Workshop"
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#94A3B8]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={2500}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell Chandramohan about your project, team, or opportunity..."
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
                >
                  {formError}
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-lg border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-4 py-3 text-xs text-[#F8FAFC]"
                >
                  <span className="font-semibold text-[#22D3EE]">Message received: </span>
                  {successMessage}
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] text-[#94A3B8]">
                  Submitted securely via <span className="font-mono text-[#F8FAFC]/80">/api/contact</span>.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-6 py-2.5 text-sm font-semibold text-[#070B14] transition-colors hover:bg-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
