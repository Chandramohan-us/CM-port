import { MapPin, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCE } from '../data/profile';

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#38BDF8]">03 · Experience</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Experience Beyond the Classroom.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Leading real-world startup execution, client web delivery, and AI-assisted digital media workflows.
          </p>
        </div>

        {/* Timeline Track */}
        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Vertical hairline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[#38BDF8] via-slate-700 to-transparent sm:left-3"
          />

          {EXPERIENCE.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-slate-800/80 bg-[#0D1422] p-6 sm:p-8 lg:p-10"
            >
              {/* Timeline node marker */}
              <span
                aria-hidden="true"
                className="absolute top-9 -left-[21px] h-2.5 w-2.5 rounded-full border-2 border-[#38BDF8] bg-[#070B14] sm:-left-[33px]"
              />

              <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-xs font-medium text-[#38BDF8]">
                    {item.status} · Startup Leadership
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#F8FAFC]/85">
                    {item.company}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 text-xs text-[#94A3B8] lg:items-end lg:text-right">
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#F8FAFC]">
                    <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {item.summary}
              </p>

              <div className="mt-7">
                <h4 className="font-mono text-xs text-[#94A3B8]">
                  Key Responsibilities
                </h4>
                <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3.5 md:grid-cols-2">
                  {item.responsibilities.map((resp, idx) => (
                    <li key={resp} className="flex items-baseline gap-3 text-sm leading-relaxed text-[#F8FAFC]/90">
                      <span className="font-mono text-xs tabular-nums text-[#38BDF8] shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
