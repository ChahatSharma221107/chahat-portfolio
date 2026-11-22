import { JourneyMilestone } from '../types';

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'btech-genesis',
    phase: 'GENESIS',
    title: 'Commencing B.Tech in CSE at IIIT Sri City',
    description:
      'Stepped into IIIT Sri City, embarking on an intensive Computer Science journey. Immersed in foundational computational thinking, discrete mathematics, and algorithmic problem solving.',
    period: 'Year 1 / Semester 1 [Editable]',
    tags: ['Academic Foundation', 'IIIT Sri City', 'Discrete Math', 'C Programming'],
    icon: 'GraduationCap',
  },
  {
    id: 'programming-exploration',
    phase: 'EXPLORATION',
    title: 'Deepening Core Programming & Systems Thinking',
    description:
      'Transitioned from basics to writing structured code in C, C++, and Java. Explored memory allocation, pointer arithmetic, object-oriented principles, and matrix computing puzzles (Pattern Magic).',
    period: 'Year 1 / Semester 2 [Editable]',
    tags: ['C/C++', 'Java OOP', 'Memory Allocation', 'Data Structures'],
    icon: 'Code2',
  },
  {
    id: 'joining-communities',
    phase: 'COMMUNITY',
    title: 'Engaging with Campus Technical & Cultural Ecosystems',
    description:
      'Stepped beyond solo coding to participate in student clubs. Discovered the synergy of peer learning, collaborative hacking, and campus community engagement.',
    period: 'Year 1 - Year 2 Transition [Editable]',
    tags: ['Student Clubs', 'Peer Learning', 'Collaboration', 'Campus Life'],
    icon: 'Users',
  },
  {
    id: 'connexion-ec-leadership',
    phase: 'LEADERSHIP',
    title: 'ConnexIon IoT Club — Executive Committee Induction',
    description:
      'Appointed to the Executive Committee leading the AI/ML & Web Development wing. Began guiding club activities, technical bootcamps, and bridging physical hardware with intelligent models.',
    period: 'UG2 (Current)',
    tags: ['Executive Committee', 'IoT & Embedded', 'AI/ML Wing', 'Technical Mentorship'],
    icon: 'Cpu',
  },
  {
    id: 'gdg-aiml-involvement',
    phase: 'EXPANSION',
    title: 'GDG on Campus — AI/ML Domain Membership',
    description:
      'Joined the AI/ML domain in Google Developer Groups on Campus. Engaged in collaborative machine learning study tracks, developer hack nights, and applied AI initiatives.',
    period: 'UG2 (Current)',
    tags: ['GDG on Campus', 'Machine Learning', 'Open Source', 'Dev Community'],
    icon: 'Globe',
  },
  {
    id: 'computer-vision-rover',
    phase: 'ENGINEERING',
    title: 'Agricultural Rover & Computer Vision Investigation',
    description:
      'Initiated hands-on computer vision R&D. Fine-tuned YOLOv8n models for foliar disease detection, curated specialized leaf datasets, and explored camera sensor integration with Raspberry Pi 5.',
    period: 'UG2 (Current)',
    tags: ['Computer Vision', 'YOLOv8', 'OpenCV', 'Raspberry Pi 5', 'AgriTech'],
    icon: 'Eye',
  },
  {
    id: 'reinforcement-learning-labs',
    phase: 'RESEARCH',
    title: 'Reinforcement Learning & Sequential Decision Dynamics',
    description:
      'Dived into tabular and deep reinforcement learning. Engineered custom 9x6 grid-world environments, simulated Q-learning policies, and investigated Double DQN and PPO exploration dynamics.',
    period: 'UG2 (Current)',
    tags: ['Reinforcement Learning', 'Markov Decision Processes', 'Q-Learning', 'DQN'],
    icon: 'BrainCircuit',
  },
  {
    id: 'hackathon-health-assistant',
    phase: 'HACKATHONS',
    title: 'Hackathon Innovation: Smart Health Travel Companion',
    description:
      'Teamed up for high-intensity hackathon building. Architected a decentralized QR emergency medical card system with offline first-aid guides and hospital locator integrations under tight deadlines.',
    period: 'Recent Sprint [Editable]',
    tags: ['Hackathon', 'Rapid Prototyping', 'Healthcare Tech', 'Frontend Core'],
    icon: 'Rocket',
  },
  {
    id: 'nirvana-creative-samrat',
    phase: 'CULTURE & IMPACT',
    title: 'Nirvana Fest: Samrat of Bharatvarsha & Event Leadership',
    description:
      'Combined creative storytelling with technical craftsmanship by designing the interactive strategy game "Samrat of Bharatvarsha" for Nirvana, while organizing campus cultural experiences.',
    period: 'Campus Fest [Editable]',
    tags: ['Creative Technology', 'Game Architecture', 'Cultural Leadership', 'Event Production'],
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
      'Through Nirvana cultural initiatives, I merged coding with game design and historical immersion — crafting interactive experiences like "Samrat of Bharatvarsha" that captivated dozens of campus participants in competitive live play.',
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
