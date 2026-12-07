export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  LEARNING = 'LEARNING',
  PROJECTS = 'PROJECTS',
  TEACHING = 'TEACHING',
  MONETIZATION = 'MONETIZATION',
  COMMUNITY = 'COMMUNITY',
  PROFILE = 'PROFILE'
}

export interface DailyContent {
  day: number;
  title: string;
  category: 'Basics' | 'Intermediate' | 'Advanced' | 'Web' | 'Automation' | 'AI/ML';
  description: string;
  theory: string;
  codeSnippet: string;
  expectedOutput: string;
  miniProject: {
    title: string;
    description: string;
    requirements: string[];
    difficulty: 'Easy' | 'Medium' | 'Hard';
  };
  socialPost: {
    headline: string;
    body: string;
    imagePrompt: string;
    hashtags: string[];
    engagementQuestion: string;
  };
  monetizationTip: string;
  resources: { title: string; url: string }[];
  troubleshooting: { issue: string; solution: string }[];
}

export interface UserStats {
  daysCompleted: number;
  currentStreak: number;
  projectsBuilt: number;
  postsShared: number;
  earnings: number;
}

export interface ProjectStatus {
  id: string;
  day: number;
  title: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  description: string;
}