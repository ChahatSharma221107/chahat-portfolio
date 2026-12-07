import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'college-placement-predictor',
    title: 'College Placement Predictor',
    category: 'MACHINE LEARNING',
    projectType: 'Personal Project',
    collaborationOrEvent: 'Personal Machine Learning Project',
    tagline: 'Supervised classification web app predicting campus placement likelihood from CGPA & IQ',
    description:
      'A personal machine learning project that trains a Logistic Regression classifier on the Kaggle College Placement Dataset to predict whether a student is likely to be placed based on CGPA and IQ scores, deployed through an interactive Streamlit interface.',
    problem:
      'Providing students with a straightforward, interactive way to explore how academic CGPA and aptitude metrics correlate with historical campus placement outcomes.',
    approach:
      'Cleaned and split the CSV placement dataset (80/20 train-test split) in Python, trained a Scikit-Learn LogisticRegression classifier on CGPA and IQ features, serialized the model with Joblib, and built a Streamlit frontend displaying binary predictions and predicted probabilities.',
    technologies: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Streamlit', 'Joblib'],
    contributionLabel: 'Individual Implementation',
    myContribution:
      'Built the data loading and Logistic Regression training script (train.py), serialized the trained classifier, and created the interactive Streamlit prediction web app (app.py).',
    status: 'Completed',
    imagePlaceholderType: 'placement',
    githubUrl: 'https://github.com/ChahatSharma221107/college-placement-predictor',
    liveDemoUrl: 'https://college-placement-predictor-3x2qkjp6mqwpwyrkyqrfqg.streamlit.app/',
    highlights: [
      'Trained Scikit-Learn LogisticRegression model on Kaggle College Placement CSV data',
      'Inputs: CGPA (0.0–10.0) and IQ slider (70–150) with probability estimation',
      'Model persistence via Joblib and cached loading in Streamlit',
      'Live interactive web deployment on Streamlit Community Cloud',
    ],
    metrics: [
      { label: 'Model', value: 'Logistic Regression' },
      { label: 'Features', value: 'CGPA & IQ' },
      { label: 'Interface', value: 'Streamlit Web App' },
      { label: 'Type', value: 'Personal ML Project' },
    ],
    featured: true,
    unlockCost: 0,
  },
  {
    id: 'cipherverse-utkrista',
    title: 'Cipherverse',
    category: 'WEB DEVELOPMENT',
    projectType: 'Event Project',
    collaborationOrEvent: "Collab with Abhishek Kapde • Nirvana's Event at Utkrista 2026",
    tagline: 'Cold War cryptanalysis CTF platform (Operation Janus) built for Nirvana at Utkrista 2026',
    description:
      'An interactive Capture-the-Flag (CTF) and Cold War cryptanalysis web platform built in collaboration with Abhishek Kapde for Nirvana’s event at Utkrista 2026. Players operate out of Hut 99 across 15 intercept rounds with agency branching, timed dilemmas, a live DEFCON clock, and a real-time leaderboard.',
    problem:
      'Running an engaging, multi-team cryptographic event at Utkrista 2026 required a full-featured, tamper-resistant platform supporting branching storylines, live scoring, and moderator controls.',
    approach:
      'Engineered with Next.js 14 App Router, TypeScript, and Tailwind CSS using a dual database adapter (Supabase PostgreSQL with RLS for production and local SQLite via better-sqlite3). Includes stateless HMAC sessions, SHA-256 answer verification, rate limiting, Web Audio API synthesized sound effects, and a High Command HQ admin dashboard.',
    technologies: ['Next.js 14', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase', 'SQLite', 'Framer Motion', 'Web Audio API'],
    contributionLabel: 'Event & Team Context',
    myContribution:
      "Developed collaboratively with Abhishek Kapde specifically for Nirvana's event at Utkrista 2026, spanning the 15-round campaign engine, classical cipher pamphlet, leaderboard/big-screen display, and admin tooling.",
    status: 'Completed',
    imagePlaceholderType: 'cipher',
    previewImage: '/projects/cipherverse-scene.svg',
    previewImageAlt: 'Cipherverse Operation Janus Bletchley Park Hut 99 tactical radar visual',
    githubUrl: 'https://github.com/ChahatSharma221107/Cipherverse_2',
    highlights: [
      '15 classified rounds across 3 historical acts with CIA vs. KGB branching',
      '180-second timed moral dilemmas, Burn Meter penalties & Master Keyring Vault',
      'Live DEFCON escalation clock, Big Screen leaderboard & High Command Admin HQ',
      'Dual Supabase PostgreSQL / SQLite persistence with HMAC sessions & SHA-256 verification',
    ],
    metrics: [
      { label: 'Event', value: 'Nirvana @ Utkrista 2026' },
      { label: 'Collaboration', value: 'With Abhishek Kapde' },
      { label: 'Stack', value: 'Next.js 14 + Supabase' },
      { label: 'Format', value: '15-Round Cipher CTF' },
    ],
    featured: true,
    unlockCost: 25,
  },
  {
    id: 'docstring-readme-agents',
    title: 'Docstring Generation Agent & Project README Generation Agent',
    category: 'AI AGENT',
    projectType: 'Hackathon Project',
    collaborationOrEvent: 'Epoch Hackathon • 1st Semester B.Tech',
    tagline: 'Multi-agent AI developer tool automating Python docstrings and project README generation',
    description:
      'One of my first hackathon projects after joining college, developed during an Epoch Hackathon in my first semester of B.Tech. Implements two specialized AI agents—a Docstring Generation Agent and a Project README Generation Agent—using a Planner, Generator, and self-validation loop.',
    problem:
      'Writing consistent Python docstrings and comprehensive project README files manually slows down developer workflows, especially during rapid prototyping.',
    approach:
      'Designed a modular Python multi-agent pipeline powered by the OpenAI API (gpt-4o-mini) with TaskPlanner, DocstringAgent, ReadmeAgent, and OutputValidator stages. Exposed both a CLI (--docstring / --readme) and a FastAPI + Jinja2 web interface for uploading Python files or scanning nested project folders.',
    technologies: ['Python', 'FastAPI', 'OpenAI API', 'Pydantic', 'Jinja2', 'Uvicorn'],
    contributionLabel: 'Hackathon Implementation',
    myContribution:
      'Built during the Epoch Hackathon in my first semester of B.Tech, implementing the multi-agent planner/generator/validator workflow, file-reading utilities, CLI entrypoint, and FastAPI web UI.',
    status: 'Completed',
    imagePlaceholderType: 'docstring',
    githubUrl: 'https://github.com/ChahatSharma221107/ChahatEpoch',
    highlights: [
      'Multi-agent workflow: TaskPlanner -> Generator Agent -> OutputValidator review loop',
      'DocstringAgent annotates uploaded or local Python files while handling empty files safely',
      'ReadmeAgent scans nested Python project directories to synthesize structured README.md files',
      'Dual execution modes: CLI flags (--docstring / --readme) and FastAPI + Jinja2 web app',
    ],
    metrics: [
      { label: 'Event', value: 'Epoch Hackathon (Sem 1)' },
      { label: 'Architecture', value: 'Planner-Gen-Validator' },
      { label: 'Interfaces', value: 'FastAPI Web + CLI' },
      { label: 'Domain', value: 'Developer Tooling' },
    ],
    featured: true,
    unlockCost: 20,
  },
  {
    id: 'smart-health-travel-assistant',
    title: 'Smart Health Travel Assistant',
    category: 'WEB DEVELOPMENT',
    projectType: 'Hackathon Project',
    collaborationOrEvent: 'Team Titans • Collaborative Hackathon Project',
    tagline: 'Client-side emergency travel companion with QR health cards, symptom checker & first-aid guides',
    description:
      'Developed as part of Team Titans (with Khyati and Sahasra), this client-side healthcare support web app assists travelers during medical emergencies with URL-encoded QR health cards, a rule-based symptom checker, 16 first-aid guides, nearby hospital lookup, and voice read-aloud support.',
    problem:
      'Travelers facing medical emergencies away from home often lack instant access to critical health details, nearby hospital directions, and structured first-aid guidance.',
    approach:
      'Built a lightweight, zero-backend web application in HTML, CSS, and vanilla JavaScript. Encodes medical profile fields into shareable QR codes via QRCode.js, evaluates 15 symptoms via rule-based triage, maps nearby hospitals with the browser Geolocation API and Google Maps, and reads guidance aloud with the Web Speech API.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'QRCode.js', 'Geolocation API', 'Web Speech API'],
    contributionLabel: 'Team Titans Context',
    myContribution:
      'Led development as part of Team Titans alongside teammates Khyati and Sahasra, building the core interface, QR health card encoding/profile view, symptom guidance logic, and emergency utilities.',
    status: 'Completed',
    imagePlaceholderType: 'health',
    githubUrl: 'https://github.com/ChahatSharma221107/Health-App-Final-TeamTitans',
    highlights: [
      'URL-encoded QR Health Card generator & profile viewer (QRCode.js) with no backend required',
      'Rule-based Symptom Checker covering 15 symptoms with risk levels and care guidance',
      'Dedicated First Aid module covering 16 common emergency scenarios',
      'Geolocation-powered Google Maps hospital finder, tel:112 dialing & Web Speech API voice output',
    ],
    metrics: [
      { label: 'Team', value: 'Team Titans (3 Members)' },
      { label: 'First-Aid Guides', value: '16 Scenarios' },
      { label: 'Architecture', value: '100% Client-Side Web' },
      { label: 'Accessibility', value: 'Web Speech API' },
    ],
    featured: true,
    unlockCost: 20,
  },
  {
    id: 'aura-bride-luxe',
    title: 'Aura Bride Luxe',
    category: 'WEB DEVELOPMENT',
    projectType: 'Hackathon Project',
    collaborationOrEvent: 'Summer Break Salon Hackathon • Built with Lovable',
    tagline: 'Luxury bridal salon marketplace & booking UI crafted with Lovable during a salon hackathon',
    description:
      'A luxury bridal salon discovery and appointment booking website created using Lovable during a salon hackathon in my summer break. Designed with a cohesive crimson, ivory, and gold visual system featuring a filterable studio directory, multi-step booking flow, and dual Bride/Salon dashboards.',
    problem:
      'Designing an intuitive, upscale digital storefront where brides can compare bridal makeup studios, filter by neighborhood and package tier, and schedule appointments smoothly.',
    approach:
      'Developed with Lovable on a React, TypeScript, TanStack Start/Router, Tailwind CSS, and Radix UI frontend. Implemented curated collection cards, multi-criteria salon filtering (area, rating, price, tier, services), a 4-step booking modal, client-side Bride and Salon views, and an interactive scripted AI Bride Assistant drawer.',
    technologies: ['Lovable', 'React', 'TypeScript', 'TanStack Router', 'Tailwind CSS', 'Radix UI', 'Vite'],
    contributionLabel: 'Hackathon Build Context',
    myContribution:
      'Created during a summer-break salon hackathon using Lovable, focusing on bridal marketplace UI/UX design, filtering flows, responsive styling, and interactive booking components.',
    status: 'Completed',
    imagePlaceholderType: 'aurabride',
    previewImage: '/projects/aura-bride-hero.jpg',
    previewImageAlt: 'Aura Bride Luxe bridal styling hero visual from the repository',
    githubUrl: 'https://github.com/ChahatSharma221107/aura-bride-luxe',
    highlights: [
      'Luxury editorial design system with custom bridal styling imagery and responsive layouts',
      'Filterable studio marketplace (/salons) by Delhi NCR area, rating, budget, tier & service',
      '4-step interactive appointment booking modal (Package, Date & Time, Stylist, Summary)',
      'Bride & Salon dashboard views plus interactive scripted AI Bride Assistant drawer',
    ],
    metrics: [
      { label: 'Platform', value: 'Lovable + React/TS' },
      { label: 'Event', value: 'Salon Hackathon (Summer)' },
      { label: 'Routing', value: 'TanStack Router' },
      { label: 'Focus', value: 'UI/UX & Web Design' },
    ],
    featured: true,
    unlockCost: 20,
  },
  {
    id: 'agri-rover-plant-disease',
    title: 'Agricultural Rover – Plant Disease AI',
    category: 'COMPUTER VISION',
    projectType: 'Club Project',
    collaborationOrEvent: 'ConnexIon • IoT Club of IIIT Sri City',
    tagline: 'Plant disease detection computer vision model trained for Raspberry Pi 5 edge deployment',
    description:
      'Developed for ConnexIon, the IoT Club of IIIT Sri City, where I trained a computer vision and machine learning model for plant disease detection. The model was prepared so that it can also be deployed and imported onto a Raspberry Pi 5 for agricultural rover integration.',
    problem:
      'Manual crop inspection across agricultural fields is slow and error-prone; bringing automated plant disease detection directly to a field rover requires a lightweight edge-compatible vision model.',
    approach:
      'Trained a computer vision and machine learning model focused on automated plant disease detection, structuring the training workflow and model artifacts so they can be imported and run on edge hardware such as a Raspberry Pi 5.',
    technologies: ['Computer Vision', 'Machine Learning', 'Plant Disease Detection', 'Model Training', 'Edge AI', 'Raspberry Pi 5'],
    contributionLabel: 'Club & Technical Role',
    myContribution:
      'Trained the computer vision and machine learning model for plant disease detection for ConnexIon (IoT Club of IIIT Sri City) and prepared it for Raspberry Pi 5 edge deployment compatibility.',
    status: 'Active Exploration',
    imagePlaceholderType: 'rover',
    githubUrl: 'https://github.com/ChahatSharma221107/Plant-disease-AI_Dataset_training',
    highlights: [
      'Developed for ConnexIon, the IoT Club of IIIT Sri City',
      'Computer Vision & Machine Learning model training for plant disease detection',
      'Prepared for Edge AI deployment and import onto Raspberry Pi 5 hardware',
      'Designed to support agricultural rover plant health inspection workflows',
    ],
    metrics: [
      { label: 'Club', value: 'ConnexIon (IIIT Sri City)' },
      { label: 'Domain', value: 'Computer Vision & ML' },
      { label: 'Task', value: 'Plant Disease Detection' },
      { label: 'Edge Target', value: 'Raspberry Pi 5 Ready' },
    ],
    featured: true,
    unlockCost: 30,
  },
  {
    id: 'first-portfolio-website',
    title: 'My First Portfolio Website',
    category: 'WEB DEVELOPMENT',
    projectType: 'Personal Project',
    collaborationOrEvent: '1st Month, 1st Semester B.Tech • Early Web Milestone',
    tagline: 'My very first website—crafted with foundational HTML5 & CSS3 in month one of college',
    description:
      'An early milestone in my web development journey, created during the first month of my first semester of B.Tech in connection with the GDG x IOTA Git & GitHub Bootcamp. Built from scratch as a clean single-page static site with pure HTML and CSS.',
    problem:
      'Taking the first step from learning HTML tags and CSS box-model fundamentals to publishing a complete personal presence on the web using Git and GitHub.',
    approach:
      'Structured a single-file semantic HTML5 document paired with embedded CSS3 card layouts, hover transitions, circular profile framing, and responsive media queries for smaller screens.',
    technologies: ['HTML5', 'CSS3', 'Responsive CSS', 'Git', 'GitHub'],
    contributionLabel: 'Early Journey Milestone',
    myContribution:
      'Independently designed and coded my very first webpage during my first month at IIIT Sri City, laying the foundation for everything I later built in web engineering.',
    status: 'Completed',
    imagePlaceholderType: 'portfolio',
    githubUrl: 'https://github.com/ChahatSharma221107/Chahat_Sharma-s_Portfolio',
    highlights: [
      'My very first website—built in the first month of my first semester of B.Tech',
      'Pure HTML5 and CSS3 with card sections, hover transitions & mobile media queries',
      'Documented early skills, academic aspirations, future project ideas, and contact links',
      'Version-controlled during the GDG x IOTA Git & GitHub Bootcamp',
    ],
    metrics: [
      { label: 'Milestone', value: 'First Website Ever' },
      { label: 'Timeline', value: 'B.Tech Sem 1, Month 1' },
      { label: 'Stack', value: 'Pure HTML5 & CSS3' },
      { label: 'Workshop', value: 'GDG x IOTA Bootcamp' },
    ],
    featured: false,
    unlockCost: 0,
  },
  {
    id: 'krishidisha-sih',
    title: 'KrishiDisha – Smart India Hackathon Project',
    category: 'MACHINE LEARNING',
    projectType: 'Collaborative Project',
    collaborationOrEvent: '6-Member Team (Team MakhanChor) • Smart India Hackathon (In Progress)',
    tagline: 'Collaborative SIH agricultural market linkage & net-realization platform (currently in development)',
    description:
      'An in-progress collaborative project built by a six-member team (Team MakhanChor) for the Smart India Hackathon (Problem Statement ID: 26132). Designed to help farmers and FPOs evaluate net realization across mandis, buyers, and logistics—with active backend APIs, database models, and React screens still undergoing development and refinement.',
    problem:
      'Farmers often sell based on headline mandi prices without accounting for transport, storage, and handling deductions, reducing actual net earnings.',
    approach:
      'Our six-member team is building a modular FastAPI + PostgreSQL (SQLAlchemy) backend covering market intelligence, buyer matching, bulk lot aggregation, logistics estimation, and net-realization decision routes, paired with a React + Tailwind CSS frontend and Docker Compose setup. The ML forecasting pipeline and several frontend/integration updates are still in progress.',
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'SQLAlchemy', 'Tailwind CSS', 'Pydantic', 'Docker'],
    contributionLabel: 'Team of Six Collaboration',
    myContribution:
      'Developed collaboratively by a six-member team (Team MakhanChor, IIIT Sri City) for Smart India Hackathon. Currently In Progress—several planned features, ML modules, and refinements remain under active development.',
    status: 'In Progress',
    imagePlaceholderType: 'krishidisha',
    githubUrl: 'https://github.com/RJ-Guy/KrishiDisha',
    highlights: [
      'Built collaboratively by a 6-member team (Team MakhanChor) for Smart India Hackathon',
      'FastAPI backend with SQLAlchemy ORM, JWT auth, and modular decision & buyer-matching services',
      'React + Tailwind CSS frontend pages scaffolded for markets, forecasts, buyers, bulk lots & logistics',
      'Project Status: In Progress — ML pipeline and key improvements are still under development',
    ],
    metrics: [
      { label: 'Status', value: 'In Progress' },
      { label: 'Team Size', value: '6 Members (MakhanChor)' },
      { label: 'Event', value: 'Smart India Hackathon' },
      { label: 'Stack', value: 'FastAPI + PostgreSQL + React' },
    ],
    featured: true,
    unlockCost: 30,
  },
  {
    id: 'nasiko-challenge',
    title: 'Nasiko Challenge',
    category: 'AI AGENT',
    projectType: 'Challenge Project',
    collaborationOrEvent: 'Nasiko Challenge • Hackathon / Engineering Challenge',
    tagline: 'AI agent registry, Kong gateway & containerized local Docker orchestration platform',
    description:
      'Built as part of the Nasiko Challenge, this repository implements an AI agent registry and microservices orchestration platform with a FastAPI backend, LangChain-based query router, Kong API Gateway, Redis stream build worker, Kubernetes support, and a unified local Docker Compose CLI workflow.',
    problem:
      'Deploying, routing, and monitoring containerized AI agents across local development and cluster environments often requires fragmented multi-terminal setups and manual gateway configuration.',
    approach:
      'Organized around a microservices stack: FastAPI core backend (MongoDB + Redis), Kong API Gateway for dynamic agent routing, a LangChain capability router, Docker Compose (docker-compose.nasiko.yml) with a containerized orchestrator worker, a Typer/Rich CLI (nasiko local commands), and OpenTelemetry/LangTrace observability.',
    technologies: ['Python', 'FastAPI', 'Docker Compose', 'Kong Gateway', 'LangChain', 'Kubernetes', 'MongoDB', 'Redis', 'OpenTelemetry'],
    contributionLabel: 'Challenge Context',
    myContribution:
      'Submitted for the Nasiko Challenge, featuring unified local Docker Compose orchestration (docker-compose.nasiko.yml), the nasiko local CLI command group, containerized worker setup, and AUTH_MODE architecture documentation.',
    imagePlaceholderType: 'nasiko',
    githubUrl: 'https://github.com/ChahatSharma221107/nasiko',
    highlights: [
      'Microservices agent platform: FastAPI backend, Kong API Gateway & LangChain capability router',
      'Unified docker-compose.nasiko.yml stack with containerized Redis stream build worker',
      'Python CLI (Typer + Rich) with nasiko local up/down/status/logs/deploy-agent commands',
      'Built-in sample agents (document-expert, github-agent, translator, compliance-checker) & LangTrace/OTEL',
    ],
    metrics: [
      { label: 'Context', value: 'Nasiko Challenge' },
      { label: 'Gateway & Router', value: 'Kong + LangChain' },
      { label: 'Orchestration', value: 'Docker & Kubernetes' },
      { label: 'Observability', value: 'LangTrace + OTEL' },
    ],
    featured: true,
    unlockCost: 30,
  },
];
