import { ResearchNode } from '../types';

export const researchCenterNode = {
  id: 'intelligent-systems',
  title: 'INTELLIGENT SYSTEMS',
  subtitle: 'The Convergence Core',
  description:
    'The nexus where algorithmic perception, decision dynamics, hardware interaction, and software architecture intersect. Rather than studying isolated components, my focus is understanding how perception feeds decision-making, and how compute constraints shape real-time intelligence.',
};

export const researchNodes: ResearchNode[] = [
  {
    id: 'computer-vision',
    title: 'COMPUTER VISION',
    subtitle: 'Visual Perception & Scene Understanding',
    description:
      'Translating raw photon streams and pixel tensors into spatial understanding and semantic intelligence. Investigating real-time detection, feature extraction, and lightweight model quantization for edge inference.',
    technologies: ['YOLOv8 / YOLO', 'OpenCV', 'PyTorch', 'Image Augmentation', 'Feature Matching', 'CNNs'],
    focusAreas: [
      'Real-time object detection on edge compute',
      'Data augmentation for noisy field conditions',
      'Bounding box regression & IoU optimization',
      'Confusion matrix & precision-recall tuning',
      'Color space transformations & thresholding',
    ],
    relatedProjectIds: ['agri-rover-plant-disease'],
    iconName: 'Eye',
  },
  {
    id: 'reinforcement-learning',
    title: 'REINFORCEMENT LEARNING',
    subtitle: 'Autonomous Decision Dynamics & Policy Synthesis',
    description:
      'Formulating decision problems through Markov Decision Processes (MDPs). Studying how artificial agents discover optimal behavioral policies through trial, error, reward shaping, and function approximation.',
    technologies: ['Q-Learning', 'DQN', 'Double DQN', 'PPO Exploration', 'TD-Learning', 'Gymnasium'],
    focusAreas: [
      'Bellman optimality & value iteration',
      'Exploration vs. exploitation (Epsilon-greedy schedules)',
      'Sparse reward mitigation & potential-based shaping',
      'Target network stabilization in Deep Q-Networks',
      'Policy gradient fundamentals & actor-critic methods',
    ],
    relatedProjectIds: [],
    iconName: 'BrainCircuit',
  },
  {
    id: 'artificial-intelligence',
    title: 'ARTIFICIAL INTELLIGENCE',
    subtitle: 'Statistical Learning & Predictive Modeling',
    description:
      'Applying principled statistical learning theory to real-world structured datasets. Exploring classification, regression, dimensionality reduction, and rigorous model evaluation protocols.',
    technologies: ['Supervised Learning', 'Scikit-Learn', 'Feature Engineering', 'Loss Functions', 'NumPy / Pandas'],
    focusAreas: [
      'Classification & regression benchmarks',
      'Cross-validation & avoiding data leakage',
      'Feature normalization & variance analysis',
      'Loss surface dynamics & gradient descent',
      'Agricultural & socioeconomic data analytics',
    ],
    relatedProjectIds: ['college-placement-predictor', 'krishidisha-sih', 'docstring-readme-agents', 'nasiko-challenge'],
    iconName: 'Sparkles',
  },
  {
    id: 'robotics',
    title: 'ROBOTICS & EMBEDDED',
    subtitle: 'Physical Embodiment & Actuation',
    description:
      'Bridging code and physical reality. Exploring robotic middleware, sensor telemetry ingestion, motor control loops, and simulation environments for autonomous field vehicles.',
    technologies: ['ROS / ROS2', 'Gazebo Simulator', 'Raspberry Pi 5', 'Arduino', 'Sensors & Actuators', 'UART/I2C/SPI'],
    focusAreas: [
      'Robot Operating System (ROS) node communication',
      'Physics simulation and test environments in Gazebo',
      'Serial telemetry between companion computer & microcontrollers',
      'Edge compute thermal & power constraints',
      'Sensory fusion between camera & odometry',
    ],
    relatedProjectIds: ['agri-rover-plant-disease'],
    iconName: 'Bot',
  },
  {
    id: 'systems',
    title: 'SYSTEMS & LOW-LEVEL',
    subtitle: 'Hardware Abstraction & Kernel Foundations',
    description:
      'Understanding computing below high-level abstractions. Investigating process scheduling, memory hierarchies, virtual memory, POSIX interfaces, and cache-conscious programming.',
    technologies: ['C / C++', 'Linux / POSIX', 'Operating Systems', 'Computer Architecture', 'Memory Management'],
    focusAreas: [
      'Process concurrency, threads, and synchronization primitives',
      'Virtual memory paging and cache locality optimization',
      'UNIX system calls and file descriptors',
      'Assembly instruction sets and microarchitecture pipelines',
      'Resource budgeting for low-latency systems',
    ],
    relatedProjectIds: ['nasiko-challenge'],
    iconName: 'Cpu',
  },
  {
    id: 'software-engineering',
    title: 'SOFTWARE ENGINEERING',
    subtitle: 'Application Architecture & Scalable Systems',
    description:
      'Building robust, testable, and maintainable software systems. Emphasizing clean separation of concerns, declarative user interfaces, modular backend services, and clean REST APIs.',
    technologies: ['FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'RESTful APIs', 'Git Workflows'],
    focusAreas: [
      'Modular client-server system architectures',
      'Stateless REST API design with automated schema contracts',
      'Component lifecycle and declarative reactive state',
      'Interactive visual interfaces for data-rich domains',
      'Defensive programming & comprehensive exception handling',
    ],
    relatedProjectIds: ['cipherverse-utkrista', 'smart-health-travel-assistant', 'aura-bride-luxe', 'krishidisha-sih', 'first-portfolio-website'],
    iconName: 'Terminal',
  },
];
