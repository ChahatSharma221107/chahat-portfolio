import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mail, FileText, Sparkles, Terminal, Gamepad2 } from 'lucide-react';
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
    <section id="home" className="relative min-h-[92vh] pt-24 pb-16 flex items-center justify-center overflow-hidden transition-colors">
      {/* Background ambient radial gradients & technical grids */}
      <div className="absolute inset-0 tech-grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/10 dark:bg-violet-600/10 light:bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading, Animated Taglines, Description & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Academic Identity Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-cyan-500/30 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 font-mono text-xs tracking-wider backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{profile.heroLabel} • CLASS OF 2029</span>
            </div>

            {/* Main Greeting Heading */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight leading-none">
                HI, I&apos;M <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">CHAHAT.</span>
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
                  className="font-mono text-lg sm:text-2xl font-bold tracking-tight text-cyan-400 dark:text-cyan-300 light:text-cyan-700 flex items-center gap-2"
                >
                  <Terminal className="w-5 h-5 text-cyan-500 shrink-0" />
                  <span>{profile.animatedPhrases[currentPhraseIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Authentic Narrative Description */}
            <p className="text-base sm:text-lg text-slate-300 dark:text-slate-300 light:text-slate-600 font-sans max-w-2xl leading-relaxed">
              &quot;{profile.heroDescription}&quot;
            </p>

            {/* Positioning Subheading */}
            <div className="p-3.5 rounded-xl bg-dark-900/60 dark:bg-dark-900/60 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 text-xs sm:text-sm font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed max-w-2xl shadow-sm">
              <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-bold">// PHILOSOPHY: </span>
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
                onClick={() => scrollTo('arcade')}
                className="flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs sm:text-sm font-semibold bg-violet-600/20 text-violet-300 dark:text-violet-300 light:text-violet-800 border border-violet-500/40 hover:bg-violet-600/30 transition-all hover:scale-[1.02] cursor-pointer shadow-sm"
              >
                <Gamepad2 className="w-4 h-4 text-violet-400" />
                <span>ARCADE & POINTS</span>
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs sm:text-sm font-medium bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-700 dark:border-slate-700 light:border-slate-300 text-slate-200 dark:text-slate-200 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-950 hover:border-cyan-400 transition-all hover:scale-[1.02] cursor-pointer shadow-sm"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>LET&apos;S CONNECT</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  onOpenResume();
                }}
                className="flex items-center gap-2 px-3.5 py-3 rounded-xl font-mono text-xs sm:text-sm font-medium bg-dark-900/80 dark:bg-dark-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-400 hover:text-cyan-400 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>RESUME</span>
              </button>
            </div>

            {/* System Status Chips & Multiverse Companions Summon Bar */}
            <div className="space-y-3 pt-4 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400 dark:text-slate-400 light:text-slate-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>CORE: ONLINE</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>ROLL NO: S20250010044</span>
                </div>
                <span>•</span>
                <div className="text-slate-500">
                  <span>IIIT SRI CITY // BATCH OF 2029</span>
                </div>
              </div>

              {/* Quick Companion Summon Bar */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  SUMMON COMPANION:
                </span>
                {[
                  { id: 'doraemon', label: '🐱 Doraemon' },
                  { id: 'shinchan', label: '👦 Shinchan' },
                  { id: 'ironman', label: '🦾 Iron Man' },
                  { id: 'spiderman', label: '🕷️ Spider-Man' },
                  { id: 'batman', label: '🦇 Batman' },
                  { id: 'captainamerica', label: '🛡️ Cap' },
                  { id: 'wonderwoman', label: '⚔️ Diana' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      sound.playClick();
                      sound.playCharacterVoice(item.id as 'shinchan' | 'doraemon' | 'ironman' | 'spiderman' | 'batman' | 'captainamerica' | 'wonderwoman');
                      window.dispatchEvent(
                        new CustomEvent('summon-multiverse-hero', {
                          detail: {
                            charId: item.id,
                            action: item.id === 'shinchan' ? 'walking' : item.id === 'spiderman' ? 'swinging' : 'flying',
                          },
                        })
                      );
                    }}
                    className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-dark-900/80 dark:bg-dark-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:border-cyan-400 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 transition-all shadow-sm hover:scale-105 cursor-pointer flex items-center gap-1"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 3D Three.js Neural Sphere Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="w-full relative">
              <HeroCanvas />

              {/* Decorative Tech Metadata Corners */}
              <div className="absolute top-2 left-2 font-mono text-[10px] text-slate-400 dark:text-slate-500 light:text-slate-600 bg-dark-950/80 dark:bg-dark-950/80 light:bg-white/80 px-2 py-1 rounded border border-slate-800 dark:border-slate-800 light:border-slate-300 pointer-events-none hidden sm:block">
                SYS_ID: CS.IIITS.2029 // S20250010044
              </div>
              <div className="absolute bottom-2 left-2 font-mono text-[10px] text-slate-400 dark:text-slate-500 light:text-slate-600 bg-dark-950/80 dark:bg-dark-950/80 light:bg-white/80 px-2 py-1 rounded border border-slate-800 dark:border-slate-800 light:border-slate-300 pointer-events-none hidden sm:block">
                COORD: 13.5559°N, 80.0269°E
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
