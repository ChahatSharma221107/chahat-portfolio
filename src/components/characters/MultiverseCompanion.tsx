import React, { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  Gift,
  X,
  Volume2,
  VolumeX,
  Navigation,
  Anchor,
  Repeat,
} from 'lucide-react';
import { CharacterSVG, CharacterAction } from './CharacterSVGs';
import { charactersData } from '../../data/characters';
import { useGame } from '../../context/GameContext';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';

type CharacterKey = 'doraemon' | 'shinchan' | 'ironman' | 'spiderman';

interface FloatingPoints {
  id: number;
  x: number;
  y: number;
  text: string;
}

export const MultiverseCompanion: React.FC = () => {
  const { addPoints } = useGame();
  const [activeCharId, setActiveCharId] = useState<CharacterKey>('doraemon');
  const [mode, setMode] = useState<'roam' | 'docked'>('docked');
  const [action, setAction] = useState<CharacterAction>('flying');
  const [currentLine, setCurrentLine] = useState<string>('');
  const [sfxTag, setSfxTag] = useState<string>('*SWOOSH*');
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(sound.enabled);
  const [isPulsing, setIsPulsing] = useState(false);
  const [giftCooldown, setGiftCooldown] = useState(false);
  const [floatingPoints, setFloatingPoints] = useState<FloatingPoints[]>([]);

  const character = charactersData[activeCharId];

  // Sound FX tag helper per character
  const getSfxTagForChar = (id: CharacterKey) => {
    switch (id) {
      case 'shinchan':
        return '*WIGGLE WIGGLE*';
      case 'doraemon':
        return '*BAMBOO-COPTER SWOOSH*';
      case 'ironman':
        return '*REPULSOR JET HUM*';
      case 'spiderman':
        return '*THWIP! WEB-SLING*';
    }
  };

  const getRandomLine = useCallback((lines: string[]) => {
    return lines[Math.floor(Math.random() * lines.length)];
  }, []);

  // Update initial line & sound when switching character
  useEffect(() => {
    const greeting = getRandomLine(character.dialogues.welcome);
    setCurrentLine(greeting);
    setSfxTag(getSfxTagForChar(activeCharId));
    setIsBubbleOpen(true);

    if (sound.enabled) {
      sound.playCharacterVoice(activeCharId);
    }

    if (activeCharId === 'shinchan') {
      setAction('walking');
    } else if (activeCharId === 'doraemon') {
      setAction('flying');
    } else if (activeCharId === 'ironman') {
      setAction('flying');
    } else if (activeCharId === 'spiderman') {
      setAction('swinging');
    }
  }, [activeCharId, character, getRandomLine]);

  // Global listener: allow other components (Hero, Arcade Lounge) to summon a character
  useEffect(() => {
    const handleRemoteSwitch = (e: Event) => {
      const customEvent = e as CustomEvent<{ charId: CharacterKey; action?: CharacterAction }>;
      if (customEvent.detail?.charId) {
        setActiveCharId(customEvent.detail.charId);
        setMode('roam');
        setIsBubbleOpen(true);
        if (customEvent.detail.action) {
          setAction(customEvent.detail.action);
        }
      }
    };

    window.addEventListener('summon-multiverse-hero', handleRemoteSwitch);
    return () => window.removeEventListener('summon-multiverse-hero', handleRemoteSwitch);
  }, []);

  // Section Observer: Character speaks contextually as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 400;
      const projectsEl = document.getElementById('projects');
      const arcadeEl = document.getElementById('arcade');
      const researchEl = document.getElementById('research');
      const contactEl = document.getElementById('contact');

      if (arcadeEl && scrollPos >= arcadeEl.offsetTop && scrollPos < arcadeEl.offsetTop + arcadeEl.offsetHeight) {
        setCurrentLine(getRandomLine(character.dialogues.arcade));
        setIsBubbleOpen(true);
      } else if (projectsEl && scrollPos >= projectsEl.offsetTop && scrollPos < projectsEl.offsetTop + projectsEl.offsetHeight) {
        setCurrentLine(getRandomLine(character.dialogues.projects));
        setIsBubbleOpen(true);
      } else if (researchEl && scrollPos >= researchEl.offsetTop && scrollPos < researchEl.offsetTop + researchEl.offsetHeight) {
        setCurrentLine(getRandomLine(character.dialogues.research));
        setIsBubbleOpen(true);
      } else if (contactEl && scrollPos >= contactEl.offsetTop && scrollPos < contactEl.offsetTop + contactEl.offsetHeight) {
        setCurrentLine("Want to team up with Chahat? Send a transmission through the contact console!");
        setIsBubbleOpen(true);
      }
    };

    let timeout: NodeJS.Timeout;
    const throttledScroll = () => {
      clearTimeout(timeout);
      timeout = setTimeout(handleScroll, 300);
    };

    window.addEventListener('scroll', throttledScroll);
    return () => window.removeEventListener('scroll', throttledScroll);
  }, [character, getRandomLine]);

  // Click on avatar to trigger trick, voice, points
  const handleAvatarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    if (sound.enabled) {
      sound.playCharacterVoice(activeCharId);
    }

    setIsPulsing(true);
    setAction('trick');

    const celebratoryQuotes = [
      ...character.dialogues.easterEggs,
      ...character.dialogues.idle,
      `Awesome interaction! +25 Neural Points earned!`,
    ];
    setCurrentLine(getRandomLine(celebratoryQuotes));
    setSfxTag(`*SUPER ACTION +25!*`);
    setIsBubbleOpen(true);

    const newPt: FloatingPoints = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY - 20,
      text: `+25 PTS`,
    };
    setFloatingPoints((prev) => [...prev, newPt]);
    setTimeout(() => {
      setFloatingPoints((prev) => prev.filter((p) => p.id !== newPt.id));
    }, 1000);

    addPoints(25, e.clientX, e.clientY, `[${character.name.toUpperCase()} INTERACTION +25]`);

    confetti({
      particleCount: 35,
      spread: 50,
      origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
    });

    setTimeout(() => {
      setIsPulsing(false);
      if (activeCharId === 'shinchan') setAction(mode === 'roam' ? 'walking' : 'dancing');
      else if (activeCharId === 'spiderman') setAction('swinging');
      else setAction('flying');
    }, 1200);
  };

  // Perform Signature Trick Button
  const handlePerformTrick = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playSuccess();
    if (sound.enabled) {
      sound.playCharacterVoice(activeCharId);
    }

    setAction('trick');

    const trickQuotes = [
      ...character.dialogues.easterEggs,
      `Signature superpower maneuver executed!`,
    ];
    setCurrentLine(getRandomLine(trickQuotes));
    setSfxTag(`*SUPER TRICK!*`);
    setIsBubbleOpen(true);

    addPoints(20, e.clientX, e.clientY, `[${character.name.toUpperCase()} TRICK +20]`);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x: 0.85, y: 0.8 },
    });

    setTimeout(() => {
      if (activeCharId === 'shinchan') setAction(mode === 'roam' ? 'walking' : 'dancing');
      else if (activeCharId === 'spiderman') setAction('swinging');
      else setAction('flying');
    }, 1500);
  };

  // Next Line Button
  const handleNextDialogue = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    if (sound.enabled) {
      sound.playCharacterVoice(activeCharId);
    }

    const allLines = [
      ...character.dialogues.welcome,
      ...character.dialogues.idle,
      ...character.dialogues.projects,
      ...character.dialogues.research,
    ];
    setCurrentLine(getRandomLine(allLines));
    setSfxTag(getSfxTagForChar(activeCharId));
    setIsBubbleOpen(true);
  };

  // Claim Gift Button
  const handleClaimGift = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (giftCooldown) return;
    sound.playSuccess();
    setGiftCooldown(true);

    const giftLine = getRandomLine(character.dialogues.easterEggs);
    setCurrentLine(giftLine);
    setSfxTag('*SPECIAL GIFT UNLOCKED!*');
    setIsBubbleOpen(true);

    addPoints(35, e.clientX, e.clientY, `[${character.name.toUpperCase()} GIFT +35]`);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x: 0.85, y: 0.8 },
    });

    setTimeout(() => setGiftCooldown(false), 15000);
  };

  // Switch Character
  const switchCharacter = (id: CharacterKey) => {
    sound.playClick();
    setActiveCharId(id);
    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 200);
  };

  // Sound toggle
  const toggleSound = () => {
    const nextState = sound.toggle();
    setSoundEnabled(nextState);
  };

  // Get roaming animation class based on active character
  const getRoamClass = () => {
    if (mode !== 'roam') return '';
    switch (activeCharId) {
      case 'doraemon':
        return 'animate-roam-doraemon';
      case 'shinchan':
        return 'animate-roam-shinchan';
      case 'ironman':
        return 'animate-roam-ironman';
      case 'spiderman':
        return 'animate-roam-spiderman';
    }
  };

  return (
    <>
      {/* Floating Click Points Animations */}
      {floatingPoints.map((pt) => (
        <div
          key={pt.id}
          style={{ left: pt.x, top: pt.y }}
          className="fixed z-50 pointer-events-none font-mono text-xs font-black text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)] animate-float-fade"
        >
          {pt.text}
        </div>
      ))}

      {/* Spider-Man Web Rope (when roaming) */}
      {mode === 'roam' && activeCharId === 'spiderman' && (
        <div className="fixed top-0 right-1/4 w-0.5 h-48 bg-slate-200/60 pointer-events-none z-30 animate-pulse" />
      )}

      {/* Main Companion Dock (Anchored at Bottom-Right with Zero-Lag Compositor Roaming) */}
      <div className="fixed bottom-5 right-5 z-40 select-none font-mono">
        <div className="flex flex-col items-end max-w-[320px] sm:max-w-[360px]">
          {/* Dynamic Comic Speech Bubble (Crisp, Stable, Zero Vibrations) */}
          {isBubbleOpen && (
            <div
              className="relative mb-3 p-4 rounded-2xl bg-dark-900/95 dark:bg-dark-900/95 light:bg-white border-2 shadow-2xl backdrop-blur-xl transition-all text-slate-100 dark:text-slate-100 light:text-slate-900"
              style={{ borderColor: character.themeColor }}
            >
              {/* Arrow */}
              <div
                className="absolute -bottom-2 right-12 w-4 h-4 bg-dark-900 dark:bg-dark-900 light:bg-white border-r-2 border-b-2 transform rotate-45"
                style={{ borderColor: character.themeColor }}
              />

              {/* Bubble Header */}
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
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

                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-mono text-cyan-400 font-bold px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
                    {sfxTag}
                  </span>
                  <button
                    onClick={() => setIsBubbleOpen(false)}
                    title="Dismiss bubble"
                    className="p-0.5 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Dialogue Quote */}
              <p className="text-xs font-sans font-medium text-slate-200 dark:text-slate-200 light:text-slate-800 leading-relaxed">
                &ldquo;{currentLine}&rdquo;
              </p>

              {/* Action Buttons in Bubble */}
              <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200 text-[10px]">
                <button
                  onClick={handleNextDialogue}
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Repeat className="w-3 h-3" />
                  <span>NEXT LINE</span>
                </button>

                <button
                  onClick={handlePerformTrick}
                  className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>DO TRICK</span>
                </button>
              </div>
            </div>
          )}

          {/* Active Character Visual Body */}
          {/* If mode is 'roam', apply GPU-accelerated Compositor animation class without JS lag */}
          <div
            onClick={handleAvatarClick}
            className={`relative cursor-pointer group mb-2 select-none ${getRoamClass()}`}
            title={`Click ${character.name} to interact & earn +25 Points!`}
          >
            {/* Crisp Avatar Container with Hover Glow */}
            <div className={`relative ${mode === 'docked' ? 'animate-float-slow' : ''} group-hover:scale-110 transition-transform`}>
              <CharacterSVG
                id={activeCharId}
                className="w-20 h-24 sm:w-24 sm:h-28 drop-shadow-[0_6px_16px_rgba(0,0,0,0.35)]"
                isPulsing={isPulsing}
                action={action}
              />

              {/* Floating +25 Badge */}
              <div className="absolute -top-1.5 -right-1 px-1.5 py-0.5 rounded-full bg-dark-950/95 border border-cyan-400 text-[9px] font-bold text-cyan-300 shadow-glow-cyan flex items-center gap-0.5 pointer-events-none">
                <Sparkles className="w-2.5 h-2.5 text-cyan-300" />
                <span>+25</span>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* COMPACT COMPANION CONTROL DOCK */}
          {/* ============================================================== */}
          <div className="flex items-center gap-2 p-2 rounded-2xl bg-dark-900/95 dark:bg-dark-900/95 light:bg-white/95 border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 shadow-2xl backdrop-blur-xl">
            {/* Character Selector Pills */}
            <div className="flex items-center gap-1 pr-2 border-r border-slate-800 dark:border-slate-800 light:border-slate-200">
              <button
                onClick={() => switchCharacter('doraemon')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCharId === 'doraemon'
                    ? 'bg-cyan-500/20 border border-cyan-400 shadow-glow-cyan scale-110 text-cyan-300'
                    : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                }`}
                title="Doraemon (22nd Century Cat Robot - Take-Copter)"
              >
                <span className="text-base">🐱</span>
              </button>

              <button
                onClick={() => switchCharacter('shinchan')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCharId === 'shinchan'
                    ? 'bg-amber-500/20 border border-amber-400 shadow-sm scale-110 text-amber-300'
                    : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                }`}
                title="Shinchan (Kasukabe Hero - Waddle Walk & Butt Dance)"
              >
                <span className="text-base">👦</span>
              </button>

              <button
                onClick={() => switchCharacter('ironman')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCharId === 'ironman'
                    ? 'bg-red-500/20 border border-red-400 shadow-sm scale-110 text-red-300'
                    : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                }`}
                title="Iron Man (Tony Stark - Supersonic Thruster Flight)"
              >
                <span className="text-base">🦾</span>
              </button>

              <button
                onClick={() => switchCharacter('spiderman')}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCharId === 'spiderman'
                    ? 'bg-blue-500/20 border border-blue-400 shadow-sm scale-110 text-blue-300'
                    : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                }`}
                title="Spider-Man (Peter Parker - Web-Sling Pendulum)"
              >
                <span className="text-base">🕷️</span>
              </button>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-1.5">
              {/* Roam vs Docked Mode Toggle */}
              <button
                onClick={() => {
                  sound.playClick();
                  setMode((prev) => (prev === 'roam' ? 'docked' : 'roam'));
                  setIsBubbleOpen(true);
                }}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                  mode === 'roam'
                    ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                    : 'bg-dark-950 border border-slate-700 text-slate-300 hover:text-white'
                }`}
                title={mode === 'roam' ? 'Dock Companion to Corner' : 'Launch Screen Patrol'}
              >
                {mode === 'roam' ? <Navigation className="w-3.5 h-3.5 animate-spin" /> : <Anchor className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{mode === 'roam' ? 'ROAMING' : 'DOCKED'}</span>
              </button>

              {/* Secret Gift Button */}
              <button
                onClick={handleClaimGift}
                disabled={giftCooldown}
                className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                  giftCooldown
                    ? 'bg-slate-800 text-slate-500'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 cursor-pointer'
                }`}
                title="Claim Hero Secret Gift"
              >
                <Gift className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden md:inline">{giftCooldown ? 'RECHARGING' : '+35'}</span>
              </button>

              {/* Sound Toggle */}
              <button
                onClick={toggleSound}
                className="p-1.5 rounded-xl bg-dark-950 border border-slate-800 hover:border-cyan-400 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                title={soundEnabled ? 'Disable Audio' : 'Enable Audio'}
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
