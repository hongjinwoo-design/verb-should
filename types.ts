
export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface WritingExercise {
  korean: string;
  keywords: string;
  answer: string;
  explanation: string;
}

export type Page = 'explanation' | 'quiz' | 'result' | 'writing';
