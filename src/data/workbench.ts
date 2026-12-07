import { WorkbenchItem } from '../types';

export const workbenchQuote = "Some things are finished. Some are still being figured out. That's the interesting part.";

export const workbenchItems: WorkbenchItem[] = [
  {
    id: 'wb-cv',
    title: 'Computer Vision & Edge Detection',
    category: 'Perception',
    description: 'Fine-tuning YOLOv8n models, evaluating precision-recall curves for agricultural leaf pathologies under varied lighting.',
    currentActivity: 'Benchmarking Raspberry Pi 5 camera sensor latency & frame capture FPS',
    status: 'Benchmarking',
    progress: 75,
  },
  {
    id: 'wb-rl',
    title: 'Reinforcement Learning Dynamics',
    category: 'Decision Theory',
    description: 'Studying Bellman error convergence in tabular MDPs and transitioning to deep value-based DQN target networks.',
    currentActivity: 'Implementing Double DQN to reduce overestimation bias in 9x6 obstacle worlds',
    status: 'Building',
    progress: 68,
  },
  {
    id: 'wb-backend',
    title: 'High-Performance Backend Services',
    category: 'Software Engineering',
    description: 'Architecting asynchronous Python backends using FastAPI, Pydantic schemas, and structured RESTful endpoints.',
    currentActivity: 'Designing modular microservices for streaming telemetry and data pipelines',
    status: 'Building',
    progress: 82,
  },
  {
    id: 'wb-ros',
    title: 'ROS & Robotic Simulation',
    category: 'Robotics',
    description: 'Investigating Robot Operating System nodes, sensor communication, and Gazebo simulated physics environments.',
    currentActivity: 'Simulating differential drive kinematics and LiDAR obstacle avoidance in Gazebo',
    status: 'Prototyping',
    progress: 55,
  },
  {
    id: 'wb-systems',
    title: 'Systems & Low-Level Computing',
    category: 'Systems',
    description: 'Exploring UNIX process concurrency, POSIX threads, memory layout, and cache-conscious data structure design.',
    currentActivity: 'Studying virtual memory paging mechanisms and CPU pipeline hazard mitigation',
    status: 'Reading Papers',
    progress: 60,
  },
  {
    id: 'wb-aiml',
    title: 'Applied AI & Agricultural Market Analytics',
    category: 'Machine Learning',
    description: 'Collaborating on data modeling and backend workflows for agricultural market linkage and net-realization analysis in KrishiDisha.',
    currentActivity: 'Iterating on Smart India Hackathon features, forecasting pipelines & backend refinements',
    status: 'Prototyping',
    progress: 70,
  },
];
