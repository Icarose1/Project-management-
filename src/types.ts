import { Level, Category, Lesson } from './data/lessons';

export interface UserProgress {
  completedLessons: string[];
  scores: Record<string, number>;
}

export type ViewState = 'dashboard' | 'lesson';
