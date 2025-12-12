
export enum HeroClass {
  WARRIOR = 'Warrior',
  MAGE = 'Mage',
  ROGUE = 'Rogue',
  BARD = 'Bard'
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'health' | 'wisdom' | 'strength' | 'spirit' | 'wealth' | 'custom';
  icon: string; // Emoji
  xpEarned: number;
  questsCompleted: number;
  createdAt: string;
}

export interface Quest {
  id: string;
  goalId?: string; // Link to a parent Goal
  originalHabit: string;
  title: string;
  description: string;
  xpReward: number;
  streak: number;
  completedToday: boolean;
  type: 'daily' | 'weekly' | 'hourly' | 'one-time';
  difficulty: 'easy' | 'medium' | 'hard';
  colorTheme: string; // Tailwind color class prefix e.g., 'rose' or 'indigo'
  category?: 'health' | 'wisdom' | 'strength' | 'spirit' | 'ritual';
}

export interface QuestTemplate {
  title: string;
  description: string;
  defaultHabit: string;
  category: 'health' | 'wisdom' | 'strength' | 'spirit' | 'ritual';
  xp: number;
  iconName: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Artifact {
  id: string;
  name: string;
  description: string;
  imageUrl: string; // For coloring pages, this might be a thumbnail
  unlocked: boolean;
  type: 'landmark' | 'art' | 'companion' | 'coloring';
  rarity: 'common' | 'rare' | 'legendary' | 'mythic';
  location?: string; // Optional for companions
  svgData?: string; // For coloring pages (simplified for this demo)
}

export interface Hero {
  name: string;
  class: HeroClass;
  level: number;
  xp: number;
  maxXp: number;
  health: number;
  maxHealth: number;
  gold: number;
  avatarUrl: string;
}

export interface CompletedQuestLog {
  id: string; // Unique ID for this completion event
  questId: string;
  title: string;
  xp: number;
  timestamp: string;
  note?: string;
}

export interface HistoryLog {
  date: string; // YYYY-MM-DD
  xpGained: number;
  questsCompleted: number;
  details?: CompletedQuestLog[];
}

export interface GameState {
  hero: Hero;
  quests: Quest[];
  goals: Goal[];
  history: HistoryLog[];
  artifacts: Artifact[];
  showLevelUpModal: boolean;
}
