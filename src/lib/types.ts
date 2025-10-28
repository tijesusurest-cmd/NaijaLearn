export type UserProfile = {
  name: string;
  email: string;
  photoURL: string;
  selectedLanguage: string;
  level: 'beginner' | 'intermediate' | 'advanced';
};

export type Gamification = {
    userId: string;
    points: number; // Duolingo calls this XP
    streaks: number;
    badges: string[];
}

export type UserProgress = {
  userId: string;
  completedLessons: string[];
  hearts: number;
  learningPath: string[];
};

export type Language = {
  id: 'yoruba' | 'igbo' | 'hausa';
  name: string;
  flag: string;
  description: string;
  difficulty: number;
  imageUrl: string;
};

export type Skill = {
  id: string;
  title: string;
  description: string;
  languageId: string;
  order: number;
}

export type Lesson = {
  id: string;
  skillId: string;
  languageId: 'yoruba' | 'igbo' | 'hausa';
  level: number;
  title: string;
  description: string;
  requirements: string[];
  content: {
    type: 'vocab' | 'listen' | 'speak' | 'translate';
    text?: string;
    audioUrl?: string;
    phrase?: string;
  }[];
  exercises: {
    quizzes: { question: string; options: string[]; answer: string }[];
    speakingPractice: { phrase: string }[];
  };
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type PronunciationScore = {
    userId: string;
    phrase: string;
    score: number;
    feedback: string;
    timestamp: any;
}
