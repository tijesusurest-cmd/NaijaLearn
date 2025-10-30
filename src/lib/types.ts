
export type UserProfile = {
  id: string;
  name: string;
  email: string;
  photoURL: string;
  selectedLanguage: 'yoruba' | 'igbo' | 'hausa';
  level: 'beginner' | 'intermediate' | 'advanced';
  preferences: {
    motivation: string[];
    dailyGoal: 'casual' | 'regular' | 'serious' | 'intense';
  };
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

export type QuizExercise = {
  question: string;
  options: string[];
  answer: string;
};

export type VocabularyItem = {
  word: string;
  meaning: string;
};

export type Lesson = {
  id: string;
  level?: number;
  title: string;
  description: string;
  duration: number;
  difficulty: 'easy' | 'medium' | 'hard';
  languageId: 'yoruba' | 'igbo' | 'hausa';
  content: {
    imageUrl?: string;
    text: string;
    vocabulary: VocabularyItem[];
  };
  exercises: {
      quizzes: QuizExercise[];
      speakingPractice: {
          phrase: string;
      }[];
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

export type LexiconEntry = {
    id: string;
    orthography: string;
    ipa: string;
    english: string;
    category: 'noun' | 'verb' | 'adjective' | 'adverb' | 'expression' | 'proper noun';
};

