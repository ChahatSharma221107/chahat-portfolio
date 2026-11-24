import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  Cpu,
  Sparkles,
  ArrowRight,
  Lock,
  Unlock,
} from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { projects } from '../data/projects';
import { InteractiveGridWorld } from './InteractiveGridWorld';
import { InteractiveRoverView } from './InteractiveRoverView';
import { InteractiveMandiView } from './InteractiveMandiView';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/sound';

interface ProjectsProps {
  onOpenCaseStudy: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onOpenCaseStudy }) => {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('ALL');
  const { isUnlocked, unlockItem } = useGame();

  const filters: ProjectCategory[] = [
    'ALL',
    'AI / ML',
    'COMPUTER VISION',
    'REINFORCEMENT LEARNING',
    'WEB DEVELOPMENT',
    'IOT / ROBOTICS',
  ];

  const filteredProjects = projects.filter((p) => {
    if (selectedFilter === 'ALL') return true;
    if (selectedFilter === 'IOT / ROBOTICS') {
      return (
        p.category === 'COMPUTER VISION' &&
        p.technologies.some((t) => t.includes('Raspberry') || t.includes('ROS'))
      );
    }
    return p.category === selectedFilter;
  });

  const handleInspectClick = (project: Project) => {
    sound.playClick();
    if (project.unlockCost === 0 || isUnlocked(project.id)) {
      onOpenCaseStudy(project);
    } else {
      const success = unlockItem(project.id, project.unlockCost, project.title);
      if (success) {
        onOpenCaseStudy(project);
      }
    }
  };

  return (
    <section id="projects" className="py-20 relative bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              03 // LABORATORY & ARTIFACTS
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              PROJECTS LABORATORY
            </h2>
          </div>

          <p className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 max-w-md">
            Interactive prototypes, algorithmic simulations, and software systems. Use your Neural Credits to decrypt detailed blueprints.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 overflow-x-auto">
          {filters.map((filter) => {
            const isSelected = selectedFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => {
                  sound.playClick();
                  setSelectedFilter(filter);
                }}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 border border-cyan-500/40 shadow-glow-cyan font-bold'
                    : 'bg-dark-900/60 dark:bg-dark-900/60 light:bg-white text-slate-400 dark:text-slate-400 light:text-slate-600 border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:text-white dark:hover:text-white light:hover:text-slate-900'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {filteredProjects.map((project, index) => {
            const unlocked = project.unlockCost === 0 || isUnlocked(project.id);

            return (
              <div
                key={project.id}
                className="bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-slate-800/90 dark:border-slate-800/90 light:border-slate-200 hover:border-cyan-500/30 rounded-2xl p-6 sm:p-8 transition-all duration-300 shadow-xl hover:shadow-2xl relative overflow-hidden group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Project Overview & Specs */}
                  <div className="lg:col-span-6 space-y-4">
                    {/* Category & Status Bar */}
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="px-2.5 py-1 rounded text-[11px] font-mono font-medium bg-cyan-500/10 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 border border-cyan-500/30">
                        {project.category}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded text-[11px] font-mono font-medium ${
                          project.status === 'Completed'
                            ? 'bg-emerald-500/10 text-emerald-400 dark:text-emerald-300 light:text-emerald-700 border border-emerald-500/30'
                            : 'bg-amber-500/10 text-amber-400 dark:text-amber-300 light:text-amber-700 border border-amber-500/30'
                        }`}
                      >
                        {project.status}
                      </span>

                      {/* Gamification Security Clearance Badge */}
                      <span
                        className={`px-2.5 py-1 rounded text-[11px] font-mono font-bold inline-flex items-center gap-1 border ${
                          unlocked
                            ? 'bg-emerald-500/10 text-emerald-400 dark:text-emerald-300 light:text-emerald-700 border-emerald-500/30'
                            : 'bg-cyan-500/10 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 border-cyan-500/30'
                        }`}
                      >
                        {unlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                        {unlocked ? 'BLUEPRINT UNLOCKED' : `COST: ${project.unlockCost} PTS`}
                      </span>

                      <span className="text-[11px] font-mono text-slate-400 ml-auto">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-mono mt-1">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 font-sans leading-relaxed">
                      {project.description}
                    </p>

                    {/* Problem Statement snippet */}
                    <div className="p-3 rounded-xl bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800 light:border-slate-200 text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 font-sans">
                      <span className="font-mono text-amber-400 font-bold mr-1.5 uppercase">
                        Problem:
                      </span>
                      {project.problem}
                    </div>

                    {/* Technologies list */}
                    <div>
                      <div className="text-[11px] font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider mb-2">
                        Stack & Tooling
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-3">
                      <button
                        onClick={() => handleInspectClick(project)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all shadow-glow-cyan cursor-pointer ${
                          unlocked
                            ? 'bg-cyan-500 text-dark-950 hover:bg-cyan-400'
                            : 'bg-gradient-to-r from-amber-500 to-cyan-500 text-dark-950 hover:brightness-110 font-bold'
                        }`}
                      >
                        {unlocked ? (
                          <>
                            <span>INSPECT CASE STUDY</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            <span>DECRYPT BLUEPRINT ({project.unlockCost} PTS)</span>
                          </>
                        )}
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:border-cyan-400 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source</span>
                      </a>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-cyan-400 dark:text-cyan-300 light:text-cyan-600 hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Visual Preview or Interactive Sandbox */}
                  <div className="lg:col-span-6 w-full">
                    {project.id === 'agri-rover-yolo' ? (
                      <InteractiveRoverView />
                    ) : project.id === 'reinforcement-learning-gridworld' ? (
                      <InteractiveGridWorld />
                    ) : project.id === 'mandimitra-price-advisor' ? (
                      <InteractiveMandiView />
                    ) : (
                      /* Schematic Technical Card for other projects */
                      <div className="bg-dark-950 dark:bg-dark-950 light:bg-slate-100 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200 p-5 flex flex-col justify-between aspect-[16/10] relative overflow-hidden">
                        <div className="flex items-center justify-between border-b border-slate-800 dark:border-slate-800 light:border-slate-200 pb-3">
                          <div className="flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-cyan-400" />
                            <span className="font-mono text-xs text-slate-300 dark:text-slate-300 light:text-slate-700">
                              SYSTEM SCHEMATIC // {project.id.toUpperCase()}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-slate-400">
                            ARCH_V1
                          </span>
                        </div>

                        {/* Schematic Architecture Details */}
                        <div className="my-auto py-3 space-y-2">
                          <div className="text-xs font-mono text-cyan-400 dark:text-cyan-300 light:text-cyan-600 font-semibold flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                            CORE ATTRIBUTES & HIGHLIGHTS
                          </div>
                          <ul className="space-y-1.5">
                            {project.highlights.slice(0, 3).map((h, i) => (
                              <li
                                key={i}
                                className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-600 flex items-start gap-2 font-sans"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Bottom Metric Strip */}
                        {project.metrics && project.metrics.length > 0 && (
                          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200 font-mono text-[11px]">
                            {project.metrics.slice(0, 2).map((m, idx) => (
                              <div key={idx} className="bg-dark-900/80 dark:bg-dark-900/80 light:bg-white p-2 rounded border border-slate-800 dark:border-slate-800 light:border-slate-200">
                                <span className="text-slate-400 block text-[9px]">{m.label}</span>
                                <span className="text-white dark:text-white light:text-slate-900 font-bold">{m.value}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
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
