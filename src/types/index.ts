export type ProjectCategory = 
  | 'ALL'
  | 'AI / ML'
  | 'COMPUTER VISION'
  | 'REINFORCEMENT LEARNING'
  | 'WEB DEVELOPMENT'
  | 'IOT / ROBOTICS';

export interface Project {
  id: string;
  title: string;
  category: 'AI / ML' | 'COMPUTER VISION' | 'REINFORCEMENT LEARNING' | 'WEB DEVELOPMENT' | 'IOT / ROBOTICS';
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  technologies: string[];
  myContribution: string;
  status: 'In Progress' | 'Completed' | 'Research & Prototyping' | 'Active Exploration';
  imagePlaceholderType:
    | 'rover'
    | 'gridworld'
    | 'mandimitra'
    | 'health'
    | 'vendor'
    | 'pattern'
    | 'student'
    | 'samrat'
    | 'cipher'
    | 'placement'
    | 'nasiko';
  githubUrl: string;
  liveDemoUrl?: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  featured?: boolean;
  unlockCost: number; // Gamification unlock point threshold
}

export interface ResearchNode {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  focusAreas: string[];
  relatedProjectIds: string[];
  iconName: string;
  unlockCost?: number;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  technologies?: string[];
  category: 'TECHNICAL_LEADERSHIP' | 'DEVELOPER_COMMUNITY' | 'CULTURAL_CREATIVE';
  badgeColor: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  headline?: string;
  category: string;
  date: string;
  competitionName: string;
  certificateNote?: string;
  description: string;
  isSpecialHighlight?: boolean;
  tags: string[];
}

export type SkillProficiency = 'WORKING KNOWLEDGE' | 'PRACTICING' | 'EXPLORING' | 'FAMILIAR WITH';

export interface SkillItem {
  name: string;
  proficiency: SkillProficiency;
  icon?: string;
  note?: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  period: string;
  tags: string[];
  icon: string;
}

export interface WorkbenchItem {
  id: string;
  title: string;
  category: string;
  description: string;
  currentActivity: string;
  status: 'Prototyping' | 'Reading Papers' | 'Building' | 'Benchmarking';
  progress: number;
}

// Game / Arcade Types
export interface GameQuest {
  id: string;
  title: string;
  description: string;
  rewardPoints: number;
  completed: boolean;
  icon: string;
}
