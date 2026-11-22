import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on non-touch screens with fine pointers
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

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

    // Trailing smooth position loop
    let animId: number;
    let currTrailX = -100;
    let currTrailY = -100;

    const followLoop = () => {
      currTrailX += (pos.x - currTrailX) * 0.18;
      currTrailY += (pos.y - currTrailY) * 0.18;
      setTrailingPos({ x: currTrailX, y: currTrailY });
      animId = requestAnimationFrame(followLoop);
    };

    animId = requestAnimationFrame(followLoop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, [pos.x, pos.y, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Ambient cursor-following glow light */}
      <div
        className="fixed pointer-events-none z-30 transition-transform duration-75 ease-out opacity-25"
        style={{
          transform: `translate3d(${pos.x - 160}px, ${pos.y - 160}px, 0)`,
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(139, 92, 246, 0.08) 40%, rgba(3, 7, 18, 0) 70%)',
        }}
      />

      {/* Trailing Outer Ring */}
      <div
        className={`fixed pointer-events-none z-50 rounded-full border transition-all duration-150 ease-out flex items-center justify-center ${
          isHovered
            ? 'w-12 h-12 border-cyan-400 bg-cyan-500/10 scale-125'
            : isPointer
            ? 'w-6 h-6 border-cyan-300 bg-cyan-400/20 scale-90'
            : 'w-8 h-8 border-cyan-500/40'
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
  );
};
