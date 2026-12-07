import { JourneyMilestone } from '../types';

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'btech-genesis',
    phase: 'GENESIS',
    title: 'Commencing B.Tech in CSE at IIIT Sri City',
    description:
      'Stepped into IIIT Sri City as part of the Class of 2029 (Roll No: S20250010044), embarking on an intensive Computer Science journey. Immersed in foundational computational thinking, discrete mathematics, and algorithmic problem solving.',
    period: '2025 (Genesis)',
    tags: ['Academic Foundation', 'IIIT Sri City', 'Class of 2029', 'C Programming'],
    icon: 'GraduationCap',
  },
  {
    id: 'programming-exploration',
    phase: 'EXPLORATION',
    title: 'Deepening Core Programming & Systems Thinking',
    description:
      'Transitioned from basics to writing structured code in C, C++, and Java. Explored memory allocation, pointer arithmetic, object-oriented principles, and matrix computing puzzles (Pattern Magic).',
    period: 'Foundations',
    tags: ['C/C++', 'Java OOP', 'Memory Allocation', 'Data Structures'],
    icon: 'Code2',
  },
  {
    id: 'joining-communities',
    phase: 'COMMUNITY',
    title: 'Engaging with Campus Technical & Cultural Ecosystems',
    description:
      'Stepped beyond solo coding to participate in student clubs. Discovered the synergy of peer learning, collaborative hacking, and campus community engagement.',
    period: 'Campus Induction',
    tags: ['Student Clubs', 'Peer Learning', 'Collaboration', 'Campus Life'],
    icon: 'Users',
  },
  {
    id: 'connexion-ec-leadership',
    phase: 'LEADERSHIP',
    title: 'ConnexIon IoT Club — Executive Committee Induction',
    description:
      'Joined in 2025 and appointed to the Executive Committee leading the AI/ML & Web Development wing. Began guiding club activities, technical bootcamps, and bridging physical hardware with intelligent models.',
    period: '2025 – Present',
    tags: ['Executive Committee', 'IoT & Embedded', 'AI/ML Wing', 'Technical Mentorship'],
    icon: 'Cpu',
  },
  {
    id: 'valiara-finance-club',
    phase: 'FINANCE & ANALYTICS',
    title: 'Valiara Finance Club — Financial Statement Analysis & Derivatives',
    description:
      'Member of the Financial Statement Analysis and Derivatives domains in Valiara, the Finance Club of IIIT Sri City, from November 2025 to September 2026 (10 months), while collaborating on financial allocation models and budgeting tasks.',
    period: 'Nov 2025 – Sep 2026',
    tags: ['Valiara Finance Club', 'Financial Statement Analysis', 'Derivatives', '10 Months'],
    icon: 'Users',
  },
  {
    id: 'gdg-aiml-involvement',
    phase: 'EXPANSION',
    title: 'GDG on Campus — AI/ML Domain Membership',
    description:
      'Joined the AI/ML domain in Google Developer Groups on Campus in 2026. Engaged in collaborative machine learning study tracks, developer hack nights, and applied AI initiatives.',
    period: '2026 – Present',
    tags: ['GDG on Campus', 'Machine Learning', 'Open Source', 'Dev Community'],
    icon: 'Globe',
  },
  {
    id: 'computer-vision-rover',
    phase: 'ENGINEERING',
    title: 'Agricultural Rover & Plant Disease AI',
    description:
      'Trained a computer vision and machine learning model for plant disease detection for ConnexIon, the IoT Club of IIIT Sri City, prepared for edge deployment compatibility on Raspberry Pi 5.',
    period: 'Club Project',
    tags: ['Computer Vision', 'Machine Learning', 'Plant Disease Detection', 'Raspberry Pi 5', 'ConnexIon'],
    icon: 'Eye',
  },
  {
    id: 'reinforcement-learning-labs',
    phase: 'RESEARCH',
    title: 'Reinforcement Learning & Sequential Decision Dynamics',
    description:
      'Dived into tabular and deep reinforcement learning. Engineered custom 9x6 grid-world environments, simulated Q-learning policies, and investigated Double DQN and PPO exploration dynamics.',
    period: 'Active Research',
    tags: ['Reinforcement Learning', 'Markov Decision Processes', 'Q-Learning', 'DQN'],
    icon: 'BrainCircuit',
  },
  {
    id: 'hackathon-health-assistant',
    phase: 'HACKATHONS',
    title: 'Hackathon Innovation: Smart Health Travel Companion',
    description:
      'Teamed up for high-intensity hackathon building. Architected a decentralized QR emergency medical card system with offline first-aid guides and hospital locator integrations under tight deadlines.',
    period: 'Hackathon Sprint',
    tags: ['Hackathon', 'Rapid Prototyping', 'Healthcare Tech', 'Frontend Core'],
    icon: 'Rocket',
  },
  {
    id: 'nirvana-creative-utkrista',
    phase: 'CULTURE & IMPACT',
    title: "Nirvana Executive Committee: Cipherverse (Utkrista 2026) & Event Leadership",
    description:
      "Joined Nirvana in 2026 and serving as an Executive Committee Member. Combined creative storytelling with technical execution by building \"Cipherverse\" in collaboration with Abhishek Kapde for Nirvana's event at Utkrista 2026, alongside organizing campus cultural experiences.",
    period: '2026 – Present',
    tags: ['Executive Committee', 'Creative Technology', 'Event Platform', 'Collaboration'],
    icon: 'Sparkles',
  },
];

export const beyondCodePillars = [
  {
    id: 'leadership',
    title: 'Leadership & Technical Direction',
    subtitle: 'Steering Teams Toward Concrete Outcomes',
    description:
      'As an Executive Committee member at ConnexIon IoT Club, leadership means more than delegation — it means setting technical standards, actively listening to peer ideas, designing inclusive recruitment cycles, and ensuring every workshop delivers tangible, hands-on learning.',
    icon: 'ShieldCheck',
    color: 'cyan',
  },
  {
    id: 'community',
    title: 'Community Empowerment & Peer Mentorship',
    subtitle: 'Lifting Others as We Climb',
    description:
      'Active involvement in GDG on Campus and campus study circles has taught me that true understanding comes from explaining concepts to others. Fostering an environment where undergraduates can fearlessly ask questions and build together is central to my ethos.',
    icon: 'Users',
    color: 'violet',
  },
  {
    id: 'creativity',
    title: 'Creative Technology & Interactive Narratives',
    subtitle: 'Where Art Meets Algorithmic Code',
    description:
      "Through Nirvana's cultural initiatives, I merged software engineering with interactive storytelling — co-building \"Cipherverse\" with Abhishek Kapde for Utkrista 2026 to deliver a live collaborative event experience.",
    icon: 'Sparkles',
    color: 'amber',
  },
  {
    id: 'resilience',
    title: 'Experimental Resilience & Curiosity',
    subtitle: 'Embracing the Bug as a Teacher',
    description:
      'Whether tuning an RL agent that repeatedly gets stuck in local minima, or debugging serial port drops between a camera sensor and companion board, engineering is fundamentally about persistence, methodical hypothesis testing, and intellectual humility.',
    icon: 'Lightbulb',
    color: 'blue',
  },
];
