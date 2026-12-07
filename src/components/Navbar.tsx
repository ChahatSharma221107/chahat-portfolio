import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Volume2,
  VolumeX,
  FileText,
  Terminal,
  Sun,
  Moon,
  Zap,
} from 'lucide-react';
import { sound } from '../utils/sound';
import { useGame } from '../context/GameContext';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'RESEARCH', href: '#research' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'ACHIEVEMENTS', href: '#achievements' },
  { label: 'ARCADE', href: '#arcade' },
  { label: 'CONTACT', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { points, theme, toggleTheme } = useGame();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = NAV_ITEMS;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = document.getElementById(sections[i]);
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const newState = sound.toggle();
    setAudioEnabled(newState);
  };

  const scrollTo = (href: string) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-950/85 dark:bg-dark-950/85 light:bg-white/85 backdrop-blur-md border-b border-cyan-500/15 dark:border-cyan-500/15 light:border-slate-200 py-3 shadow-lg shadow-black/10 dark:shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-dark-900 dark:bg-dark-900 light:bg-slate-100 border border-cyan-500/30 flex items-center justify-center group-hover:border-cyan-400 group-hover:shadow-glow-cyan transition-all">
              <Terminal className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-base sm:text-lg tracking-wider text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                CHAHAT<span className="text-cyan-500 dark:text-cyan-400">.SYS</span>
              </span>
              <span className="font-mono text-[9px] text-slate-400 -mt-1 hidden sm:block tracking-widest">
                IIIT SRI CITY // BATCH &apos;29
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  onMouseEnter={() => sound.playHover()}
                  className={`px-3 py-1.5 rounded-md font-mono text-xs tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-cyan-400 dark:text-cyan-300 light:text-cyan-600 bg-cyan-500/10 border border-cyan-500/30 shadow-sm font-semibold'
                      : 'text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900 hover:bg-slate-800/40 dark:hover:bg-slate-800/50 light:hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Bar */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Live Interactive Points Counter Pill */}
            <a
              href="#arcade"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#arcade');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-50 border border-cyan-500/40 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 font-mono text-xs font-bold hover:shadow-glow-cyan transition-all cursor-pointer"
              title="Your Neural Credits — Click to visit Arcade"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>{points} <span className="text-[10px] opacity-75">PTS</span></span>
            </a>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-lg border border-slate-800 dark:border-slate-800 light:border-slate-300 bg-dark-900 dark:bg-dark-900 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-cyan-400 transition-all cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* Audio Toggle */}
            <button
              onClick={toggleAudio}
              className={`p-2 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                audioEnabled
                  ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400 shadow-glow-cyan'
                  : 'border-slate-800 dark:border-slate-800 light:border-slate-300 bg-dark-900 dark:bg-dark-900 light:bg-slate-100 text-slate-400 hover:text-slate-200'
              }`}
              title={audioEnabled ? 'Mute Interface Sound' : 'Enable Subtle UI Sounds'}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Resume Button */}
            <button
              onClick={() => {
                sound.playClick();
                onOpenResume();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 text-cyan-400 dark:text-cyan-300 light:text-cyan-700 hover:bg-cyan-500/30 hover:shadow-glow-cyan transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>RESUME</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 rounded-lg bg-dark-900 dark:bg-dark-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-xl bg-dark-900/95 dark:bg-dark-900/95 light:bg-white/95 border border-slate-800 dark:border-slate-800 light:border-slate-200 backdrop-blur-xl shadow-xl flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className={`text-left px-3 py-2 rounded-lg font-mono text-sm tracking-wide transition-colors ${
                  activeSection === item.href.substring(1)
                    ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20'
                    : 'text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg font-mono text-xs bg-cyan-500/20 border border-cyan-500/40 text-cyan-300"
              >
                <FileText className="w-4 h-4" />
                VIEW RESUME
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
