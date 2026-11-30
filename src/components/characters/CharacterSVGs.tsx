import React from 'react';

interface CharacterSVGProps {
  id: 'shinchan' | 'doraemon' | 'ironman' | 'spiderman';
  className?: string;
  isPulsing?: boolean;
}

export const CharacterSVG: React.FC<CharacterSVGProps> = ({ id, className = 'w-24 h-24', isPulsing = false }) => {
  switch (id) {
    case 'doraemon':
      return (
        <svg
          viewBox="0 0 120 140"
          className={`${className} transition-transform duration-300 ${isPulsing ? 'scale-110' : ''}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Bamboo-Copter (Take-Copter) */}
          <g className="animate-spin origin-[60px_10px]" style={{ animationDuration: '0.4s' }}>
            <rect x="58" y="2" width="4" height="12" rx="2" fill="#eab308" />
            <path d="M30 4 C45 2, 75 2, 90 4 C75 6, 45 6, 30 4 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
          </g>
          <rect x="58" y="10" width="4" height="8" rx="1" fill="#ca8a04" />

          {/* Blue Head */}
          <circle cx="60" cy="50" r="38" fill="#00b4d8" stroke="#0077b6" strokeWidth="2.5" />

          {/* White Face Mask */}
          <ellipse cx="60" cy="56" rx="31" ry="26" fill="#ffffff" />

          {/* Eyes */}
          <ellipse cx="51" cy="38" rx="8" ry="11" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
          <ellipse cx="69" cy="38" rx="8" ry="11" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
          {/* Eye Pupils with light reflection */}
          <circle cx="53" cy="38" r="3.5" fill="#0f172a" />
          <circle cx="54" cy="36.5" r="1.2" fill="#ffffff" />
          <circle cx="67" cy="38" r="3.5" fill="#0f172a" />
          <circle cx="68" cy="36.5" r="1.2" fill="#ffffff" />

          {/* Red Nose */}
          <circle cx="60" cy="48" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
          <circle cx="58.5" cy="46.5" r="1.5" fill="#ffffff" />

          {/* Nose to Mouth Line */}
          <line x1="60" y1="53" x2="60" y2="68" stroke="#1e293b" strokeWidth="2" />

          {/* Big Cat Smile */}
          <path d="M42 62 Q60 82 78 62" fill="#dc2626" stroke="#1e293b" strokeWidth="2" />
          <path d="M50 72 Q60 78 70 72" fill="#f87171" />

          {/* Whiskers */}
          <line x1="32" y1="50" x2="48" y2="52" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="30" y1="58" x2="47" y2="58" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="66" x2="48" y2="64" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />

          <line x1="72" y1="52" x2="88" y2="50" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="73" y1="58" x2="90" y2="58" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="72" y1="64" x2="88" y2="66" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />

          {/* Red Collar */}
          <rect x="36" y="82" width="48" height="7" rx="3.5" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />

          {/* Golden Jingle Bell */}
          <circle cx="60" cy="91" r="6" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
          <line x1="55" y1="90" x2="65" y2="90" stroke="#d97706" strokeWidth="1.2" />
          <circle cx="60" cy="93" r="1.5" fill="#451a03" />

          {/* Blue Body */}
          <path d="M38 88 C34 98 34 118 42 126 C50 128 70 128 78 126 C86 118 86 98 82 88 Z" fill="#00b4d8" stroke="#0077b6" strokeWidth="2" />

          {/* White Belly */}
          <ellipse cx="60" cy="107" rx="18" ry="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />

          {/* 4D Magic Pocket */}
          <path d="M48 105 Q60 118 72 105 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />

          {/* Cute White Round Paws */}
          <circle cx="30" cy="102" r="7.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="90" cy="102" r="7.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

          {/* Feet */}
          <ellipse cx="49" cy="130" rx="9" ry="5.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <ellipse cx="71" cy="130" rx="9" ry="5.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        </svg>
      );

    case 'shinchan':
      return (
        <svg
          viewBox="0 0 120 140"
          className={`${className} transition-transform duration-300 ${isPulsing ? 'scale-110' : ''}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Black Hair with Shinchan's iconic shape */}
          <path
            d="M32 46 C30 25, 48 15, 75 16 C95 18, 98 34, 95 44 C90 40, 84 38, 76 38 C60 38, 45 42, 32 46 Z"
            fill="#0f172a"
          />

          {/* Face and Big Cheeks */}
          <path
            d="M35 44 C26 50, 24 68, 36 78 C46 86, 68 84, 82 78 C98 70, 96 50, 88 40 C78 36, 45 36, 35 44 Z"
            fill="#fed7aa"
            stroke="#f97316"
            strokeWidth="1.5"
          />

          {/* Big Characteristic Shinchan Thick Eyebrows */}
          <path d="M34 40 Q46 32 58 41" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M66 41 Q78 32 90 40" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />

          {/* Oval Eyes with Sparkle */}
          <ellipse cx="46" cy="51" rx="6" ry="8" fill="#0f172a" />
          <circle cx="48" cy="49" r="2.2" fill="#ffffff" />

          <ellipse cx="74" cy="51" rx="6" ry="8" fill="#0f172a" />
          <circle cx="76" cy="49" r="2.2" fill="#ffffff" />

          {/* Rosy Cheek Circles */}
          <circle cx="32" cy="64" r="5.5" fill="#f43f5e" opacity="0.45" />
          <circle cx="86" cy="62" r="5.5" fill="#f43f5e" opacity="0.45" />

          {/* Cheeky Grin */}
          <path d="M52 65 Q60 74 70 65" fill="#be123c" stroke="#881337" strokeWidth="1.5" />

          {/* Red T-Shirt Body */}
          <path
            d="M40 82 C34 94 30 110 38 114 C48 115 72 115 82 114 C90 110 86 94 80 82 Z"
            fill="#ef4444"
            stroke="#b91c1c"
            strokeWidth="2"
          />

          {/* Waving / Dancing Arms */}
          <path d="M36 86 Q22 82 18 70" stroke="#fed7aa" strokeWidth="6" strokeLinecap="round" />
          <circle cx="17" cy="69" r="4" fill="#fed7aa" />

          <path d="M84 86 Q98 90 102 78" stroke="#fed7aa" strokeWidth="6" strokeLinecap="round" />
          <circle cx="103" cy="77" r="4" fill="#fed7aa" />

          {/* Yellow Shorts */}
          <path d="M40 112 L38 124 L56 124 L60 116 L64 124 L82 124 L80 112 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />

          {/* Legs & Shoes */}
          <rect x="42" y="124" width="7" height="8" rx="2" fill="#fed7aa" />
          <rect x="71" y="124" width="7" height="8" rx="2" fill="#fed7aa" />
          <ellipse cx="45" cy="133" rx="7" ry="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <ellipse cx="74" cy="133" rx="7" ry="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        </svg>
      );

    case 'ironman':
      return (
        <svg
          viewBox="0 0 120 140"
          className={`${className} transition-transform duration-300 ${isPulsing ? 'scale-110' : ''}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Iron Man Helmet Outer Shell (Hot-rod Red) */}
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

          {/* Gold Cheek Lines and Armor Insets */}
          <path d="M42 48 L48 68 L60 74 L72 68 L78 48" fill="#fbbf24" opacity="0.5" />

          {/* High-Tech Glowing Cyan Eye Slits */}
          <polygon points="44,48 54,48 53,52 45,51" fill="#00f2fe" className="filter drop-shadow-[0_0_6px_#00f2fe]" />
          <polygon points="66,48 76,48 75,51 67,52" fill="#00f2fe" className="filter drop-shadow-[0_0_6px_#00f2fe]" />

          {/* Ear Sensor Discs */}
          <circle cx="29" cy="52" r="3" fill="#eab308" stroke="#78350f" strokeWidth="1" />
          <circle cx="91" cy="52" r="3" fill="#eab308" stroke="#78350f" strokeWidth="1" />

          {/* Red and Gold Torso Armor */}
          <path d="M30 92 L90 92 L84 130 L36 130 Z" fill="#991b1b" stroke="#7f1d1d" strokeWidth="2" />
          <path d="M44 92 L76 92 L70 126 L50 126 Z" fill="#b91c1c" />

          {/* Gold Collar Plates */}
          <path d="M32 92 L46 92 L48 106 L30 102 Z" fill="#f59e0b" />
          <path d="M88 92 L74 92 L72 106 L90 102 Z" fill="#f59e0b" />

          {/* Pulsing Central Arc Reactor */}
          <g className="animate-pulse">
            <circle cx="60" cy="110" r="10" fill="#030712" stroke="#00f2fe" strokeWidth="2" className="filter drop-shadow-[0_0_8px_#00f2fe]" />
            <polygon points="60,103 66,113 54,113" fill="#00f2fe" />
            <circle cx="60" cy="110" r="3" fill="#ffffff" />
          </g>

          {/* Shoulder Armor Pods */}
          <circle cx="24" cy="98" r="6" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.5" />
          <circle cx="96" cy="98" r="6" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.5" />
        </svg>
      );

    case 'spiderman':
      return (
        <svg
          viewBox="0 0 120 140"
          className={`${className} transition-transform duration-300 ${isPulsing ? 'scale-110' : ''}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Web Line Hanging from Top */}
          <line x1="60" y1="0" x2="60" y2="25" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="2 2" className="animate-pulse" />

          {/* Spider-Man Mask Head */}
          <path
            d="M32 35 C32 15, 88 15, 88 35 C92 56, 88 84, 60 94 C32 84, 28 56, 32 35 Z"
            fill="#dc2626"
            stroke="#991b1b"
            strokeWidth="2"
          />

          {/* Geometric Web Lines on Face */}
          {/* Radial Lines */}
          <line x1="60" y1="55" x2="60" y2="18" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="60" y1="55" x2="35" y2="28" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="60" y1="55" x2="85" y2="28" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="60" y1="55" x2="30" y2="52" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="60" y1="55" x2="90" y2="52" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="60" y1="55" x2="42" y2="82" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="60" y1="55" x2="78" y2="82" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.65" />

          {/* Concentric Web Arcs */}
          <circle cx="60" cy="55" r="14" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.6" fill="none" />
          <circle cx="60" cy="55" r="26" stroke="#1e293b" strokeWidth="1" strokeOpacity="0.6" fill="none" />

          {/* Expressive Spider Lenses */}
          {/* Left Lens */}
          <path
            d="M36 45 C44 42, 54 48, 56 60 C46 64, 38 56, 36 45 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="3"
            className="filter drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]"
          />
          {/* Right Lens */}
          <path
            d="M84 45 C76 42, 66 48, 64 60 C74 64, 82 56, 84 45 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="3"
            className="filter drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]"
          />

          {/* Red & Blue Suit Body */}
          <path d="M34 90 L86 90 L80 128 L40 128 Z" fill="#2563eb" stroke="#1d4ed8" strokeWidth="2" />
          <path d="M46 90 L74 90 L70 128 L50 128 Z" fill="#dc2626" />

          {/* Black Spider Chest Emblem */}
          <g>
            <circle cx="60" cy="108" r="3.5" fill="#0f172a" />
            <path d="M57 104 Q50 96 46 98 M57 107 Q48 106 44 110 M57 110 Q50 114 46 122 M57 112 Q52 118 48 125" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M63 104 Q70 96 74 98 M63 107 Q72 106 76 110 M63 110 Q70 114 74 122 M63 112 Q68 118 72 125" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
};
