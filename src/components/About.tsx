import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#38BDF8]">01 · About</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {PROFILE.about.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Engineering intelligent products with clarity, technical curiosity, and execution discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 lg:col-span-7"
          >
            <p className="text-lg leading-relaxed text-[#F8FAFC] sm:text-xl">
              {PROFILE.about.intro}
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-7 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                  Professional Interests
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {PROFILE.about.interests}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                  Technical Philosophy
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {PROFILE.about.philosophy}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-7 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                  Leadership &amp; Community
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {PROFILE.about.leadershipNote}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                  Career Objective
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {PROFILE.about.careerObjective}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Compact Professional Information Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
            aria-label="Professional profile overview"
          >
            <div className="rounded-2xl border border-slate-800/80 bg-[#0D1422] p-6 sm:p-8">
              <div className="flex items-baseline justify-between border-b border-slate-800/80 pb-4">
                <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                  Profile Dossier
                </h3>
                <span className="font-mono text-xs text-[#38BDF8]">{PROFILE.monogram}</span>
              </div>

              <dl className="mt-5 divide-y divide-slate-800/70">
                {PROFILE.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-[#94A3B8] shrink-0">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#F8FAFC] sm:text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
