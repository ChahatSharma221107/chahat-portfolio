import React from 'react';
import { X, Zap, ArrowRight, ShieldAlert } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/sound';

export const InsufficientCreditsModal: React.FC = () => {
  const { insufficientFundsAlert, closeAlert, addPoints, points } = useGame();

  if (!insufficientFundsAlert || !insufficientFundsAlert.isOpen) return null;

  const needed = Math.max(0, insufficientFundsAlert.required - points);

  const handleQuickCharge = (e: React.MouseEvent) => {
    sound.playClick();
    addPoints(25, e.clientX, e.clientY, '[EMERGENCY OVERRIDE +25]');
  };

  const handleGoToArcade = () => {
    sound.playClick();
    closeAlert();
    const el = document.getElementById('arcade');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-dark-950/80 backdrop-blur-md"
        onClick={closeAlert}
      />

      {/* Alert Card */}
      <div className="relative w-full max-w-md bg-dark-900 dark:bg-dark-900 light:bg-white border border-amber-500/40 rounded-2xl p-6 sm:p-7 shadow-2xl z-10 text-white dark:text-white light:text-slate-900 font-mono space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 dark:border-slate-800 light:border-slate-200 pb-3">
          <div className="flex items-center gap-2 text-amber-400 dark:text-amber-400 light:text-amber-600 font-bold text-xs uppercase tracking-wider">
            <ShieldAlert className="w-5 h-5 text-amber-400 animate-pulse" />
            <span>SECURITY CLEARANCE REQUIRED</span>
          </div>

          <button
            onClick={closeAlert}
            className="p-1 rounded text-slate-400 hover:text-white dark:hover:text-white light:hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <div className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500">Target Artifact:</div>
          <h3 className="text-lg font-heading font-bold text-white dark:text-white light:text-slate-900 mt-0.5">
            {insufficientFundsAlert.itemName}
          </h3>
        </div>

        <div className="p-4 rounded-xl bg-dark-950/80 dark:bg-dark-950/80 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400 dark:text-slate-400 light:text-slate-600">Required Clearance:</span>
            <span className="text-amber-400 dark:text-amber-400 light:text-amber-600 font-bold">{insufficientFundsAlert.required} PTS</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400 dark:text-slate-400 light:text-slate-600">Current Balance:</span>
            <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-700 font-bold">{points} PTS</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-800 dark:border-slate-800 light:border-slate-200">
            <span className="text-slate-400 dark:text-slate-400 light:text-slate-600">Deficit Needed:</span>
            <span className="text-rose-400 font-bold">-{needed} PTS</span>
          </div>
        </div>

        <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-600 font-sans leading-relaxed">
          You don&apos;t have enough system credits yet. You can earn credits by clicking anywhere on the screen, harvesting floating energy orbs, or harvesting the Quantum Core!
        </p>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1">
          <button
            onClick={handleQuickCharge}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs bg-cyan-500 text-dark-950 hover:bg-cyan-400 transition-all shadow-glow-cyan cursor-pointer"
          >
            <Zap className="w-4 h-4" />
            <span>TAP FOR EMERGENCY CHARGE (+25 PTS)</span>
          </button>

          <button
            onClick={handleGoToArcade}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-xs bg-dark-800 dark:bg-dark-800 light:bg-slate-100 border border-slate-700 dark:border-slate-700 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:border-cyan-400 transition-all cursor-pointer"
          >
            <span>VISIT OVERCLOCK ARCADE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
