import React, { useState } from 'react';
import {
  Gamepad2,
  Zap,
  Award,
  Lock,
  Unlock,
  Sparkles,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  Gift,
  MessageSquare,
  Navigation,
  Volume2,
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { projects } from '../data/projects';
import { charactersData } from '../data/characters';
import { RealCharacterAvatar, CharacterAction } from './characters/RealCharacterAvatar';
import { sound } from '../utils/sound';
import { characterSpeech } from '../utils/characterSpeech';
import confetti from 'canvas-confetti';

interface ArcadeStationProps {
  onOpenProject: (projectId: string) => void;
}

type HeroKey = 'shinchan' | 'doraemon' | 'ironman' | 'spiderman' | 'batman' | 'captainamerica' | 'wonderwoman';

export const ArcadeStation: React.FC<ArcadeStationProps> = ({ onOpenProject }) => {
  const {
    points,
    level,
    rankTitle,
    nextLevelPoints,
    levelProgress,
    totalClicks,
    comboMultiplier,
    unlockedItems,
    unlockItem,
    addPoints,
    claimDailyBonus,
    hasClaimedDaily,
  } = useGame();

  const [cheatInput, setCheatInput] = useState('');
  const [cheatFeedback, setCheatFeedback] = useState<string | null>(null);
  const [corePulsing, setCorePulsing] = useState(false);
  const [heroChatQuote, setHeroChatQuote] = useState<{ name: string; quote: string; charKey?: HeroKey; tag?: string } | null>(null);
  const [cardActions, setCardActions] = useState<Record<string, CharacterAction>>({
    shinchan: 'dancing',
    doraemon: 'flying',
    ironman: 'flying',
    spiderman: 'swinging',
    batman: 'idle',
    captainamerica: 'idle',
    wonderwoman: 'idle',
  });

  const handleCoreClick = (e: React.MouseEvent<HTMLDivElement>) => {
    sound.playClick();
    setCorePulsing(true);
    setTimeout(() => setCorePulsing(false), 150);

    const bonus = 15 * comboMultiplier;
    addPoints(bonus, e.clientX, e.clientY, `[CORE CHARGE x${comboMultiplier}!]`);
  };

  const handleCheatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = cheatInput.trim().toUpperCase();

    if (clean === 'CHAHAT2029' || clean === 'S20250010044') {
      sound.playSuccess();
      addPoints(150);
      setCheatFeedback('✓ DECRYPTED ROLL S20250010044: +150 NEURAL CREDITS GRANTED!');
      confetti({ particleCount: 60, spread: 60 });
    } else if (clean === 'DORAEMON' || clean === 'DORAYAKI' || clean === 'POCKET') {
      sound.playSuccess();
      addPoints(120);
      setCheatFeedback('✓ 22ND CENTURY POCKET OPENED: +120 FUTURE TECH CREDITS!');
      confetti({ particleCount: 70, spread: 60 });
    } else if (clean === 'SHINCHAN' || clean === 'CHOCOBI' || clean === 'ACTIONMASK') {
      sound.playSuccess();
      addPoints(120);
      setCheatFeedback('✓ ACTION BEAM ACTIVATED: +120 CHOCOBI POINTS!');
      confetti({ particleCount: 70, spread: 60 });
    } else if (clean === 'IRONMAN' || clean === 'JARVIS' || clean === 'STARK') {
      sound.playSuccess();
      addPoints(120);
      setCheatFeedback('✓ STARK INDUSTRIES ARCHIVE ACCESSED: +120 ARC REACTOR CREDITS!');
      confetti({ particleCount: 70, spread: 60 });
    } else if (clean === 'SPIDERMAN' || clean === 'PETER' || clean === 'THWIP') {
      sound.playSuccess();
      addPoints(120);
      setCheatFeedback('✓ SPIDER-SENSE TINGLING: +120 WEB SLINGER POINTS!');
      confetti({ particleCount: 70, spread: 60 });
    } else if (clean === 'BATMAN' || clean === 'GOTHAM' || clean === 'WAYNE') {
      sound.playSuccess();
      addPoints(120);
      setCheatFeedback('✓ BAT-SIGNAL ILLUMINATED: +120 WAYNE ENTERPRISES CREDITS!');
      confetti({ particleCount: 70, spread: 60 });
    } else if (clean === 'CAPTAINAMERICA' || clean === 'CAP' || clean === 'STEVE') {
      sound.playSuccess();
      addPoints(120);
      setCheatFeedback('✓ VIBRANIUM SHIELD READY: +120 AVENGERS SUPER-SOLDIER POINTS!');
      confetti({ particleCount: 70, spread: 60 });
    } else if (clean === 'WONDERWOMAN' || clean === 'DIANA' || clean === 'THEMYSCIRA') {
      sound.playSuccess();
      addPoints(120);
      setCheatFeedback('✓ LASSO OF TRUTH EMPOWERED: +120 AMAZONIAN CREDITS!');
      confetti({ particleCount: 70, spread: 60 });
    } else if (clean === 'OVERCLOCK') {
      sound.playSuccess();
      addPoints(100);
      setCheatFeedback('✓ CORE OVERCLOCK INITIATED: +100 CREDITS!');
    } else if (clean === 'IIITS' || clean === 'SRICITY') {
      sound.playSuccess();
      addPoints(100);
      setCheatFeedback('✓ CAMPUS COMMENDATION: +100 CREDITS!');
    } else if (clean === 'MATRIX') {
      sound.playSuccess();
      addPoints(200);
      setCheatFeedback('✓ MATRIX BREACH DETECTED: +200 CREDITS!');
      confetti({ particleCount: 90, spread: 80 });
    } else {
      sound.playClick();
      setCheatFeedback('✗ INVALID CODE. Try "DORAEMON", "BATMAN", "IRONMAN", "SPIDERMAN", "CAPTAINAMERICA", "WONDERWOMAN", or "CHAHAT2029"');
    }

    setCheatInput('');
    setTimeout(() => setCheatFeedback(null), 4500);
  };

  const handleHeroLoungeInteract = (id: HeroKey, e: React.MouseEvent) => {
    sound.playSuccess();

    // Trigger trick action on this card
    setCardActions((prev) => ({ ...prev, [id]: 'trick' }));
    setTimeout(() => {
      setCardActions((prev) => ({
        ...prev,
        [id]: id === 'shinchan' ? 'dancing' : id === 'spiderman' ? 'swinging' : id === 'doraemon' || id === 'ironman' ? 'flying' : 'idle',
      }));
    }, 1500);

    const hero = charactersData[id] || charactersData['doraemon'];
    const quotes = [...hero.dialogues.welcome, ...hero.dialogues.idle, ...hero.dialogues.easterEggs];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setHeroChatQuote({ name: hero.name, quote: randomQuote, charKey: id });
    characterSpeech.speak(id, randomQuote, { forceSpeech: sound.enabled });

    addPoints(25, e.clientX, e.clientY, `[${hero.name.toUpperCase()} LOUNGE +25]`);

    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 },
    });
  };

  const handleSummonToRoam = (id: HeroKey, e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playSuccess();

    window.dispatchEvent(
      new CustomEvent('summon-multiverse-hero', {
        detail: {
          charId: id,
          action: id === 'shinchan' ? 'walking' : id === 'spiderman' ? 'swinging' : id === 'doraemon' || id === 'ironman' ? 'flying' : 'idle',
        },
      })
    );

    const hero = charactersData[id] || charactersData['doraemon'];
    const summonQuote = `Deployed to screen! Watch me roam across the viewport!`;
    setHeroChatQuote({
      name: hero.name,
      quote: summonQuote,
      charKey: id,
    });
    characterSpeech.speak(id, summonQuote, { forceSpeech: sound.enabled });

    addPoints(15, e.clientX, e.clientY, `[${hero.name.toUpperCase()} ROAM SUMMON +15]`);

    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.8 },
    });
  };

  return (
    <section id="arcade" className="py-20 relative bg-dark-950/90 dark:bg-dark-950/95 light:bg-slate-50 border-t border-slate-800/80 dark:border-slate-900 light:border-slate-200 overflow-hidden transition-colors">
      <div className="absolute inset-0 tech-grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-xs font-semibold tracking-widest text-cyan-500 dark:text-cyan-400 light:text-cyan-600 uppercase mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              GAMIFICATION TERMINAL // NEURAL CREDITS
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              POINTS & ENERGY CORE
            </h2>
          </div>

          <div className="font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
            CLICK ANYWHERE TO FARM CREDITS // UNLOCK CLASSIFIED ARCHIVES
          </div>
        </div>

        {/* Top Player Status Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          {/* Points Counter */}
          <div className="p-5 rounded-2xl bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-cyan-500/30 dark:border-cyan-500/30 light:border-slate-200 shadow-glow-cyan relative overflow-hidden">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 mb-1">
              <span>SYSTEM CREDITS</span>
              <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
            <div className="text-3xl sm:text-4xl font-heading font-black text-cyan-400 dark:text-cyan-400 light:text-cyan-600 tracking-tight">
              {points.toLocaleString()} <span className="text-xs font-mono text-slate-400">PTS</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400 mt-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Earn 5-25 PTS every time you click</span>
            </div>
          </div>

          {/* Level & Rank */}
          <div className="p-5 rounded-2xl bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 shadow-md">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 mb-1">
              <span>PLAYER LEVEL</span>
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-xl sm:text-2xl font-heading font-bold text-white dark:text-white light:text-slate-900 tracking-tight">
              LVL {level} // {rankTitle}
            </div>
            <div className="w-full bg-dark-950 dark:bg-dark-950 light:bg-slate-100 h-2 rounded-full overflow-hidden mt-3 border border-slate-800 dark:border-slate-800 light:border-slate-300">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-300"
                style={{ width: `${Math.min(100, levelProgress)}%` }}
              />
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-1.5 text-right">
              {points} / {nextLevelPoints} PTS to next tier
            </div>
          </div>

          {/* Combo Multiplier */}
          <div className="p-5 rounded-2xl bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 shadow-md">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 mb-1">
              <span>ACTIVE COMBO</span>
              <Sparkles className="w-4 h-4 text-violet-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-heading font-bold text-amber-400 dark:text-amber-400 light:text-amber-600">
              x{comboMultiplier} MULTIPLIER
            </div>
            <p className="text-[11px] font-mono text-slate-400 mt-2">
              Spam click rapidly to ramp up to 5x multipliers!
            </p>
          </div>

          {/* Total Screen Clicks */}
          <div className="p-5 rounded-2xl bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 mb-1">
                <span>INTERACTIONS</span>
                <Gamepad2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-white dark:text-white light:text-slate-900">
                {totalClicks.toLocaleString()} <span className="text-xs font-mono text-slate-400">CLICKS</span>
              </div>
            </div>

            <button
              onClick={claimDailyBonus}
              disabled={hasClaimedDaily}
              className={`mt-2 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-mono transition-all ${
                hasClaimedDaily
                  ? 'bg-slate-800 light:bg-slate-200 text-slate-500 cursor-not-allowed border border-slate-700 light:border-slate-300'
                  : 'bg-emerald-500/20 text-emerald-300 light:text-emerald-700 border border-emerald-500/40 hover:bg-emerald-500/30 font-semibold cursor-pointer shadow-sm'
              }`}
            >
              <Gift className="w-3.5 h-3.5" />
              {hasClaimedDaily ? 'CACHE CLAIMED' : 'CLAIM +100 PTS'}
            </button>
          </div>
        </div>

        {/* Central Reactor Interactive Station & Cheat Console Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          {/* Left: The Quantum Reactor Clicker Orb */}
          <div className="lg:col-span-6 bg-dark-900/80 dark:bg-dark-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-xl relative overflow-hidden">
            <div className="text-xs font-mono text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-bold uppercase tracking-wider mb-2">
              QUANTUM OVERCLOCK CORE
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-500 mb-6 max-w-sm">
              Tap or spam click the reactor core below to rapidly charge your system credits!
            </p>

            {/* Glowing Interactive Core Orb */}
            <div
              onClick={handleCoreClick}
              className={`relative w-40 h-40 sm:w-48 sm:h-48 rounded-full flex items-center justify-center cursor-pointer select-none transition-all duration-150 group ${
                corePulsing ? 'scale-90 brightness-150' : 'hover:scale-105'
              }`}
            >
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400/40 animate-ping opacity-30 pointer-events-none" />
              <div className="absolute inset-2 rounded-full border border-violet-500/50 animate-spin opacity-50 pointer-events-none" />
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-violet-600 opacity-80 blur-md group-hover:opacity-100 transition-opacity" />

              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-dark-950 border-2 border-cyan-300 flex flex-col items-center justify-center text-white shadow-glow-cyan">
                <Zap className="w-8 h-8 text-cyan-300 animate-pulse mb-1" />
                <span className="font-mono text-xs font-extrabold text-cyan-200">
                  OVERCLOCK
                </span>
                <span className="text-[9px] font-mono text-amber-400 font-bold">
                  +{15 * comboMultiplier} PTS
                </span>
              </div>
            </div>

            <div className="mt-6 font-mono text-xs text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>STATUS: READY FOR RAPID HARVESTING</span>
            </div>
          </div>

          {/* Right: Secret Terminal & Encrypted Decryption Command Line */}
          <div className="lg:col-span-6 bg-dark-900/80 dark:bg-dark-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-violet-400 uppercase tracking-wider mb-2">
                <Terminal className="w-4 h-4" />
                SYSTEM ACCESS CONSOLE
              </div>
              <h3 className="text-xl font-heading font-bold text-white dark:text-white light:text-slate-900 mb-2">
                Easter Egg Decryption Station
              </h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed mb-4">
                Enter campus clearance codes or hero names to instantly credit neural points to your interface.
              </p>

              <form onSubmit={handleCheatSubmit} className="space-y-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none font-mono text-cyan-400 text-xs">
                    sys@chahat:~$&nbsp;
                  </div>
                  <input
                    type="text"
                    value={cheatInput}
                    onChange={(e) => setCheatInput(e.target.value)}
                    placeholder="Codes: DORAEMON, SHINCHAN, IRONMAN, SPIDERMAN..."
                    className="w-full pl-36 pr-4 py-2.5 rounded-xl bg-dark-950 dark:bg-dark-950 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-white dark:text-white light:text-slate-900 font-mono text-xs focus:outline-none focus:border-cyan-400 transition-colors uppercase"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-mono text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-dark-950 hover:from-cyan-400 hover:to-blue-500 transition-all shadow-glow-cyan cursor-pointer"
                >
                  <span>EXECUTE COMMAND</span>
                </button>
              </form>

              {cheatFeedback && (
                <div className="mt-3 p-3 rounded-lg bg-dark-950 light:bg-slate-100 border border-cyan-500/40 text-cyan-300 light:text-cyan-700 font-mono text-xs animate-pulse">
                  {cheatFeedback}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200 text-xs font-mono text-slate-400 flex items-center justify-between">
              <span>KNOWN ALIASES: S20250010044</span>
              <span className="text-cyan-400">CLASS OF 2029</span>
            </div>
          </div>
        </div>

        {/* MULTIVERSE HERO SQUAD // INTERACTIVE HOLOGRAM LOUNGE */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border-2 border-violet-500/30 dark:border-violet-500/30 light:border-slate-200 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
            <div>
              <div className="font-mono text-xs text-violet-400 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4 text-violet-400" />
                INTERACTIVE COMPANION STATION
              </div>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white dark:text-white light:text-slate-900">
                Multiverse Hero Lounge
              </h3>
            </div>
            <p className="text-xs font-mono text-slate-400">
              Click any character to chat, get tips, and collect +25 bonus points!
            </p>
          </div>

          {/* Hero Live Speech Display */}
          {heroChatQuote && (
            <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-violet-950/40 to-cyan-950/40 light:from-violet-50 light:to-cyan-50 border border-violet-500/40 flex items-center justify-between gap-3 animate-pulse">
              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-cyan-400 light:text-cyan-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-xs font-bold text-cyan-300 light:text-cyan-700 uppercase">
                    {heroChatQuote.name} says:
                  </span>
                  <p className="text-sm font-sans font-medium text-slate-100 dark:text-slate-100 light:text-slate-900 mt-0.5">
                    &ldquo;{heroChatQuote.quote}&rdquo;
                  </p>
                </div>
              </div>

              {heroChatQuote.charKey && (
                <button
                  onClick={() => {
                    if (heroChatQuote.charKey) {
                      characterSpeech.speak(heroChatQuote.charKey, heroChatQuote.quote, { forceSpeech: true });
                    }
                  }}
                  className="shrink-0 px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/40 font-mono text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-glow-cyan"
                  title="Hear authentic voice"
                >
                  <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>PLAY VOICE</span>
                </button>
              )}
            </div>
          )}

          {/* 7 Interactive Realistic Hero Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {(['doraemon', 'shinchan', 'ironman', 'spiderman', 'batman', 'captainamerica', 'wonderwoman'] as const).map((charKey) => {
              const char = charactersData[charKey];
              return (
                <div
                  key={charKey}
                  className="p-5 rounded-2xl bg-dark-950/70 dark:bg-dark-950/70 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-cyan-400 transition-all duration-300 flex flex-col items-center text-center group shadow-md hover:-translate-y-1 relative"
                >
                  {/* Real Freestanding Character with Moving Limbs & FX */}
                  <div className="w-28 h-36 mb-3 flex items-center justify-center">
                    <RealCharacterAvatar
                      id={charKey}
                      className="w-28 h-36 group-hover:scale-105 transition-transform"
                      action={cardActions[charKey]}
                    />
                  </div>

                  <span
                    className="text-[10px] font-mono font-extrabold tracking-wider px-2 py-0.5 rounded-full mb-1"
                    style={{ backgroundColor: char.accentBg, color: char.themeColor }}
                  >
                    {char.badge}
                  </span>

                  <h4 className="font-heading font-extrabold text-base text-white dark:text-white light:text-slate-900">
                    {char.name}
                  </h4>
                  <p className="text-[11px] font-mono text-slate-400 line-clamp-1 mb-3">
                    {char.universe}
                  </p>

                  {/* Dual Action Buttons: Chat & Trick / Summon to Roam */}
                  <div className="w-full mt-auto space-y-2">
                    <button
                      onClick={(e) => handleHeroLoungeInteract(charKey, e)}
                      className="w-full py-2 px-3 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer hover:brightness-110"
                      style={{
                        backgroundColor: char.accentBg,
                        color: char.themeColor,
                        border: `1px solid ${char.themeColor}50`,
                      }}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>CHAT & TRICK (+25)</span>
                    </button>

                    <button
                      onClick={(e) => handleSummonToRoam(charKey, e)}
                      className="w-full py-1.5 px-3 rounded-xl font-mono text-[11px] font-semibold bg-dark-900/90 dark:bg-dark-900/90 light:bg-white border border-slate-700/80 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Navigation className="w-3 h-3 text-cyan-400" />
                      <span>SUMMON TO ROAM</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Project Unlock Requirements Matrix */}
        <div className="p-6 rounded-2xl bg-dark-900/60 dark:bg-dark-900/60 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-3 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
            <div>
              <h3 className="font-heading font-bold text-lg text-white dark:text-white light:text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                Case Study Decryption Directory
              </h3>
              <p className="text-xs font-mono text-slate-400 mt-0.5">
                Each engineering artifact requires a specific security clearance in Neural Points to inspect detailed blueprints.
              </p>
            </div>

            <span className="text-xs font-mono text-cyan-400">
              {projects.filter((p) => p.unlockCost === 0 || unlockedItems.includes(p.id)).length} OF {projects.length} UNLOCKED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {projects.map((proj) => {
              const isDecrypted = proj.unlockCost === 0 || unlockedItems.includes(proj.id);
              const canAfford = points >= proj.unlockCost;

              return (
                <div
                  key={proj.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    isDecrypted
                      ? 'bg-dark-950/80 dark:bg-dark-950 light:bg-slate-50 border-emerald-500/30'
                      : 'bg-dark-950/40 dark:bg-dark-950 light:bg-slate-50 border-slate-800 dark:border-slate-800 light:border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono text-slate-400 uppercase">
                      {proj.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        isDecrypted
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {isDecrypted ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                      {isDecrypted ? 'DECRYPTED' : `${proj.unlockCost} PTS`}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-900 line-clamp-1">
                    {proj.title}
                  </h4>

                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/80">
                    {isDecrypted ? (
                      <button
                        onClick={() => onOpenProject(proj.id)}
                        className="text-xs font-mono text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>INSPECT BLUEPRINT</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => unlockItem(proj.id, proj.unlockCost, proj.title)}
                        className={`text-xs font-mono font-semibold px-2.5 py-1 rounded transition-all cursor-pointer ${
                          canAfford
                            ? 'bg-cyan-500/20 text-cyan-300 light:text-cyan-700 border border-cyan-500/40 hover:bg-cyan-500/30'
                            : 'bg-slate-800 light:bg-slate-200 text-slate-400 light:text-slate-600 border border-slate-700 light:border-slate-300 hover:text-white light:hover:text-slate-900'
                        }`}
                      >
                        {canAfford ? 'UNLOCK (AFFORDABLE)' : 'FARM TO UNLOCK'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
