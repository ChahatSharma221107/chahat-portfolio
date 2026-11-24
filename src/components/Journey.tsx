import React from 'react';
import {
  GraduationCap,
  Code2,
  Users,
  Cpu,
  Globe,
  Eye,
  BrainCircuit,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { journeyMilestones } from '../data/journey';

export const Journey: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    GraduationCap: <GraduationCap className="w-4 h-4 text-cyan-400" />,
    Code2: <Code2 className="w-4 h-4 text-blue-400" />,
    Users: <Users className="w-4 h-4 text-violet-400" />,
    Cpu: <Cpu className="w-4 h-4 text-amber-400" />,
    Globe: <Globe className="w-4 h-4 text-emerald-400" />,
    Eye: <Eye className="w-4 h-4 text-cyan-300" />,
    BrainCircuit: <BrainCircuit className="w-4 h-4 text-purple-400" />,
    Rocket: <Rocket className="w-4 h-4 text-rose-400" />,
    Sparkles: <Sparkles className="w-4 h-4 text-amber-300" />,
  };

  return (
    <section id="journey" className="py-20 relative bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              08 // TRAJECTORY & EVOLUTION
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              MY JOURNEY AT IIIT SRI CITY
            </h2>
          </div>

          <div className="font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
            CHRONOLOGICAL MILESTONES // CLASS OF 2029 (ROLL: S20250010044)
          </div>
        </div>

        {/* Vertical Stepper Timeline */}
        <div className="relative border-l-2 border-slate-800 dark:border-slate-800 light:border-slate-300 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
          {journeyMilestones.map((m) => (
            <div key={m.id} className="relative group">
              {/* Stepper Node Indicator */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1 w-7 h-7 rounded-full bg-dark-950 dark:bg-dark-950 light:bg-white border-2 border-cyan-400/80 group-hover:border-cyan-300 group-hover:shadow-glow-cyan flex items-center justify-center transition-all shadow-sm">
                {iconMap[m.icon]}
              </div>

              {/* Card Container */}
              <div className="bg-dark-900/80 dark:bg-dark-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 group-hover:border-slate-700 rounded-xl p-5 sm:p-6 transition-all duration-300 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 border border-cyan-500/30">
                      {m.phase}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {m.period}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-heading font-bold text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                  {m.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 font-sans leading-relaxed mt-2">
                  {m.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200">
                  {m.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-400 dark:text-slate-400 light:text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
