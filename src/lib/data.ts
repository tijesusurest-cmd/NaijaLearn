
import type { Language, Lesson, Badge } from './types';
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
        { phrase: 'O dara' },
        { phrase: 'Odabo' },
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
      speakingPractice: [
        { phrase: 'Eelo ni iresi yii?' },
        { phrase: 'Jowo, fun mi ni iresi' },
        { phrase: 'O ti won ju' },
        { phrase: 'E se' },
      ],
    },
  },
    {
    id: 'yor-3',
    languageId: 'yoruba',
    title: 'Family Members',
    description: 'Learn the Yoruba words for your family members.',
    duration: 12,
    difficulty: 'easy',
    content: {
      text: 'Family is central to Yoruba culture. "Baba" means father, "Iya" means mother, "Omo" means child.',
      imageUrl: getImageUrl('lesson-family'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [
        { phrase: 'Iya mi, e kaaro' },
        { phrase: 'Baba mi, e se' },
        { phrase: 'Omo mi ni' },
        { phrase: 'Egbon mi' },
      ],
    },
  },
  {
    id: 'yor-4',
    languageId: 'yoruba',
    title: 'Numbers 1-100',
    description: 'Learn how to count from one to one hundred in Yoruba.',
    duration: 18,
    difficulty: 'medium',
    content: {
      text: 'Learn to count up to 100. After ten (Eewa), you combine numbers. Twenty is "Ogun", thirty is "Ogbọn", and one hundred is "Ọgọ́rùn-ún".',
      imageUrl: getImageUrl('lesson-numbers'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [
        { phrase: '1 - Ookan' },
        { phrase: '2 - Eeji' },
        { phrase: '3 - Eeta' },
        { phrase: '4 - Eerin' },
        { phrase: '5 - Aarun' },
        { phrase: '6 - Eefa' },
        { phrase: '7 - Eeje' },
        { phrase: '8 - Eejo' },
        { phrase: '9 - Eesan' },
        { phrase: '10 - Eewa' },
        { phrase: '11 - Mọkanla' },
        { phrase: '12 - Mejila' },
        { phrase: '20 - Ogun' },
        { phrase: '21 - Ookànlélógún' },
        { phrase: '30 - Ọgbọ̀n' },
        { phrase: '40 - Ogójì' },
        { phrase: '50 - Àádọ́ta' },
        { phrase: '60 - Ọgọ́ta' },
        { phrase: '70 - Àádọ́rin' },
        { phrase: '80 - Ọgọ́rin' },
        { phrase: '90 - Àádọ́rùn-ún' },
        { phrase: '100 - Ọgọ́rùn-ún' },
      ],
    },
  },
    {
    id: 'yor-5',
    languageId: 'yoruba',
    title: 'Ordering Food',
    description: 'Learn how to order popular Nigerian dishes in Yoruba.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'Ready to eat? "Mo fe jeun" means "I want to eat". A popular dish is "Iyan" (pounded yam).',
      imageUrl: getImageUrl('lesson-food'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [
        { phrase: 'Mo fe je iyan' },
        { phrase: 'Jowo, fun mi ni omi' },
        { phrase: 'Obe efo riro' },
        { phrase: 'E se fun ounje' },
      ],
    },
  },
    {
    id: 'yor-6',
    languageId: 'yoruba',
    title: 'Common Phrases',
    description: 'Learn essential phrases for everyday conversation.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'Being polite is key. "E jowo" means "Please". "E se" means "Thank you".',
      imageUrl: getImageUrl('lesson-phrases'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [
        { phrase: 'E jowo, bawo ni?' },
        { phrase: 'E se pupo' },
        { phrase: 'Ko si wahala' },
        { phrase: 'Ma binu' },
      ],
    },
  },
   {
    id: 'yor-7',
    languageId: 'yoruba',
    title: 'Common Animals',
    description: 'Learn the Yoruba names for common animals.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'Discover the names of animals you might see around you. "Aja" is dog, "Ologbo" is cat.',
      imageUrl: getImageUrl('lesson-animals'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [
        { phrase: 'Aja kan' },
        { phrase: 'Ologbo meji' },
        { phrase: 'Adie nla' },
        { phrase: 'Eja wewe' },
      ],
    },
  },
  {
    id: 'yor-8',
    languageId: 'yoruba',
    title: 'Clothing Items',
    description: 'Learn words for items of clothing.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'Learn to name what you wear. "Buba" is a top or blouse, "Sokoto" are trousers.',
      imageUrl: getImageUrl('lesson-clothing'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [
        { phrase: 'Mo wo buba' },
        { phrase: 'Sokoto mi' },
        { phrase: 'Bata dudu' },
        { phrase: 'Fila pupa' },
      ],
    },
  },
   {
    id: 'yor-9',
    languageId: 'yoruba',
    title: 'Yoruba Names',
    description: 'Learn beautiful Yoruba names and their meanings.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'Yoruba names are rich with meaning. Many names reflect the circumstances of birth or the family\'s heritage.',
      imageUrl: getImageUrl('lesson-names'),
    },
    exercises: {
      quizzes: [],
      speakingPractice: [
        { phrase: 'Adebayo - The crown meets joy (Male)' },
        { phrase: 'Ayomide - My joy has arrived (Female)' },
        { phrase: 'Babatunde - Father has returned (Male)' },
        { phrase: 'Folasade - Honor confers a crown (Female)' },
        { phrase: 'Olumide - My God has come (Male)' },
        { phrase: 'Temitope - Mine is worthy of thanks (Unisex)' },
        { phrase: 'Yetunde - Mother has returned (Female)' },
        { phrase: 'Abiodun - Born during a festival (Unisex)' },
        { phrase: 'Adewale - The crown has come home (Male)' },
        { phrase: 'Titilayo - Joy is forever (Female)' },
      ],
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
      speakingPractice: [
        { phrase: 'Kedu ka i mere?' },
        { phrase: 'Aha m bu Ada' },
        { phrase: 'I si n\'ebe a?' },
        { phrase: 'Ka omesia' },
      ],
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
      speakingPractice: [
        { phrase: 'Sannu, sunana Musa' },
        { phrase: 'Wannan shine ubana' },
        { phrase: 'Ina kwana?' },
        { phrase: 'Sai anjima' },
      ],
    },
  },
];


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
