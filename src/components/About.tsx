import React from 'react';
import { BookOpen, Cpu, Compass, GitFork, GraduationCap, MapPin, Layers } from 'lucide-react';
import { profile } from '../data/profile';

export const About: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    BookOpen: <BookOpen className="w-5 h-5 text-cyan-400" />,
    Cpu: <Cpu className="w-5 h-5 text-blue-400" />,
    Compass: <Compass className="w-5 h-5 text-violet-400" />,
    GitFork: <GitFork className="w-5 h-5 text-amber-400" />,
  };

  return (
    <section id="about" className="py-20 relative bg-dark-950/60 border-t border-slate-900 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 tech-grid-dots opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              01 // IDENTITY & CONVICTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
              ABOUT ME
            </h2>
          </div>

          <div className="font-mono text-xs text-slate-500">
            LOC: IIIT SRI CITY, INDIA // ACADEMIC COHORT: UG2
          </div>
        </div>

        {/* Narrative & Academic Identity Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Main Story Narrative */}
          <div className="lg:col-span-8 space-y-4 text-slate-300 font-sans leading-relaxed text-base sm:text-lg">
            {profile.aboutBio.map((paragraph, idx) => (
              <p
                key={idx}
                className={idx === 0 ? 'text-slate-100 font-medium text-lg sm:text-xl' : 'text-slate-300'}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Academic Identity Sidebar Card */}
          <div className="lg:col-span-4 bg-dark-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
              <GraduationCap className="w-4 h-4" />
              Academic Credentials
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Degree & Major
                </div>
                <div className="text-base font-bold text-white mt-0.5">
                  B.Tech Computer Science & Engineering
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Institution
                </div>
                <div className="text-sm font-semibold text-slate-200 mt-0.5">
                  Indian Institute of Information Technology, Sri City
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  Andhra Pradesh, India
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Cohort Standing
                </div>
                <div className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-md inline-block border border-cyan-500/20 mt-1">
                  UG2 (Class of 2027)
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-violet-400" />
                  Foundational Coursework
                </div>
                <p className="text-xs text-slate-400 font-mono leading-relaxed">
                  Data Structures & Algorithms, Operating Systems, Computer Architecture, DBMS, Probability & Statistics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Four Visual Pillars: LEARN, BUILD, EXPLORE, EVOLVE */}
        <div>
          <div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
            <span>CORE PHILOSOPHY MATRIX</span>
            <div className="h-px flex-1 bg-slate-800" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {profile.fourPillars.map((pillar) => (
              <div
                key={pillar.keyword}
                className="bg-dark-900/80 border border-slate-800/90 hover:border-cyan-500/40 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold tracking-widest text-cyan-400 group-hover:text-cyan-300">
                    {pillar.keyword}
                  </span>
                  <div className="p-2 rounded-lg bg-dark-950 border border-slate-800 group-hover:border-slate-700">
                    {iconMap[pillar.icon]}
                  </div>
                </div>

                <h3 className="text-base font-heading font-bold text-white mb-2">
                  {pillar.title}
                </h3>

                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
