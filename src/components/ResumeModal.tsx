import React, { useEffect } from 'react';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { sound } from '../utils/sound';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PDF_URL = '/Chahat_Sharma_Resume.pdf';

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
      <div className="relative w-full max-w-4xl h-[90vh] bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col text-slate-100 dark:text-slate-100 light:text-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-dark-900/95 dark:bg-dark-900/95 light:bg-white/95 border-b border-slate-800 dark:border-slate-800 light:border-slate-200 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="font-mono text-xs font-semibold text-cyan-400 dark:text-cyan-400 light:text-cyan-700 truncate">
              CHAHAT.SYS // RESUME (PDF)
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-dark-800 dark:bg-dark-800 light:bg-slate-100 border border-slate-700 dark:border-slate-700 light:border-slate-300 text-slate-200 dark:text-slate-200 light:text-slate-800 hover:border-cyan-400 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>
            <a
              href={RESUME_PDF_URL}
              download="Chahat_Sharma_Resume.pdf"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-cyan-500 text-dark-950 hover:bg-cyan-400 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white dark:hover:text-white light:hover:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-800 light:hover:bg-slate-100 transition-colors"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embedded Resume PDF Viewer */}
        <div className="flex-1 bg-dark-950 dark:bg-dark-950 light:bg-slate-100 relative overflow-hidden">
          <object
            data={`${RESUME_PDF_URL}#view=FitH`}
            type="application/pdf"
            className="w-full h-full"
            aria-label="Chahat Sharma Resume PDF"
          >
            <iframe
              src={`${RESUME_PDF_URL}#view=FitH`}
              title="Chahat Sharma Resume PDF"
              className="w-full h-full border-0"
            />
          </object>

          {/* Fallback bar at bottom for mobile / browsers without inline PDF viewer */}
          <div className="sm:hidden absolute inset-x-0 bottom-0 p-4 bg-dark-900/95 dark:bg-dark-900/95 light:bg-white/95 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-center gap-3">
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-medium bg-dark-800 dark:bg-dark-800 light:bg-slate-100 border border-slate-700 dark:border-slate-700 light:border-slate-300 text-slate-200 dark:text-slate-200 light:text-slate-800"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>
            <a
              href={RESUME_PDF_URL}
              download="Chahat_Sharma_Resume.pdf"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-semibold bg-cyan-500 text-dark-950"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
