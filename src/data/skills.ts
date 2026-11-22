import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    category: 'PROGRAMMING',
    description: 'Core languages for algorithmic reasoning, systems, and application logic.',
    skills: [
      { name: 'Python', proficiency: 'WORKING KNOWLEDGE', note: 'AI/ML scripting, OpenCV, PyTorch, PyGym, FastAPI' },
      { name: 'C', proficiency: 'PRACTICING', note: 'Pointers, memory management, POSIX systems programming' },
      { name: 'C++', proficiency: 'WORKING KNOWLEDGE', note: 'Data structures, STL, object-oriented software design' },
      { name: 'Java', proficiency: 'WORKING KNOWLEDGE', note: 'OOP paradigms, file I/O, multidimensional matrix algorithms' },
    ],
  },
  {
    category: 'AI / ML & VISION',
    description: 'Perception pipelines, mathematical optimization, and agent reinforcement.',
    skills: [
      { name: 'Machine Learning', proficiency: 'PRACTICING', note: 'Supervised regression, classification, cross-validation' },
      { name: 'Computer Vision', proficiency: 'PRACTICING', note: 'Image processing, spatial filtering, feature extraction' },
      { name: 'YOLO (v8)', proficiency: 'PRACTICING', note: 'Model fine-tuning, bounding box annotation, edge inference' },
      { name: 'OpenCV', proficiency: 'WORKING KNOWLEDGE', note: 'Frame processing, color spaces, contours, video streams' },
      { name: 'Reinforcement Learning', proficiency: 'EXPLORING', note: 'Q-Learning, TD-learning, DQN, Bellman optimality, MDP' },
    ],
  },
  {
    category: 'DEVELOPMENT & APIS',
    description: 'Modern full-stack interfaces and scalable backend services.',
    skills: [
      { name: 'FastAPI', proficiency: 'PRACTICING', note: 'Asynchronous Python microservices, Pydantic schemas, Swagger' },
      { name: 'HTML & Modern CSS', proficiency: 'WORKING KNOWLEDGE', note: 'Semantic structure, Flexbox/Grid, Tailwind CSS layouts' },
      { name: 'JavaScript (ES6+)', proficiency: 'WORKING KNOWLEDGE', note: 'Async/await, DOM manipulation, state machines' },
      { name: 'React', proficiency: 'EXPLORING', note: 'Actively learning component architecture, hooks, declarative UI' },
      { name: 'REST APIs', proficiency: 'WORKING KNOWLEDGE', note: 'HTTP methods, payload serialization, endpoint design' },
    ],
  },
  {
    category: 'DATABASES & TOOLING',
    description: 'Version control, schema engineering, and scientific typesetting.',
    skills: [
      { name: 'SQL', proficiency: 'PRACTICING', note: 'Relational querying, joins, aggregations, schema design' },
      { name: 'Git & GitHub', proficiency: 'WORKING KNOWLEDGE', note: 'Branching strategies, PR workflows, repository management' },
      { name: 'LaTeX', proficiency: 'WORKING KNOWLEDGE', note: 'Academic papers, mathematical notation, technical reports' },
      { name: 'Linux / Bash', proficiency: 'WORKING KNOWLEDGE', note: 'Shell scripting, file permissions, command-line utilities' },
    ],
  },
  {
    category: 'ROBOTICS & HARDWARE',
    description: 'Physical computing, robotic simulation, and edge companion devices.',
    skills: [
      { name: 'ROS / ROS2', proficiency: 'EXPLORING', note: 'Publishers, subscribers, message protocols, topics' },
      { name: 'Gazebo', proficiency: 'EXPLORING', note: 'Physics simulation, sensor models, robotic testing' },
      { name: 'Raspberry Pi 5', proficiency: 'PRACTICING', note: 'Linux edge deployment, camera interface, GPIO' },
      { name: 'Arduino', proficiency: 'PRACTICING', note: 'Embedded C/C++, sensor reading, PWM actuator control' },
      { name: 'Ubuntu / Linux', proficiency: 'WORKING KNOWLEDGE', note: 'Daily driver development environment, system packages' },
    ],
  },
  {
    category: 'COMPUTER SCIENCE CORE',
    description: 'Theoretical foundations, systems, and mathematical rigor.',
    skills: [
      { name: 'Data Structures & Algorithms', proficiency: 'WORKING KNOWLEDGE', note: 'Trees, graphs, dynamic programming, sorting' },
      { name: 'Operating Systems', proficiency: 'PRACTICING', note: 'Process scheduling, concurrency, virtual memory, paging' },
      { name: 'Computer Architecture', proficiency: 'PRACTICING', note: 'Instruction sets, CPU pipelines, cache hierarchies' },
      { name: 'Database Management (DBMS)', proficiency: 'PRACTICING', note: 'ACID properties, indexing, relational algebra' },
      { name: 'Probability & Statistics', proficiency: 'WORKING KNOWLEDGE', note: 'Random variables, Bayes rule, statistical hypothesis' },
    ],
  },
];
