import { useEffect, useState } from 'react';
import { Award, ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LEARNING_AREAS, type UserCertificate } from '../data/profile';

const CERT_STORAGE_KEY = 'cm_portfolio_certificates_v1';

function isSafeHttpUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function Certifications() {
  const [certificates, setCertificates] = useState<UserCertificate[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [area, setArea] = useState(LEARNING_AREAS[0].area);
  const [date, setDate] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CERT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCertificates(parsed);
        }
      }
    } catch {
      // Ignore invalid local data
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const persistCertificates = (next: UserCertificate[]) => {
    setCertificates(next);
    try {
      localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanTitle = title.trim();
    const cleanIssuer = issuer.trim();
    const cleanUrl = credentialUrl.trim();

    if (cleanTitle.length < 3 || cleanIssuer.length < 2) {
      setError('Please enter both a certificate title and issuing organization.');
      return;
    }
    if (cleanUrl && !isSafeHttpUrl(cleanUrl)) {
      setError('Credential URL must start with https:// or http://.');
      return;
    }

    const next: UserCertificate[] = [
      {
        id: `cert_${Date.now().toString(36)}`,
        title: cleanTitle,
        issuer: cleanIssuer,
        area,
        date: date.trim() || 'Verified Credential',
        credentialUrl: cleanUrl || undefined,
      },
      ...certificates,
    ];

    persistCertificates(next);
    setTitle('');
    setIssuer('');
    setDate('');
    setCredentialUrl('');
    setModalOpen(false);
  };

  const handleRemove = (id: string) => {
    persistCertificates(certificates.filter((c) => c.id !== id));
  };

  return (
    <section
      id="certifications"
      className="scroll-mt-24 border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#38BDF8]">
              07 · Certifications &amp; Learning
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Continuous Learning Tracks.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex min-h-10 w-fit items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1422] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Add Certificate</span>
          </button>
        </div>

        {/* 6 Core Learning Areas */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_AREAS.map((track, idx) => (
            <motion.article
              key={track.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.34, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-2xl border border-slate-800/80 bg-[#0D1422] p-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {track.area}
                </h3>
                <span className="font-mono text-xs tabular-nums text-[#38BDF8]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                {track.focus}
              </p>
              <div className="mt-4 border-t border-slate-800/70 pt-3.5 font-mono text-xs text-[#94A3B8]">
                {track.keyTopics.join(' · ')}
              </div>
            </motion.article>
          ))}
        </div>

        {/* User-Added Verified Certificates (no fabricated certificates) */}
        <div className="mt-10 rounded-2xl border border-slate-800/80 bg-[#0D1422]/70 p-6 sm:p-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Award className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                Verified Certificates
              </h3>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#94A3B8]">
              {certificates.length} {certificates.length === 1 ? 'record' : 'records'}
            </span>
          </div>

          {certificates.length === 0 ? (
            <p className="mt-4 text-sm text-[#94A3B8]">
              No external certificate entries have been added yet. Use{' '}
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="font-medium text-[#38BDF8] underline underline-offset-4 hover:text-[#7DD3FC] cursor-pointer"
              >
                Add Certificate
              </button>{' '}
              to attach verified credentials and official verification URLs as they are earned.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-slate-800/70">
              {certificates.map((cert) => (
                <li
                  key={cert.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">{cert.title}</p>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">
                      {cert.issuer} · {cert.area} · {cert.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {cert.credentialUrl && isSafeHttpUrl(cert.credentialUrl) && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC]"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemove(cert.id)}
                      aria-label={`Remove ${cert.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#94A3B8] hover:bg-slate-800 hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Add Certificate Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-cert-heading"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0D1422] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <h3 id="add-cert-heading" className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Add Verified Certificate
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-slate-800 hover:text-[#F8FAFC] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleAddCertificate} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="cert-title" className="block text-xs font-medium text-[#94A3B8]">
                    Certificate Name
                  </label>
                  <input
                    id="cert-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Prompt Design in Vertex AI"
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cert-issuer" className="block text-xs font-medium text-[#94A3B8]">
                    Issuing Organization
                  </label>
                  <input
                    id="cert-issuer"
                    type="text"
                    required
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                    placeholder="e.g. Google Cloud / DeepLearning.AI"
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cert-area" className="block text-xs font-medium text-[#94A3B8]">
                      Learning Track
                    </label>
                    <select
                      id="cert-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3 py-2.5 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                    >
                      {LEARNING_AREAS.map((item) => (
                        <option key={item.id} value={item.area}>
                          {item.area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cert-date" className="block text-xs font-medium text-[#94A3B8]">
                      Date / Year
                    </label>
                    <input
                      id="cert-date"
                      type="text"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="e.g. 2026"
                      className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cert-url" className="block text-xs font-medium text-[#94A3B8]">
                    Credential Verification URL (optional)
                  </label>
                  <input
                    id="cert-url"
                    type="url"
                    value={credentialUrl}
                    onChange={(e) => setCredentialUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-rose-400" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="min-h-10 rounded-lg px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-10 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#070B14] hover:bg-[#7DD3FC] cursor-pointer"
                  >
                    Save Certificate
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
