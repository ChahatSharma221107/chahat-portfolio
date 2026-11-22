import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mail, FileText, Sparkles, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { HeroCanvas } from './HeroCanvas';
import { sound } from '../utils/sound';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prev) => (prev + 1) % profile.animatedPhrases.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    sound.playClick();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] pt-24 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background ambient radial gradients & technical grids */}
      <div className="absolute inset-0 tech-grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading, Animated Taglines, Description & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Academic Identity Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-900/90 border border-cyan-500/30 text-cyan-300 font-mono text-xs tracking-wider backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{profile.heroLabel}</span>
            </div>

            {/* Main Greeting Heading */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-none">
                HI, I&apos;M <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">CHAHAT.</span>
              </h1>
            </div>

            {/* Dynamic Rotating Phrasing */}
            <div className="h-10 sm:h-12 flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhraseIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="font-mono text-lg sm:text-2xl font-bold tracking-tight text-cyan-300 flex items-center gap-2"
                >
                  <Terminal className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span>{profile.animatedPhrases[currentPhraseIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Authentic Narrative Description */}
            <p className="text-base sm:text-lg text-slate-300 font-sans max-w-2xl leading-relaxed">
              &quot;{profile.heroDescription}&quot;
            </p>

            {/* Positioning Subheading */}
            <div className="p-3.5 rounded-xl bg-dark-900/60 border border-slate-800 text-xs sm:text-sm font-mono text-slate-400 leading-relaxed max-w-2xl">
              <span className="text-cyan-400 font-bold">// PHILOSOPHY: </span>
              {profile.personalPositioning}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => scrollTo('projects')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs sm:text-sm font-semibold bg-cyan-500 text-dark-950 hover:bg-cyan-400 transition-all shadow-glow-cyan hover:scale-[1.02] cursor-pointer"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs sm:text-sm font-medium bg-dark-900 border border-slate-700 text-slate-200 hover:text-white hover:border-cyan-400 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>LET&apos;S CONNECT</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  onOpenResume();
                }}
                className="flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs sm:text-sm font-medium bg-dark-900/80 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/30 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>RESUME</span>
              </button>
            </div>

            {/* System Status Chips */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80 text-[11px] font-mono text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>CORE: ONLINE</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>SYSTEM: CHAHAT.SYS v2.4</span>
              </div>
              <span>•</span>
              <div className="text-slate-500">
                <span>LOC: IIIT SRI CITY, INDIA</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Three.js Neural Sphere Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="w-full relative">
              <HeroCanvas />

              {/* Decorative Tech Metadata Corners */}
              <div className="absolute top-2 left-2 font-mono text-[10px] text-slate-500 bg-dark-950/70 px-2 py-1 rounded border border-slate-800 pointer-events-none hidden sm:block">
                SYS_ID: CS.IIITS.UG2
              </div>
              <div className="absolute bottom-2 left-2 font-mono text-[10px] text-slate-500 bg-dark-950/70 px-2 py-1 rounded border border-slate-800 pointer-events-none hidden sm:block">
                COORD: 13.5559°N, 80.0269°E
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
