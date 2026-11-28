import { GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION } from '../data/profile';

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#38BDF8]">06 · Education</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Academic Foundation.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Formal engineering specialization in Artificial Intelligence &amp; Machine Learning built on strong academic discipline.
          </p>
        </div>

        <div className="relative space-y-6 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-[#38BDF8] via-slate-700 to-slate-800/30 sm:left-3"
          />

          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.36, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-slate-800/80 bg-[#0D1422] p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className={`absolute top-8 -left-[21px] h-2.5 w-2.5 rounded-full border-2 bg-[#070B14] sm:-left-[33px] ${
                  idx === 0 ? 'border-[#38BDF8]' : 'border-slate-500'
                }`}
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                    <span className="font-mono tabular-nums text-[#38BDF8]">{item.duration}</span>
                    {item.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#F8FAFC]">{item.status}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
                    {item.institution}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#38BDF8]/90">
                    <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.degree}</span>
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] shrink-0">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.location}</span>
                </span>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#94A3B8]">
                {item.details}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
