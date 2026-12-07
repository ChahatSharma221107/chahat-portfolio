import React, { useState } from 'react';
import { Briefcase, Users, Sparkles, CheckCircle2, ChevronRight, Layers, Landmark } from 'lucide-react';
import { experiences } from '../data/experience';
import { sound } from '../utils/sound';

export const Experience: React.FC = () => {
  const [selectedExpId, setSelectedExpId] = useState(experiences[0].id);

  const selectedExp = experiences.find((e) => e.id === selectedExpId) || experiences[0];

  const categoryIcons: Record<string, React.ReactNode> = {
    TECHNICAL_LEADERSHIP: <Briefcase className="w-5 h-5 text-cyan-400" />,
    DEVELOPER_COMMUNITY: <Users className="w-5 h-5 text-violet-400" />,
    CULTURAL_CREATIVE: <Sparkles className="w-5 h-5 text-amber-400" />,
    FINANCE_OPERATIONS: <Landmark className="w-5 h-5 text-emerald-400" />,
  };

  return (
    <section id="experience" className="py-20 relative bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-dots opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              04 // LEADERSHIP & COMMUNITIES
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              EXPERIENCE & ORGANIZATIONS
            </h2>
          </div>

          <p className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 max-w-sm">
            Four campus organizations spanning technical direction, developer ecosystems, cultural leadership, and finance.
          </p>
        </div>

        {/* Experience Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Organization Selector Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            {experiences.map((exp) => {
              const isSelected = exp.id === selectedExpId;
              return (
                <div
                  key={exp.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedExpId(exp.id);
                  }}
                  className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-dark-900 dark:bg-dark-900 light:bg-white border-cyan-400 shadow-glow-cyan scale-[1.01]'
                      : 'bg-dark-900/60 dark:bg-dark-900/60 light:bg-white/80 border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200">
                        {categoryIcons[exp.category]}
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-base text-white dark:text-white light:text-slate-900">
                          {exp.organization.split('—')[0]}
                        </h3>
                        <p className="text-xs font-mono text-cyan-400 mt-0.5">
                          {exp.role}
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isSelected ? 'text-cyan-400 rotate-90 lg:rotate-0' : 'text-slate-500'
                      }`}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-4 pt-3 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200">
                    <span>{exp.period}</span>
                    <span>{exp.location}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Detailed Organization & Role Breakdown */}
          <div className="lg:col-span-7 bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded text-xs font-mono font-medium bg-cyan-500/10 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 border border-cyan-500/30">
                    {selectedExp.organization}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {selectedExp.period}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight mt-2">
                  {selectedExp.role}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700 font-sans leading-relaxed">
                {selectedExp.description}
              </p>

              {/* Key Contribution Highlights */}
              <div>
                <div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span>INITIATIVES & TECHNICAL DIRECTION</span>
                  <div className="h-px flex-1 bg-slate-800 dark:bg-slate-800 light:border-slate-200" />
                </div>

                <div className="space-y-2.5">
                  {selectedExp.highlights.map((h, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 font-sans"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies / Core domains */}
              {selectedExp.technologies && (
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-violet-400" />
                    Focus Pillars & Core Competencies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedExp.technologies.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
