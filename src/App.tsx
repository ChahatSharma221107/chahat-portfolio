import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Project } from './types';
import { projects } from './data/projects';
import { Intro } from './components/Intro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Research } from './components/Research';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Skills } from './components/Skills';
import { BeyondCode } from './components/BeyondCode';
import { Journey } from './components/Journey';
import { CurrentlyExploring } from './components/CurrentlyExploring';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenProjectById = (projectId: string) => {
    const found = projects.find((p) => p.id === projectId);
    if (found) {
      setActiveProject(found);
    }
  };

  return (
    <div className="relative min-h-screen bg-dark-950 text-slate-100 selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Intro Experience */}
      <AnimatePresence>
        {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {/* Custom Cursor & Ambient Glowing Track */}
      <CustomCursor />

      {/* Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Top Sticky Navigation */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Single-Page Sections */}
      <main className="relative z-10 flex flex-col">
        {/* 1. Hero */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* 2. About Me */}
        <About />

        {/* 3. Research Interests */}
        <Research onSelectProject={handleOpenProjectById} />

        {/* 4. Projects Laboratory */}
        <Projects onOpenCaseStudy={(proj) => setActiveProject(proj)} />

        {/* 5. Experience & Communities */}
        <Experience />

        {/* 6. Achievements Wall */}
        <Achievements />

        {/* 7. Technical Arsenal */}
        <Skills />

        {/* 8. Beyond Code */}
        <BeyondCode />

        {/* 9. My Journey at IIIT Sri City */}
        <Journey />

        {/* 10. Currently Exploring ("ON MY WORKBENCH") */}
        <CurrentlyExploring />

        {/* 11. Contact Transmission */}
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      {/* Resume Preview Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
