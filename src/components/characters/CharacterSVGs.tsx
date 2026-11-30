import React from 'react';

export type CharacterAction = 'idle' | 'walking' | 'dancing' | 'flying' | 'swinging' | 'trick';

interface CharacterSVGProps {
  id: 'shinchan' | 'doraemon' | 'ironman' | 'spiderman';
  className?: string;
  isPulsing?: boolean;
  action?: CharacterAction;
}

export const CharacterSVG: React.FC<CharacterSVGProps> = ({
  id,
  className = 'w-24 h-24',
  isPulsing = false,
  action = 'idle',
}) => {
  switch (id) {
    case 'doraemon':
      return (
        <svg
          viewBox="0 0 120 145"
          className={`${className} transition-transform duration-300 ${isPulsing ? 'scale-110' : ''} ${
            action === 'trick' ? 'animate-trick-spin' : ''
          }`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Take-Copter Fast Rotor Blade */}
          <g className="animate-copter-fast">
            <ellipse cx="60" cy="4" rx="34" ry="3.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
            <circle cx="60" cy="4" r="2.5" fill="#854d0e" />
          </g>
          {/* Copter Stem */}
          <rect x="58" y="4" width="4" height="12" rx="1.5" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
          <path d="M55 16 C55 14, 65 14, 65 16 Z" fill="#ca8a04" />

          {/* Floating Blue Head */}
          <circle cx="60" cy="52" r="38" fill="#00b4d8" stroke="#0077b6" strokeWidth="2.5" />

          {/* White Face Mask */}
          <ellipse cx="60" cy="58" rx="31" ry="26" fill="#ffffff" />

          {/* Big Cartoon Eyes */}
          <ellipse cx="51" cy="40" rx="8" ry="11" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
          <ellipse cx="69" cy="40" rx="8" ry="11" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
          {/* Pupils */}
          <circle cx="53" cy="40" r="3.5" fill="#0f172a" />
          <circle cx="54" cy="38" r="1.2" fill="#ffffff" />
          <circle cx="67" cy="40" r="3.5" fill="#0f172a" />
          <circle cx="68" cy="38" r="1.2" fill="#ffffff" />

          {/* Red Shiny Nose */}
          <circle cx="60" cy="50" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
          <circle cx="58.5" cy="48.5" r="1.5" fill="#ffffff" />

          {/* Whiskers */}
          <line x1="32" y1="52" x2="48" y2="54" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="30" y1="60" x2="47" y2="60" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="68" x2="48" y2="66" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />

          <line x1="72" y1="54" x2="88" y2="52" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="73" y1="60" x2="90" y2="60" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="72" y1="66" x2="88" y2="68" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />

          {/* Mouth & Tongue */}
          <line x1="60" y1="55" x2="60" y2="70" stroke="#1e293b" strokeWidth="2" />
          <path d="M42 64 Q60 84 78 64" fill="#dc2626" stroke="#1e293b" strokeWidth="2" />
          <path d="M50 74 Q60 80 70 74" fill="#f87171" />

          {/* Red Collar & Golden Bell */}
          <rect x="36" y="84" width="48" height="7" rx="3.5" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
          <circle cx="60" cy="93" r="6.5" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
          <line x1="54" y1="92" x2="66" y2="92" stroke="#d97706" strokeWidth="1.2" />
          <circle cx="60" cy="95" r="1.5" fill="#451a03" />

          {/* Blue Body */}
          <path d="M38 90 C34 100 34 120 42 128 C50 130 70 130 78 128 C86 120 86 100 82 90 Z" fill="#00b4d8" stroke="#0077b6" strokeWidth="2" />

          {/* White Belly & 4D Pocket */}
          <ellipse cx="60" cy="109" rx="18" ry="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <path d="M48 107 Q60 120 72 107 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />

          {/* Cute Round Paws */}
          <circle cx="28" cy="104" r="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" className={action === 'dancing' ? 'animate-bounce' : ''} />
          <circle cx="92" cy="104" r="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" className={action === 'dancing' ? 'animate-bounce' : ''} />

          {/* White Feet */}
          <ellipse cx="48" cy="132" rx="9.5" ry="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <ellipse cx="72" cy="132" rx="9.5" ry="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

          {/* Flight Wind Streaks */}
          {(action === 'flying' || action === 'idle') && (
            <g className="opacity-75">
              <path d="M22 45 Q15 50 18 55" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3" />
              <path d="M98 45 Q105 50 102 55" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3" />
            </g>
          )}
        </svg>
      );

    case 'shinchan':
      return (
        <svg
          viewBox="0 0 120 145"
          className={`${className} transition-transform duration-300 ${isPulsing ? 'scale-110' : ''} ${
            action === 'dancing' ? 'animate-shinchan-wiggle' : action === 'trick' ? 'animate-trick-spin' : ''
          }`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Black Hair */}
          <path
            d="M32 46 C30 25, 48 15, 75 16 C95 18, 98 34, 95 44 C90 40, 84 38, 76 38 C60 38, 45 42, 32 46 Z"
            fill="#0f172a"
          />

          {/* Face and Rosy Cheeks */}
          <path
            d="M35 44 C26 50, 24 68, 36 78 C46 86, 68 84, 82 78 C98 70, 96 50, 88 40 C78 36, 45 36, 35 44 Z"
            fill="#fed7aa"
            stroke="#f97316"
            strokeWidth="1.5"
          />

          {/* Thick Expressive Eyebrows */}
          <path d="M34 40 Q46 31 58 41" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <path d="M66 41 Q78 31 90 40" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />

          {/* Big Oval Eyes with Highlights */}
          <ellipse cx="46" cy="51" rx="6.5" ry="8.5" fill="#0f172a" />
          <circle cx="48" cy="49" r="2.5" fill="#ffffff" />

          <ellipse cx="74" cy="51" rx="6.5" ry="8.5" fill="#0f172a" />
          <circle cx="76" cy="49" r="2.5" fill="#ffffff" />

          {/* Rosy Cheeks */}
          <circle cx="31" cy="64" r="6" fill="#f43f5e" opacity="0.55" className="animate-pulse" />
          <circle cx="87" cy="62" r="6" fill="#f43f5e" opacity="0.55" className="animate-pulse" />

          {/* Cheeky Smile */}
          <path d="M52 65 Q60 75 70 65" fill="#be123c" stroke="#881337" strokeWidth="1.5" />

          {/* Red T-Shirt */}
          <path
            d="M40 82 C34 94 30 110 38 114 C48 115 72 115 82 114 C90 110 86 94 80 82 Z"
            fill="#ef4444"
            stroke="#b91c1c"
            strokeWidth="2"
          />

          {/* Animated Dancing / Waving Arms */}
          <path
            d={action === 'dancing' ? "M36 86 Q18 72 14 60" : "M36 86 Q22 82 18 70"}
            stroke="#fed7aa"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx={action === 'dancing' ? 14 : 17} cy={action === 'dancing' ? 59 : 69} r="4.5" fill="#fed7aa" />

          <path
            d={action === 'dancing' ? "M84 86 Q102 72 106 60" : "M84 86 Q98 90 102 78"}
            stroke="#fed7aa"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx={action === 'dancing' ? 106 : 103} cy={action === 'dancing' ? 59 : 77} r="4.5" fill="#fed7aa" />

          {/* Yellow Shorts */}
          <path d="M40 112 L38 124 L56 124 L60 116 L64 124 L82 124 L80 112 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />

          {/* Animated Walking Legs & Shoes */}
          <g className={action === 'walking' ? 'animate-leg-left' : ''}>
            <rect x="42" y="124" width="7" height="9" rx="2" fill="#fed7aa" />
            <ellipse cx="45" cy="134" rx="7.5" ry="4.5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          </g>

          <g className={action === 'walking' ? 'animate-leg-right' : ''}>
            <rect x="71" y="124" width="7" height="9" rx="2" fill="#fed7aa" />
            <ellipse cx="74" cy="134" rx="7.5" ry="4.5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'ironman':
      return (
        <svg
          viewBox="0 0 120 155"
          className={`${className} transition-transform duration-300 ${isPulsing ? 'scale-110' : ''} ${
            action === 'trick' ? 'animate-trick-spin' : ''
          }`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Iron Man Helmet Outer Shell */}
          <path
            d="M32 30 C32 14, 88 14, 88 30 C94 48, 92 78, 86 90 C80 98, 40 98, 34 90 C28 78, 26 48, 32 30 Z"
            fill="#b91c1c"
            stroke="#991b1b"
            strokeWidth="2"
          />

          {/* Gold Faceplate */}
          <path
            d="M40 28 L80 28 L82 50 L75 75 L60 82 L45 75 L38 50 Z"
            fill="#f59e0b"
            stroke="#d97706"
            strokeWidth="1.5"
          />

          {/* Gold Inset Lines */}
          <path d="M42 48 L48 68 L60 74 L72 68 L78 48" fill="#fbbf24" opacity="0.6" />

          {/* Glowing HUD Eye Slits with Glow Filter */}
          <polygon points="44,48 54,48 53,52 45,51" fill="#00f2fe" className="filter drop-shadow-[0_0_8px_#00f2fe] animate-pulse" />
          <polygon points="66,48 76,48 75,51 67,52" fill="#00f2fe" className="filter drop-shadow-[0_0_8px_#00f2fe] animate-pulse" />

          {/* Ear Pod Sensors */}
          <circle cx="29" cy="52" r="3" fill="#eab308" stroke="#78350f" strokeWidth="1" />
          <circle cx="91" cy="52" r="3" fill="#eab308" stroke="#78350f" strokeWidth="1" />

          {/* Torso Armor */}
          <path d="M30 92 L90 92 L84 130 L36 130 Z" fill="#991b1b" stroke="#7f1d1d" strokeWidth="2" />
          <path d="M44 92 L76 92 L70 126 L50 126 Z" fill="#b91c1c" />

          {/* Gold Insets on Armor */}
          <path d="M32 92 L46 92 L48 106 L30 102 Z" fill="#f59e0b" />
          <path d="M88 92 L74 92 L72 106 L90 102 Z" fill="#f59e0b" />

          {/* Pulsing Arc Reactor */}
          <g className="animate-pulse">
            <circle cx="60" cy="110" r="10" fill="#030712" stroke="#00f2fe" strokeWidth="2" className="filter drop-shadow-[0_0_10px_#00f2fe]" />
            <polygon points="60,103 66,113 54,113" fill="#00f2fe" />
            <circle cx="60" cy="110" r="3" fill="#ffffff" />
          </g>

          {/* Boots */}
          <rect x="42" y="128" width="10" height="6" rx="2" fill="#7f1d1d" />
          <rect x="68" y="128" width="10" height="6" rx="2" fill="#7f1d1d" />

          {/* Dual Jet Thruster Plasma Flames */}
          <g className="animate-thruster">
            {/* Left Boot Jet */}
            <polygon points="43,134 51,134 47,152" fill="#00f2fe" opacity="0.9" />
            <polygon points="45,134 49,134 47,144" fill="#ffffff" />
            {/* Right Boot Jet */}
            <polygon points="69,134 77,134 73,152" fill="#00f2fe" opacity="0.9" />
            <polygon points="71,134 75,134 73,144" fill="#ffffff" />
          </g>
        </svg>
      );

    case 'spiderman':
      return (
        <svg
          viewBox="0 0 120 150"
          className={`${className} transition-transform duration-300 ${isPulsing ? 'scale-110' : ''} ${
            action === 'swinging' || action === 'idle' ? 'animate-spidey-swing' : ''
          } ${action === 'trick' ? 'animate-trick-spin' : ''}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Elastic Web Rope Line */}
          <line x1="60" y1="0" x2="60" y2="30" stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="3 3" className="animate-pulse" />
          <circle cx="60" cy="30" r="2.5" fill="#ffffff" />

          {/* Spider-Man Head */}
          <path
            d="M32 40 C32 20, 88 20, 88 40 C92 61, 88 89, 60 99 C32 89, 28 61, 32 40 Z"
            fill="#dc2626"
            stroke="#991b1b"
            strokeWidth="2"
          />

          {/* Web Lines on Mask */}
          <line x1="60" y1="60" x2="60" y2="23" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.75" />
          <line x1="60" y1="60" x2="35" y2="33" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.75" />
          <line x1="60" y1="60" x2="85" y2="33" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.75" />
          <line x1="60" y1="60" x2="30" y2="57" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.75" />
          <line x1="60" y1="60" x2="90" y2="57" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.75" />
          <line x1="60" y1="60" x2="42" y2="87" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.75" />
          <line x1="60" y1="60" x2="78" y2="87" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.75" />

          <circle cx="60" cy="60" r="14" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.7" fill="none" />
          <circle cx="60" cy="60" r="26" stroke="#1e293b" strokeWidth="1.2" strokeOpacity="0.7" fill="none" />

          {/* Big Expressive Spider Lenses */}
          <path
            d="M36 50 C44 47, 54 53, 56 65 C46 69, 38 61, 36 50 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="3.2"
            className="filter drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
          />
          <path
            d="M84 50 C76 47, 66 53, 64 65 C74 69, 82 61, 84 50 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="3.2"
            className="filter drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
          />

          {/* Suit Body */}
          <path d="M34 95 L86 95 L80 133 L40 133 Z" fill="#2563eb" stroke="#1d4ed8" strokeWidth="2" />
          <path d="M46 95 L74 95 L70 133 L50 133 Z" fill="#dc2626" />

          {/* Spider Chest Emblem */}
          <circle cx="60" cy="113" r="3.5" fill="#0f172a" />
          <path d="M57 109 Q50 101 46 103 M57 112 Q48 111 44 115 M57 115 Q50 119 46 127" stroke="#0f172a" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M63 109 Q70 101 74 103 M63 112 Q72 111 76 115 M63 115 Q70 119 74 127" stroke="#0f172a" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
};
