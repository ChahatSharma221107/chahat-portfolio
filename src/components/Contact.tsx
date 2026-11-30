import React, { useState } from 'react';
import {
  Mail,
  Send,
  Github,
  Linkedin,
  FileText,
  Copy,
  Check,
  MessageSquare,
  AlertCircle,
  ExternalLink,
  Hash,
} from 'lucide-react';
import { profile } from '../data/profile';
import { sound } from '../utils/sound';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'preparing' | 'dispatched' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const copyEmailToClipboard = () => {
    sound.playClick();
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please provide your name, valid email address, and a message.');
      setFormStatus('error');
      return;
    }

    sound.playClick();
    setFormStatus('preparing');

    const subjectLine = encodeURIComponent(
      formData.subject.trim() ? `[CHAHAT.SYS] ${formData.subject}` : `[CHAHAT.SYS] Message from ${formData.name}`
    );
    const bodyContent = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\n---\nSent via CHAHAT.SYS Portfolio Interface`
    );

    const mailtoUrl = `mailto:${profile.email}?subject=${subjectLine}&body=${bodyContent}`;

    window.location.href = mailtoUrl;

    sound.playSuccess();
    setFormStatus('dispatched');
  };

  return (
    <section id="contact" className="py-20 relative bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-bg opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="font-mono text-xs font-semibold tracking-widest text-cyan-400 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            10 // TRANSMISSION & INQUIRY
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight leading-tight">
            HAVE AN INTERESTING PROBLEM IN MIND?
          </h2>
          <p className="mt-3 text-lg sm:text-xl font-mono text-cyan-400 dark:text-cyan-300 light:text-cyan-700">
            Let&apos;s build something meaningful.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Channels & Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-2xl p-6 sm:p-7 space-y-6 shadow-xl">
              <div>
                <h3 className="text-lg font-heading font-bold text-white dark:text-white light:text-slate-900 mb-1">
                  DIRECT CONTACT CHANNELS
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 font-sans">
                  Whether exploring an AI research collaboration, hardware prototype, open-source project, or campus community initiative.
                </p>
              </div>

              {/* Email Copier Card */}
              <div className="p-4 rounded-xl bg-dark-950/80 dark:bg-dark-950/80 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">
                      Official University Email
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-mono text-xs sm:text-sm font-bold text-white dark:text-white light:text-slate-900 hover:text-cyan-400 transition-colors truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={copyEmailToClipboard}
                  className="p-2 rounded-lg bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-700 dark:border-slate-700 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-cyan-400 hover:border-cyan-400 transition-all cursor-pointer shadow-sm"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Roll Number Card */}
              <div className="p-3.5 rounded-xl bg-dark-950/50 dark:bg-dark-950/50 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-cyan-400" />
                  STUDENT ROLL NUMBER:
                </span>
                <span className="font-bold text-white dark:text-white light:text-slate-900 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                  {profile.rollNumber}
                </span>
              </div>

              {/* Social Channels List */}
              <div className="space-y-3 font-mono text-xs">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:border-slate-700 transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>GITHUB // @ChahatSharma221107</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:border-slate-700 transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span>LINKEDIN // chahatsharma</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400" />
                </a>

                <button
                  onClick={() => {
                    sound.playClick();
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-dark-950/60 dark:bg-dark-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:border-cyan-500/40 transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-violet-400" />
                    <span>CURRICULUM VITAE // VIEW RESUME</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-violet-400" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Working Contact Form */}
          <div className="lg:col-span-7 bg-dark-900 dark:bg-dark-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider mb-6 pb-3 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>SEND A TRANSMISSION</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 dark:text-slate-300 light:text-slate-700 mb-1.5 uppercase">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-white dark:text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono text-xs transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 dark:text-slate-300 light:text-slate-700 mb-1.5 uppercase">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@domain.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-white dark:text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono text-xs transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 dark:text-slate-300 light:text-slate-700 mb-1.5 uppercase">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Research Collaboration / Rover Vision Inquiries"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-white dark:text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono text-xs transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 dark:text-slate-300 light:text-slate-700 mb-1.5 uppercase">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project, question, or problem space..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950 dark:bg-dark-950 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-white dark:text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono text-xs transition-colors resize-none"
                />
              </div>

              {formStatus === 'error' && (
                <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {formStatus === 'dispatched' && (
                <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/40 text-cyan-300 text-xs font-mono space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-400" />
                    Transmission Pre-formatted in Email Client
                  </div>
                  <p className="text-[11px] text-slate-300">
                    If your local mail client didn&apos;t automatically open, feel free to directly send your message to{' '}
                    <strong className="text-white dark:text-white light:text-slate-900">{profile.email}</strong>.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-xs font-bold bg-cyan-500 text-dark-950 hover:bg-cyan-400 transition-all shadow-glow-cyan hover:scale-[1.01] cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>DISPATCH MESSAGE</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
