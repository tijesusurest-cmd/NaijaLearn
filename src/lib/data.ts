import type { User, Language, Lesson, Badge } from './types';
import { placeholderImages } from './placeholder-images.json';

const getImageUrl = (id: string) => placeholderImages.find(p => p.id === id)?.imageUrl || '';

export const languages: Language[] = [
  {
    id: 'yoruba',
    name: 'Yoruba',
    flag: '🇳🇬',
    description: 'A rich language spoken primarily in Southwestern Nigeria.',
    difficulty: 2,
    imageUrl: getImageUrl('yoruba-flag'),
  },
  {
    id: 'igbo',
    name: 'Igbo',
    flag: '🇳🇬',
    description: 'The principal native language of the Igbo people in Southeastern Nigeria.',
    difficulty: 3,
    imageUrl: getImageUrl('igbo-flag'),
  },
  {
    id: 'hausa',
    name: 'Hausa',
    flag: '🇳🇬',
    description: 'One of the most spoken languages in Africa, dominant in Northern Nigeria.',
    difficulty: 2,
    imageUrl: getImageUrl('hausa-flag'),
  },
];

export const lessons: Lesson[] = [
  {
    id: 'yor-1',
    languageId: 'yoruba',
    title: 'Basic Greetings',
    description: 'Learn how to greet people in Yoruba.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'In Yoruba, greetings are very important. "E nle" means "Hello". For older people, you can say "E kaaro" (Good morning), "E kaasan" (Good afternoon), or "E kaale" (Good evening).',
      imageUrl: getImageUrl('lesson-greetings'),
    },
    exercises: {
      quizzes: [
        {
          question: 'What does "E kaaro" mean?',
          options: ['Good night', 'Good morning', 'Hello'],
          answer: 'Good morning',
        },
      ],
      speakingPractice: [
        { phrase: 'E kaaro, bawo ni?' },
        { phrase: 'A dupe, o daabo' },
      ],
    },
  },
  {
    id: 'yor-2',
    languageId: 'yoruba',
    title: 'At the Market',
    description: 'Essential phrases for shopping at a Nigerian market.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'When you go to the market, you need to know how to ask for prices. "Eelo ni?" means "How much is it?". You can then bargain by saying "E dinwo" which means "Reduce the price".',
      imageUrl: getImageUrl('lesson-market'),
    },
    exercises: {
      quizzes: [
        {
          question: 'How do you ask for the price of an item?',
          options: ['Eelo ni?', 'E dinwo', 'O dun'],
          answer: 'Eelo ni?',
        },
      ],
      speakingPractice: [{ phrase: 'Eelo ni iresi yii?' }],
    },
  },
  {
    id: 'igb-1',
    languageId: 'igbo',
    title: 'Introducing Yourself',
    description: 'Learn how to introduce yourself in Igbo.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'To introduce yourself in Igbo, you say "Aha m bu [Your Name]". For "Hello", you can say "Ndewo".',
      imageUrl: getImageUrl('lesson-greetings'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [{ phrase: 'Kedu ka i mere?' }, { phrase: 'Aha m bu Ada' }],
    },
  },
  {
    id: 'hau-1',
    languageId: 'hausa',
    title: 'Family Members',
    description: 'Learn the words for family members in Hausa.',
    duration: 12,
    difficulty: 'easy',
    content: {
      text: 'In Hausa, "Uba" means father and "Uwa" means mother. "Yaro" is boy and "Yarinya" is girl.',
      imageUrl: getImageUrl('lesson-family'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [{ phrase: 'Sannu, sunana Musa' }, { phrase: 'Wannan shine ubana' }],
    },
  },
];

export const user: User = {
  userId: 'user123',
  profile: {
    name: 'Alex',
    email: 'alex@example.com',
    photoURL: getImageUrl('user-avatar-1'),
    selectedLanguage: 'yoruba',
    level: 'beginner',
  },
  progress: {
    lessonsCompleted: ['yor-1'],
    totalPoints: 150,
    streak: 5,
  },
  achievements: {
    badgesEarned: ['badge-beginner', 'badge-streak'],
  },
};

export const badges: Badge[] = [
    {
        id: 'badge-beginner',
        name: 'Yoruba Beginner',
        description: 'Completed your first Yoruba lesson.',
        icon: getImageUrl('badge-beginner'),
    },
    {
        id: 'badge-streak',
        name: '5-Day Streak',
        description: 'Logged in and learned for 5 days in a row.',
        icon: getImageUrl('badge-streak'),
    },
    {
        id: 'badge-polyglot',
        name: 'Polyglot',
        description: 'Started learning a second language.',
        icon: getImageUrl('badge-polyglot'),
    }
];
