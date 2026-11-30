import React from 'react';
import { charactersData } from '../../data/characters';

export type CharacterAction = 'idle' | 'walking' | 'dancing' | 'flying' | 'swinging' | 'trick';

interface RealCharacterAvatarProps {
  id: 'shinchan' | 'doraemon' | 'ironman' | 'spiderman' | 'batman' | 'captainamerica' | 'wonderwoman';
  className?: string;
  isPulsing?: boolean;
  action?: CharacterAction;
  isSpeaking?: boolean;
}

export const RealCharacterAvatar: React.FC<RealCharacterAvatarProps> = ({
  id,
  className = 'w-28 h-36 sm:w-36 sm:h-44',
  isPulsing = false,
  action = 'idle',
  isSpeaking = false,
}) => {
  const char = charactersData[id] || charactersData['doraemon'];

  // Determine dynamic limb/body motion class based on action and character
  const getMotionClass = () => {
    if (action === 'trick') return 'animate-trick-spin';
    if (action === 'dancing' || (id === 'shinchan' && action === 'walking')) {
      return 'animate-shinchan-wiggle';
    }
    if (action === 'walking') return 'animate-character-walk';
    if (action === 'flying' || action === 'idle') return 'animate-float-slow';
    if (action === 'swinging') return 'animate-spidey-swing';
    return '';
  };

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {/* Spider-Man Hanging Web Line (attached to wrist when swinging) */}
      {id === 'spiderman' && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-0.5 h-16 bg-slate-100/90 shadow-[0_0_6px_#ffffff] z-10 animate-pulse pointer-events-none" />
      )}

      {/* Main Freestanding Character Body with Moving Limbs */}
      <div
        className={`relative w-full h-full flex items-center justify-center transition-transform duration-200 ${
          isPulsing ? 'scale-110' : ''
        } ${getMotionClass()}`}
      >
        {/* Doraemon Spinning Take-Copter on Head */}
        {id === 'doraemon' && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
            {/* Rapidly Spinning Rotor Blade */}
            <div className="w-16 h-2 bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 rounded-full border border-amber-600 shadow-sm animate-copter-fast" />
            <div className="w-1 h-3 bg-amber-500 rounded-sm" />
          </div>
        )}

        {/* Speaking Voice Aura & Animated Audio Visualizer Bars */}
        {isSpeaking && (
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 px-2 py-0.5 rounded-full bg-dark-950/90 border shadow-lg backdrop-blur-sm pointer-events-none"
               style={{ borderColor: char.themeColor, boxShadow: `0 0 15px ${char.themeColor}80` }}>
            <span className="w-1 h-3 rounded-full animate-bounce" style={{ backgroundColor: char.themeColor, animationDelay: '0ms' }} />
            <span className="w-1 h-4 rounded-full animate-bounce" style={{ backgroundColor: '#ffffff', animationDelay: '120ms' }} />
            <span className="w-1 h-2.5 rounded-full animate-bounce" style={{ backgroundColor: char.themeColor, animationDelay: '240ms' }} />
            <span className="w-1 h-3.5 rounded-full animate-bounce" style={{ backgroundColor: '#ffffff', animationDelay: '360ms' }} />
          </div>
        )}

        {/* Real Transparent Character Cutout PNG (NO circular/square frames!) */}
        <img
          src={char.image}
          alt={char.name}
          className={`max-w-full max-h-full object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.65)] hover:scale-105 transition-transform duration-300 ${
            isSpeaking ? 'scale-105 brightness-110 drop-shadow-[0_0_20px_' + char.themeColor + ']' : ''
          }`}
          loading="eager"
          draggable={false}
        />

        {/* ============================================================== */}
        {/* DYNAMIC MOVING LIMBS & REALISTIC SPECIAL FX OVERLAYS */}
        {/* ============================================================== */}

        {/* 1. Shinchan Moving Arms & Dance FX */}
        {id === 'shinchan' && (
          <>
            {/* Left Waving/Dancing Arm */}
            <div
              className={`absolute top-[42%] left-[6%] w-7 h-3 rounded-full bg-[#fed7aa] border border-[#ea580c] origin-right pointer-events-none ${
                action === 'dancing'
                  ? 'animate-arm-dance'
                  : action === 'walking'
                  ? 'animate-limb-arm-left'
                  : ''
              }`}
            />
            {/* Right Waving/Dancing Arm */}
            <div
              className={`absolute top-[42%] right-[6%] w-7 h-3 rounded-full bg-[#fed7aa] border border-[#ea580c] origin-left pointer-events-none ${
                action === 'dancing'
                  ? 'animate-arm-dance'
                  : action === 'walking'
                  ? 'animate-limb-arm-right'
                  : ''
              }`}
            />
            {/* Musical notes when dancing */}
            {action === 'dancing' && (
              <div className="absolute -top-3 -right-2 text-amber-400 font-bold text-xs animate-bounce pointer-events-none">
                ♪ ♫
              </div>
            )}
          </>
        )}

        {/* 2. Doraemon Waving Paws */}
        {id === 'doraemon' && (
          <>
            <div
              className={`absolute top-[48%] left-[2%] w-6 h-6 rounded-full bg-white border-2 border-slate-300 shadow-sm pointer-events-none ${
                action === 'dancing' || action === 'trick' ? 'animate-bounce' : 'animate-pulse'
              }`}
            />
            <div
              className={`absolute top-[48%] right-[2%] w-6 h-6 rounded-full bg-white border-2 border-slate-300 shadow-sm pointer-events-none ${
                action === 'dancing' || action === 'trick' ? 'animate-bounce' : 'animate-pulse'
              }`}
            />
          </>
        )}

        {/* 3. Iron Man Glowing Arc Reactor & Thruster Plasma Jets */}
        {id === 'ironman' && (
          <>
            {/* Glowing Chest Arc Reactor Core */}
            <div className="absolute top-[36%] left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 border border-white shadow-[0_0_15px_#00f2fe] animate-pulse pointer-events-none" />

            {/* Repulsor Aiming Palm Light */}
            <div className="absolute top-[46%] left-[16%] w-3 h-3 rounded-full bg-cyan-300 border border-white shadow-[0_0_12px_#00f2fe] animate-pulse pointer-events-none" />

            {/* Dual Rocket Thruster Flames Beneath Boots */}
            <div className="absolute -bottom-3 left-[32%] w-4 h-9 bg-gradient-to-b from-cyan-300 via-blue-500 to-transparent rounded-full blur-[1px] animate-thruster pointer-events-none" />
            <div className="absolute -bottom-3 right-[32%] w-4 h-9 bg-gradient-to-b from-cyan-300 via-blue-500 to-transparent rounded-full blur-[1px] animate-thruster pointer-events-none" />
          </>
        )}

        {/* 4. Spider-Man Web Shooter Wrist Flare */}
        {id === 'spiderman' && (
          <div className="absolute top-[44%] left-[18%] w-3.5 h-3.5 rounded-full bg-cyan-300 border border-white shadow-[0_0_12px_#00f2fe] animate-ping pointer-events-none" />
        )}

        {/* 5. Wonder Woman Lasso of Truth Shimmer */}
        {id === 'wonderwoman' && (
          <div className="absolute top-[48%] right-[14%] w-6 h-12 rounded-full border-2 border-amber-400 shadow-[0_0_10px_#f59e0b] -rotate-12 animate-pulse pointer-events-none" />
        )}
      </div>

      {/* Dynamic Ground Contact Shadow (Reacts to Steps and Flight) */}
      <div
        className={`w-20 sm:w-28 h-3.5 rounded-full bg-black/45 blur-sm mx-auto transition-all duration-300 ${
          action === 'walking'
            ? 'animate-shadow-step'
            : action === 'flying'
            ? 'scale-75 opacity-30 blur-md'
            : 'scale-90 opacity-40'
        }`}
      />
    </div>
  );
};
