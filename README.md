# CHAHAT.SYS — Premium Personal Portfolio

> **"AN INTERFACE TO MY WORLD."**  
> *Building Intelligence. Engineering Possibilities.*

[![React](https://img.shields.io/badge/React-18.3.1-61dafb?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.1.0-646cff?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.173.0-000000?style=flat-square&logo=threedotjs)](https://threejs.org/)
[![Status](https://img.shields.io/badge/Status-Online_//_UG2-00f2fe?style=flat-square)](#)

---

## 🌐 Overview

**CHAHAT.SYS** is the personal portfolio and digital identity of **Chahat Sharma**, a Computer Science and Engineering undergraduate at the **Indian Institute of Information Technology, Sri City (IIIT Sri City)**.

Designed with the aesthetic of a high-end digital design studio and technical research laboratory, this website presents an authentic, grounded exploration of:
- **Artificial Intelligence & Machine Learning**
- **Computer Vision & Foliar Plant Disease Detection**
- **Tabular & Deep Reinforcement Learning**
- **Robotics & Embedded Edge Systems (Raspberry Pi 5, ROS)**
- **Full-Stack Software Engineering & Distributed Architecture**
- **Technical Leadership & Developer Communities**

---

## ⚡ Key Highlights & Features

### 1. 🌌 Cinematic Intro & 3D Hero
- **Terminal Boot Sequence:** Sequential initialization (`INITIALIZING PERSONAL SPACE...`, `CONNECTING IDEAS...`, `LOADING SYSTEMS...`, `WELCOME TO CHAHAT.SYS`) with particle network and skip option `[ESC]`.
- **Three.js Neural Cluster:** Interactive 3D sphere with 120 nodes distributed via Fibonacci spherical geometry, real-time synapse distance calculation, ambient dual-axis gyroscopic rings, and smooth mouse-lerping physics.

### 2. 🧪 Interactive Engineering Laboratories
- **Reinforcement Learning 9×6 Grid-World Simulator:**
  - Real-time tabular Q-learning and state-value $V(s)$ heatmap.
  - Step-by-step or automated episode progression with hazard avoidance and optimal policy convergence.
- **AI Agricultural Rover Optical Feed:**
  - Simulated real-time camera feed with YOLOv8n object detection overlays.
  - Live foliar pathology bounding boxes, confidence scoring, IoU metrics, confusion matrix analysis, and Raspberry Pi 5 SoC telemetry.
- **MandiMitra Commodity Price Advisor:**
  - Interactive agricultural market intelligence exploring APMC records from the MandiMitra 2026 dataset.
  - 7-day rolling modal price trajectory chart and regional market spread analytics.

### 3. 🏛️ Organizations & Grounded Leadership
Strictly maintains accurate, distinct records for campus involvement:
- **ConnexIon — IoT Club, IIIT Sri City:** *Executive Committee Member — AI/ML & Web Development Wing*
- **GDG on Campus — IIIT Sri City:** *Domain Member — AI/ML Domain*
- **Nirvana — Cultural & Meditation Club:** *Core Organizer & Creative Technologist*

### 4. 🏆 Verified Milestones & Achievements
- **.xyz Domain Grant Highlight:** Celebrating the domain award won through competitive technical quiz performance (*"ONE QUIZ. ONE WIN. A DOMAIN OF POSSIBILITIES."*) with interactive particle confetti.
- **Honest Technical Arsenal:** Categorized skills with grounded proficiency badges: `WORKING KNOWLEDGE`, `PRACTICING`, `EXPLORING`, `FAMILIAR WITH` (no fake percentages).

### 5. 🎛️ Audio-Visual Systems
- **Desktop Custom Cursor & Ambient Glow:** Dual-ring responsive cursor with interactive expansion and soft ambient light tracking (cleanly unmounted on mobile touch devices and reduced-motion preferences).
- **Web Audio API Minimal Synth:** Zero-dependency subtle audio cues for clicks, hovers, and milestones, with a navbar toggle.
- **Executive CV Modal:** Print-ready curriculum vitae viewer with one-click PDF generation.

---

## 📁 Repository Structure

```
chahat-portfolio/
├── public/
│   ├── favicon.svg                # Monogram SVG vector favicon
│   ├── robots.txt                 # Search crawler instructions
│   └── sitemap.xml                # Search engine sitemap
├── src/
│   ├── components/                # Modular React UI components
│   │   ├── About.tsx              # Identity, academic standing & 4 pillars
│   │   ├── Achievements.tsx       # Verified achievement wall
│   │   ├── BeyondCode.tsx         # Editorial leadership & character
│   │   ├── Contact.tsx            # Contact transmission & validation
│   │   ├── CurrentlyExploring.tsx # "On My Workbench" active R&D
│   │   ├── CustomCursor.tsx       # Desktop custom cursor & ambient glow
│   │   ├── Experience.tsx         # ConnexIon, GDG & Nirvana timelines
│   │   ├── Footer.tsx             # System status & telemetry
│   │   ├── Hero.tsx               # Greeting, rotating phrases & CTAs
│   │   ├── HeroCanvas.tsx         # Three.js 3D interactive neural cluster
│   │   ├── InteractiveGridWorld.tsx # 9x6 RL simulation sandbox
│   │   ├── InteractiveMandiView.tsx # MandiMitra price advisor dashboard
│   │   ├── InteractiveRoverView.tsx # YOLOv8n agricultural rover camera
│   │   ├── Intro.tsx              # Cinematic boot sequence
│   │   ├── Journey.tsx            # Chronological IIIT Sri City trajectory
│   │   ├── Navbar.tsx             # Sticky header, sound toggle, navigation
│   │   ├── ProjectModal.tsx       # Deep case study dialog
│   │   ├── Projects.tsx           # Filterable projects laboratory
│   │   ├── Research.tsx           # Intelligent Systems constellation
│   │   ├── ResumeModal.tsx        # Print-ready curriculum vitae preview
│   │   ├── ScrollProgress.tsx     # Viewport scroll progress bar
│   │   └── Skills.tsx             # Technical arsenal with honest labels
│   ├── data/                      # Separate content & data definitions
│   │   ├── achievements.ts        # Editable achievement records
│   │   ├── experience.ts          # Organization details & roles
│   │   ├── journey.ts             # University trajectory milestones
│   │   ├── profile.ts             # Academic & personal identity
│   │   ├── projects.ts            # Detailed project case studies
│   │   ├── research.ts            # Research nodes & focus areas
│   │   ├── skills.ts              # Categorized tech competencies
│   │   └── workbench.ts           # In-flight workbench experiments
│   ├── styles/
│   │   └── index.css              # Tailwind base, grid overlays, glow utilities
│   ├── types/
│   │   └── index.ts               # Strict TypeScript definitions
│   ├── utils/
│   │   ├── cn.ts                  # Class merger utility
│   │   └── sound.ts               # Web Audio API subtle synth FX
│   ├── App.tsx                    # Root application container & modals
│   └── main.tsx                   # React 18 DOM entrypoint
├── index.html                     # SEO metadata, Open Graph, fonts
├── tailwind.config.js             # Midnight theme, custom gradients, glows
├── tsconfig.json                  # TypeScript configuration
└── vite.config.ts                 # Vite setup with Rollup manualChunks
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js:** v18.0.0 or higher (v20+ recommended)
- **npm:** v9.0.0 or higher

### Installation

1. Clone or open the repository:
   ```bash
   git clone https://github.com/chahatsharma/chahat-portfolio.git
   cd chahat-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the local development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

---

## 🛠️ Build & Quality Assurance

- **Type Checking & Production Build:**
  ```bash
  npm run build
  ```
  Generates an optimized, chunk-split production bundle inside `dist/`.

- **Local Production Preview:**
  ```bash
  npm run preview
  ```
  Serves the production build on `http://localhost:4173/`.

---

## ✏️ Customization Guide

All personal and project data is strictly decoupled from the UI inside `src/data/`:
- **Personal Information:** Edit [src/data/profile.ts](file:///Users/chahatsharma/chahat-portfolio/src/data/profile.ts) for contact details, social URLs, or headlines.
- **Projects & Case Studies:** Edit [src/data/projects.ts](file:///Users/chahatsharma/chahat-portfolio/src/data/projects.ts) to update GitHub repositories, demo links, or technical writeups.
- **Achievements & Quiz Name:** Edit [src/data/achievements.ts](file:///Users/chahatsharma/chahat-portfolio/src/data/achievements.ts) to adjust the competition name or verification link.
- **Active Inquiries:** Edit [src/data/workbench.ts](file:///Users/chahatsharma/chahat-portfolio/src/data/workbench.ts) to reflect your latest in-flight experiments.

---

## 🌍 Connecting Your Personal .xyz Domain

### Deploying to Vercel
1. Push your repository to GitHub:
   ```bash
   git remote add origin https://github.com/chahatsharma/chahat-portfolio.git
   git push -u origin main
   ```
2. In [Vercel](https://vercel.com), click **Add New Project** and select your repository.
3. Deploy with default Vite settings.
4. Go to **Settings $\rightarrow$ Domains** and add your `.xyz` domain (e.g. `chahatsharma.xyz`).
5. Configure DNS records at your domain registrar:
   - **Type:** `A` | **Name:** `@` | **Value:** `76.76.21.21`
   - **Type:** `CNAME` | **Name:** `www` | **Value:** `cname.vercel-dns.com`

---

## 📄 License & Attribution

Designed and engineered by **Chahat Sharma** (IIIT Sri City).  
Licensed under the [MIT License](LICENSE).
