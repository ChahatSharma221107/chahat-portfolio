import React from 'react';
import { ArrowUp, Terminal, Shield, Hash, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { sound } from '../utils/sound';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 py-12 relative overflow-hidden font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900 dark:border-slate-900 light:border-slate-200">
          {/* Brand & Identity */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-dark-900 dark:bg-dark-900 light:bg-white border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-glow-cyan">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="font-heading font-bold text-white dark:text-white light:text-slate-900 text-base tracking-wider">
                CHAHAT<span className="text-cyan-400">.SYS</span>
              </div>
              <div className="text-[10px] text-slate-400 dark:text-slate-400 light:text-slate-500 -mt-0.5">
                {profile.academicIdentity} • {profile.institution} (Class of 2029)
              </div>
            </div>
          </div>

          {/* System Telemetry Badges */}
          <div className="flex flex-wrap items-center gap-2.5 text-[11px]">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200">
              <Hash className="w-3 h-3 text-cyan-400" />
              <span>ROLL: {profile.rollNumber}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200">
              <Mail className="w-3 h-3 text-cyan-400" />
              <a href={`mailto:${profile.email}`} className="hover:underline text-cyan-400">
                {profile.email}
              </a>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>DOMAIN: CHAHAT.XYZ</span>
            </div>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/40 transition-all cursor-pointer"
          >
            <span>TOP OF INTERFACE</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Attribution & Integrity Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 dark:text-slate-400 light:text-slate-500">
          <div>
            © {new Date().getFullYear()} {profile.name} (Roll No: {profile.rollNumber}). Designed & Engineered with precision.
          </div>

          <div className="flex items-center gap-1">
            <span>Built with React, TypeScript, Tailwind CSS, Three.js & Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
