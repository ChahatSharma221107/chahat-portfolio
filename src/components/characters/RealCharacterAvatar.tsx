import React from 'react';
import { charactersData } from '../../data/characters';

export type CharacterAction = 'idle' | 'walking' | 'dancing' | 'flying' | 'swinging' | 'trick';

interface RealCharacterAvatarProps {
  id: 'shinchan' | 'doraemon' | 'ironman' | 'spiderman' | 'batman' | 'captainamerica' | 'wonderwoman';
  className?: string;
  isPulsing?: boolean;
  action?: CharacterAction;
}

export const RealCharacterAvatar: React.FC<RealCharacterAvatarProps> = ({
  id,
  className = 'w-24 h-24 sm:w-28 sm:h-28',
  isPulsing = false,
  action = 'idle',
}) => {
  const char = charactersData[id] || charactersData['doraemon'];

  return (
    <div
      className={`relative select-none transition-transform duration-300 ${
        isPulsing ? 'scale-110' : ''
      } ${action === 'trick' ? 'animate-trick-spin' : ''}`}
    >
      {/* Outer Holographic Glow Halo */}
      <div
        className="absolute -inset-1.5 rounded-full blur-md opacity-70 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle, ${char.themeColor}90 0%, transparent 70%)`,
        }}
      />

      {/* Cybernetic Hologram Ring Container */}
      <div
        className={`relative ${className} rounded-full p-1 shadow-2xl transition-all duration-300 overflow-hidden flex items-center justify-center`}
        style={{
          background: `linear-gradient(135deg, ${char.themeColor}, #020617, ${char.themeColor}80)`,
          border: `2px solid ${char.themeColor}`,
          boxShadow: `0 0 20px ${char.themeColor}60, inset 0 0 10px ${char.themeColor}40`,
        }}
      >
        {/* Real High-Resolution Wallpaper Photo */}
        <div className="w-full h-full rounded-full overflow-hidden relative bg-dark-950">
          <img
            src={char.image}
            alt={char.name}
            className={`w-full h-full object-cover object-center transition-transform duration-500 hover:scale-115 ${
              action === 'dancing'
                ? 'animate-shinchan-wiggle'
                : action === 'walking'
                ? 'scale-105'
                : ''
            }`}
            loading="eager"
            draggable={false}
          />

          {/* Hologram Scanline Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent pointer-events-none opacity-40 mix-blend-overlay" />

          {/* Radial Edge Vignette for Cinematic Feel */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_12px_rgba(0,0,0,0.6)] pointer-events-none" />
        </div>

        {/* Top Arc Power Node */}
        <div
          className="absolute top-0.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-white animate-pulse"
          style={{ backgroundColor: char.themeColor, boxShadow: `0 0 6px ${char.themeColor}` }}
        />
      </div>
    </div>
  );
};
