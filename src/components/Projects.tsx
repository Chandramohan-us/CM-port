import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/projects';

function isSafeExternalUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalNotice, setModalNotice] = useState<string>('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setModalNotice('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openProjectDetail = (project: ProjectItem, notice = '') => {
    setSelectedProject(project);
    setModalNotice(notice);
  };

  const handleLinkAction = (
    e: React.MouseEvent,
    project: ProjectItem,
    type: 'live' | 'github',
  ) => {
    e.stopPropagation();
    const url = type === 'live' ? project.liveUrl : project.githubUrl;
    if (isSafeExternalUrl(url)) {
      return;
    }
    e.preventDefault();
    openProjectDetail(
      project,
      type === 'live'
        ? 'The live demo URL is currently private or configured via src/data/projects.ts. You can request a live walkthrough directly from Chandramohan below.'
        : 'The GitHub repository URL is currently private or configurable via src/data/projects.ts. Reach out to Chandramohan for code access or an architecture walkthrough.',
    );
  };

  const scrollToContact = () => {
    setSelectedProject(null);
    setModalNotice('');
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="projects" className="scroll-mt-24 border-t border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#38BDF8]">04 · Selected Works</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Things I&apos;ve Built.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Practical Generative AI applications, prompt engineering tools, and automated conversational systems.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2 rounded-xl border border-slate-800/80 bg-[#0D1422] p-1.5 w-fit max-w-full"
        >
          {PROJECT_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#38BDF8] text-[#070B14] font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Bento Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const hasLive = isSafeExternalUrl(project.liveUrl);
              const hasGithub = isSafeExternalUrl(project.githubUrl);
              const imgFailed = Boolean(failedImages[project.id]);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => openProjectDetail(project)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1422] transition-colors duration-200 hover:border-[#38BDF8]/45 cursor-pointer"
                >
                  {/* 4:3 Studio Visual Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070B14]">
                    {!imgFailed ? (
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D1422] via-[#070B14] to-[#111A2C] p-6 text-center">
                        <Layers className="h-8 w-8 text-[#38BDF8]/70" aria-hidden="true" />
                        <span className="mt-3 font-display text-base font-semibold text-[#F8FAFC]">
                          {project.title}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1422] via-[#0D1422]/15 to-transparent"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    {/* Clean unboxed typographic metadata */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#94A3B8]">
                      <span className="font-mono tabular-nums text-[#38BDF8]">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.primaryCategory}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8] sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                      {project.shortDescription}
                    </p>

                    {/* Tech stack as clean unboxed typographic row */}
                    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-800/80 pt-4 font-mono text-xs text-[#94A3B8]">
                      {project.technologies.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span className="text-[#F8FAFC]/85">{tech}</span>
                          {idx < project.technologies.length - 1 && (
                            <span aria-hidden="true" className="text-slate-600">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    {/* Action Row */}
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={hasLive ? project.liveUrl : '#projects'}
                        target={hasLive ? '_blank' : undefined}
                        rel={hasLive ? 'noopener noreferrer' : undefined}
                        onClick={(e) => handleLinkAction(e, project, 'live')}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#070B14] transition-colors hover:bg-[#7DD3FC] whitespace-nowrap"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>

                      <a
                        href={hasGithub ? project.githubUrl : '#projects'}
                        target={hasGithub ? '_blank' : undefined}
                        rel={hasGithub ? 'noopener noreferrer' : undefined}
                        onClick={(e) => handleLinkAction(e, project, 'github')}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#070B14] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] whitespace-nowrap"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openProjectDetail(project);
                        }}
                        className="ml-auto inline-flex min-h-10 items-center gap-1 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC] whitespace-nowrap cursor-pointer"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail / Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => {
              setSelectedProject(null);
              setModalNotice('');
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0D1422] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  setModalNotice('');
                }}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#070B14]/90 text-[#F8FAFC] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#070B14]">
                <img
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                  <span className="font-mono text-[#38BDF8]">Project {selectedProject.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.categories.join(' / ')}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {selectedProject.detailedOverview}
                </p>

                {modalNotice && (
                  <div className="mt-5 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/8 p-4 text-xs leading-relaxed text-[#F8FAFC]">
                    {modalNotice}
                  </div>
                )}

                <div className="mt-6">
                  <h4 className="font-mono text-xs text-[#94A3B8]">Architecture Highlights</h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#F8FAFC]/90">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-5 font-mono text-xs text-[#94A3B8]">
                  <span>Stack:</span>
                  <span className="text-[#F8FAFC]">{selectedProject.technologies.join(' · ')}</span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {isSafeExternalUrl(selectedProject.liveUrl) ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#070B14] hover:bg-[#7DD3FC]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Live Demo</span>
                    </a>
                  ) : null}

                  {isSafeExternalUrl(selectedProject.githubUrl) ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#070B14] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>View on GitHub</span>
                    </a>
                  ) : null}

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#070B14] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
                  >
                    <span>Request Walkthrough</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
