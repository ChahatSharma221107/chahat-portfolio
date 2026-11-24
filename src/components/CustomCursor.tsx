import React, { useEffect, useState, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface FloatingSpark {
  id: number;
  x: number;
  y: number;
  collected: boolean;
}

export const CustomCursor: React.FC = () => {
  const { clickPopups, addPoints, theme } = useGame();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [sparks, setSparks] = useState<FloatingSpark[]>([]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  // Periodically spawn interactive floating collectable data sparks
  useEffect(() => {
    const interval = setInterval(() => {
      setSparks((prev) => {
        if (prev.length >= 3) return prev;
        const newSpark: FloatingSpark = {
          id: Date.now() + Math.random(),
          x: Math.random() * (window.innerWidth - 100) + 50,
          y: Math.random() * (window.innerHeight - 150) + 80,
          collected: false,
        };
        return [...prev, newSpark];
      });
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const collectSpark = (id: number, x: number, y: number) => {
    sound.playSuccess();
    addPoints(25, x, y, '[ENERGY ORB +25]');
    setSparks((prev) => prev.filter((s) => s.id !== id));
  };

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = theme === 'dark' 
      ? ['#00f2fe', '#3b82f6', '#a855f7', '#fbbf24']
      : ['#0284c7', '#6366f1', '#8b5cf6', '#f59e0b'];

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      // Spawn trail particles on cursor movement
      const particleCount = 2;
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 - 0.5,
          size: Math.random() * 3 + 1.5,
          alpha: 0.85,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      // Check if hovering interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive =
          target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') !== null ||
          target.closest('a') !== null ||
          target.getAttribute('role') === 'button';
        setIsHovered(isInteractive);
      }
    };

    const handleMouseDown = () => setIsPointer(true);
    const handleMouseUp = () => setIsPointer(false);
    const handleMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Animation loop for trail particles
    let animId: number;
    let currTrailX = -100;
    let currTrailY = -100;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      currTrailX += (pos.x - currTrailX) * 0.22;
      currTrailY += (pos.y - currTrailY) * 0.22;
      setTrailingPos({ x: currTrailX, y: currTrailY });

      // Update and draw trail particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;
        p.size *= 0.96;

        if (p.alpha <= 0 || p.size <= 0.2) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [pos.x, pos.y, visible, theme]);

  return (
    <>
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-40"
      />

      {/* Floating Collectable Energy Orbs */}
      {sparks.map((spark) => (
        <div
          key={spark.id}
          onClick={() => collectSpark(spark.id, spark.x, spark.y)}
          onMouseEnter={() => collectSpark(spark.id, spark.x, spark.y)}
          style={{ left: `${spark.x}px`, top: `${spark.y}px` }}
          className="fixed z-40 cursor-pointer animate-bounce group select-none transition-transform hover:scale-125"
          title="Click or hover to harvest +25 Neural Energy!"
        >
          <div className="relative flex items-center justify-center p-2 rounded-full bg-cyan-500/20 border-2 border-cyan-400 shadow-glow-cyan backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" />
            <span className="absolute -top-6 whitespace-nowrap font-mono text-[10px] font-bold text-cyan-300 bg-dark-900/90 px-2 py-0.5 rounded border border-cyan-500/40 opacity-0 group-hover:opacity-100 transition-opacity">
              +25 ENERGY
            </span>
          </div>
        </div>
      ))}

      {/* Floating Click Point Popups */}
      {clickPopups.map((popup) => (
        <div
          key={popup.id}
          style={{ left: `${popup.x}px`, top: `${popup.y - 20}px` }}
          className="fixed pointer-events-none z-50 font-mono text-xs sm:text-sm font-extrabold select-none animate-float-fade"
        >
          <span
            className={`inline-block px-2 py-0.5 rounded-full shadow-lg backdrop-blur-sm border ${
              popup.isCombo
                ? 'bg-amber-500/20 text-amber-300 border-amber-400 shadow-amber-500/30 scale-110'
                : 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-glow-cyan'
            }`}
          >
            {popup.text}
          </span>
        </div>
      ))}

      {/* Ambient cursor-following glow light */}
      {visible && (
        <>
          <div
            className="fixed pointer-events-none z-30 transition-transform duration-75 ease-out opacity-25"
            style={{
              transform: `translate3d(${pos.x - 160}px, ${pos.y - 160}px, 0)`,
              width: '320px',
              height: '320px',
              background:
                theme === 'dark'
                  ? 'radial-gradient(circle, rgba(6, 182, 212, 0.22) 0%, rgba(139, 92, 246, 0.12) 40%, rgba(3, 7, 18, 0) 70%)'
                  : 'radial-gradient(circle, rgba(2, 132, 199, 0.2) 0%, rgba(124, 58, 237, 0.1) 40%, rgba(248, 250, 252, 0) 70%)',
            }}
          />

          {/* Trailing Outer Ring */}
          <div
            className={`fixed pointer-events-none z-50 rounded-full border transition-all duration-150 ease-out flex items-center justify-center ${
              isHovered
                ? 'w-12 h-12 border-cyan-400 bg-cyan-500/10 scale-125'
                : isPointer
                ? 'w-6 h-6 border-cyan-300 bg-cyan-400/20 scale-90'
                : 'w-8 h-8 border-cyan-500/50'
            }`}
            style={{
              transform: `translate3d(${trailingPos.x - (isHovered ? 24 : isPointer ? 12 : 16)}px, ${
                trailingPos.y - (isHovered ? 24 : isPointer ? 12 : 16)
              }px, 0)`,
            }}
          />

          {/* Sharp Inner Dot */}
          <div
            className="fixed pointer-events-none z-50 w-2 h-2 rounded-full bg-cyan-300 shadow-glow-cyan"
            style={{
              transform: `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`,
            }}
          />
        </>
      )}
    </>
  );
};
