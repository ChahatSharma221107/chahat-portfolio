export interface CharacterVoiceLine {
  text: string;
  mood: 'happy' | 'cheeky' | 'heroic' | 'curious' | 'excited';
  action?: string;
  pointsReward?: number;
}

export interface CharacterProfile {
  id: 'shinchan' | 'doraemon' | 'ironman' | 'spiderman';
  name: string;
  subtitle: string;
  universe: string;
  themeColor: string;
  accentBg: string;
  badge: string;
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
  shinchan: {
    id: 'shinchan',
    name: 'Shinchan',
    subtitle: 'Nohara Shinnosuke // Action Mask Superfan',
    universe: 'Kasukabe Defense Force',
    themeColor: '#f59e0b',
    accentBg: 'rgba(245, 158, 11, 0.15)',
    badge: 'CHEEKY COMPANION',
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
        "9x6 Grid World? My house has fewer obstacles than that! Watch out for the hazard traps!",
        "MandiMitra? My mom Misae would love this to find cheap onions in Kasukabe!",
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
  doraemon: {
    id: 'doraemon',
    name: 'Doraemon',
    subtitle: '22nd Century Cat Robot // Future Tech Specialist',
    universe: 'Future Gadget Laboratory',
    themeColor: '#00f2fe',
    accentBg: 'rgba(0, 242, 254, 0.15)',
    badge: '22ND CENTURY TECH',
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
        "That YOLOv8 Agricultural Rover is just like my Crop-Doctor Gadget! Precision edge computing is amazing!",
        "In the 22nd century, Reinforcement Learning powers all autonomous helper robots like me!",
        "Decentralized QR health passports? What a thoughtful invention for emergencies!",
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
  ironman: {
    id: 'ironman',
    name: 'Iron Man',
    subtitle: 'Tony Stark // Genius, Billionaire, Engineer',
    universe: 'Marvel Avengers / Stark Industries',
    themeColor: '#ef4444',
    accentBg: 'rgba(239, 68, 68, 0.15)',
    badge: 'STARK INDUSTRIES',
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
        "YOLOv8 nano-architecture on a Raspberry Pi 5? Efficient edge compute. I respect lightweight hardware.",
        "9x6 MDP Grid World with Double DQN? Good way to prevent overestimation bias in decision systems.",
        "VendorPulse OCR with 3-way reconciliation—Stark Industries accounts payable could use that.",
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
};
