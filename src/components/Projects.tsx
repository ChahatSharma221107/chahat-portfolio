import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  Cpu,
  ArrowRight,
  Lock,
  Unlock,
  Users,
  Sparkles,
  Bot,
  HeartPulse,
  Sprout,
  Code2,
  BarChart3,
  Network,
  Shield,
  Clock,
} from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { projects } from '../data/projects';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/sound';

interface ProjectsProps {
  onOpenCaseStudy: (project: Project) => void;
}

const originTypeBadgeStyles: Record<Project['projectType'], string> = {
  'Personal Project':
    'bg-blue-500/10 text-blue-300 light:text-blue-700 border-blue-500/30',
  'Event Project':
    'bg-violet-500/10 text-violet-300 light:text-violet-700 border-violet-500/30',
  'Hackathon Project':
    'bg-cyan-500/10 text-cyan-300 light:text-cyan-700 border-cyan-500/30',
  'Club Project':
    'bg-emerald-500/10 text-emerald-300 light:text-emerald-700 border-emerald-500/30',
  'Collaborative Project':
    'bg-amber-500/10 text-amber-300 light:text-amber-700 border-amber-500/30',
  'Challenge Project':
    'bg-indigo-500/10 text-indigo-300 light:text-indigo-700 border-indigo-500/30',
};

const statusBadgeStyles: Record<NonNullable<Project['status']>, string> = {
  Completed:
    'bg-emerald-500/10 text-emerald-400 light:text-emerald-700 border-emerald-500/30',
  'In Progress':
    'bg-amber-500/15 text-amber-300 light:text-amber-700 border-amber-500/40',
  'Active Exploration':
    'bg-cyan-500/10 text-cyan-300 light:text-cyan-700 border-cyan-500/30',
  'Challenge Project':
    'bg-violet-500/10 text-violet-300 light:text-violet-700 border-violet-500/30',
};

const schematicVisualConfig: Record<
  Project['imagePlaceholderType'],
  {
    codeLabel: string;
    diagramTitle: string;
    nodes: string[];
    icon: React.ReactNode;
    accentBorder: string;
  }
> = {
  placement: {
    codeLabel: 'ML // SCIKIT-LEARN',
    diagramTitle: 'Logistic Regression Pipeline',
    nodes: ['CGPA + IQ', 'LogisticRegression', 'Streamlit UI'],
    icon: <BarChart3 className="w-6 h-6 text-cyan-400" />,
    accentBorder: 'border-cyan-500/30',
  },
  cipher: {
    codeLabel: 'EVENT // HUT 99',
    diagramTitle: 'Operation Janus Cryptanalysis',
    nodes: ['15 Rounds', 'CIA / KGB', 'DEFCON Clock'],
    icon: <Shield className="w-6 h-6 text-amber-400" />,
    accentBorder: 'border-amber-500/30',
  },
  docstring: {
    codeLabel: 'AGENT // EPOCH HACKATHON',
    diagramTitle: 'Multi-Agent Documentation Flow',
    nodes: ['TaskPlanner', 'Doc/README Agent', 'OutputValidator'],
    icon: <Bot className="w-6 h-6 text-violet-400" />,
    accentBorder: 'border-violet-500/30',
  },
  health: {
    codeLabel: 'WEB // TEAM TITANS',
    diagramTitle: 'Client-Side Emergency Toolkit',
    nodes: ['QR Health Card', 'Symptom Check', '16 First-Aid Guides'],
    icon: <HeartPulse className="w-6 h-6 text-rose-400" />,
    accentBorder: 'border-rose-500/30',
  },
  aurabride: {
    codeLabel: 'HACKATHON // LOVABLE',
    diagramTitle: 'Bridal Studio Marketplace',
    nodes: ['Studio Filters', '4-Step Booking', 'Bride & Salon UI'],
    icon: <Sparkles className="w-6 h-6 text-amber-300" />,
    accentBorder: 'border-amber-500/30',
  },
  rover: {
    codeLabel: 'CONNEXION // IOT CLUB',
    diagramTitle: 'Plant Disease Edge Vision',
    nodes: ['CV Model Training', 'Disease Detection', 'Raspberry Pi 5'],
    icon: <Sprout className="w-6 h-6 text-emerald-400" />,
    accentBorder: 'border-emerald-500/30',
  },
  portfolio: {
    codeLabel: 'SEM 1 // MONTH 1',
    diagramTitle: 'First Static Web Milestone',
    nodes: ['Semantic HTML5', 'Custom CSS3', 'Responsive Cards'],
    icon: <Code2 className="w-6 h-6 text-blue-400" />,
    accentBorder: 'border-blue-500/30',
  },
  krishidisha: {
    codeLabel: 'SIH // IN PROGRESS',
    diagramTitle: 'Net Realization Decision Platform',
    nodes: ['FastAPI + Postgres', 'React Portal', '6-Member Team'],
    icon: <Cpu className="w-6 h-6 text-amber-400" />,
    accentBorder: 'border-amber-500/40',
  },
  nasiko: {
    codeLabel: 'CHALLENGE // ORCHESTRATOR',
    diagramTitle: 'AI Agent Registry & Gateway',
    nodes: ['FastAPI + Kong', 'LangChain Router', 'Docker / K8s'],
    icon: <Network className="w-6 h-6 text-cyan-400" />,
    accentBorder: 'border-cyan-500/30',
  },
};

export const Projects: React.FC<ProjectsProps> = ({ onOpenCaseStudy }) => {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('ALL');
  const { isUnlocked, unlockItem } = useGame();

  const filters: ProjectCategory[] = [
    'ALL',
    'MACHINE LEARNING',
    'COMPUTER VISION',
    'AI AGENT',
    'WEB DEVELOPMENT',
    'HACKATHON & COLLAB',
  ];

  const filteredProjects = projects.filter((p) => {
    if (selectedFilter === 'ALL') return true;
    if (selectedFilter === 'HACKATHON & COLLAB') {
      return p.projectType !== 'Personal Project';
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
    <section
      id="projects"
      className="py-20 relative bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors"
    >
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
            Personal builds, hackathon prototypes, club initiatives, and collaborative team projects. Inspect case studies or explore source repositories directly.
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

        {/* Consistent 3-Column Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const unlocked = project.unlockCost === 0 || isUnlocked(project.id);
            const visual = schematicVisualConfig[project.imagePlaceholderType];

            return (
              <article
                key={project.id}
                className="bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-slate-800/90 dark:border-slate-800/90 light:border-slate-200 hover:border-cyan-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-xl hover:shadow-2xl flex flex-col h-full group"
              >
                {/* Card Visual Header: Real repo asset when available, otherwise clean design-system schematic */}
                {project.previewImage ? (
                  <div className="relative h-44 w-full bg-dark-950 border-b border-slate-800 dark:border-slate-800 light:border-slate-200 overflow-hidden">
                    <img
                      src={project.previewImage}
                      alt={project.previewImageAlt || project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/25 to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded bg-dark-950/85 border border-slate-700/80 font-mono text-[10px] text-cyan-300 backdrop-blur-sm">
                        {visual.codeLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-dark-950/85 border border-slate-700/80 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-white/90 truncate">
                        {visual.diagramTitle}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="relative h-44 w-full bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border-b border-slate-800 dark:border-slate-800 light:border-slate-200 p-4 flex flex-col justify-between overflow-hidden">
                    <div className="absolute inset-0 tech-grid-bg opacity-35 pointer-events-none" />
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-cyan-400 dark:text-cyan-300 light:text-cyan-700 font-semibold tracking-wider">
                        {visual.codeLabel}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center gap-3 my-auto">
                      <div
                        className={`p-2.5 rounded-xl bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border ${visual.accentBorder} shrink-0 shadow-sm`}
                      >
                        {visual.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                          Architecture
                        </div>
                        <div className="text-sm font-heading font-bold text-white dark:text-white light:text-slate-900 truncate">
                          {visual.diagramTitle}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-wrap gap-1.5">
                      {visual.nodes.map((node, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-300 font-mono text-[10px] text-slate-300 dark:text-slate-300 light:text-slate-700"
                        >
                          {node}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  {/* Category, Project Origin Type & Status Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 border border-cyan-500/30">
                      {project.category}
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium border ${
                        originTypeBadgeStyles[project.projectType]
                      }`}
                    >
                      {project.projectType}
                    </span>

                    {project.status && (
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border inline-flex items-center gap-1 ${
                          statusBadgeStyles[project.status]
                        }`}
                      >
                        {project.status === 'In Progress' && (
                          <Clock className="w-2.5 h-2.5 text-amber-400" />
                        )}
                        {project.status}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors leading-snug">
                    {project.title}
                  </h3>

                  {/* Collaboration or Event Context */}
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-400 dark:text-cyan-300 light:text-cyan-700">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span>{project.collaborationOrEvent}</span>
                  </div>

                  {/* Short Description */}
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 font-sans leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies List */}
                  <div className="mt-4 pt-3 border-t border-slate-800/70 dark:border-slate-800/70 light:border-slate-200">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 6).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 6 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-400">
                          +{project.technologies.length - 6}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="mt-auto pt-4 flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => handleInspectClick(project)}
                      className={`flex-1 min-w-[140px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                        unlocked
                          ? 'bg-cyan-500 text-dark-950 hover:bg-cyan-400 shadow-glow-cyan'
                          : 'bg-gradient-to-r from-amber-500 to-cyan-500 text-dark-950 hover:brightness-110 font-bold'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <span>DETAILS</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3" />
                          <span>UNLOCK ({project.unlockCost} PTS)</span>
                        </>
                      )}
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-medium bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:border-cyan-400 transition-all"
                      title={`View ${project.title} on GitHub`}
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl text-xs font-mono font-medium bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 hover:border-cyan-400 transition-all"
                        title="Open Live App"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {/* Subtle clearance status icon */}
                    <span
                      className="sr-only"
                      aria-label={unlocked ? 'Unlocked' : 'Locked'}
                    >
                      {unlocked ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
