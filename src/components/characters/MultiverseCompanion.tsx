import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  const [mode, setMode] = useState<'roam' | 'docked'>('roam');
  const [action, setAction] = useState<CharacterAction>('flying');
  const [currentLine, setCurrentLine] = useState<string>('');
  const [sfxTag, setSfxTag] = useState<string>('*SWOOSH*');
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(sound.enabled);
  const [isPulsing, setIsPulsing] = useState(false);
  const [giftCooldown, setGiftCooldown] = useState(false);
  const [floatingPoints, setFloatingPoints] = useState<FloatingPoints[]>([]);

  // Smooth Viewport Screen Coordinates
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 120, y: 220 });
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  // Spiderman web anchor
  const [webAnchorX, setWebAnchorX] = useState<number>(200);

  const character = charactersData[activeCharId];
  const animFrameRef = useRef<number | null>(null);
  const stateRef = useRef({
    x: 120,
    y: 220,
    vx: 1.2,
    vy: 0,
    time: 0,
    swingAngle: 0,
    targetX: 120,
    targetY: 220,
    pauseTimer: 0,
    isTrickActive: false,
  });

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

    // Set initial action according to character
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
      timeout = setTimeout(handleScroll, 250);
    };

    window.addEventListener('scroll', throttledScroll);
    return () => window.removeEventListener('scroll', throttledScroll);
  }, [character, getRandomLine]);

  // Screen Patrol / Roam Physics Loop
  useEffect(() => {
    if (mode !== 'roam') {
      return;
    }

    let isMounted = true;

    const updatePhysics = () => {
      if (!isMounted) return;

      const state = stateRef.current;
      const screenW = window.innerWidth;
      const screenH = window.innerHeight;

      state.time += 0.025;

      // Handle momentary pause (e.g. while dancing or showing a trick)
      if (state.pauseTimer > 0) {
        state.pauseTimer -= 1;
        animFrameRef.current = requestAnimationFrame(updatePhysics);
        return;
      }

      if (activeCharId === 'shinchan') {
        // Shinchan waddles along the bottom edge of the screen
        const bottomY = Math.max(100, screenH - 145);
        state.y = bottomY;

        state.x += state.vx * 1.6;

        if (state.x > screenW - 130) {
          state.x = screenW - 130;
          state.vx = -Math.abs(state.vx);
          setDirection('left');
          // Pause to dance!
          state.pauseTimer = 100;
          setAction('dancing');
          setCurrentLine(getRandomLine(character.dialogues.idle));
          setSfxTag('*WIGGLE WIGGLE*');
          setTimeout(() => {
            if (isMounted && !state.isTrickActive) setAction('walking');
          }, 2400);
        } else if (state.x < 30) {
          state.x = 30;
          state.vx = Math.abs(state.vx);
          setDirection('right');
          state.pauseTimer = 100;
          setAction('dancing');
          setCurrentLine("Ohohoho! Look at my Kasukabe moves!");
          setSfxTag('*BURI BURI!*');
          setTimeout(() => {
            if (isMounted && !state.isTrickActive) setAction('walking');
          }, 2400);
        }
      } else if (activeCharId === 'doraemon') {
        // Doraemon flies across in sinusoidal waves with his Take-Copter
        state.x += state.vx * 1.5;
        const baseY = screenH * 0.38;
        state.y = baseY + Math.sin(state.time * 2.2) * 65;

        if (state.x > screenW - 140) {
          state.x = screenW - 140;
          state.vx = -Math.abs(state.vx);
          setDirection('left');
          state.pauseTimer = 80;
          setAction('trick');
          setCurrentLine("Bamboo-Copter cruising at maximum efficiency!");
          setSfxTag('*SWOOSH!*');
          setTimeout(() => {
            if (isMounted && !state.isTrickActive) setAction('flying');
          }, 2000);
        } else if (state.x < 40) {
          state.x = 40;
          state.vx = Math.abs(state.vx);
          setDirection('right');
          state.pauseTimer = 80;
          setAction('trick');
          setCurrentLine("Anywhere Door coordinates aligned!");
          setSfxTag('*TADAAA!*');
          setTimeout(() => {
            if (isMounted && !state.isTrickActive) setAction('flying');
          }, 2000);
        }
      } else if (activeCharId === 'ironman') {
        // Iron Man glides diagonally with thrusters
        state.x += state.vx * 2.1;
        state.y = screenH * 0.32 + Math.sin(state.time * 1.8) * 45;

        if (state.x > screenW - 140) {
          state.x = screenW - 140;
          state.vx = -Math.abs(state.vx);
          setDirection('left');
          state.pauseTimer = 90;
          setAction('trick');
          setCurrentLine("J.A.R.V.I.S., scan completed. Mark VII telemetry synchronized.");
          setSfxTag('*REPULSOR HUM*');
          setTimeout(() => {
            if (isMounted && !state.isTrickActive) setAction('flying');
          }, 2000);
        } else if (state.x < 40) {
          state.x = 40;
          state.vx = Math.abs(state.vx);
          setDirection('right');
          state.pauseTimer = 90;
          setAction('trick');
          setCurrentLine("Overclocking repulsors. Let's see what else Chahat built.");
          setSfxTag('*THRUSTER BURST*');
          setTimeout(() => {
            if (isMounted && !state.isTrickActive) setAction('flying');
          }, 2000);
        }
      } else if (activeCharId === 'spiderman') {
        // Spider-Man swings like a pendulum from a top ceiling web
        state.swingAngle += 0.045;
        const currentAnchor = (screenW * 0.45) + Math.sin(state.time * 0.4) * (screenW * 0.35);
        setWebAnchorX(currentAnchor);

        const ropeLen = screenH * 0.38;
        state.x = currentAnchor + Math.sin(state.swingAngle) * (ropeLen * 0.7);
        state.y = Math.max(90, Math.cos(state.swingAngle * 2) * 50 + ropeLen);

        if (Math.sin(state.swingAngle) > 0.95 && direction !== 'right') {
          setDirection('right');
        } else if (Math.sin(state.swingAngle) < -0.95 && direction !== 'left') {
          setDirection('left');
        }

        // Periodic web shoot trigger
        if (Math.floor(state.time * 10) % 180 === 0 && state.pauseTimer === 0) {
          state.pauseTimer = 70;
          setAction('trick');
          setCurrentLine("*THWIP!* Web shooter recalibrated! Peter Parker on patrol!");
          setSfxTag('*THWIP THWIP!*');
          setTimeout(() => {
            if (isMounted && !state.isTrickActive) setAction('swinging');
          }, 1800);
        }
      }

      setPos({ x: Math.round(state.x), y: Math.round(state.y) });
      animFrameRef.current = requestAnimationFrame(updatePhysics);
    };

    animFrameRef.current = requestAnimationFrame(updatePhysics);

    return () => {
      isMounted = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [mode, activeCharId, character, direction, getRandomLine]);

  // Click on moving character to "catch" and earn points + trick
  const handleCatchCharacter = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    if (sound.enabled) {
      sound.playCharacterVoice(activeCharId);
    }

    setIsPulsing(true);
    setAction('trick');
    stateRef.current.isTrickActive = true;
    stateRef.current.pauseTimer = 110;

    // Pick celebratory dialogue
    const celebratoryQuotes = [
      ...character.dialogues.easterEggs,
      ...character.dialogues.idle,
      `You caught me! +25 Neural Points earned!`,
    ];
    setCurrentLine(getRandomLine(celebratoryQuotes));
    setSfxTag(`*NICE CATCH +25!*`);
    setIsBubbleOpen(true);

    // Floating Points Indicator
    const newPt: FloatingPoints = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY - 20,
      text: `+25 PTS`,
    };
    setFloatingPoints((prev) => [...prev, newPt]);
    setTimeout(() => {
      setFloatingPoints((prev) => prev.filter((p) => p.id !== newPt.id));
    }, 1200);

    // Add Points to Game Context
    addPoints(25, e.clientX, e.clientY, `[${character.name.toUpperCase()} CATCH BONUS +25]`);

    // Confetti
    confetti({
      particleCount: 40,
      spread: 55,
      origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
    });

    setTimeout(() => {
      setIsPulsing(false);
      stateRef.current.isTrickActive = false;
      if (activeCharId === 'shinchan') setAction('walking');
      else if (activeCharId === 'spiderman') setAction('swinging');
      else setAction('flying');
    }, 1800);
  };

  // Perform Signature Trick Button
  const handlePerformTrick = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playSuccess();
    if (sound.enabled) {
      sound.playCharacterVoice(activeCharId);
    }

    setAction('trick');
    stateRef.current.isTrickActive = true;
    stateRef.current.pauseTimer = 120;

    const trickQuotes = [
      ...character.dialogues.easterEggs,
      `Super trick maneuver activated!`,
    ];
    setCurrentLine(getRandomLine(trickQuotes));
    setSfxTag(`*SUPER TRICK!*`);
    setIsBubbleOpen(true);

    addPoints(20, e.clientX, e.clientY, `[${character.name.toUpperCase()} TRICK +20]`);

    confetti({
      particleCount: 45,
      spread: 70,
      origin: {
        x: mode === 'roam' ? pos.x / window.innerWidth : 0.85,
        y: mode === 'roam' ? pos.y / window.innerHeight : 0.8,
      },
    });

    setTimeout(() => {
      stateRef.current.isTrickActive = false;
      if (activeCharId === 'shinchan') setAction(mode === 'roam' ? 'walking' : 'idle');
      else if (activeCharId === 'spiderman') setAction(mode === 'roam' ? 'swinging' : 'idle');
      else setAction(mode === 'roam' ? 'flying' : 'idle');
    }, 2000);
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
      origin: {
        x: mode === 'roam' ? pos.x / window.innerWidth : 0.85,
        y: mode === 'roam' ? pos.y / window.innerHeight : 0.8,
      },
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

      {/* Spider-Man Web Rope (only in roam mode when spiderman is active) */}
      {mode === 'roam' && activeCharId === 'spiderman' && (
        <svg
          className="fixed inset-0 pointer-events-none z-30 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1={webAnchorX}
            y1={0}
            x2={pos.x + 40}
            y2={pos.y + 20}
            stroke="#ffffff"
            strokeWidth="2"
            strokeDasharray="4 3"
            opacity="0.85"
            className="filter drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]"
          />
          <circle cx={webAnchorX} cy={4} r="4" fill="#00f2fe" />
        </svg>
      )}

      {/* ============================================================== */}
      {/* ROAM MODE: CHARACTER MOVING DYNAMICALLY ACROSS THE SCREEN */}
      {/* ============================================================== */}
      {mode === 'roam' && (
        <div
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            transition: 'transform 0.08s linear',
          }}
          className="fixed top-0 left-0 z-40 select-none pointer-events-auto"
        >
          {/* Dynamic Comic Speech Bubble Following Moving Character */}
          {isBubbleOpen && (
            <div
              className={`absolute bottom-full mb-3 w-64 sm:w-72 p-3.5 rounded-2xl bg-dark-900/95 dark:bg-dark-900/95 light:bg-white border-2 shadow-2xl backdrop-blur-xl transition-all text-slate-100 dark:text-slate-100 light:text-slate-900 animate-comic-bounce ${
                direction === 'left' ? '-left-12' : '-left-12 sm:left-0'
              }`}
              style={{ borderColor: character.themeColor }}
            >
              {/* Bubble Arrow */}
              <div
                className="absolute -bottom-2 left-10 w-3.5 h-3.5 bg-dark-900 dark:bg-dark-900 light:bg-white border-r-2 border-b-2 transform rotate-45"
                style={{ borderColor: character.themeColor }}
              />

              {/* Bubble Header */}
              <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full animate-ping"
                    style={{ backgroundColor: character.themeColor }}
                  />
                  <span
                    className="text-[10px] font-mono font-extrabold tracking-wider uppercase"
                    style={{ color: character.themeColor }}
                  >
                    {character.name} // {character.badge}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-slate-400">
                  <span className="text-[9px] font-mono text-cyan-400 font-bold px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
                    {sfxTag}
                  </span>
                  <button
                    onClick={() => setIsBubbleOpen(false)}
                    title="Dismiss bubble"
                    className="p-0.5 hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Spoken Quote */}
              <p className="text-xs font-sans font-medium text-slate-200 dark:text-slate-200 light:text-slate-800 leading-relaxed">
                &ldquo;{currentLine}&rdquo;
              </p>

              {/* Action Bar inside speech bubble */}
              <div className="mt-2.5 pt-1.5 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200 flex items-center justify-between text-[10px] font-mono">
                <button
                  onClick={handleNextDialogue}
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Repeat className="w-3 h-3" />
                  <span>NEXT LINE</span>
                </button>

                <span className="text-[9px] text-amber-400 animate-pulse">
                  Click avatar for +25 PTS!
                </span>
              </div>
            </div>
          )}

          {/* Clickable Moving Character Avatar Body */}
          <div
            onClick={handleCatchCharacter}
            className={`relative cursor-pointer group transition-transform duration-200 ${
              direction === 'left' ? '-scale-x-100' : 'scale-x-100'
            }`}
            title={`Click ${character.name} to catch & earn +25 Points!`}
          >
            {/* Glowing Aura Base */}
            <div
              className="absolute inset-0 rounded-full blur-xl opacity-50 group-hover:opacity-90 transition-opacity"
              style={{ backgroundColor: character.themeColor }}
            />

            {/* Jet / Wind Streamers */}
            {activeCharId === 'ironman' && (
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-cyan-400/30 blur-md animate-ping pointer-events-none" />
            )}

            {/* Character SVG with Action */}
            <div className="relative">
              <CharacterSVG
                id={activeCharId}
                className="w-20 h-24 sm:w-24 sm:h-28 drop-shadow-2xl hover:scale-110 transition-transform"
                isPulsing={isPulsing}
                action={action}
              />

              {/* Catch Me Badge floating over avatar */}
              <div
                className={`absolute -top-2 ${
                  direction === 'left' ? '-scale-x-100 right-0' : 'left-0'
                } px-2 py-0.5 rounded-full bg-dark-950/90 border border-amber-400 text-[9px] font-mono font-bold text-amber-300 shadow-glow-cyan flex items-center gap-1`}
              >
                <Sparkles className="w-2.5 h-2.5 text-amber-400 animate-spin" />
                <span>+25 PTS</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* DOCKED HUD CONTROLLER (BOTTOM CORNER DOCK OR FLOATING CONTROL) */}
      {/* ============================================================== */}
      <div className="fixed bottom-5 right-5 z-40 select-none font-mono">
        {/* If Docked Mode: Render the docked character right here! */}
        {mode === 'docked' && (
          <div className="flex flex-col items-end max-w-[320px] sm:max-w-[360px] mb-3">
            {/* Docked Speech Bubble */}
            {isBubbleOpen && (
              <div
                className="relative mb-3 p-4 rounded-2xl bg-dark-900/95 dark:bg-dark-900/95 light:bg-white border-2 shadow-2xl backdrop-blur-xl transition-all text-slate-100 dark:text-slate-100 light:text-slate-900"
                style={{ borderColor: character.themeColor }}
              >
                <div
                  className="absolute -bottom-2 right-12 w-4 h-4 bg-dark-900 dark:bg-dark-900 light:bg-white border-r-2 border-b-2 transform rotate-45"
                  style={{ borderColor: character.themeColor }}
                />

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

                  <span className="text-[9px] font-mono text-cyan-400 font-bold px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
                    {sfxTag}
                  </span>
                </div>

                <p className="text-xs font-sans font-medium text-slate-200 dark:text-slate-200 light:text-slate-800 leading-relaxed">
                  &ldquo;{currentLine}&rdquo;
                </p>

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

            {/* Docked Character Visual Avatar */}
            <div
              onClick={handleCatchCharacter}
              className="relative cursor-pointer group transition-all duration-300 mb-2"
              title={`Click ${character.name} for points!`}
            >
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-40 group-hover:opacity-80 transition-opacity"
                style={{ backgroundColor: character.themeColor }}
              />
              <div className="relative animate-float-slow group-hover:scale-110 transition-transform">
                <CharacterSVG
                  id={activeCharId}
                  className="w-20 h-24 sm:w-24 sm:h-28 drop-shadow-2xl"
                  isPulsing={isPulsing}
                  action={action}
                />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* COMPANION CONTROL CONSOLE (HERO SELECTION & ROAM TOGGLES) */}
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
              title="Doraemon (22nd Century Cat Robot - Flies with Take-Copter)"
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
              title="Shinchan (Kasukabe Hero - Waddle Walks & Butt Dance)"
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
              title="Iron Man (Tony Stark - Supersonic Thruster Jet Flight)"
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
              title="Spider-Man (Peter Parker - Ceiling Web Pendulum Swing)"
            >
              <span className="text-base">🕷️</span>
            </button>
          </div>

          {/* Quick Interactive Actions */}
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
              title={mode === 'roam' ? 'Switch to Docked in Corner' : 'Launch Roam Across Screen'}
            >
              {mode === 'roam' ? <Navigation className="w-3.5 h-3.5 animate-spin" /> : <Anchor className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{mode === 'roam' ? 'ROAMING' : 'DOCKED'}</span>
            </button>

            {/* Trick Trigger Button */}
            <button
              onClick={handlePerformTrick}
              className="flex items-center gap-1 px-2 py-1.5 rounded-xl bg-violet-600/20 text-violet-300 border border-violet-500/40 hover:bg-violet-600/30 text-[11px] font-bold transition-all cursor-pointer"
              title="Perform Signature Character Trick"
            >
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span className="hidden md:inline">TRICK</span>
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
              title={soundEnabled ? 'Disable Character Audio' : 'Enable Character Audio'}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};