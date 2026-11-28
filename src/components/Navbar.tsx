import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CMMonogram } from './CMMonogram';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 rounded-xl px-4 sm:px-5 transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? 'border border-slate-800/80 bg-[#070B14]/88 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'border border-transparent bg-[#070B14]/45 backdrop-blur-sm'
        }`}
      >
        {/* Zone 1: Brand Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:rounded-lg"
          aria-label="Chandramohan M — Home"
        >
          <CMMonogram className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-base font-semibold tracking-tight text-[#F8FAFC]">
            CM
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#38BDF8]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.social.resumePath}
            download="Chandramohan_M_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#070B14] transition-colors duration-150 hover:bg-[#7DD3FC] whitespace-nowrap shrink-0"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1422] text-[#F8FAFC] lg:hidden hover:border-[#38BDF8]/50 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-xl border border-slate-800 bg-[#0D1422]/98 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex min-h-11 items-center justify-between rounded-lg px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#38BDF8]/12 text-[#38BDF8]'
                        : 'text-[#94A3B8] hover:bg-slate-800/50 hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="font-mono text-xs text-[#38BDF8]">Active</span>}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-800/80 pt-4 sm:flex-row">
              <a
                href={PROFILE.social.resumePath}
                download="Chandramohan_M_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#070B14] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#38BDF8]/60 transition-colors"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#070B14] hover:bg-[#7DD3FC] transition-colors"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
