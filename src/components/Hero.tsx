import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, MessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { CMIdentityOrb } from './CMIdentityOrb';

const KINETIC_STEPS = ['Think.', 'Build.', 'Automate.'];
const MARQUEE_ITEMS = [
  'Generative AI',
  'Large Language Models',
  'Prompt Engineering',
  'Retrieval-Augmented Generation',
  'Workflow Automation',
  'React & TypeScript',
  'Team Leadership',
];

interface HeroProps {
  onOpenBot: () => void;
}

export function Hero({ onOpenBot }: HeroProps) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % KINETIC_STEPS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-10 sm:pt-28 lg:pt-32"
    >
      {/* Subtle architectural background grid */}
      <div aria-hidden="true" className="studio-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[420px] w-[420px] rounded-full bg-[#38BDF8]/7 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-[#38BDF8]">
              Hi, I&apos;m {PROFILE.name}.
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.45rem,4.6vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-[#F8FAFC]">
              Building Intelligent{' '}
              <span className="text-[#38BDF8]">Experiences</span> with AI.
            </h1>

            {/* Animated kinetic statement: Think. Build. Automate. */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-medium sm:text-lg">
              <span className="font-mono text-sm text-[#94A3B8]">Think. Build. Automate.</span>
              <span aria-hidden="true" className="text-slate-700">
                /
              </span>
              <div className="relative h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={KINETIC_STEPS[stepIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block font-display text-sm font-semibold text-[#22D3EE] sm:text-base"
                  >
                    {KINETIC_STEPS[stepIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-4 text-sm font-medium text-[#F8FAFC]/90 sm:text-base">
              {PROFILE.heroSubtitle}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-[17px]">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#070B14] transition-colors duration-150 hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1422] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#38BDF8]/60 hover:text-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Let&apos;s Connect</span>
              </button>

              <a
                href={PROFILE.social.resumePath}
                download="Chandramohan_M_Resume.pdf"
                className="inline-flex min-h-11 items-center gap-2 px-3 py-2.5 text-sm font-medium text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Subtle prompt to try CM's Bot */}
            <div className="mt-7 flex items-center gap-3 border-t border-slate-800/80 pt-5 text-xs text-[#94A3B8]">
              <button
                type="button"
                onClick={onOpenBot}
                className="group inline-flex items-center gap-2 text-left text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#38BDF8] cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>
                  Want a quick summary? Ask <strong className="font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8]">CM&apos;s Bot</strong> about my work, skills, or experience.
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right Interactive CM Spatial Identity */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <CMIdentityOrb />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex items-center justify-between border-t border-slate-800/70 pt-6 text-xs text-[#94A3B8]">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="group inline-flex items-center gap-2 font-medium text-[#94A3B8] transition-colors hover:text-[#38BDF8] cursor-pointer"
          >
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5 text-[#38BDF8]" />
            <span>Scroll to explore</span>
          </button>
          <span className="font-mono tabular-nums text-[#94A3B8]/80">
            BE-CSE (AI &amp; ML) · Team Leader
          </span>
        </div>
      </div>

      {/* Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-12 overflow-hidden border-y border-slate-800/70 bg-[#0D1422]/45 py-3.5"
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap text-xs font-medium tracking-wide text-[#94A3B8]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="text-[#38BDF8]/50">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
