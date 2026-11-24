import React, { useState } from 'react';
import {
  Eye,
  BrainCircuit,
  Sparkles,
  Bot,
  Cpu,
  Terminal,
  ArrowRight,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { researchCenterNode, researchNodes } from '../data/research';
import { projects } from '../data/projects';
import { sound } from '../utils/sound';

interface ResearchProps {
  onSelectProject: (projectId: string) => void;
}

export const Research: React.FC<ResearchProps> = ({ onSelectProject }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('computer-vision');

  const iconMap: Record<string, React.ReactNode> = {
    Eye: <Eye className="w-5 h-5" />,
    BrainCircuit: <BrainCircuit className="w-5 h-5" />,
    Sparkles: <Sparkles className="w-5 h-5" />,
    Bot: <Bot className="w-5 h-5" />,
    Cpu: <Cpu className="w-5 h-5" />,
    Terminal: <Terminal className="w-5 h-5" />,
  };

  const selectedNode =
    researchNodes.find((n) => n.id === selectedNodeId) || researchNodes[0];

  const relatedProjectsList = projects.filter((p) =>
    selectedNode.relatedProjectIds.includes(p.id)
  );

  return (
    <section id="research" className="py-20 relative bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      {/* Background glow and subtle lines */}
      <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              02 // INVESTIGATION & DOMAINS
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              RESEARCH & INTEREST CONSTELLATION
            </h2>
          </div>

          <div className="font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
            CENTRAL NEXUS: INTELLIGENT SYSTEMS // 6 SATELLITE DOMAINS
          </div>
        </div>

        {/* Central Core Summary Banner */}
        <div className="mb-10 p-5 rounded-2xl bg-dark-900/80 dark:bg-dark-900/80 light:bg-white border border-cyan-500/30 dark:border-cyan-500/30 light:border-slate-200 backdrop-blur-md relative overflow-hidden shadow-lg shadow-black/10 dark:shadow-black/40">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-glow-cyan shrink-0">
                <Share2 className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="font-mono text-[11px] text-cyan-400 dark:text-cyan-400 light:text-cyan-600 tracking-wider font-semibold">
                  CENTRAL CORE ARCHITECTURE
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-white dark:text-white light:text-slate-900">
                  {researchCenterNode.title}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 font-sans max-w-2xl leading-relaxed">
              {researchCenterNode.description}
            </p>
          </div>
        </div>

        {/* Interactive Radial / Grid Domain Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {researchNodes.map((node) => {
            const isSelected = node.id === selectedNodeId;
            return (
              <button
                key={node.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedNodeId(node.id);
                }}
                className={`flex flex-col items-center justify-center text-center p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500/15 border-cyan-400 shadow-glow-cyan text-white dark:text-white light:text-slate-900 scale-[1.03]'
                    : 'bg-dark-900/60 dark:bg-dark-900/60 light:bg-white border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div
                  className={`p-2.5 rounded-lg mb-2 transition-colors ${
                    isSelected ? 'bg-cyan-500/20 text-cyan-300 dark:text-cyan-300 light:text-cyan-700' : 'bg-dark-950 dark:bg-dark-950 light:bg-slate-100 text-slate-400'
                  }`}
                >
                  {iconMap[node.iconName]}
                </div>

                <span className="font-heading font-bold text-xs tracking-wider">
                  {node.title}
                </span>

                <span className="text-[10px] font-mono text-slate-400 mt-1 line-clamp-1">
                  {node.technologies[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detailed Domain Inspection Panel */}
        <div className="bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Description & Focus Areas */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="font-mono text-xs text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-semibold tracking-wider uppercase mb-1">
                  DOMAIN FOCUS // {selectedNode.subtitle}
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white dark:text-white light:text-slate-900 tracking-tight">
                  {selectedNode.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-600 font-sans leading-relaxed">
                {selectedNode.description}
              </p>

              {/* Focus Points List */}
              <div>
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                  Technical Inquiries & Research Areas
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedNode.focusAreas.map((area, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 rounded-lg bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 font-sans"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies strip */}
              <div>
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5">
                  Associated Frameworks & Tooling
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-cyan-500/20 text-cyan-400 dark:text-cyan-300 light:text-cyan-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Linked Project Labs */}
            <div className="lg:col-span-5 bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800 light:border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 dark:border-slate-800 light:border-slate-200 pb-2.5">
                <span className="font-mono text-xs font-bold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider">
                  Associated Engineering Projects
                </span>
                <span className="text-[10px] font-mono text-cyan-400">
                  {relatedProjectsList.length} LINKED
                </span>
              </div>

              {relatedProjectsList.length > 0 ? (
                <div className="space-y-3">
                  {relatedProjectsList.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-3.5 rounded-lg bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-all group flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono text-cyan-400">
                            {proj.category}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {proj.status}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                          {proj.title}
                        </h4>
                        <p className="text-xs text-slate-400 font-sans mt-1 line-clamp-2">
                          {proj.tagline}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          sound.playClick();
                          onSelectProject(proj.id);
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
                      >
                        <span>VIEW LABORATORY CASE STUDY</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center font-mono text-xs text-slate-500">
                  Foundational research domain integrated across multiple software prototypes.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
