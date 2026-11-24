import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'agri-rover-yolo',
    title: 'AI-Powered Agricultural Rover',
    category: 'COMPUTER VISION',
    tagline: 'Autonomous plant disease detection using YOLOv8n, OpenCV & embedded edge processing',
    description:
      'An ongoing robotics and computer vision project aimed at detecting foliar crop diseases in real-time. Built around a robotic rover chassis with camera sensor integration, training lightweight vision models, and exploring deployment on Raspberry Pi 5.',
    problem:
      'Early crop disease identification is critical for precision farming. Traditional manual inspection across large agricultural fields is time-consuming, prone to human error, and delays crucial interventions.',
    approach:
      'Curated and prepared multi-class agricultural leaf disease datasets with bounding-box annotations. Applied domain-specific augmentations (HSV jitter, synthetic shadowing, affine rotations) to simulate harsh field lighting. Trained a YOLOv8n (nano) detector with fine-tuned hyperparameters, analyzing precision-recall curves, confusion matrices, and inference latency for constrained edge hardware.',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Raspberry Pi 5', 'ROS (Exploration)', 'NumPy'],
    myContribution:
      'Dataset curation, data augmentation pipeline, training YOLOv8n models, evaluating detection metrics (mAP, F1-score), designing serial camera capture pipelines in OpenCV, and prototyping embedded inference on Raspberry Pi 5.',
    status: 'In Progress',
    imagePlaceholderType: 'rover',
    githubUrl: 'https://github.com/chahatsharma/agri-rover-vision',
    highlights: [
      'Agricultural leaf disease dataset annotation & augmentation',
      'YOLOv8n nano-architecture for low-latency edge deployment',
      'Exploration of Raspberry Pi 5 + camera module hardware integration',
      'Confusion matrix analysis across healthy vs diseased crop leaves',
    ],
    metrics: [
      { label: 'Architecture', value: 'YOLOv8n' },
      { label: 'Target Hardware', value: 'Raspberry Pi 5' },
      { label: 'Pipeline', value: 'OpenCV Realtime' },
      { label: 'Status', value: 'Active R&D' },
    ],
    featured: true,
    unlockCost: 40,
  },
  {
    id: 'reinforcement-learning-gridworld',
    title: 'Reinforcement Learning Experiments',
    category: 'REINFORCEMENT LEARNING',
    tagline: 'Tabular & Deep RL agent dynamics across custom 9x6 grid-worlds, DQN & policy optimization',
    description:
      'A deep dive into sequential decision-making and optimal policy convergence. Implements tabular Q-learning and Temporal Difference (TD) learning on custom 9x6 grid-world obstacle environments, alongside study and implementation of DQN, Double DQN, and PPO architectures.',
    problem:
      'Understanding agent policy convergence, exploration-exploitation trade-offs (epsilon decay), credit assignment under sparse rewards, and the stability of target networks in deep value-based methods.',
    approach:
      'Formulated custom Markov Decision Processes (MDP). Engineered a 9x6 grid environment with terminal reward states, dynamic hazard cells, and variable discount factors (gamma). Simulated Bellman optimality equations, analyzed Q-table state heatmaps, and explored neural network approximations via DQN and Double DQN to mitigate overestimation bias.',
    technologies: ['Python', 'PyTorch', 'NumPy', 'Gymnasium / Gym', 'Matplotlib', 'Custom Simulator'],
    myContribution:
      'Environment design (state-space, action-space, transition dynamics), tabular Q-learning and TD(0) implementation, hyperparameter tuning (learning rate alpha, epsilon-greedy schedule), reward function shaping, and Deep Q-Network prototyping.',
    status: 'Active Exploration',
    imagePlaceholderType: 'gridworld',
    githubUrl: 'https://github.com/chahatsharma/reinforcement-learning-labs',
    highlights: [
      'Interactive 9x6 grid-world state exploration simulator',
      'Tabular Q-learning convergence and policy path trace',
      'Double DQN target network stabilization studies',
      'Comparative study between value-based (Q-learning) and policy-based (PPO) methods',
    ],
    metrics: [
      { label: 'Grid Environment', value: '9 × 6 Custom' },
      { label: 'Methods', value: 'Q-Learning, DQN, Double DQN' },
      { label: 'Exploration', value: 'Epsilon-Greedy Decay' },
      { label: 'Policy Trace', value: 'Real-time Canvas' },
    ],
    featured: true,
    unlockCost: 0, // Unlocked by default as introductory lab
  },
  {
    id: 'mandimitra-price-advisor',
    title: 'MandiMitra — Farmer Price Advisor',
    category: 'AI / ML',
    tagline: 'Agricultural mandi market intelligence, price trends & commodity analytics',
    description:
      'A data analytics and machine learning platform exploring agricultural market trends. Leverages state, district, market, commodity, date, and price differentials (min, max, modal) to help farmers identify optimal selling windows and nearby mandi valuations.',
    problem:
      'Agricultural producers frequently suffer from asymmetric information, selling crops below market rate due to lack of transparent, localized mandi price trends.',
    approach:
      'Ingested and preprocessed historical commodity market records from the MandiMitra 2026 dataset. Engineered features including rolling averages, inter-market price spreads, and regional seasonality. Designed exploratory dashboards and regression baselines for forecasting modal price trajectories.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib', 'Streamlit / FastAPI'],
    myContribution:
      'Data pipeline design, cleaning anomalous entries, spatial-temporal feature engineering on mandi transactions, and modeling commodity price fluctuations across agricultural zones.',
    status: 'Research & Prototyping',
    imagePlaceholderType: 'mandimitra',
    githubUrl: 'https://github.com/chahatsharma/mandimitra-price-advisor',
    highlights: [
      'Granular schema: State, District, Market, Commodity, Arrival Date, Min/Max/Modal Price',
      'Analysis of seasonal supply shocks and regional price divergences',
      'Exploratory data analysis of MandiMitra 2026 Kaggle dataset',
      'Transparent price advisor dashboard concept for rural producers',
    ],
    metrics: [
      { label: 'Data Domain', value: 'Agricultural Mandis' },
      { label: 'Key Metric', value: 'Modal Price Trends' },
      { label: 'Dataset', value: 'MandiMitra 2026' },
      { label: 'Stack', value: 'Python / ML Analytics' },
    ],
    featured: true,
    unlockCost: 30,
  },
  {
    id: 'smart-health-travel-assistant',
    title: 'Smart Health Travel Assistant',
    category: 'WEB DEVELOPMENT',
    tagline: 'Decentralized emergency medical companion with QR health cards & facility discovery',
    description:
      'A team hackathon project engineered to provide travelers with instant medical access during transit emergencies. Features portable QR health cards, rapid hospital discovery, interactive symptom screening, and 16 curated emergency first-aid guides.',
    problem:
      'During travel or medical emergencies away from home, first responders lack immediate access to critical health records (allergies, blood type, emergency contacts), and travelers struggle to find verified medical facilities.',
    approach:
      'Architected a full-stack web application featuring offline-ready QR identification cards encoding emergency medical data. Integrated geographical mapping APIs to calculate nearest hospital routes and synthesized 16 standardized emergency clinical first-aid manuals.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Leaflet / Maps API', 'HTML5 Canvas', 'Local Storage'],
    myContribution:
      'Frontend system architecture, QR card generation canvas module, symptom screening logic flow, responsive medical dashboard UI, and mapping API integration during the hackathon.',
    status: 'Completed',
    imagePlaceholderType: 'health',
    githubUrl: 'https://github.com/chahatsharma/smart-health-travel-assistant',
    highlights: [
      'Encrypted client-side QR health passport generation',
      'Proximity-based emergency clinic & hospital discovery',
      'Rule-based preliminary symptom check protocol',
      '16 offline-accessible first-aid procedures for instant trauma response',
    ],
    metrics: [
      { label: 'First-Aid Guides', value: '16 Categories' },
      { label: 'Format', value: 'Offline QR Cards' },
      { label: 'Context', value: 'Hackathon Sprint' },
      { label: 'Role', value: 'Frontend & UI Core' },
    ],
    featured: true,
    unlockCost: 25,
  },
  {
    id: 'vendorpulse-procurement',
    title: 'VendorPulse — Enterprise Invoice Intelligence',
    category: 'WEB DEVELOPMENT',
    tagline: 'Automated invoice OCR, three-way procurement matching & business intelligence',
    description:
      'A software engineering and data processing application designed to streamline accounts payable. Uses document OCR pipelines, 3-way reconciliation (Purchase Order vs Receiving Report vs Invoice), and financial metrics visualization.',
    problem:
      'Discrepancies between purchase orders, delivery notes, and vendor invoices lead to invoice fraud, overpayments, and hours of manual auditing.',
    approach:
      'Engineered an automated matching engine comparing line items, quantities, unit prices, and tax computations. Provided visual variance alerts for mismatch tolerances and calculated projected payment outflows.',
    technologies: ['Python', 'FastAPI', 'OCR Libraries', 'JavaScript', 'Tailwind CSS', 'SQL Database'],
    myContribution:
      'Designed three-way reconciliation algorithm, data schema for purchase orders and invoices, tolerance verification rules, and interactive vendor analytics dashboard.',
    status: 'Completed',
    imagePlaceholderType: 'vendor',
    githubUrl: 'https://github.com/chahatsharma/vendorpulse-ocr',
    highlights: [
      'Automated line-item comparison across 3-way documents',
      'Tolerance threshold discrepancy flagging engine',
      'Payment schedule and expense forecasting charts',
      'Clean enterprise dashboard UI for accounting teams',
    ],
    metrics: [
      { label: 'Matching Engine', value: '3-Way Discrepancy Check' },
      { label: 'Architecture', value: 'FastAPI + Modern Web' },
      { label: 'Processing', value: 'Automated Verification' },
      { label: 'Data', value: 'Structured PO & Invoices' },
    ],
    unlockCost: 35,
  },
  {
    id: 'samrat-of-bharatvarsha',
    title: 'Samrat of Bharatvarsha',
    category: 'WEB DEVELOPMENT',
    tagline: 'Historic interactive strategy & kingdom management game built for Nirvana cultural event',
    description:
      'A bespoke interactive web strategy game created for a major event hosted by Nirvana (IIIT Sri City Cultural Club). Players step into the role of ancient rulers balancing economy, diplomacy, army mobilization, and civic decisions.',
    problem:
      'Creating an engaging, historically grounded digital experience for campus festival participants that blended competitive strategic gameplay with responsive web design.',
    approach:
      'Modeled turn-based state machines tracking food reserves, treasury, military readiness, and public contentment. Implemented branched narrative events where each imperial decree dynamically impacted kingdom metrics and leaderboard rankings.',
    technologies: ['JavaScript', 'HTML5', 'CSS3 / Animations', 'Web Audio API', 'Event State Machine'],
    myContribution:
      'Game mechanics design, state engine implementation, responsive visual art styling, Nirvana event deployment, and live session moderation for student participants.',
    status: 'Completed',
    imagePlaceholderType: 'samrat',
    githubUrl: 'https://github.com/chahatsharma/samrat-of-bharatvarsha',
    highlights: [
      'Dynamic multi-variable kingdom simulation engine',
      'Turn-based event branching with strategic consequences',
      'Atmospheric ancient Indian aesthetic with audio-visual immersion',
      'Live event engagement with real-time participant scoring',
    ],
    metrics: [
      { label: 'Platform', value: 'Nirvana Campus Fest' },
      { label: 'Engine', value: 'Custom State Machine' },
      { label: 'Experience', value: 'Interactive Strategy' },
      { label: 'Audience', value: 'University Community' },
    ],
    unlockCost: 20,
  },
  {
    id: 'cipherverse-cryptography',
    title: 'CipherVerse — WW2 Cryptographic Challenge',
    category: 'WEB DEVELOPMENT',
    tagline: 'Interactive cryptanalysis laboratory exploring ADFGVX and Polybius cipher mechanics',
    description:
      'An educational and interactive cryptography platform inspired by World War II intelligence history. Users explore historical cipher principles, encode secret communications, and decrypt intercepted communications through guided algorithmic challenges.',
    problem:
      'Classical cryptography concepts are often taught in dry theoretical math, making it difficult for students to visualize matrix substitution, transposition, and frequency analysis.',
    approach:
      'Built interactive visual decoders for the German Army ADFGVX cipher and Polybius square substitution. Users see step-by-step matrix transposition, fractionating substitutions, and key-based column permutations in real time.',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Cryptographic Algorithms', 'CSS Grid Animations'],
    myContribution:
      'Implementation of classical cipher algorithms (ADFGVX, Polybius, Columnar Transposition), dynamic matrix visualization, and interactive cryptanalysis exercises.',
    status: 'Completed',
    imagePlaceholderType: 'cipher',
    githubUrl: 'https://github.com/chahatsharma/cipherverse',
    highlights: [
      'Interactive ADFGVX substitution & transposition matrix',
      'Step-by-step cryptographic fractionating visualization',
      'Historical narrative backdrop from 1918 WW1/WW2 cipher history',
      'Real-time encode/decode engine with custom keyword support',
    ],
    metrics: [
      { label: 'Ciphers', value: 'ADFGVX, Polybius, Transposition' },
      { label: 'Visuals', value: 'Matrix Step-by-Step' },
      { label: 'Tech', value: 'Interactive Algorithms' },
      { label: 'Theme', value: 'Historical Intelligence' },
    ],
    unlockCost: 30,
  },
  {
    id: 'pattern-magic-java',
    title: 'Pattern Magic',
    category: 'AI / ML',
    tagline: 'Algorithmic geometric patterns, multidimensional matrix transformations & visualization',
    description:
      'A software engineering exploration into multidimensional arrays, nested looping logic, and geometric pattern synthesis written in Java. Focuses on matrix symmetry, spiral traversals, and algorithmic complexity.',
    problem:
      'Mastering computational thinking, memory layout of multi-dimensional arrays, and optimizing nested loop operations without redundant iterations.',
    approach:
      'Constructed algorithmic generators for concentric, fractal-like, and rotational patterns using 2D arrays, analyzing cache locality and iteration invariants.',
    technologies: ['Java', 'Algorithms', 'Data Structures', 'Matrix Computing'],
    myContribution:
      'Designed all geometric pattern algorithms, recursive matrix transformations, boundary coordinate traversals, and documentation.',
    status: 'Completed',
    imagePlaceholderType: 'pattern',
    githubUrl: 'https://github.com/chahatsharma/pattern-magic-java',
    highlights: [
      'Complex multidimensional array coordinate mappings',
      'Concentric diamond, spiral, and rotational matrix algorithms',
      'Algorithmic efficiency & memory footprint profiling',
    ],
    metrics: [
      { label: 'Language', value: 'Java' },
      { label: 'Domain', value: 'Matrix Algorithms' },
      { label: 'Data Structures', value: '2D Arrays / Matrices' },
      { label: 'Focus', value: 'Algorithmic Rigor' },
    ],
    unlockCost: 15,
  },
  {
    id: 'student-data-management-java',
    title: 'Student Data Management System',
    category: 'WEB DEVELOPMENT',
    tagline: 'Robust file I/O persistence, CSV serialization & structured academic record processing',
    description:
      'A reliable student information processing tool built in Java. Implements file persistence with CSV serialization, search indexing, sorting algorithms, input validation, and transactional record updates.',
    problem:
      'Ensuring data integrity, exception safety, and parsing robustness during local file persistence without relying on heavy external database engines.',
    approach:
      'Engineered an object-oriented data layer with custom CSV serialization/deserialization handlers, defensive exception handling for malformed rows, and in-memory indexing for constant-time lookups.',
    technologies: ['Java', 'File I/O', 'CSV Parsing', 'OOP', 'Data Validation'],
    myContribution:
      'Designed OOP entity models, file read/write buffers, search and filter algorithms, and student report generation logic.',
    status: 'Completed',
    imagePlaceholderType: 'student',
    githubUrl: 'https://github.com/chahatsharma/student-record-system',
    highlights: [
      'Transactional CSV file persistence with safe rollback buffers',
      'Sorting and binary search filtering by student attributes',
      'Validation schema preventing data corruption on malformed records',
    ],
    metrics: [
      { label: 'Language', value: 'Java' },
      { label: 'Persistence', value: 'CSV File Stream I/O' },
      { label: 'Architecture', value: 'Object-Oriented Design' },
      { label: 'Robustness', value: 'Defensive Exception Handlers' },
    ],
    unlockCost: 15,
  },
];
