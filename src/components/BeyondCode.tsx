import React from 'react';
import { ShieldCheck, Users, Sparkles, Lightbulb } from 'lucide-react';
import { beyondCodePillars } from '../data/journey';

export const BeyondCode: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
    Users: <Users className="w-6 h-6 text-violet-400" />,
    Sparkles: <Sparkles className="w-6 h-6 text-amber-400" />,
    Lightbulb: <Lightbulb className="w-6 h-6 text-blue-400" />,
  };

  return (
    <section className="py-20 relative bg-dark-950/90 dark:bg-dark-950/90 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-dots opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              07 // CHARACTER & CULTURE
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              BEYOND CODE
            </h2>
          </div>

          <p className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 max-w-sm">
            Engineering is not confined to terminal buffers. It thrives in community, leadership, and creative initiative.
          </p>
        </div>

        {/* Editorial Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {beyondCodePillars.map((pillar) => (
            <div
              key={pillar.id}
              className="p-7 rounded-2xl bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-slate-700 transition-all duration-300 relative overflow-hidden group shadow-xl"
            >
              <div className="flex items-center gap-3.5 mb-4">
                <div className="p-3 rounded-xl bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 group-hover:border-slate-700 transition-colors">
                  {iconMap[pillar.icon]}
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-400 mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 font-sans leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
