import React, { useState, useEffect, useCallback } from 'react';
import {
  MessageCircle,
  Sparkles,
  Gift,
  X,
  ChevronUp,
  Volume2,
} from 'lucide-react';
import { CharacterSVG } from './CharacterSVGs';
import { charactersData } from '../../data/characters';
import { useGame } from '../../context/GameContext';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';

type CharacterKey = 'shinchan' | 'doraemon' | 'ironman' | 'spiderman';

export const MultiverseCompanion: React.FC = () => {
  const { addPoints } = useGame();
  const [activeCharId, setActiveCharId] = useState<CharacterKey>('doraemon');
  const [currentLine, setCurrentLine] = useState<string>('');
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [giftCooldown, setGiftCooldown] = useState(false);

  const character = charactersData[activeCharId];

  // Helper to get random line from array
  const getRandomLine = useCallback((lines: string[]) => {
    return lines[Math.floor(Math.random() * lines.length)];
  }, []);

  // Set initial greeting
  useEffect(() => {
    const greeting = getRandomLine(character.dialogues.welcome);
    setCurrentLine(greeting);
    setIsBubbleOpen(true);
  }, [activeCharId, character, getRandomLine]);

  // Section Observer: Character comments contextually as user scrolls into sections!
  useEffect(() => {
    const handleSectionChange = () => {
      const scrollPos = window.scrollY + 350;
      const projectsEl = document.getElementById('projects');
      const arcadeEl = document.getElementById('arcade');
      const researchEl = document.getElementById('research');

      if (arcadeEl && scrollPos >= arcadeEl.offsetTop && scrollPos < arcadeEl.offsetTop + arcadeEl.offsetHeight) {
        setCurrentLine(getRandomLine(character.dialogues.arcade));
        setIsBubbleOpen(true);
      } else if (projectsEl && scrollPos >= projectsEl.offsetTop && scrollPos < projectsEl.offsetTop + projectsEl.offsetHeight) {
        setCurrentLine(getRandomLine(character.dialogues.projects));
        setIsBubbleOpen(true);
      } else if (researchEl && scrollPos >= researchEl.offsetTop && scrollPos < researchEl.offsetTop + researchEl.offsetHeight) {
        setCurrentLine(getRandomLine(character.dialogues.research));
        setIsBubbleOpen(true);
      }
    };

    let timeout: NodeJS.Timeout;
    const throttledScroll = () => {
      clearTimeout(timeout);
      timeout = setTimeout(handleSectionChange, 200);
    };

    window.addEventListener('scroll', throttledScroll);
    return () => window.removeEventListener('scroll', throttledScroll);
  }, [character, getRandomLine]);

  // Character Click Handler: speaks new line, dances, awards points!
  const handleCharacterClick = (e: React.MouseEvent) => {
    sound.playClick();
    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 200);

    // Pick new random idle or easter egg line
    const pool = [...character.dialogues.idle, ...character.dialogues.easterEggs];
    const nextLine = getRandomLine(pool);
    setCurrentLine(nextLine);
    setIsBubbleOpen(true);

    // Reward points for interacting with companion!
    addPoints(15, e.clientX, e.clientY, `[${character.name.toUpperCase()} INTERACTION +15]`);
  };

  // Gift / Secret Perk Trigger
  const handleClaimGift = (e: React.MouseEvent) => {
    if (giftCooldown) return;
    sound.playSuccess();
    setGiftCooldown(true);

    const giftLine = getRandomLine(character.dialogues.easterEggs);
    setCurrentLine(giftLine);
    setIsBubbleOpen(true);

    addPoints(35, e.clientX, e.clientY, `[${character.name.toUpperCase()} SECRET GIFT +35]`);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x: 0.85, y: 0.8 },
    });

    setTimeout(() => setGiftCooldown(false), 15000); // 15s cooldown
  };

  // Switch Character
  const switchCharacter = (id: CharacterKey) => {
    sound.playClick();
    setActiveCharId(id);
    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 200);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 select-none font-mono">
      {/* Minimized Floating Button */}
      {isMinimized ? (
        <button
          onClick={() => {
            sound.playClick();
            setIsMinimized(false);
            setIsBubbleOpen(true);
          }}
          className="flex items-center gap-2 px-3 py-2 rounded-full bg-dark-900/95 dark:bg-dark-900/95 light:bg-white border-2 border-cyan-400 shadow-glow-cyan text-cyan-400 dark:text-cyan-300 light:text-cyan-700 hover:scale-105 transition-all cursor-pointer backdrop-blur-md"
        >
          <div className="w-8 h-8 flex items-center justify-center">
            <CharacterSVG id={activeCharId} className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold">{character.name}</span>
          <ChevronUp className="w-4 h-4 text-cyan-400" />
        </button>
      ) : (
        /* Full Companion Dock with Speech Bubble & Character */
        <div className="flex flex-col items-end max-w-[320px] sm:max-w-[360px]">
          {/* Dynamic Comic Speech Bubble */}
          {isBubbleOpen && (
            <div className="relative mb-3 p-4 rounded-2xl bg-dark-900/95 dark:bg-dark-900/95 light:bg-white border-2 border-slate-700 dark:border-slate-700 light:border-slate-300 shadow-2xl backdrop-blur-xl transition-all animate-float-slow text-slate-100 dark:text-slate-100 light:text-slate-900">
              {/* Speech Bubble Arrow pointing down */}
              <div className="absolute -bottom-2 right-12 w-4 h-4 bg-dark-900 dark:bg-dark-900 light:bg-white border-r-2 border-b-2 border-slate-700 dark:border-slate-700 light:border-slate-300 transform rotate-45" />

              {/* Header inside speech bubble */}
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full animate-ping"
                    style={{ backgroundColor: character.themeColor }}
                  />
                  <span
                    className="text-[10px] font-extrabold tracking-wider uppercase"
                    style={{ color: character.themeColor }}
                  >
                    {character.name} // {character.badge}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-slate-400">
                  <button
                    onClick={() => {
                      sound.playClick();
                      const lines = [...character.dialogues.welcome, ...character.dialogues.idle];
                      setCurrentLine(getRandomLine(lines));
                    }}
                    title="Speak new line"
                    className="p-1 hover:text-cyan-400 transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setIsBubbleOpen(false)}
                    title="Dismiss bubble"
                    className="p-1 hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Dialogue Text */}
              <p className="text-xs font-sans font-medium text-slate-200 dark:text-slate-200 light:text-slate-800 leading-relaxed">
                &ldquo;{currentLine}&rdquo;
              </p>

              {/* Quick Bubble Action Pills */}
              <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200 text-[10px]">
                <button
                  onClick={handleClaimGift}
                  disabled={giftCooldown}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded font-bold transition-all ${
                    giftCooldown
                      ? 'bg-slate-800 text-slate-500'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 cursor-pointer shadow-sm'
                  }`}
                >
                  <Gift className="w-3 h-3 text-amber-400" />
                  <span>{giftCooldown ? 'RECHARGING...' : 'HERO GIFT (+35)'}</span>
                </button>

                <span className="text-[9px] text-slate-400">
                  Click avatar to chat!
                </span>
              </div>
            </div>
          )}

          {/* Interactive Character Avatar & Selector Dock */}
          <div className="flex items-end gap-2.5">
            {/* Multiverse Character Switcher Pills */}
            <div className="flex flex-col gap-1.5 p-1.5 rounded-2xl bg-dark-900/90 dark:bg-dark-900/90 light:bg-white/90 border border-slate-800 dark:border-slate-800 light:border-slate-300 shadow-xl backdrop-blur-md">
              <button
                onClick={() => switchCharacter('doraemon')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCharId === 'doraemon'
                    ? 'bg-cyan-500/20 border border-cyan-400 shadow-glow-cyan scale-110'
                    : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                }`}
                title="Doraemon (22nd Century Cat Robot)"
              >
                <div className="w-6 h-6 flex items-center justify-center text-xs">
                  🐱
                </div>
              </button>

              <button
                onClick={() => switchCharacter('shinchan')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCharId === 'shinchan'
                    ? 'bg-amber-500/20 border border-amber-400 shadow-sm scale-110'
                    : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                }`}
                title="Shinchan (Action Mask Superfan)"
              >
                <div className="w-6 h-6 flex items-center justify-center text-xs">
                  👦
                </div>
              </button>

              <button
                onClick={() => switchCharacter('ironman')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCharId === 'ironman'
                    ? 'bg-red-500/20 border border-red-400 shadow-sm scale-110'
                    : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                }`}
                title="Iron Man (Tony Stark / Avengers)"
              >
                <div className="w-6 h-6 flex items-center justify-center text-xs">
                  🦾
                </div>
              </button>

              <button
                onClick={() => switchCharacter('spiderman')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCharId === 'spiderman'
                    ? 'bg-blue-500/20 border border-blue-400 shadow-sm scale-110'
                    : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                }`}
                title="Spider-Man (Friendly Neighborhood Web-Slinger)"
              >
                <div className="w-6 h-6 flex items-center justify-center text-xs">
                  🕷️
                </div>
              </button>
            </div>

            {/* Dynamic Moving Character Avatar Body */}
            <div
              onClick={handleCharacterClick}
              className="relative cursor-pointer group transition-all duration-300"
              title={`Click to talk with ${character.name} & earn +15 Points!`}
            >
              {/* Glowing Aura Base */}
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-40 group-hover:opacity-80 transition-opacity"
                style={{ backgroundColor: character.themeColor }}
              />

              {/* Floating and Bobbing Avatar Container */}
              <div className="relative animate-float-slow group-hover:scale-110 transition-transform">
                <CharacterSVG
                  id={activeCharId}
                  className="w-20 h-24 sm:w-24 sm:h-28 drop-shadow-2xl"
                  isPulsing={isPulsing}
                />

                {/* Floating "Chat / Click Me" Badge */}
                <div className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-dark-900 border border-cyan-400 text-[9px] font-bold text-cyan-300 shadow-glow-cyan flex items-center gap-0.5">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>+15</span>
                </div>
              </div>
            </div>

            {/* Minimize Toggle button */}
            <button
              onClick={() => {
                sound.playClick();
                setIsMinimized(true);
              }}
              title="Minimize companion"
              className="p-1 rounded-full bg-dark-900/80 dark:bg-dark-900/80 light:bg-slate-100 border border-slate-700 text-slate-400 hover:text-white transition-colors self-start"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
