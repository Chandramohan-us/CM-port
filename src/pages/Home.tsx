import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Skills } from '../components/Skills';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { Leadership } from '../components/Leadership';
import { Education } from '../components/Education';
import { Certifications } from '../components/Certifications';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { CMBot } from '../components/CMBot';
import { CustomCursor } from '../components/CustomCursor';

export function Home() {
  const [botOpen, setBotOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#070B14] text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#070B14]"
      >
        Skip to main content
      </a>

      <CustomCursor />
      <Navbar />

      <main id="main-content">
        <Hero onOpenBot={() => setBotOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Leadership />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <CMBot open={botOpen} onOpenChange={setBotOpen} />
    </div>
  );
}
