import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward, Terminal, Cpu } from 'lucide-react';
import { sound } from '../utils/sound';

interface IntroProps {
  onComplete: () => void;
}

export const Intro: React.FC<IntroProps> = ({ onComplete }) => {
  const steps = [
    'INITIALIZING PERSONAL SPACE...',
    'CONNECTING IDEAS...',
    'LOADING SYSTEMS...',
    'WELCOME TO CHAHAT.SYS',
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Background canvas matrix particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{ x: number; y: number; vx: number; vy: number; size: number }> = [];
    const count = Math.min(80, Math.floor(window.innerWidth / 18));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 2 + 1,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw faint connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.15 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.fillStyle = 'rgba(0, 242, 254, 0.6)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Sequential Step Timer
  useEffect(() => {
    const stepDuration = 800; // ms per message
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1.2;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return next;
      });
    }, 24);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          sound.playHover();
          return prev + 1;
        }
        return prev;
      });
    }, stepDuration);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete, steps.length]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-950 text-slate-100 overflow-hidden font-mono"
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Skip Button */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => {
            sound.playClick();
            onComplete();
          }}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono bg-dark-900/80 border border-slate-700 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/50 transition-all backdrop-blur-sm"
        >
          <span>SKIP INTRO [ESC]</span>
          <FastForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Terminal Frame */}
      <div className="relative z-10 w-full max-w-lg px-6 flex flex-col items-center text-center">
        {/* Futuristic Icon Badge */}
        <div className="w-16 h-16 mb-6 rounded-2xl bg-dark-900 border border-cyan-500/30 flex items-center justify-center shadow-glow-cyan">
          <Terminal className="w-8 h-8 text-cyan-400 animate-pulse" />
        </div>

        {/* Step Text Animation */}
        <div className="h-12 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="text-base sm:text-lg font-mono font-bold tracking-wider text-cyan-300"
            >
              {steps[currentStep]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Bar & Percentage */}
        <div className="w-full max-w-xs mt-6 space-y-2">
          <div className="h-1.5 w-full bg-dark-900 rounded-full overflow-hidden border border-slate-800">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 to-violet-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <Cpu className="w-3 h-3 text-cyan-500" />
              BOOT SEQUENCE
            </span>
            <span>{Math.floor(progress)}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
