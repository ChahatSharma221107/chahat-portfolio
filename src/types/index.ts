export type ProjectCategory =
  | 'ALL'
  | 'MACHINE LEARNING'
  | 'COMPUTER VISION'
  | 'AI AGENT'
  | 'WEB DEVELOPMENT'
  | 'HACKATHON & COLLAB';

export type ProjectOriginType =
  | 'Personal Project'
  | 'Event Project'
  | 'Hackathon Project'
  | 'Club Project'
  | 'Collaborative Project'
  | 'Challenge Project';

export interface Project {
  id: string;
  title: string;
  category: 'MACHINE LEARNING' | 'COMPUTER VISION' | 'AI AGENT' | 'WEB DEVELOPMENT';
  projectType: ProjectOriginType;
  collaborationOrEvent: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  technologies: string[];
  contributionLabel: string;
  myContribution: string;
  status?: 'In Progress' | 'Completed' | 'Active Exploration' | 'Challenge Project';
  imagePlaceholderType:
    | 'placement'
    | 'cipher'
    | 'docstring'
    | 'health'
    | 'aurabride'
    | 'rover'
    | 'portfolio'
    | 'krishidisha'
    | 'nasiko';
  previewImage?: string;
  previewImageAlt?: string;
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
  category: 'TECHNICAL_LEADERSHIP' | 'DEVELOPER_COMMUNITY' | 'CULTURAL_CREATIVE' | 'FINANCE_OPERATIONS';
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
