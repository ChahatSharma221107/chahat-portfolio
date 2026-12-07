import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';

interface ClickPopup {
  id: number;
  x: number;
  y: number;
  text: string;
  isCombo?: boolean;
}

interface InsufficientFundsAlert {
  isOpen: boolean;
  required: number;
  current: number;
  itemName: string;
}

interface GameContextType {
  points: number;
  totalClicks: number;
  level: number;
  rankTitle: string;
  nextLevelPoints: number;
  levelProgress: number;
  comboMultiplier: number;
  unlockedItems: string[];
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  addPoints: (amount: number, x?: number, y?: number, reason?: string) => void;
  unlockItem: (id: string, cost: number, itemName?: string) => boolean;
  isUnlocked: (id: string) => boolean;
  clickPopups: ClickPopup[];
  insufficientFundsAlert: InsufficientFundsAlert | null;
  closeAlert: () => void;
  claimDailyBonus: () => void;
  hasClaimedDaily: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('chahat_sys_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    }
    return 'dark';
  });

  // Points & Progression state
  const [points, setPoints] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chahat_sys_points');
      if (saved) return Math.max(0, parseInt(saved, 10));
    }
    return 60; // Starting energy credits so users can immediately decrypt early items
  });

  const [totalClicks, setTotalClicks] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chahat_sys_clicks');
      if (saved) return parseInt(saved, 10);
    }
    return 0;
  });

  const [unlockedItems, setUnlockedItems] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chahat_sys_unlocked');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // ignore
        }
      }
    }
    return ['college-placement-predictor', 'first-portfolio-website'];
  });

  const [hasClaimedDaily, setHasClaimedDaily] = useState<boolean>(false);
  const [clickPopups, setClickPopups] = useState<ClickPopup[]>([]);
  const [insufficientFundsAlert, setInsufficientFundsAlert] = useState<InsufficientFundsAlert | null>(null);

  // Combo multiplier mechanics
  const [comboMultiplier, setComboMultiplier] = useState(1);
  const [lastClickTime, setLastClickTime] = useState<number>(0);

  const applyThemeToDom = useCallback((nextTheme: 'dark' | 'light') => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (nextTheme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    root.dataset.theme = nextTheme;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', nextTheme === 'dark' ? '#030712' : '#f8fafc');
    }
    try {
      localStorage.setItem('chahat_sys_theme', nextTheme);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Synchronize theme with DOM
  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme, applyThemeToDom]);

  // Persist points and clicks
  useEffect(() => {
    localStorage.setItem('chahat_sys_points', points.toString());
    localStorage.setItem('chahat_sys_clicks', totalClicks.toString());
  }, [points, totalClicks]);

  useEffect(() => {
    localStorage.setItem('chahat_sys_unlocked', JSON.stringify(unlockedItems));
  }, [unlockedItems]);

  const toggleTheme = useCallback(() => {
    sound.playClick();
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      applyThemeToDom(next);
      return next;
    });
  }, [applyThemeToDom]);

  // Level & Rank calculations
  const calculateLevel = (pts: number) => {
    if (pts < 100) return { level: 1, rank: 'Cadet Observer', next: 100, progress: (pts / 100) * 100 };
    if (pts < 250) return { level: 2, rank: 'Data Miner', next: 250, progress: ((pts - 100) / 150) * 100 };
    if (pts < 500) return { level: 3, rank: 'Neural Hacker', next: 500, progress: ((pts - 250) / 250) * 100 };
    if (pts < 1000) return { level: 4, rank: 'Quantum Architect', next: 1000, progress: ((pts - 500) / 500) * 100 };
    return { level: 5, rank: 'System Overlord', next: 2000, progress: 100 };
  };

  const levelInfo = calculateLevel(points);

  const addPoints = useCallback((amount: number, x?: number, y?: number, reason?: string) => {
    setPoints((prev) => prev + amount);

    if (x !== undefined && y !== undefined) {
      const newPopup: ClickPopup = {
        id: Date.now() + Math.random(),
        x,
        y,
        text: reason ? `+${amount} ${reason}` : `+${amount} PTS`,
        isCombo: comboMultiplier > 1,
      };
      setClickPopups((prev) => [...prev.slice(-15), newPopup]);

      setTimeout(() => {
        setClickPopups((prev) => prev.filter((p) => p.id !== newPopup.id));
      }, 950);
    }
  }, [comboMultiplier]);

  // Global screen click listener for interactive gamified point farming
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Don't trigger on clicks inside inputs or textareas
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      const now = Date.now();
      const diff = now - lastClickTime;
      setLastClickTime(now);

      // Increase multiplier for fast rhythmic clicks (< 600ms)
      let newMultiplier = 1;
      if (diff < 600) {
        newMultiplier = Math.min(5, comboMultiplier + 1);
      } else if (diff < 1200) {
        newMultiplier = Math.max(1, comboMultiplier);
      } else {
        newMultiplier = 1;
      }
      setComboMultiplier(newMultiplier);

      const earned = 5 * newMultiplier;
      setTotalClicks((c) => c + 1);
      setPoints((p) => p + earned);

      // Floating popup at cursor location
      const newPopup: ClickPopup = {
        id: now + Math.random(),
        x: e.clientX,
        y: e.clientY,
        text: newMultiplier > 1 ? `+${earned} [x${newMultiplier} COMBO!]` : `+${earned} PTS`,
        isCombo: newMultiplier > 1,
      };

      setClickPopups((prev) => [...prev.slice(-12), newPopup]);

      setTimeout(() => {
        setClickPopups((prev) => prev.filter((p) => p.id !== newPopup.id));
      }, 900);
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [comboMultiplier, lastClickTime]);

  const unlockItem = (id: string, cost: number, itemName: string = 'Artifact'): boolean => {
    if (unlockedItems.includes(id)) {
      return true;
    }

    if (points >= cost) {
      sound.playSuccess();
      setPoints((prev) => prev - cost);
      setUnlockedItems((prev) => [...prev, id]);

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#00f2fe', '#3b82f6', '#8b5cf6', '#10b981'],
      });
      return true;
    } else {
      sound.playClick();
      setInsufficientFundsAlert({
        isOpen: true,
        required: cost,
        current: points,
        itemName,
      });
      return false;
    }
  };

  const isUnlocked = (id: string) => {
    return unlockedItems.includes(id);
  };

  const closeAlert = () => {
    setInsufficientFundsAlert(null);
  };

  const claimDailyBonus = () => {
    if (!hasClaimedDaily) {
      sound.playSuccess();
      setPoints((prev) => prev + 100);
      setHasClaimedDaily(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.5 },
      });
    }
  };

  return (
    <GameContext.Provider
      value={{
        points,
        totalClicks,
        level: levelInfo.level,
        rankTitle: levelInfo.rank,
        nextLevelPoints: levelInfo.next,
        levelProgress: levelInfo.progress,
        comboMultiplier,
        unlockedItems,
        theme,
        toggleTheme,
        addPoints,
        unlockItem,
        isUnlocked,
        clickPopups,
        insufficientFundsAlert,
        closeAlert,
        claimDailyBonus,
        hasClaimedDaily,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
