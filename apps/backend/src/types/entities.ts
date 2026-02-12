import { Exercise, ExplanationBlock, Pattern, Sentence } from '@lt/shared';

export interface UserProgress {
  id: string;
  userId: string;
  exerciseId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  score: number;
  attemptCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserMistake {
  id: string;
  userId: string;
  exerciseId: string;
  mistakeType: 'word_order' | 'auxiliary' | 'tense' | 'preposition';
  inputText: string;
  detected: Record<string, unknown>;
  feedbackTr: string;
  createdAt: string;
}

export interface Database {
  sentences: Sentence[];
  patterns: Pattern[];
  exercises: Exercise[];
  explanationBlocks: ExplanationBlock[];
  userProgress: UserProgress[];
  userMistakes: UserMistake[];
}
