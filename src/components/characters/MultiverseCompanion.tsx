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
  Radio,
} from 'lucide-react';
import { RealCharacterAvatar, CharacterAction } from './RealCharacterAvatar';
import { charactersData } from '../../data/characters';
import { useGame } from '../../context/GameContext';
import { sound } from '../../utils/sound';
import { characterSpeech, CharacterKey } from '../../utils/characterSpeech';
import confetti from 'canvas-confetti';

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
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [giftCooldown, setGiftCooldown] = useState(false);
  const [floatingPoints, setFloatingPoints] = useState<FloatingPoints[]>([]);

  const character = charactersData[activeCharId] || charactersData['doraemon'];

  // Subscribe to character speaking state for animated vocal waves
  useEffect(() => {
    return characterSpeech.subscribeSpeakingState(setIsSpeaking);
  }, []);

  // Helper to trigger voice speech
  const speakLine = useCallback((charId: CharacterKey, line: string, force = false) => {
    if (!line) return;
    if (force && !sound.enabled) {
      sound.enabled = true;
      setSoundEnabled(true);
    }
    characterSpeech.speak(charId, line, { forceSpeech: force });
  }, []);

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
      case 'batman':
        return '*I AM THE NIGHT*';
      case 'captainamerica':
        return '*SHIELD RICOCHET*';
      case 'wonderwoman':
        return '*LASSO OF TRUTH*';
    }
  };

  const getRandomLine = useCallback((lines: string[]) => {
    return lines[Math.floor(Math.random() * lines.length)];
  }, []);

  // Update initial line & voice when switching character
  useEffect(() => {
    const greeting = getRandomLine(character.dialogues.welcome);
    setCurrentLine(greeting);
    setSfxTag(getSfxTagForChar(activeCharId));
    setIsBubbleOpen(true);

    if (sound.enabled) {
      speakLine(activeCharId, greeting);
    }

    if (activeCharId === 'shinchan') {
      setAction('walking');
    } else if (activeCharId === 'doraemon' || activeCharId === 'ironman') {
      setAction('flying');
    } else if (activeCharId === 'spiderman') {
      setAction('swinging');
    } else {
      setAction('idle');
    }
  }, [activeCharId, character, getRandomLine, speakLine]);

  // Global listener: allow other components (Hero, Arcade Lounge) to summon a character
  useEffect(() => {
    const handleRemoteSwitch = (e: Event) => {
      const customEvent = e as CustomEvent<{ charId: CharacterKey; action?: CharacterAction }>;
      if (customEvent.detail?.charId && charactersData[customEvent.detail.charId]) {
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

      let newLine = '';
      if (arcadeEl && scrollPos >= arcadeEl.offsetTop && scrollPos < arcadeEl.offsetTop + arcadeEl.offsetHeight) {
        newLine = getRandomLine(character.dialogues.arcade);
      } else if (projectsEl && scrollPos >= projectsEl.offsetTop && scrollPos < projectsEl.offsetTop + projectsEl.offsetHeight) {
        newLine = getRandomLine(character.dialogues.projects);
      } else if (researchEl && scrollPos >= researchEl.offsetTop && scrollPos < researchEl.offsetTop + researchEl.offsetHeight) {
        newLine = getRandomLine(character.dialogues.research);
      } else if (contactEl && scrollPos >= contactEl.offsetTop && scrollPos < contactEl.offsetTop + contactEl.offsetHeight) {
        newLine = "Want to collaborate with Chahat? Transmit a message via the terminal below!";
      }

      if (newLine && newLine !== currentLine) {
        setCurrentLine(newLine);
        setIsBubbleOpen(true);
        if (sound.enabled) {
          speakLine(activeCharId, newLine);
        }
      }
    };

    let timeout: NodeJS.Timeout;
    const throttledScroll = () => {
      clearTimeout(timeout);
      timeout = setTimeout(handleScroll, 400);
    };

    window.addEventListener('scroll', throttledScroll);
    return () => window.removeEventListener('scroll', throttledScroll);
  }, [activeCharId, character, currentLine, getRandomLine, speakLine]);

  // Click on avatar to trigger trick, voice, points
  const handleAvatarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();

    setIsPulsing(true);
    setAction('trick');

    const celebratoryQuotes = [
      ...character.dialogues.easterEggs,
      ...character.dialogues.idle,
      `Super interaction! +25 Neural Points awarded!`,
    ];
    const pickedLine = getRandomLine(celebratoryQuotes);
    setCurrentLine(pickedLine);
    setSfxTag(`*SUPER ACTION +25!*`);
    setIsBubbleOpen(true);
    speakLine(activeCharId, pickedLine, true);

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
      else if (activeCharId === 'doraemon' || activeCharId === 'ironman') setAction('flying');
      else setAction('idle');
    }, 1200);
  };

  // Perform Signature Trick Button
  const handlePerformTrick = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playSuccess();

    setAction('trick');

    const trickQuotes = [
      ...character.dialogues.easterEggs,
      `Superpower combat maneuver executed!`,
    ];
    const pickedLine = getRandomLine(trickQuotes);
    setCurrentLine(pickedLine);
    setSfxTag(`*SUPER TRICK!*`);
    setIsBubbleOpen(true);
    speakLine(activeCharId, pickedLine, true);

    addPoints(20, e.clientX, e.clientY, `[${character.name.toUpperCase()} TRICK +20]`);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x: 0.85, y: 0.8 },
    });

    setTimeout(() => {
      if (activeCharId === 'shinchan') setAction(mode === 'roam' ? 'walking' : 'dancing');
      else if (activeCharId === 'spiderman') setAction('swinging');
      else if (activeCharId === 'doraemon' || activeCharId === 'ironman') setAction('flying');
      else setAction('idle');
    }, 1500);
  };

  // Next Line Button
  const handleNextDialogue = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();

    const allLines = [
      ...character.dialogues.welcome,
      ...character.dialogues.idle,
      ...character.dialogues.projects,
      ...character.dialogues.research,
    ];
    const nextLine = getRandomLine(allLines);
    setCurrentLine(nextLine);
    setSfxTag(getSfxTagForChar(activeCharId));
    setIsBubbleOpen(true);
    speakLine(activeCharId, nextLine, true);
  };

  // Manual Speak / Replay Voice Button
  const handleToggleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeaking) {
      characterSpeech.stopSpeaking();
    } else {
      speakLine(activeCharId, currentLine, true);
    }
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
    speakLine(activeCharId, giftLine, true);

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
    characterSpeech.stopSpeaking();
    setActiveCharId(id);
    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 200);
  };

  // Sound toggle
  const toggleSound = () => {
    const nextState = sound.toggle();
    setSoundEnabled(nextState);
    if (nextState) {
      speakLine(activeCharId, currentLine, true);
    } else {
      characterSpeech.stopSpeaking();
    }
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
      case 'batman':
        return 'animate-roam-batman';
      case 'captainamerica':
        return 'animate-roam-captainamerica';
      case 'wonderwoman':
        return 'animate-roam-wonderwoman';
    }
  };

  const characterList: { id: CharacterKey; label: string; icon: string }[] = [
    { id: 'doraemon', label: 'Doraemon', icon: '🐱' },
    { id: 'shinchan', label: 'Shinchan', icon: '👦' },
    { id: 'ironman', label: 'Iron Man', icon: '🦾' },
    { id: 'spiderman', label: 'Spider-Man', icon: '🕷️' },
    { id: 'batman', label: 'Batman', icon: '🦇' },
    { id: 'captainamerica', label: 'Captain America', icon: '🛡️' },
    { id: 'wonderwoman', label: 'Wonder Woman', icon: '⚔️' },
  ];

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

      {/* Main Companion Dock (Anchored with Zero-Lag Compositor Roaming & Realistic High-Res Portals) */}
      <div className="fixed bottom-5 right-5 z-40 select-none font-mono">
        <div className="flex flex-col items-end max-w-[320px] sm:max-w-[380px]">
          {/* Dynamic Comic Speech Bubble (Crisp, Stable, High-Fidelity) */}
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
                  {isSpeaking ? (
                    <span className="text-[9px] font-mono text-cyan-300 font-bold px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 flex items-center gap-1 animate-pulse">
                      <Radio className="w-2.5 h-2.5 text-cyan-400 animate-spin" />
                      <span>SPEAKING</span>
                    </span>
                  ) : (
                    <span className="text-[9px] font-mono text-cyan-400 font-bold px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
                      {sfxTag}
                    </span>
                  )}
                  <button
                    onClick={() => {
                      characterSpeech.stopSpeaking();
                      setIsBubbleOpen(false);
                    }}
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
              <div className="flex items-center justify-between gap-1.5 mt-3 pt-2 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200 text-[10px]">
                <button
                  onClick={handleToggleSpeak}
                  className={`font-bold flex items-center gap-1 cursor-pointer px-2 py-0.5 rounded-md transition-all ${
                    isSpeaking
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse'
                      : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 shadow-glow-cyan'
                  }`}
                  title={isSpeaking ? 'Stop speaking' : 'Hear authentic character voice'}
                >
                  {isSpeaking ? <VolumeX className="w-3 h-3 text-rose-400" /> : <Volume2 className="w-3 h-3 text-cyan-400" />}
                  <span>{isSpeaking ? 'STOP VOICE' : 'SPEAK LINE'}</span>
                </button>

                <button
                  onClick={handleNextDialogue}
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer px-1.5 py-0.5"
                >
                  <Repeat className="w-3 h-3" />
                  <span>NEXT</span>
                </button>

                <button
                  onClick={handlePerformTrick}
                  className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer px-1.5 py-0.5"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>TRICK</span>
                </button>
              </div>
            </div>
          )}

          {/* Realistic High-Resolution Hologram Avatar Body */}
          <div
            onClick={handleAvatarClick}
            className={`relative cursor-pointer group mb-2 select-none ${getRoamClass()}`}
            title={`Click ${character.name} to interact, hear voice & earn +25 Points!`}
          >
            <div className={`relative ${mode === 'docked' ? 'animate-float-slow' : ''} group-hover:scale-110 transition-transform`}>
              <RealCharacterAvatar
                id={activeCharId}
                className="w-24 h-32 sm:w-28 sm:h-36"
                isPulsing={isPulsing}
                action={action}
                isSpeaking={isSpeaking}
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
          <div className="flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl bg-dark-900/95 dark:bg-dark-900/95 light:bg-white/95 border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 shadow-2xl backdrop-blur-xl max-w-full overflow-x-auto">
            {/* 7 Realistic Character Selector Pills */}
            <div className="flex items-center gap-1 pr-1 sm:pr-2 border-b sm:border-b-0 sm:border-r border-slate-800 dark:border-slate-800 light:border-slate-200 pb-1 sm:pb-0 overflow-x-auto">
              {characterList.map((c) => (
                <button
                  key={c.id}
                  onClick={() => switchCharacter(c.id)}
                  className={`p-1.5 rounded-xl transition-all cursor-pointer relative shrink-0 ${
                    activeCharId === c.id
                      ? 'scale-110 shadow-glow-cyan border'
                      : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: activeCharId === c.id ? `${charactersData[c.id].accentBg}` : 'transparent',
                    borderColor: activeCharId === c.id ? `${charactersData[c.id].themeColor}` : 'transparent',
                  }}
                  title={c.label}
                >
                  <span className="text-sm">{c.icon}</span>
                </button>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Roam vs Docked Mode Toggle */}
              <button
                onClick={() => {
                  sound.playClick();
                  setMode((prev) => (prev === 'roam' ? 'docked' : 'roam'));
                  setIsBubbleOpen(true);
                }}
                className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                  mode === 'roam'
                    ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                    : 'bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-700 dark:border-slate-700 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900'
                }`}
                title={mode === 'roam' ? 'Dock Companion to Corner' : 'Launch Screen Patrol'}
              >
                {mode === 'roam' ? <Navigation className="w-3 h-3 animate-spin" /> : <Anchor className="w-3 h-3" />}
                <span>{mode === 'roam' ? 'ROAMING' : 'DOCKED'}</span>
              </button>

              {/* Secret Gift Button */}
              <button
                onClick={handleClaimGift}
                disabled={giftCooldown}
                className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-[10px] font-bold transition-all ${
                  giftCooldown
                    ? 'bg-slate-800 text-slate-500'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 cursor-pointer'
                }`}
                title="Claim Hero Secret Gift"
              >
                <Gift className="w-3 h-3 text-amber-400" />
                <span>{giftCooldown ? 'RECHARGE' : '+35'}</span>
              </button>

              {/* Sound Toggle */}
              <button
                onClick={toggleSound}
                className="p-1.5 rounded-xl bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:border-cyan-400 text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-cyan-400 transition-colors cursor-pointer"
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
