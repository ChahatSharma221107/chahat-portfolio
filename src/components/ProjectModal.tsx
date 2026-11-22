import React, { useEffect } from 'react';
import { X, Github, ExternalLink, Cpu, Target, Wrench, Sparkles, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';
import { InteractiveGridWorld } from './InteractiveGridWorld';
import { InteractiveRoverView } from './InteractiveRoverView';
import { InteractiveMandiView } from './InteractiveMandiView';
import { sound } from '../utils/sound';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-dark-950/80 backdrop-blur-md transition-opacity"
        onClick={() => {
          sound.playClick();
          onClose();
        }}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-dark-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-y-auto z-10 flex flex-col text-slate-100">
        {/* Sticky Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-7 py-4 bg-dark-900/95 border-b border-slate-800 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded text-xs font-mono font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {project.category}
            </span>
            <span
              className={`px-2.5 py-1 rounded text-xs font-mono font-medium ${
                project.status === 'Completed'
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
              }`}
            >
              {project.status}
            </span>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Close (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Title & Tagline */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-cyan-300/90 font-mono">
              {project.tagline}
            </p>
          </div>

          {/* Interactive Simulation Preview if available */}
          {project.id === 'reinforcement-learning-gridworld' && (
            <div className="mt-2">
              <InteractiveGridWorld />
            </div>
          )}

          {project.id === 'agri-rover-yolo' && (
            <div className="mt-2">
              <InteractiveRoverView />
            </div>
          )}

          {project.id === 'mandimitra-price-advisor' && (
            <div className="mt-2">
              <InteractiveMandiView />
            </div>
          )}

          {/* Metrics strip if available */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-dark-950/70 border border-slate-800">
                  <div className="text-[11px] font-mono text-slate-400">{m.label}</div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5">{m.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Problem & Approach Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-4 rounded-xl bg-dark-950/50 border border-slate-800">
              <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Target className="w-4 h-4" />
                The Problem
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{project.problem}</p>
            </div>

            <div className="p-4 rounded-xl bg-dark-950/50 border border-slate-800">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Wrench className="w-4 h-4" />
                Technical Approach
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{project.approach}</p>
            </div>
          </div>

          {/* My Contribution */}
          <div className="p-4 rounded-xl bg-dark-950/60 border border-cyan-500/20">
            <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold uppercase tracking-wider mb-2">
              <Cpu className="w-4 h-4" />
              My Individual Contribution
            </div>
            <p className="text-sm text-slate-200 leading-relaxed font-sans">{project.myContribution}</p>
          </div>

          {/* Key Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-slate-300 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-4 h-4 text-violet-400" />
                Key Architectural Highlights
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.highlights.map((h, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg bg-dark-950/40 border border-slate-800/80 text-xs text-slate-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies Stack */}
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5">
              Technologies & Toolchain
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-dark-800 border border-slate-700 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 px-5 sm:px-7 py-4 bg-dark-900/95 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 backdrop-blur-md">
          <div className="text-xs font-mono text-slate-500">
            REF: {project.id.toUpperCase()}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium bg-dark-800 border border-slate-700 text-white hover:border-cyan-400 hover:text-cyan-300 transition-all"
            >
              <Github className="w-4 h-4" />
              Source Code
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium bg-cyan-500 text-dark-950 font-semibold hover:bg-cyan-400 transition-all shadow-glow-cyan"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
