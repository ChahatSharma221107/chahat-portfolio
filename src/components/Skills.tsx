import React, { useState } from 'react';
import { Cpu, Terminal, Sparkles, Filter, Code2, Database, Bot, BookOpen } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { SkillProficiency } from '../types';
import { sound } from '../utils/sound';

export const Skills: React.FC = () => {
  const [selectedProficiency, setSelectedProficiency] = useState<string>('ALL');

  const proficiencies: Array<'ALL' | SkillProficiency> = [
    'ALL',
    'WORKING KNOWLEDGE',
    'PRACTICING',
    'EXPLORING',
  ];

  const proficiencyBadges: Record<SkillProficiency, { label: string; style: string }> = {
    'WORKING KNOWLEDGE': {
      label: 'WORKING KNOWLEDGE',
      style: 'bg-emerald-500/10 text-emerald-400 dark:text-emerald-300 light:text-emerald-700 border-emerald-500/30',
    },
    PRACTICING: {
      label: 'PRACTICING',
      style: 'bg-cyan-500/10 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 border-cyan-500/30',
    },
    EXPLORING: {
      label: 'EXPLORING',
      style: 'bg-violet-500/10 text-violet-400 dark:text-violet-300 light:text-violet-700 border-violet-500/30',
    },
    'FAMILIAR WITH': {
      label: 'FAMILIAR WITH',
      style: 'bg-slate-500/10 text-slate-400 dark:text-slate-300 light:text-slate-700 border-slate-500/30',
    },
  };

  const categoryIcons: Record<string, React.ReactNode> = {
    PROGRAMMING: <Code2 className="w-5 h-5 text-cyan-400" />,
    'AI / ML & VISION': <Sparkles className="w-5 h-5 text-violet-400" />,
    'DEVELOPMENT & APIS': <Terminal className="w-5 h-5 text-blue-400" />,
    'DATABASES & TOOLING': <Database className="w-5 h-5 text-emerald-400" />,
    'ROBOTICS & HARDWARE': <Bot className="w-5 h-5 text-amber-400" />,
    'COMPUTER SCIENCE CORE': <BookOpen className="w-5 h-5 text-rose-400" />,
  };

  return (
    <section id="arsenal" className="py-20 relative bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              06 // TOOLCHAIN & COMPETENCIES
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              TECHNICAL ARSENAL
            </h2>
          </div>

          <div className="font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
            NO FABRICATED PERCENTAGES // GROUNDED TRANSPARENCY
          </div>
        </div>

        {/* Honest Proficiency Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 pb-3 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-slate-400 mr-2 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" />
              FILTER BY PROFICIENCY:
            </span>
            {proficiencies.map((prof) => (
              <button
                key={prof}
                onClick={() => {
                  sound.playClick();
                  setSelectedProficiency(prof);
                }}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${
                  selectedProficiency === prof
                    ? 'bg-cyan-500 text-dark-950 font-bold shadow-glow-cyan'
                    : 'bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-400 hover:text-white dark:hover:text-white light:hover:text-slate-900'
                }`}
              >
                {prof}
              </button>
            ))}
          </div>

          {/* Legend explanation */}
          <div className="hidden lg:flex items-center gap-4 font-mono text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Working Knowledge: Used across projects</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              <span>Exploring: Active learning curve</span>
            </div>
          </div>
        </div>

        {/* Skills Constellation Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => {
            const filteredSkills = cat.skills.filter((s) => {
              if (selectedProficiency === 'ALL') return true;
              return s.proficiency === selectedProficiency;
            });

            if (filteredSkills.length === 0) return null;

            return (
              <div
                key={cat.category}
                className="p-6 rounded-2xl bg-dark-900/80 dark:bg-dark-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200">
                      {categoryIcons[cat.category] || <Cpu className="w-5 h-5 text-cyan-400" />}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-white dark:text-white light:text-slate-900 tracking-wide">
                        {cat.category}
                      </h3>
                      <p className="text-[11px] font-mono text-slate-400">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills List in Category */}
                  <div className="mt-4 space-y-2.5">
                    {filteredSkills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-2.5 rounded-lg bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800 light:border-slate-200 hover:border-cyan-500/20 transition-all group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-slate-200 dark:text-slate-200 light:text-slate-800 group-hover:text-cyan-400 transition-colors">
                            {skill.name}
                          </span>

                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium border ${
                              proficiencyBadges[skill.proficiency].style
                            }`}
                          >
                            {skill.proficiency}
                          </span>
                        </div>

                        {skill.note && (
                          <p className="text-[11px] font-mono text-slate-400 mt-1 line-clamp-1">
                            {skill.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200 text-[10px] font-mono text-slate-400 text-right">
                  {filteredSkills.length} SKILLS ACTIVE
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
