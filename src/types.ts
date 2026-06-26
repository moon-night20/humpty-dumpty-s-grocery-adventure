export interface Scene {
  id: number;
  title: string;
  description: string;
  image: string;
  lyrics: string;
  characterDialog: string;
  safetyTip: string;
  interactionPrompt: string;
  badge: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  emoji: string;
}

export interface FruitItem {
  id: string;
  name: string;
  emoji: string;
  color: string;
  isHealthy: boolean;
}
