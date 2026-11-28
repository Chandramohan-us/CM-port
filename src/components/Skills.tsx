import { useState } from 'react';
import {
  Box,
  Cloud,
  Code2,
  Cpu,
  Database,
  Film,
  GitBranch,
  Globe,
  Image as ImageIcon,
  Layers,
  Layout,
  MessageSquare,
  Search,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SKILL_CATEGORIES, type SkillCategoryId, type SkillItem } from '../data/skills';

const ICON_MAP: Record<SkillItem['iconKey'], typeof Sparkles> = {
  sparkles: Sparkles,
  terminal: Terminal,
  database: Database,
  message: MessageSquare,
  cpu: Cpu,
  layers: Layers,
  search: Search,
  code: Code2,
  globe: Globe,
  layout: Layout,
  workflow: Workflow,
  git: GitBranch,
  cloud: Cloud,
  box: Box,
  film: Film,
  image: ImageIcon,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const totalSkills = SKILL_CATEGORIES.reduce((sum, cat) => sum + cat.skills.length, 0);

  return (
    <section id="skills" className="scroll-mt-24 border-t border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#38BDF8]">02 · Technical Stack</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Technical Skills &amp; Ecosystem.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            {totalSkills} practical tools and disciplines across {SKILL_CATEGORIES.length} domains — from LLM engineering and RAG retrieval to web interfaces and creative media.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-8 flex flex-wrap gap-2 rounded-xl border border-slate-800/80 bg-[#0D1422] p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#38BDF8] text-[#070B14] font-semibold'
                : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60'
            }`}
          >
            All Domains
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#38BDF8] text-[#070B14] font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Animated Skill Architecture Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-8 grid grid-cols-1 gap-6 ${
              visibleCategories.length === 1 ? 'lg:grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleCategories.map((category) => (
              <article
                key={category.id}
                className="flex flex-col rounded-2xl border border-slate-800/80 bg-[#0D1422] p-6 transition-colors duration-200 hover:border-[#38BDF8]/40"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-800/80 pb-4">
                  <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                    {category.label}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#38BDF8]">
                    {category.index}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  {category.summary}
                </p>

                <ul
                  className={`mt-5 grid gap-3 ${
                    visibleCategories.length === 1
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1'
                  }`}
                >
                  {category.skills.map((skill) => {
                    const Icon = ICON_MAP[skill.iconKey];
                    return (
                      <li
                        key={skill.name}
                        className="group flex items-start gap-3 border-b border-slate-800/50 pb-3 last:border-b-0 last:pb-0"
                      >
                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#070B14] text-[#38BDF8] transition-colors group-hover:text-[#22D3EE]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#F8FAFC]">
                            {skill.name}
                          </div>
                          <div className="mt-0.5 text-xs text-[#94A3B8]">
                            {skill.note}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
