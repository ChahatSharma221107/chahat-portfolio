import React from 'react';
import { Award, Globe, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { achievements } from '../data/achievements';
import { sound } from '../utils/sound';

export const Achievements: React.FC = () => {
  const triggerConfetti = () => {
    sound.playSuccess();
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#00f2fe', '#3b82f6', '#8b5cf6', '#f59e0b'],
    });
  };

  const domainMilestone = achievements.find((a) => a.isSpecialHighlight) || achievements[0];
  const standardMilestones = achievements.filter((a) => !a.isSpecialHighlight);

  return (
    <section id="achievements" className="py-20 relative bg-dark-950/80 dark:bg-dark-950/80 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              05 // RECOGNITION & MILESTONES
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              ACHIEVEMENTS
            </h2>
          </div>

          <p className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 max-w-sm">
            Grounded milestones achieved through competitive technical challenges, hackathons, and community leadership.
          </p>
        </div>

        {/* Featured Special Highlight Card: The .XYZ Domain Award */}
        <div className="mb-10 bg-gradient-to-br from-dark-900 via-dark-900/90 to-dark-850 dark:from-dark-900 dark:via-dark-900/90 dark:to-dark-850 light:from-white light:via-slate-50 light:to-white border-2 border-cyan-500/40 rounded-2xl p-6 sm:p-9 shadow-glow-cyan relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 font-mono text-xs">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>TOP-TIER COMPETITIVE GRANT</span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight leading-tight">
                &quot;{domainMilestone.headline}&quot;
              </h3>

              <p className="text-sm sm:text-base text-slate-200 dark:text-slate-200 light:text-slate-700 font-sans leading-relaxed">
                {domainMilestone.description}
              </p>

              {/* Editable Fields Notice */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs">
                <div className="p-2.5 rounded-lg bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300">
                  <span className="text-[10px] text-slate-400 uppercase block">Event / Contest</span>
                  <span className="text-slate-200 dark:text-slate-200 light:text-slate-800 font-semibold">{domainMilestone.competitionName}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300">
                  <span className="text-[10px] text-slate-400 uppercase block">Verification Reference</span>
                  <span className="text-slate-200 dark:text-slate-200 light:text-slate-800 font-semibold">{domainMilestone.certificateNote}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300">
                  <span className="text-[10px] text-slate-400 uppercase block">Grant Period</span>
                  <span className="text-cyan-400 dark:text-cyan-300 light:text-cyan-700 font-semibold">{domainMilestone.date}</span>
                </div>
              </div>
            </div>

            {/* Right Action / Interactive Celebrate Button */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center text-center p-6 bg-dark-950/80 dark:bg-dark-950/80 light:bg-slate-50 rounded-xl border border-cyan-500/30">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 mb-3 shadow-glow-cyan">
                <Award className="w-8 h-8" />
              </div>

              <div className="font-heading font-bold text-lg text-white dark:text-white light:text-slate-900">
                VERIFIED .XYZ WINNER
              </div>
              <div className="font-mono text-xs text-cyan-400 dark:text-cyan-400 light:text-cyan-600 mt-0.5">
                CHAHAT.XYZ // PROVISIONED
              </div>

              <button
                onClick={triggerConfetti}
                className="mt-5 flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold bg-cyan-500 text-dark-950 hover:bg-cyan-400 transition-all shadow-glow-cyan hover:scale-105 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>CELEBRATE MILESTONE</span>
              </button>
            </div>
          </div>
        </div>

        {/* Standard Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {standardMilestones.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800/90 dark:border-slate-800/90 light:border-slate-200 hover:border-slate-700 transition-all space-y-3 group shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-semibold">
                  {item.category}
                </span>
                <span className="font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
                  {item.date}
                </span>
              </div>

              <h4 className="text-lg font-heading font-bold text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                {item.title}
              </h4>

              {item.headline && (
                <div className="font-mono text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 tracking-wide">
                  &quot;{item.headline}&quot;
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 font-sans leading-relaxed">
                {item.description}
              </p>

              <div className="pt-3 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 flex flex-wrap gap-1.5">
                {item.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-400 dark:text-slate-400 light:text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
