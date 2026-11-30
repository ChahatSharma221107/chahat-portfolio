import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'agri-rover-yolo',
    title: 'AI-Powered Agricultural Rover',
    category: 'COMPUTER VISION',
    tagline: 'Autonomous plant disease detection using YOLOv8n, OpenCV & embedded edge processing',
    description:
      'An ongoing robotics and computer vision project aimed at detecting foliar crop diseases in real-time. Built around a robotic rover chassis with camera sensor integration, training lightweight vision models using custom datasets, and deploying inference for precision agriculture.',
    problem:
      'Early crop disease identification is critical for precision farming. Traditional manual inspection across large agricultural fields is time-consuming, prone to human error, and delays crucial interventions.',
    approach:
      'Curated and prepared multi-class agricultural leaf disease datasets with bounding-box annotations across multiple datasets. Applied domain-specific augmentations (HSV jitter, synthetic shadowing, affine rotations) to simulate harsh field lighting. Trained a YOLOv8n detector with fine-tuned hyperparameters, analyzing precision-recall curves, confusion matrices, and inference latency for constrained edge hardware.',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Raspberry Pi 5', 'ROS (Exploration)', 'NumPy'],
    myContribution:
      'Dataset curation across multiple agricultural datasets, data augmentation pipeline, training YOLOv8n models, evaluating detection metrics (mAP, F1-score), designing serial camera capture pipelines in OpenCV, and prototyping embedded edge inference.',
    status: 'In Progress',
    imagePlaceholderType: 'rover',
    githubUrl: 'https://github.com/ChahatSharma221107/Plant-disease-AI_Dataset_training',
    highlights: [
      'Agricultural leaf disease dataset annotation & multi-dataset training',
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
    id: 'college-placement-predictor',
    title: 'College Placement Predictor',
    category: 'AI / ML',
    tagline: 'Predictive machine learning modeling for campus placement odds & candidate profile scoring',
    description:
      'An end-to-end machine learning system developed to assess student career profiles and predict placement probabilities. Evaluates multi-dimensional variables including CGPA, technical skills, competitive programming ratings, internship experience, and communication metrics.',
    problem:
      'Undergraduate students often lack empirical feedback on how their academic performance and technical skill distributions align with campus recruitment benchmarks.',
    approach:
      'Engineered an analytics and prediction pipeline utilizing feature extraction, one-hot encoding, and min-max normalization. Trained supervised classification baselines (Random Forest, Gradient Boosting, Logistic Regression) with hyperparameter grid search, providing interpretability through feature importance rankings.',
    technologies: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Flask'],
    myContribution:
      'Engineered data preprocessing and imputation pipeline, evaluated cross-validated classifier baselines, calibrated probability outputs, and formulated actionable feedback insights for student users.',
    status: 'Completed',
    imagePlaceholderType: 'placement',
    githubUrl: 'https://github.com/ChahatSharma221107/college-placement-predictor',
    highlights: [
      'Multi-factor feature correlation matrix across academic & skill metrics',
      'Supervised classification models with cross-validated ROC-AUC scoring',
      'Feature importance attribution identifying highest-impact placement variables',
      'Interactive prediction interface for instant candidate probability assessment',
    ],
    metrics: [
      { label: 'Algorithms', value: 'Random Forest / Ensemble' },
      { label: 'Pipeline', value: 'Scikit-Learn Preprocessing' },
      { label: 'Evaluation', value: 'ROC-AUC & F1-Score' },
      { label: 'Focus', value: 'Skill Gap Diagnostics' },
    ],
    featured: true,
    unlockCost: 25,
  },
  {
    id: 'nasiko-ai-platform',
    title: 'Nasiko — AI Development Platform',
    category: 'AI / ML',
    tagline: 'Next-generation AI-powered development platform & intelligent workspace for the future',
    description:
      'An ambitious software engineering and AI workspace designed to empower developers with intelligent tooling, automated workflows, and assisted project authoring. Bridges modern full-stack web engineering with intelligent assistive models.',
    problem:
      'Modern development environments often fragment developer focus across disjoint tools for code exploration, dependency orchestration, and AI-assisted workflows.',
    approach:
      'Architected a modular developer environment with responsive interface components, contextual assistance hooks, and structured project state management designed for scale.',
    technologies: ['TypeScript', 'React', 'Node.js', 'Tailwind CSS', 'AI Engineering', 'Vite'],
    myContribution:
      'Platform architecture, modular UI system design, developer workspace layout, integration hooks, and state synchronization for AI-assisted engineering.',
    status: 'In Progress',
    imagePlaceholderType: 'nasiko',
    githubUrl: 'https://github.com/ChahatSharma221107/nasiko',
    highlights: [
      'Modular developer workspace with real-time reactive interface',
      'Integration layer for AI-assisted developer workflows',
      'Modern full-stack TypeScript architecture with clean separation of concerns',
      'Extensible design tailored for next-generation developer tooling',
    ],
    metrics: [
      { label: 'Stack', value: 'TypeScript + React' },
      { label: 'Design System', value: 'Tailwind CSS' },
      { label: 'Scope', value: 'AI Dev Workspace' },
      { label: 'Status', value: 'Active Development' },
    ],
    featured: true,
    unlockCost: 30,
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
    githubUrl: 'https://github.com/ChahatSharma221107/Cipherverse_final',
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
    featured: true,
    unlockCost: 30,
  },
  {
    id: 'smart-health-travel-assistant',
    title: 'Smart Health Travel Assistant',
    category: 'WEB DEVELOPMENT',
    tagline: 'Decentralized emergency medical companion with QR health cards & facility discovery',
    description:
      'A team hackathon project engineered by Team Titans to provide travelers with instant medical access during transit emergencies. Features portable QR health cards, rapid hospital discovery, interactive symptom screening, and 16 curated emergency first-aid guides.',
    problem:
      'During travel or medical emergencies away from home, first responders lack immediate access to critical health records (allergies, blood type, emergency contacts), and travelers struggle to find verified medical facilities.',
    approach:
      'Architected a full-stack web application featuring offline-ready QR identification cards encoding emergency medical data. Integrated geographical mapping APIs to calculate nearest hospital routes and synthesized 16 standardized emergency clinical first-aid manuals.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Leaflet / Maps API', 'HTML5 Canvas', 'Local Storage'],
    myContribution:
      'Frontend system architecture, QR card generation canvas module, symptom screening logic flow, responsive medical dashboard UI, and mapping API integration during the hackathon sprint.',
    status: 'Completed',
    imagePlaceholderType: 'health',
    githubUrl: 'https://github.com/ChahatSharma221107/Health-App-Final-TeamTitans',
    highlights: [
      'Encrypted client-side QR health passport generation',
      'Proximity-based emergency clinic & hospital discovery',
      'Rule-based preliminary symptom check protocol',
      '16 offline-accessible first-aid procedures for instant trauma response',
    ],
    metrics: [
      { label: 'First-Aid Guides', value: '16 Categories' },
      { label: 'Format', value: 'Offline QR Cards' },
      { label: 'Context', value: 'Hackathon Sprint (Team Titans)' },
      { label: 'Role', value: 'Frontend & UI Core' },
    ],
    featured: true,
    unlockCost: 25,
  },
  {
    id: 'reinforcement-learning-gridworld',
    title: 'Reinforcement Learning & Epoch Training',
    category: 'REINFORCEMENT LEARNING',
    tagline: 'Deep learning training dynamics, epoch evaluation, and 9x6 grid-world tabular Q-learning',
    description:
      'An investigative deep learning and sequential decision-making repository exploring epoch-by-epoch loss convergence, evaluation metrics, and reinforcement learning agent dynamics across custom 9x6 grid-world obstacle environments.',
    problem:
      'Understanding agent policy convergence, gradient behavior across training epochs, exploration-exploitation trade-offs (epsilon decay), and credit assignment under sparse reward environments.',
    approach:
      'Formulated custom Markov Decision Processes (MDP) with a 9x6 grid environment featuring terminal reward states and dynamic hazard cells. Benchmarked tabular Q-learning against deep neural approximation models, tracking validation metrics and training trajectories.',
    technologies: ['Python', 'PyTorch', 'NumPy', 'Gymnasium / Gym', 'Matplotlib', 'Custom Simulator'],
    myContribution:
      'Environment design (state-space, action-space, transition dynamics), tabular Q-learning and TD(0) implementation, epoch training loops, validation loss benchmarking, and policy path trace visualization.',
    status: 'Active Exploration',
    imagePlaceholderType: 'gridworld',
    githubUrl: 'https://github.com/ChahatSharma221107/ChahatEpoch',
    highlights: [
      'Interactive 9x6 grid-world state exploration simulator',
      'Tabular Q-learning convergence and policy path trace',
      'Epoch-level gradient dynamics and metric logging',
      'Comparative study between value-based and exploratory policies',
    ],
    metrics: [
      { label: 'Grid Environment', value: '9 × 6 Custom' },
      { label: 'Methods', value: 'Q-Learning, TD(0), Epoch Loops' },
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
      'A data analytics and machine learning exploration into agricultural market trends. Leverages state, district, market, commodity, date, and price differentials (min, max, modal) to help farmers identify optimal selling windows and nearby mandi valuations.',
    problem:
      'Agricultural producers frequently suffer from asymmetric information, selling crops below market rate due to lack of transparent, localized mandi price trends.',
    approach:
      'Ingested and preprocessed historical commodity market records from the MandiMitra 2026 dataset alongside agricultural vision datasets. Engineered features including rolling averages, inter-market price spreads, and regional seasonality.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib', 'Streamlit / FastAPI'],
    myContribution:
      'Data pipeline design, cleaning anomalous entries, spatial-temporal feature engineering on mandi transactions, and modeling commodity price fluctuations across agricultural zones.',
    status: 'Research & Prototyping',
    imagePlaceholderType: 'mandimitra',
    githubUrl: 'https://github.com/ChahatSharma221107/Plant-disease-AI_Dataset_training',
    highlights: [
      'Granular schema: State, District, Market, Commodity, Arrival Date, Min/Max/Modal Price',
      'Analysis of seasonal supply shocks and regional price divergences',
      'Exploratory data analysis of agricultural market indicators',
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
    githubUrl: 'https://github.com/ChahatSharma221107/Chahat_Sharma-s_Portfolio',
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
    githubUrl: 'https://github.com/ChahatSharma221107/ChahatEpoch',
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
    id: 'pattern-magic-java',
    title: 'Pattern Magic & Epoch Challenges',
    category: 'AI / ML',
    tagline: 'Algorithmic geometric patterns, multidimensional matrix transformations & computational challenges',
    description:
      'A software engineering exploration into multidimensional arrays, nested looping logic, and geometric pattern synthesis written in Java and Python. Focuses on matrix symmetry, spiral traversals, and algorithmic complexity benchmarking.',
    problem:
      'Mastering computational thinking, memory layout of multi-dimensional arrays, and optimizing nested loop operations without redundant iterations.',
    approach:
      'Constructed algorithmic generators for concentric, fractal-like, and rotational patterns using 2D arrays, analyzing cache locality, iteration invariants, and challenge evaluations.',
    technologies: ['Java', 'Python', 'Algorithms', 'Data Structures', 'Matrix Computing'],
    myContribution:
      'Designed all geometric pattern algorithms, recursive matrix transformations, boundary coordinate traversals, and documentation.',
    status: 'Completed',
    imagePlaceholderType: 'pattern',
    githubUrl: 'https://github.com/ChahatSharma221107/ChahatEpochChallenege',
    highlights: [
      'Complex multidimensional array coordinate mappings',
      'Concentric diamond, spiral, and rotational matrix algorithms',
      'Algorithmic efficiency & memory footprint profiling',
    ],
    metrics: [
      { label: 'Language', value: 'Java / Python' },
      { label: 'Domain', value: 'Matrix Algorithms' },
      { label: 'Data Structures', value: '2D Arrays / Matrices' },
      { label: 'Focus', value: 'Algorithmic Rigor' },
    ],
    unlockCost: 15,
  },
  {
    id: 'student-data-management-java',
    title: 'Developer Tooling & Student Record Systems',
    category: 'WEB DEVELOPMENT',
    tagline: 'Git engineering workshops, file I/O persistence & structured academic record processing',
    description:
      'Hands-on technical engineering repositories including Git version control training sessions conducted for IOTA (Developer Community) and Java student information record processing with CSV serialization and transactional updates.',
    problem:
      'Equipping incoming engineers with practical version control paradigms and building reliable data processing tools without heavyweight external database overhead.',
    approach:
      'Engineered structured Git workshop repositories with branching simulations, alongside an object-oriented Java record layer with custom CSV serialization/deserialization and defensive exception handling.',
    technologies: ['Git', 'GitHub Workflows', 'Java', 'File I/O', 'CSV Parsing', 'OOP'],
    myContribution:
      'Curated IOTA Git session materials, hands-on repository exercises, designed OOP entity models, file read/write buffers, and search/filter algorithms.',
    status: 'Completed',
    imagePlaceholderType: 'student',
    githubUrl: 'https://github.com/ChahatSharma221107/Git-session-IOTA',
    highlights: [
      'Comprehensive IOTA Git & GitHub session workflows and branching lab',
      'Transactional CSV file persistence with safe rollback buffers',
      'Sorting and binary search filtering by student attributes',
      'Defensive exception handlers preventing file corruption',
    ],
    metrics: [
      { label: 'Community', value: 'IOTA Technical Lab' },
      { label: 'Tooling', value: 'Git & Java Streams' },
      { label: 'Architecture', value: 'Object-Oriented Design' },
      { label: 'Focus', value: 'Hands-on Engineering' },
    ],
    unlockCost: 15,
  },
];
