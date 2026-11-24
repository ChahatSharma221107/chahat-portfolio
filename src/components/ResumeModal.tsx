import React, { useEffect } from 'react';
import { X, Download, Printer, CheckCircle, GraduationCap, Briefcase, Code, Award, Hash } from 'lucide-react';
import { profile } from '../data/profile';
import { sound } from '../utils/sound';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 rounded-2xl shadow-2xl overflow-y-auto z-10 flex flex-col text-slate-100 dark:text-slate-100 light:text-slate-900">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-6 py-4 bg-dark-900/95 dark:bg-dark-900/95 light:bg-white/95 border-b border-slate-800 dark:border-slate-800 light:border-slate-200 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-cyan-400 dark:text-cyan-400 light:text-cyan-700">
              CHAHAT.SYS // CURRICULUM VITAE PREVIEW
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white dark:hover:text-white light:hover:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-800 light:hover:bg-slate-100 transition-colors"
              title="Print"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white dark:hover:text-white light:hover:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-800 light:hover:bg-slate-100 transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-6 sm:p-8 space-y-6 font-sans">
          {/* Header block */}
          <div className="border-b border-slate-800 dark:border-slate-800 light:border-slate-200 pb-5">
            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              {profile.name}
            </h1>
            <p className="text-cyan-400 dark:text-cyan-300 light:text-cyan-700 font-mono text-sm mt-1">
              {profile.academicIdentity} • {profile.institution}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mt-2">
              <span className="flex items-center gap-1 font-bold text-white dark:text-white light:text-slate-900">
                <Hash className="w-3.5 h-3.5 text-cyan-400" />
                {profile.rollNumber}
              </span>
              <span>•</span>
              <a href={`mailto:${profile.email}`} className="text-cyan-400 hover:underline">
                {profile.email}
              </a>
              <span>•</span>
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                GitHub
              </a>
              <span>•</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                LinkedIn
              </a>
              <span>•</span>
              <span>Class of 2029</span>
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 dark:text-cyan-400 light:text-cyan-700 uppercase tracking-wider mb-2.5">
              <GraduationCap className="w-4 h-4" />
              Education
            </div>
            <div className="bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 p-3.5 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold text-white dark:text-white light:text-slate-900">Indian Institute of Information Technology, Sri City</h3>
                  <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 mt-0.5">B.Tech in Computer Science and Engineering</p>
                  <p className="text-xs font-mono text-cyan-400 mt-0.5">Roll No: S20250010044</p>
                </div>
                <span className="text-xs font-mono text-slate-400">2025 – 2029</span>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mt-2">
                Core coursework: Data Structures & Algorithms, Operating Systems, Computer Architecture, DBMS, Probability & Statistics, Discrete Mathematics.
              </p>
            </div>
          </div>

          {/* Key Leadership & Experience */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-violet-400 uppercase tracking-wider mb-2.5">
              <Briefcase className="w-4 h-4" />
              Leadership & Community Involvement
            </div>
            <div className="space-y-3">
              <div className="bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 p-3.5 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white dark:text-white light:text-slate-900">ConnexIon — IoT Club, IIIT Sri City</h3>
                    <p className="text-xs text-cyan-400 font-mono">Executive Committee Member (AI/ML & Web Development)</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">2025 – Present</span>
                </div>
                <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1.5 leading-relaxed">
                  Leading technical collaboration between IoT embedded hardware and intelligent systems. Organizing campus bootcamps, workshops, recruitment, and guiding peer developers.
                </p>
              </div>

              <div className="bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 p-3.5 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white dark:text-white light:text-slate-900">GDG on Campus — IIIT Sri City</h3>
                    <p className="text-xs text-violet-400 font-mono">Domain Member (AI/ML)</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">2025 – Present</span>
                </div>
                <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1.5 leading-relaxed">
                  Active member driving machine learning study initiatives, developer jams, and collaborative project engineering.
                </p>
              </div>

              <div className="bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 p-3.5 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white dark:text-white light:text-slate-900">Nirvana — Cultural & Meditation Club</h3>
                    <p className="text-xs text-amber-400 font-mono">Core Organizer & Creative Technologist</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">2025 – Present</span>
                </div>
                <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1.5 leading-relaxed">
                  Designed interactive strategy game &quot;Samrat of Bharatvarsha&quot; for campus fest; contributed to event planning, student welfare, and branding.
                </p>
              </div>
            </div>
          </div>

          {/* Technical Projects Summary */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 dark:text-cyan-400 light:text-cyan-700 uppercase tracking-wider mb-2.5">
              <Code className="w-4 h-4" />
              Selected Engineering Projects
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-lg bg-dark-950/50 dark:bg-dark-950/50 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <span className="font-bold text-white dark:text-white light:text-slate-900">AI-Powered Agricultural Rover: </span>
                <span className="text-slate-300 dark:text-slate-300 light:text-slate-600">
                  Foliar crop disease detection using YOLOv8n, OpenCV, and exploring Raspberry Pi 5 edge camera deployment.
                </span>
              </div>
              <div className="p-3 rounded-lg bg-dark-950/50 dark:bg-dark-950/50 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <span className="font-bold text-white dark:text-white light:text-slate-900">Reinforcement Learning Experiments: </span>
                <span className="text-slate-300 dark:text-slate-300 light:text-slate-600">
                  Custom 9x6 grid-world MDP simulation, tabular Q-learning, TD(0), Bellman optimality, and Double DQN.
                </span>
              </div>
              <div className="p-3 rounded-lg bg-dark-950/50 dark:bg-dark-950/50 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200">
                <span className="font-bold text-white dark:text-white light:text-slate-900">MandiMitra — Farmer Price Advisor: </span>
                <span className="text-slate-300 dark:text-slate-300 light:text-slate-600">
                  Agricultural commodity price intelligence exploring historical APMC records from MandiMitra 2026 dataset.
                </span>
              </div>
            </div>
          </div>

          {/* Key Achievements */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider mb-2.5">
              <Award className="w-4 h-4" />
              Honors & Highlights
            </div>
            <div className="p-3 rounded-lg bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-xs text-slate-300 dark:text-slate-300 light:text-slate-600 flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Personal .xyz Domain Grant:</strong> Awarded via verified competitive technical quiz competition.
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 px-5 sm:px-6 py-4 bg-dark-900/95 dark:bg-dark-900/95 light:bg-white/95 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between backdrop-blur-md">
          <span className="text-xs font-mono text-slate-500">FORMAT: EXECUTIVE TECHNICAL PORTFOLIO</span>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium bg-cyan-500 text-dark-950 font-semibold hover:bg-cyan-400 transition-all shadow-glow-cyan"
          >
            <Download className="w-4 h-4" />
            Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
};
