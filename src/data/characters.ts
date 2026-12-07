export interface CharacterVoiceLine {
  text: string;
  mood: 'happy' | 'cheeky' | 'heroic' | 'curious' | 'excited';
  action?: string;
  pointsReward?: number;
}

export interface CharacterProfile {
  id: 'shinchan' | 'doraemon' | 'ironman' | 'spiderman' | 'batman' | 'captainamerica' | 'wonderwoman';
  name: string;
  subtitle: string;
  universe: string;
  themeColor: string;
  accentBg: string;
  badge: string;
  image: string;
  dialogues: {
    welcome: string[];
    idle: string[];
    projects: string[];
    arcade: string[];
    research: string[];
    easterEggs: string[];
  };
  funFacts: string[];
}

export const charactersData: Record<string, CharacterProfile> = {
  doraemon: {
    id: 'doraemon',
    name: 'Doraemon',
    subtitle: '22nd Century Cat Robot // Future Tech Specialist',
    universe: 'Future Gadget Laboratory',
    themeColor: '#00f2fe',
    accentBg: 'rgba(0, 242, 254, 0.15)',
    badge: '22ND CENTURY TECH',
    image: '/characters/doraemon.png',
    dialogues: {
      welcome: [
        "Hello! I am Doraemon! My 4D pocket is ready to assist your journey through CHAHAT.SYS!",
        "Take-Copter is online! Let's explore Chahat's artificial intelligence prototypes together!",
        "Need a gadget? I brought my Translation Jelly and Small Light from the future!",
      ],
      idle: [
        "Adjusting my Bamboo-Copter... The aerodynamics here are wonderful!",
        "Mmm... I wonder if there is a Dorayaki bakery near IIIT Sri City?",
        "Did you know? My 4D pocket holds over 4,500 futuristic inventions!",
      ],
      projects: [
        "That Plant Disease AI Agricultural Rover is just like my Crop-Doctor Gadget! Edge AI on Raspberry Pi 5 is amazing!",
        "Docstring and README Generation Agents? Even my 22nd-century pocket could use automated docs!",
        "QR health cards in Smart Health Travel Assistant? What a thoughtful invention for emergencies!",
      ],
      arcade: [
        "Spamming that Quantum Core? Let me use the Multiplication Camera on your points!",
        "Look at all these Neural Credits! Here, take a Dorayaki Energy Boost (+30 PTS)!",
      ],
      research: [
        "Intelligent Systems is the exact foundation used to build companion robots in the 22nd century!",
        "Edge computing on Raspberry Pi 5 reminds me of my miniature sub-processors!",
      ],
      easterEggs: [
        "TADAAA! Anywhere Door unlocked! +35 Future Tech Points!",
        "Bamboo-Copter Overdrive activated! Speed boost granted!",
      ],
    },
    funFacts: [
      'Has a 4D pocket containing futuristic gadgets.',
      'All-time favorite food is Dorayaki pancakes.',
      'Earless cat robot produced in the Matsushiba Robot Factory.',
    ],
  },
  shinchan: {
    id: 'shinchan',
    name: 'Shinchan',
    subtitle: 'Nohara Shinnosuke // Action Mask Superfan',
    universe: 'Kasukabe Defense Force',
    themeColor: '#f59e0b',
    accentBg: 'rgba(245, 158, 11, 0.15)',
    badge: 'CHEEKY COMPANION',
    image: '/characters/shinchan.png',
    dialogues: {
      welcome: [
        "Ohohoho! Welcome to Chahat's world! Are you as cool as Action Mask?!",
        "Hey hey, pretty visitor! Wanna share some Chocobi with me and Chahat?",
        "Buri Buri Zaemon told me Chahat is building smart rovers! Can it find my hidden snacks?!",
      ],
      idle: [
        "Doing the signature butt dance while you browse... Look at me wiggle!",
        "Are we going to watch Action Mask next? Chahat's code has so many cool numbers!",
        "Click me again and maybe I'll share a secret Kasukabe trick!",
      ],
      projects: [
        "Ooh! That Agricultural Rover looks like a mini Action Tank! Can it detect broccoli? I dislike broccoli!",
        "College Placement Predictor? Does it predict how many Chocobi boxes I'll earn?!",
        "KrishiDisha is helping farmers in Smart India Hackathon! Even my mom Misae would be impressed!",
      ],
      arcade: [
        "Overclock time! Spam that button faster than Hiroshi runs for the morning train!",
        "Points, points, everywhere! Can I trade these for Chocobi boxes?!",
      ],
      research: [
        "Computer Vision? Does that mean the computer can see me making funny faces?!",
        "Reinforcement Learning sounds like when my mom tries to teach me table manners!",
      ],
      easterEggs: [
        "ACTION BEAM! PEW PEW PEW! +30 Chocobi Points for you!",
        "You found my secret chocolate snack stash! Take +25 Points!",
      ],
    },
    funFacts: [
      'Loves Chocobi biscuits and Action Mask.',
      'Refuses to eat bell peppers and broccoli.',
      'Master of the legendary "Buri Buri" dance.',
    ],
  },
  ironman: {
    id: 'ironman',
    name: 'Iron Man',
    subtitle: 'Tony Stark // Genius, Billionaire, Engineer',
    universe: 'Marvel Avengers / Stark Industries',
    themeColor: '#ef4444',
    accentBg: 'rgba(239, 68, 68, 0.15)',
    badge: 'STARK INDUSTRIES',
    image: '/characters/ironman.png',
    dialogues: {
      welcome: [
        "Jarvis, scan this workspace. Impressive setup, Chahat. Reminds me of my Malibu garage.",
        "Tony Stark here. Sometimes you gotta run before you can walk. Let's see what you've engineered.",
        "Arc Reactor is at 100% capacity. Ready to analyze high-speed vision pipelines.",
      ],
      idle: [
        "Recalibrating repulsor arrays. Keep clicking, kid. Every click is computational horsepower.",
        "I built the first Mark I in a cave with a box of scraps. What's your excuse?",
        "Nanotech telemetry synchronized. Let's inspect the next technical blueprint.",
      ],
      projects: [
        "Plant disease vision model prepared for a Raspberry Pi 5? Efficient edge compute. I respect lightweight hardware.",
        "Multi-agent Docstring and README generation with a Planner-Validator loop? Smart developer automation.",
        "Nasiko Challenge with Kong Gateway, LangChain routing, and Docker orchestration—clean systems architecture.",
      ],
      arcade: [
        "Overclocking that reactor? Stand back. Let me pump some clean Stark Arc Reactor energy into your score!",
        "Maximum power diverted to thrusters! Here's a +40 PTS Stark Energy Cell!",
      ],
      research: [
        "Intelligent Systems, ROS and Low-Level POSIX kernels. That's the real engineering underneath high-level AI.",
        "Computer Vision + Robotics: the exact dual-stack powering the Avengers defense grid.",
      ],
      easterEggs: [
        "JARVIS: Override accepted. Stark Security Clearance level 9 granted! +40 Credits!",
        "UNIBEAM PULSE! Decrypting high-speed data stream!",
      ],
    },
    funFacts: [
      'Powered by an advanced Arc Reactor and vibranium-alloy nanotech.',
      'Created Ultron and J.A.R.V.I.S. autonomous AI systems.',
      'Graduated from MIT with advanced degrees in physics and engineering.',
    ],
  },
  spiderman: {
    id: 'spiderman',
    name: 'Spider-Man',
    subtitle: 'Peter Parker // Your Friendly Neighborhood Web-Slinger',
    universe: 'Marvel Avengers / Queens, NY',
    themeColor: '#3b82f6',
    accentBg: 'rgba(59, 130, 246, 0.15)',
    badge: 'WEB-SLINGER',
    image: '/characters/spiderman.png',
    dialogues: {
      welcome: [
        "Hey everyone! Spider-Man swinging by IIIT Sri City! Nice portfolio, Chahat!",
        "My Spider-Sense is tingling... it says there are awesome AI projects around here!",
        "Web shooters loaded! Let's swing through these computer science laboratories!",
      ],
      idle: [
        "Hanging upside down from the browser viewport... great vantage point for reviewing code!",
        "With great compute power comes great model responsibility!",
        "Doing some mid-air backflips. Don't worry, the web fluid is 100% biodegradable!",
      ],
      projects: [
        "Whoa, foliar crop disease detection with camera vision? That's superhero-level bio-engineering!",
        "Reinforcement Learning agent trying to avoid hazards? Sounds like me dodging the Green Goblin!",
        "CipherVerse? Cryptography is basically breaking supervillain secret codes!",
      ],
      arcade: [
        "THWIP! Webbed the Quantum Reactor! Rapid-fire clicking is my specialty!",
        "Catch this web-cartridge filled with +35 Spider-Points!",
      ],
      research: [
        "Perception and computer vision: basically algorithmic Spider-Sense!",
        "ROS robotics simulation is like practicing combat maneuvers in the Stark Danger Room.",
      ],
      easterEggs: [
        "THWIP THWIP! Perfect web-sling! +30 Friendly Neighborhood Points!",
        "Spider-Sense supercharged! Free energy bonus unlocked!",
      ],
    },
    funFacts: [
      'Photographer, science prodigy, and member of the Avengers.',
      'Spider-Sense alerts him to imminent hazards before they occur.',
      'Invented custom chemical fluid for his wrist-mounted web shooters.',
    ],
  },
  batman: {
    id: 'batman',
    name: 'Batman',
    subtitle: 'Bruce Wayne // The Dark Knight / Gotham Vigilante',
    universe: 'DC Comics / Wayne Enterprises',
    themeColor: '#a855f7',
    accentBg: 'rgba(168, 85, 247, 0.15)',
    badge: 'THE DARK KNIGHT',
    image: '/characters/batman.png',
    dialogues: {
      welcome: [
        "I am vengeance. I am the night. I am inspecting Chahat's engineering terminal.",
        "The Batcomputer analyzes 10,000 algorithmic threat vectors per second. Your vision pipeline shows real discipline.",
        "In Gotham, systems either operate under extreme pressure or they fail. Let's see your code.",
      ],
      idle: [
        "Standing watch from the shadows of IIIT Sri City. Keep building.",
        "Lucius Fox would appreciate this level of systems architecture.",
        "Every line of code is an obstacle removed between intent and justice.",
      ],
      projects: [
        "Agricultural Rover with computer vision for plant disease detection—built for ConnexIon IoT Club.",
        "Docstring and README Generation Agents with self-validation—disciplined developer automation.",
        "Cipherverse? A 15-round Cold War cryptanalysis campaign for Utkrista 2026. Wayne Enterprises approves.",
      ],
      arcade: [
        "Overclocking the core? Never rush tactical power distribution unless necessary. +35 Bat-Credits granted.",
        "Discipline outperforms raw luck every single time. Claim your points.",
      ],
      research: [
        "Intelligent Systems, robotics, low-level OS kernels. That's the backbone of the Batmobile autonomous navigation stack.",
      ],
      easterEggs: [
        "BAT-SIGNAL ACTIVATED! The shadows respond with +40 Wayne Tech Points!",
        "I'm Batman. Here is a contingency cache: +35 Credits.",
      ],
    },
    funFacts: [
      'Master tactician, detective, and martial artist with no superhuman powers.',
      'Designed the Batcomputer, Wayne Enterprises tactical armor, and the Batmobile.',
      'Operates from the Batcave beneath Wayne Manor in Gotham City.',
    ],
  },
  captainamerica: {
    id: 'captainamerica',
    name: 'Captain America',
    subtitle: 'Steve Rogers // Super Soldier / First Avenger',
    universe: 'Marvel Avengers / S.H.I.E.L.D.',
    themeColor: '#2563eb',
    accentBg: 'rgba(37, 99, 235, 0.15)',
    badge: 'FIRST AVENGER',
    image: '/characters/captainamerica.png',
    dialogues: {
      welcome: [
        "I can do this all day. Welcome to Chahat Sharma's engineering laboratory!",
        "Steve Rogers here. Technology is only as good as the character of the person behind it. Chahat's dedication is evident.",
        "Avengers, assemble! Let's explore these machine learning systems together.",
      ],
      idle: [
        "The price of freedom is high, but the reward of mastering your craft is worth every late-night coding session.",
        "Keep your shield up and your commit history clean.",
        "Checking the perimeter. IIIT Sri City looks secure and full of sharp minds.",
      ],
      projects: [
        "That Agricultural Rover serves everyday farmers. That's what real strength is for: protecting and helping people.",
        "Smart Health Travel Assistant with QR health cards and first-aid guides? Ready to help in any emergency.",
        "KrishiDisha for Smart India Hackathon? Standing up for farmers with honest teamwork. That's what matters.",
      ],
      arcade: [
        "Keep pushing! One click at a time! Here's an Avengers morale boost: +35 PTS!",
        "Focus on the objective. Great job on the core overclock!",
      ],
      research: [
        "Robotics and vision systems—the future S.H.I.E.L.D. needs honest engineers building.",
      ],
      easterEggs: [
        "VIBRANIUM SHIELD RICOCHET! +40 Super-Soldier Points unlocked!",
        "I understood that reference! Bonus points granted!",
      ],
    },
    funFacts: [
      'Enhanced to the peak of human perfection by the Super-Soldier Serum.',
      'Wields a virtually indestructible circular Vibranium-steel alloy shield.',
      'Served as the moral leader and field commander of the Avengers.',
    ],
  },
  wonderwoman: {
    id: 'wonderwoman',
    name: 'Wonder Woman',
    subtitle: 'Diana Prince // Princess of Themyscira / Justice League',
    universe: 'DC Comics / Themyscira',
    themeColor: '#e11d48',
    accentBg: 'rgba(225, 29, 72, 0.15)',
    badge: 'AMAZONIAN PRINCESS',
    image: '/characters/wonderwoman.png',
    dialogues: {
      welcome: [
        "By the gods! Welcome to this sanctuary of intelligence and innovation.",
        "I am Diana of Themyscira. I fight for truth, wisdom, and justice. Let us inspect Chahat's noble creations.",
        "Strength without wisdom is nothing. Here, intelligence is engineered with purpose.",
      ],
      idle: [
        "The Lasso of Truth reveals honesty in your algorithms and clarity in your code.",
        "An Amazon trains every day of her life; an engineer learns with every prototype.",
        "Stand tall. Your curiosity is your greatest armor.",
      ],
      projects: [
        "An Agricultural Rover protecting crops—nurturing the earth with technology is a heroic endeavor.",
        "Cipherverse Cold War cryptanalysis—truth and puzzle mastery brought to life for Utkrista 2026.",
        "Smart Health Travel Assistant—empowering travelers with instant first-aid and emergency support.",
      ],
      arcade: [
        "Bracelets of Submission clash! Channeling Amazonian divine spark: +35 Credits for you!",
        "Victory belongs to those who persevere.",
      ],
      research: [
        "Computer Vision and Intelligent Systems: granting machines the gift of discernment and sight.",
      ],
      easterEggs: [
        "LASSO OF TRUTH RESONANCE! Reveal the truth and claim +40 Amazonian Points!",
        "May the goddess Athena guide your journey! Bonus credits granted!",
      ],
    },
    funFacts: [
      'Immortal Amazon warrior blessed with god-like strength and speed.',
      'Wields the golden Lasso of Truth, indestructible Bracelets of Submission, and royal Tiara.',
      'Founding member of the Justice League alongside Batman and Superman.',
    ],
  },
};
