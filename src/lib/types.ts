export type UserProfile = {
  name: string;
  email: string;
  photoURL: string;
  selectedLanguage: string;
  level: 'beginner' | 'intermediate' | 'advanced';
};

export type UserProgress = {
  userId: string;
  completedLessons: string[];
  learningPath: string[];
};

export type Gamification = {
    userId: string;
    points: number;
    streaks: number;
    badges: string[];
}

export type User = {
  userId: string;
  profile: UserProfile;
  progress: UserProgress;
  achievements: {
    badgesEarned: string[];
  };
};

export type Language = {
  id: 'yoruba' | 'igbo' | 'hausa';
  name: string;
  flag: string;
  description: string;
  difficulty: number;
  imageUrl: string;
};

export type Lesson = {
  id: string;
  languageId: 'yoruba' | 'igbo' | 'hausa';
  title: string;
  description: string;
  duration: number;
  difficulty: 'easy' | 'medium' | 'hard';
  content: {
    text: string;
    audioURL?: string;
    imageUrl?: string;
  };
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
