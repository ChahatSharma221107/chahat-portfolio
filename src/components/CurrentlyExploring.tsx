import React from 'react';
import { Wrench, Loader2, BookOpen, Hammer, LineChart } from 'lucide-react';
import { workbenchQuote, workbenchItems } from '../data/workbench';

export const CurrentlyExploring: React.FC = () => {
  const statusBadges: Record<string, { label: string; style: string; icon: React.ReactNode }> = {
    Benchmarking: {
      label: 'BENCHMARKING',
      style: 'bg-emerald-500/10 text-emerald-400 dark:text-emerald-300 light:text-emerald-700 border-emerald-500/30',
      icon: <LineChart className="w-3 h-3 text-emerald-400" />,
    },
    Building: {
      label: 'BUILDING',
      style: 'bg-cyan-500/10 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 border-cyan-500/30',
      icon: <Hammer className="w-3 h-3 text-cyan-400" />,
    },
    Prototyping: {
      label: 'PROTOTYPING',
      style: 'bg-amber-500/10 text-amber-400 dark:text-amber-300 light:text-amber-700 border-amber-500/30',
      icon: <Loader2 className="w-3 h-3 text-amber-400 animate-spin" />,
    },
    'Reading Papers': {
      label: 'READING PAPERS',
      style: 'bg-violet-500/10 text-violet-400 dark:text-violet-300 light:text-violet-700 border-violet-500/30',
      icon: <BookOpen className="w-3 h-3 text-violet-400" />,
    },
  };

  return (
    <section id="workbench" className="py-20 relative bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              09 // ACTIVE INQUIRIES & R&D
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              ON MY WORKBENCH.
            </h2>
          </div>

          <div className="font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
            ACTIVE EXPLORATION & IN-FLIGHT EXPERIMENTS
          </div>
        </div>

        {/* Highlight Quote Banner */}
        <div className="mb-12 p-5 sm:p-6 rounded-2xl bg-dark-900/80 dark:bg-dark-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 backdrop-blur-md flex items-center gap-4 relative overflow-hidden shadow-lg">
          <div className="p-3 rounded-xl bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-cyan-500/30 text-cyan-400 shrink-0 shadow-glow-cyan">
            <Wrench className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <blockquote className="font-mono text-sm sm:text-base text-slate-200 dark:text-slate-200 light:text-slate-800 italic font-semibold">
              &quot;{workbenchQuote}&quot;
            </blockquote>
            <span className="font-mono text-xs text-cyan-400 dark:text-cyan-400 light:text-cyan-700 mt-1 block">
              — Chahat Sharma // Engineering Principle
            </span>
          </div>
        </div>

        {/* Workbench Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workbenchItems.map((item) => {
            const badge = statusBadges[item.status] || statusBadges.Prototyping;
            return (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800/90 dark:border-slate-800/90 light:border-slate-200 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold border ${badge.style}`}
                    >
                      {badge.icon}
                      {badge.label}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-white dark:text-white light:text-slate-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 font-sans leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 dark:border-slate-800 light:border-slate-200">
                  <div className="text-[11px] font-mono text-slate-400 mb-1">
                    CURRENT EXPERIMENT:
                  </div>
                  <div className="text-xs font-mono text-cyan-400 dark:text-cyan-300 light:text-cyan-700 bg-dark-950/80 dark:bg-dark-950/80 light:bg-slate-50 p-2.5 rounded-lg border border-slate-800/80 dark:border-slate-800 light:border-slate-200">
                    {item.currentActivity}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
