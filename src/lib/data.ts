



import type { Language, Lesson, Badge } from './types';
import { placeholderImages } from './placeholder-images.json';

const getImageUrl = (id: string): string => {
    const defaultImage = placeholderImages.find(p => p.id === 'lesson-default');
    const imageUrl = placeholderImages.find(p => p.id === id)?.imageUrl;
    return imageUrl || defaultImage?.imageUrl || '';
};

export const languages: Language[] = [
  {
    id: 'yoruba',
    name: 'Yoruba',
    flag: '🇳🇬',
    description: 'A Niger-Congo language with over 50 million speakers in Nigeria, Benin, and Togo. Its origins trace back to the ancient Oyo Empire and it has a rich literary tradition.',
    difficulty: 2,
    imageUrl: getImageUrl('yoruba-flag'),
  },
  {
    id: 'igbo',
    name: 'Igbo',
    flag: '🇳🇬',
    description: 'Spoken by the Igbo people of Southeastern Nigeria, this language has over 20 dialects. It played a significant role in post-colonial Nigerian literature, with works like "Things Fall Apart".',
    difficulty: 3,
    imageUrl: getImageUrl('igbo-flag'),
  },
  {
    id: 'hausa',
    name: 'Hausa',
    flag: '🇳🇬',
    description: 'The most widely spoken language in West Africa, with over 80 million speakers. It has a long history as a trade language and was written in Arabic script before the 20th century.',
    difficulty: 2,
    imageUrl: getImageUrl('hausa-flag'),
  },
];

export const lessons: Lesson[] = [
  // YORUBA LESSONS
  {
    id: 'yor-intro',
    languageId: 'yoruba',
    title: 'Introducing Yourself',
    description: 'Learn how to introduce yourself and share basic information.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'Introduce yourself and get to know others.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Kini oruko e?', meaning: "What's your name?" },
        { word: 'Oruko mi ni...', meaning: 'My name is...' },
        { word: 'Inumidun lati ri e', meaning: 'Nice to meet you!' },
        { word: 'Ilu wo loti wa?', meaning: 'Where are you from?' },
        { word: 'Mowa lati ilu...', meaning: "I'm from..." },
        { word: 'S’ole so ede yoruba?', meaning: 'Do you speak Yoruba?' },
        { word: 'Moferan yoruba', meaning: 'I like Yoruba' },
        { word: 'Mongbiyanju lati ko ede yoruba', meaning: 'I’m trying to learn Yoruba' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Kini oruko e?', options: ["What's your name?", 'How are you?', 'Where are you from?', 'How old are you?'], answer: "What's your name?" },
        { question: 'Oruko mi ni...', options: ['My name is...', 'Your name is...', 'His name is...', 'Her name is...'], answer: 'My name is...' },
        { question: 'Inumidun lati ri e', options: ['Nice to meet you!', 'See you later!', 'Good morning!', 'Thank you!'], answer: 'Nice to meet you!' },
        { question: 'Ilu wo loti wa?', options: ['Where are you from?', 'What do you do?', 'Where do you live?', "What's your name?"], answer: 'Where are you from?' },
        { question: 'Mowa lati ilu...', options: ["I'm from...", 'I live in...', 'I am going to...', 'I like...'], answer: "I'm from..." },
        { question: 'S’ole so ede yoruba?', options: ['Do you speak Yoruba?', 'Do you understand Yoruba?', 'Do you like Yoruba?', 'Are you Yoruba?'], answer: 'Do you speak Yoruba?' },
        { question: 'Moferan yoruba', options: ['I like Yoruba', 'I speak Yoruba', 'I am Yoruba', 'I learn Yoruba'], answer: 'I like Yoruba' },
        { question: 'Mongbiyanju lati ko ede yoruba', options: ['I’m trying to learn Yoruba', 'I can speak Yoruba well', 'Yoruba is easy', 'Yoruba is my language'], answer: 'I’m trying to learn Yoruba' },
      ]
    },
  },
  {
    id: 'yor-greetings',
    languageId: 'yoruba',
    title: 'Greetings',
    description: 'Learn how to greet people in Yoruba.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'In Yoruba, greetings are very important. Start with these common greetings.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Bawo', meaning: 'Hi!' },
        { word: 'E kaaro', meaning: 'Good morning!' },
        { word: 'E kasan', meaning: 'Good afternoon!' },
        { word: 'E kale', meaning: 'Good evening!' },
        { word: 'E kabo', meaning: 'Welcome!' },
        { word: 'Bawo lowa?', meaning: 'How are you?' },
        { word: "Mowa dada, Ese", meaning: "I'm fine, thank you!" },
        { word: 'Ese gan', meaning: 'Thank you!' },
        { word: "Ko t’ope", meaning: "You're welcome!" },
        { word: 'Wole wa', meaning: 'Come in!' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Bawo', options: ['Hi!', 'Goodbye', 'Thank you', 'Welcome'], answer: 'Hi!' },
        { question: 'E kaaro', options: ['Good morning!', 'Good afternoon!', 'Good evening!', 'Good night!'], answer: 'Good morning!' },
        { question: 'E kasan', options: ['Good morning!', 'Good afternoon!', 'Good evening!', 'Good night!'], answer: 'Good afternoon!' },
        { question: 'E kale', options: ['Good morning!', 'Good afternoon!', 'Good evening!', 'Good night!'], answer: 'Good evening!' },
        { question: 'E kabo', options: ['Welcome!', 'Come in!', 'How are you?', 'Thank you!'], answer: 'Welcome!' },
        { question: 'Bawo lowa?', options: ['How are you?', 'What is your name?', 'Where are you from?', 'Are you okay?'], answer: 'How are you?' },
        { question: 'Mowa dada, Ese', options: ["I'm fine, thank you!", "I'm hungry", "I'm lost", "I don't understand"], answer: "I'm fine, thank you!" },
        { question: 'Ese gan', options: ['Thank you!', "You're welcome!", 'Excuse me!', 'Sorry!'], answer: 'Thank you!' },
        { question: 'Ko t’ope', options: ["You're welcome!", 'No problem!', 'Come in!', 'Goodbye'], answer: "You're welcome!" },
        { question: 'Wole wa', options: ['Come in!', 'Go out!', 'Sit down', 'Stand up'], answer: 'Come in!' },
      ],
    },
  },
  {
    id: 'yor-short-expressions',
    languageId: 'yoruba',
    title: 'Short Expressions & Words',
    description: 'Essential words and short phrases for everyday use.',
    duration: 15,
    difficulty: 'easy',
    content: {
      text: 'Quickly learn useful single words and short expressions.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Oda', meaning: 'Good' },
        { word: 'Koda', meaning: 'Bad' },
        { word: 'Koda kobaje', meaning: 'So-so' },
        { word: 'Nla', meaning: 'Big' },
        { word: 'Kekere', meaning: 'Small' },
        { word: 'Eni', meaning: 'Today' },
        { word: 'Ni’sin', meaning: 'Now' },
        { word: 'Ola', meaning: 'Tomorrow' },
        { word: 'Ana', meaning: 'Yesterday' },
        { word: 'Be’ni', meaning: 'Yes' },
        { word: 'Be’ko', meaning: 'No' },
        { word: 'Yara', meaning: 'Fast' },
        { word: 'Koyara', meaning: 'Slow' },
        { word: 'Gbona', meaning: 'Hot' },
        { word: 'Tutu', meaning: 'Cold' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
          { question: 'Oda', options: ['Good', 'Bad', 'Big', 'Small'], answer: 'Good' },
          { question: 'Koda', options: ['Bad', 'Good', 'Fast', 'Slow'], answer: 'Bad' },
          { question: 'Koda kobaje', options: ['So-so', 'Excellent', 'Terrible', 'Okay'], answer: 'So-so' },
          { question: 'Nla', options: ['Big', 'Small', 'Hot', 'Cold'], answer: 'Big' },
          { question: 'Kekere', options: ['Small', 'Big', 'Today', 'Tomorrow'], answer: 'Small' },
          { question: 'Eni', options: ['Today', 'Yesterday', 'Now', 'Later'], answer: 'Today' },
          { question: 'Ni’sin', options: ['Now', 'Then', 'Here', 'There'], answer: 'Now' },
          { question: 'Ola', options: ['Tomorrow', 'Yesterday', 'Today', 'Always'], answer: 'Tomorrow' },
          { question: 'Ana', options: ['Yesterday', 'Tomorrow', 'Now', 'Never'], answer: 'Yesterday' },
          { question: 'Be’ni', options: ['Yes', 'No', 'Maybe', 'Always'], answer: 'Yes' },
          { question: 'Be’ko', options: ['No', 'Yes', 'Please', 'Thank you'], answer: 'No' },
          { question: 'Yara', options: ['Fast', 'Slow', 'Hot', 'Cold'], answer: 'Fast' },
          { question: 'Koyara', options: ['Slow', 'Fast', 'This', 'That'], answer: 'Slow' },
          { question: 'Gbona', options: ['Hot', 'Cold', 'Me', 'You'], answer: 'Hot' },
          { question: 'Tutu', options: ['Cold', 'Hot', 'Us', 'Them'], answer: 'Cold' },
          { question: 'Eyi', options: ['This', 'That', 'Here', 'There'], answer: 'This' },
          { question: 'Iyen', options: ['That', 'This', 'What?', 'Who?'], answer: 'That' },
          { question: 'Ibi', options: ['Here', 'There', 'Where?', 'When?'], answer: 'Here' },
          { question: 'Ibe', options: ['There', 'Here', 'How?', 'Why?'], answer: 'There' },
          { question: 'Emi', options: ['Me', 'You', 'Him', 'Her'], answer: 'Me' },
          { question: 'Iwo', options: ['You', 'Me', 'Us', 'Them'], answer: 'You' },
          { question: 'Owun (okunrin)', options: ['Him', 'Her', 'Them', 'It'], answer: 'Him' },
          { question: 'Owun (obinrin)', options: ['Her', 'Him', 'You', 'Me'], answer: 'Her' },
          { question: 'Awa', options: ['Us', 'Them', 'Me', 'You'], answer: 'Us' },
          { question: 'Awon', options: ['Them', 'Us', 'Him', 'Her'], answer: 'Them' },
          { question: 'Looto?', options: ['Really?', 'Look!', 'What?', 'Why?'], answer: 'Really?' },
          { question: 'Woo!', options: ['Look!', 'Really?', 'Who?', 'When?'], answer: 'Look!' },
          { question: 'Kini?', options: ['What?', 'Where?', 'Who?', 'How?'], answer: 'What?' },
          { question: 'Nibo?', options: ['Where?', 'What?', 'When?', 'Why?'], answer: 'Where?' },
          { question: 'Tani?', options: ['Who?', 'How?', 'What?', 'Where?'], answer: 'Who?' },
          { question: 'Bawo?', options: ['How?', 'Who?', 'When?', 'Why?'], answer: 'How?' },
          { question: 'Nigba wo?', options: ['When?', 'Why?', 'How?', 'What?'], answer: 'When?' },
          { question: 'Kilo fa?', options: ['Why?', 'When?', 'Who?', 'Where?'], answer: 'Why?' },
      ]
    },
  },
  {
    id: 'yor-farewell',
    languageId: 'yoruba',
    title: 'Farewell Expressions',
    description: 'Learn how to say goodbye in various situations.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'End conversations politely with these farewells.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Od’igba', meaning: 'Have a nice day!' },
        { word: 'Od’aro', meaning: 'Good night!' },
        { word: 'Mari e ni’gba mi', meaning: 'See you later!' },
        { word: 'Mari e laipe', meaning: 'See you soon!' },
        { word: 'Od’abo', meaning: 'Good bye!' },
        { word: 'Irin ajo ada o', meaning: 'Have a good trip!' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Od’igba', options: ['Have a nice day!', 'Good night!', 'See you later!', 'Good bye!'], answer: 'Have a nice day!' },
        { question: 'Od’aro', options: ['Good night!', 'Good morning!', 'Good evening!', 'Sweet dreams!'], answer: 'Good night!' },
        { question: 'Mari e ni’gba mi', options: ['See you later!', 'See you soon!', 'See you tomorrow!', 'Until we meet again!'], answer: 'See you later!' },
        { question: 'Mari e laipe', options: ['See you soon!', 'See you later!', 'In a while!', 'Take care!'], answer: 'See you soon!' },
        { question: 'Od’abo', options: ['Good bye!', 'Hello!', 'Welcome!', 'Thank you!'], answer: 'Good bye!' },
        { question: 'Irin ajo ada o', options: ['Have a good trip!', 'Safe journey!', 'Come back soon!', 'Drive safely!'], answer: 'Have a good trip!' },
      ]
    },
  },
  {
    id: 'yor-holidays',
    languageId: 'yoruba',
    title: 'Holidays and Wishes',
    description: 'Share good wishes during holidays and special occasions.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'Celebrate with friends and family using these festive phrases.',
      imageUrl: getImageUrl('lesson-family'),
      vocabulary: [
        { word: 'Pade orire', meaning: 'Good luck!' },
        { word: 'Eku ojo ibi', meaning: 'Happy birthday!' },
        { word: 'Eku odun tuntun', meaning: 'Happy new year!' },
        { word: 'Eku odun keresimesi', meaning: 'Merry Christmas!' },
        { word: 'Eku ori ire', meaning: 'Congratulations!' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Pade orire', options: ['Good luck!', 'Happy birthday!', 'Congratulations!', 'Cheers!'], answer: 'Good luck!' },
        { question: 'Eku ojo ibi', options: ['Happy birthday!', 'Happy new year!', 'Merry Christmas!', 'Happy anniversary!'], answer: 'Happy birthday!' },
        { question: 'Eku odun tuntun', options: ['Happy new year!', 'Happy holidays!', 'Season\'s greetings!', 'Happy celebration!'], answer: 'Happy new year!' },
        { question: 'Eku odun keresimesi', options: ['Merry Christmas!', 'Happy Easter!', 'Happy holidays!', 'Joyful celebration!'], answer: 'Merry Christmas!' },
        { question: 'Eku ori ire', options: ['Congratulations!', 'Well done!', 'Bravo!', 'Good job!'], answer: 'Congratulations!' },
        { question: 'Igba dun', options: ['Enjoy!', 'Cheers!', 'Welcome!', 'Celebrate!'], answer: 'Enjoy!' },
        { question: 'Eku araya', options: ['Cheers!', 'To your health!', 'Let\'s party!', 'Have fun!'], answer: 'Cheers!' },
      ]
    },
  },
  {
    id: 'yor-misunderstanding',
    languageId: 'yoruba',
    title: 'Solving a Misunderstanding',
    description: 'Phrases to help you when you don’t understand.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'Clear up confusion with these helpful phrases.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Ema binu', meaning: 'Sorry!' },
        { word: 'Kosi’yonu', meaning: 'No problem!' },
        { word: 'Se ole tunso jo?', meaning: 'Can you repeat please?' },
        { word: 'Ko ye mi!', meaning: "I don't understand!" },
        { word: 'Mi o mo!', meaning: "I don't know!" },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ema binu', options: ['Sorry!', 'Excuse me!', 'Pardon me!', 'My apologies!'], answer: 'Sorry!' },
        { question: 'Kosi’yonu', options: ['No problem!', 'It\'s okay!', 'Don\'t worry!', 'Never mind!'], answer: 'No problem!' },
        { question: 'Se ole tunso jo?', options: ['Can you repeat please?', 'Can you speak slowly?', 'Can you say that again?', 'What did you say?'], answer: 'Can you repeat please?' },
        { question: 'Ko ye mi!', options: ["I don't understand!", "I don't know!", "I don't get it!", "It's not clear!"], answer: "I don't understand!" },
        { question: 'Mi o mo!', options: ["I don't know!", "I'm not sure!", "I have no idea!", "I can't say!"], answer: "I don't know!" },
        { 'question': 'Mase iyonu!', 'options': ["Don't worry!", "No problem!", "It's fine!", "Take it easy!"], 'answer': "Don't worry!" },
        { 'question': 'Ede yoruba re da', 'options': ["Your Yoruba is good", "You speak well", "That's great Yoruba", "Impressive Yoruba"], 'answer': "Your Yoruba is good" }
      ]
    },
  },
  {
    id: 'yor-daily-expressions',
    languageId: 'yoruba',
    title: 'Daily Expressions',
    description: 'Phrases you will use in your daily life.',
    duration: 12,
    difficulty: 'medium',
    content: {
      text: 'Common expressions for day-to-day situations.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Ago melo lolu?', meaning: 'What time is it?' },
        { word: "Ago meta lolu", meaning: "It's 3 o'clock" },
        { word: 'Fun mi leleyi!', meaning: 'Give me this!' },
        { word: 'S’o da e loju?', meaning: 'Are you sure?' },
        { word: 'Gba eleyi!', meaning: 'Take this!' },
        { word: 'Otutu gan nibi gan', meaning: "It's freezing" },
        { word: 'Otutu nibi', meaning: "It's cold" },
        { word: 'Ogbona nibi', meaning: "It's hot" },
        { word: 'S’o feran e?', meaning: 'Do you like it?' },
        { word: 'Moferan gan!', meaning: 'I really like it!' },
        { word: 'Ebi npa mi', meaning: "I'm hungry" },
        { word: 'Orungbe ngbe mi', meaning: "I'm thirsty" },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
          { question: 'Ago melo lolu?', options: ['What time is it?', 'How are you?', "What's your name?", 'Where are you?'], answer: 'What time is it?' },
          { question: 'Ago meta lolu', options: ["It's 3 o'clock", "It's 5 o'clock", "It's late", 'It is early'], answer: "It's 3 o'clock" },
          { question: 'Fun mi leleyi!', options: ['Give me this!', 'Take this!', 'Come here!', 'Go away!'], answer: 'Give me this!' },
          { question: 'S’o da e loju?', options: ['Are you sure?', 'Do you like it?', 'Are you okay?', 'Do you know?'], answer: 'Are you sure?' },
          { question: 'Gba eleyi!', options: ['Take this!', 'Give me this!', 'Leave it!', 'Bring it!'], answer: 'Take this!' },
          { question: 'Otutu gan nibi gan', options: ["It's freezing", "It's hot", "It's cold", "It's warm"], answer: "It's freezing" },
          { question: 'Otutu nibi', options: ["It's cold", "It's hot", "It's freezing", "It's sunny"], answer: "It's cold" },
          { question: 'Ogbona nibi', options: ["It's hot", "It's cold", "It's raining", "It's windy"], answer: "It's hot" },
          { question: 'S’o feran e?', options: ['Do you like it?', 'Do you want it?', 'Do you need it?', 'Do you have it?'], answer: 'Do you like it?' },
          { question: 'Moferan gan!', options: ['I really like it!', 'I hate it!', 'I need it!', 'I want it!'], answer: 'I really like it!' },
          { question: 'Ebi npa mi', options: ["I'm hungry", "I'm thirsty", "I'm tired", "I'm happy"], answer: "I'm hungry" },
          { question: 'Orungbe ngbe mi', options: ["I'm thirsty", "I'm hungry", "I'm sleepy", "I'm full"], answer: "I'm thirsty" },
          { question: 'Apani lerin ni', options: ['He is funny', 'He is serious', 'He is tall', 'He is short'], answer: 'He is funny' },
          { question: 'L’owuro', options: ['In the morning', 'In the evening', 'At night', 'In the afternoon'], answer: 'In the morning' },
          { question: 'N’irole', options: ['In the evening', 'In the morning', 'At night', 'At noon'], answer: 'In the evening' },
          { question: 'L’ale', options: ['At night', 'In the morning', 'In the evening', 'In the afternoon'], answer: 'At night' },
          { question: 'Se kia!', options: ['Hurry up!', 'Slow down!', 'Wait!', 'Stop!'], answer: 'Hurry up!' },
      ]
    },
  },
  {
    id: 'yor-directions',
    languageId: 'yoruba',
    title: 'Asking for Directions',
    description: 'Find your way around by asking for directions.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'Never get lost again with these essential phrases.',
      imageUrl: getImageUrl('lesson-market'),
      vocabulary: [
        { word: 'Ejo', meaning: 'Excuse me!' },
        { word: 'Mi o mona', meaning: "I'm lost" },
        { word: 'S’ele ran mi lowo?', meaning: 'Can you help me?' },
        { word: 'Se mole ran e lowo?', meaning: 'Can I help you?' },
        { word: 'Malo lookan', meaning: 'Go straight' },
        { word: 'Ya si apa osi', meaning: 'Turn left' },
        { word: 'Ya si apa otun', meaning: 'Turn right' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
          { question: 'Ejo', options: ['Excuse me!', 'Thank you!', 'Sorry!', 'Welcome!'], answer: 'Excuse me!' },
          { question: 'Mi o mona', options: ["I'm lost", "I'm here", "I'm going", "I'm coming"], answer: "I'm lost" },
          { question: 'S’ele ran mi lowo?', options: ['Can you help me?', 'Can I help you?', 'Do you need help?', 'Who needs help?'], answer: 'Can you help me?' },
          { question: 'Se mole ran e lowo?', options: ['Can I help you?', 'Can you help me?', 'Do you want help?', 'I can help'], answer: 'Can I help you?' },
          { question: 'Mio kinse ara ile yi', options: ["I'm not from here", 'I am a local', 'I live here', 'This is my home'], answer: "I'm not from here" },
          { question: 'Bawo ni mosele de adugbo yi?', options: ['How can I get to...?', 'Where is...?', 'Is this the way to...?', 'Can you take me to...?'], answer: 'How can I get to...?' },
          { question: 'Malo lookan', options: ['Go straight', 'Turn left', 'Turn right', 'Stop here'], answer: 'Go straight' },
          { question: 'Tobaya', options: ['Then', 'Now', 'Later', 'Before'], answer: 'Then' },
          { question: 'Ya si apa osi', options: ['Turn left', 'Turn right', 'Go back', 'Go straight'], answer: 'Turn left' },
          { question: 'Ya si apa otun', options: ['Turn right', 'Turn left', 'Stop', 'Continue'], answer: 'Turn right' },
          { question: 'S’ole fihan mi?', options: ['Can you show me?', 'Can you tell me?', 'Can you see it?', 'Can you do it?'], answer: 'Can you show me?' },
          { question: 'Telemi kalo!', options: ['Come with me!', 'Go with them!', 'Follow him!', 'Wait for me!'], answer: 'Come with me!' },
          { question: 'Aarin ilu', options: ['Downtown', 'Uptown', 'Village', 'City'], answer: 'Downtown' },
          { question: 'Itosi ibi', options: ["It's near here", "It's far from here", "It's over there", "It's nowhere"], answer: "It's near here" },
          { question: 'Ojina s’ibi', options: ["It's far from here", "It's near here", "It's close by", "It's right here"], answer: "It's far from here" },
      ]
    },
  },
  {
    id: 'yor-money',
    languageId: 'yoruba',
    title: 'Counting Money',
    description: 'Learn words and phrases related to money and currency.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'Learn how to talk about money and prices in Yoruba.',
      imageUrl: getImageUrl('lesson-money'),
      vocabulary: [
        { word: 'Eelo ni?', meaning: 'How much is it?' },
        { word: 'Owo', meaning: 'Money' },
        { word: 'O gbowolori', meaning: 'It is expensive' },
        { word: 'Ko gbowolori', meaning: 'It is cheap' },
        { word: 'Se e ni sanji?', meaning: 'Do you have change?' },
        { word: 'Naira', meaning: 'Naira (Nigerian Currency)' },
        { word: 'Mo fe sanwo', meaning: 'I want to pay' },
        { word: 'Gba owo re', meaning: 'Take your money' },
      ],
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Eelo ni?', options: ['How much is it?', 'How many are there?', 'Is it expensive?', 'Do you have change?'], answer: 'How much is it?' },
        { question: 'Owo', options: ['Money', 'Coin', 'Bill', 'Price'], answer: 'Money' },
        { question: 'O gbowolori', options: ['It is expensive', 'It is cheap', 'It is free', 'I have no money'], answer: 'It is expensive' },
        { question: 'Ko gbowolori', options: ['It is cheap', 'It is expensive', 'It costs a lot', 'I will buy it'], answer: 'It is cheap' },
        { question: 'Se e ni sanji?', options: ['Do you have change?', 'Can I pay with card?', 'Is this the final price?', 'Can you reduce the price?'], answer: 'Do you have change?' },
        { question: 'Naira', options: ['Naira (Nigerian Currency)', 'Dollars', 'Pounds', 'Euros'], answer: 'Naira (Nigerian Currency)' },
        { question: 'Mo fe sanwo', options: ['I want to pay', 'I want to buy', 'I want a discount', 'I want to see'], answer: 'I want to pay' },
        { question: 'Gba owo re', options: ['Take your money', 'Here is the money', 'Keep the change', 'I need more money'], answer: 'Take your money' },
      ],
    },
  },
  {
    id: 'yor-cuss-words',
    languageId: 'yoruba',
    title: 'Cuss Words (Polite)',
    description: 'Express frustration with these polite alternatives to cuss words.',
    duration: 10,
    difficulty: 'medium',
    content: {
      text: 'Express yourself when you\'re frustrated, but keep it polite.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Kantan kantan leyi!', meaning: 'This is nonsense!' },
        { word: 'Oluwa o!', meaning: 'My God!' },
        { word: 'Mogbe!', meaning: 'Oh gosh!' },
        { word: 'S’onsiere ni?', meaning: 'Are you crazy?' },
        { word: 'Fimi sile!', meaning: 'Leave me alone!' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Kantan kantan leyi!', options: ['This is nonsense!', 'This is amazing!', 'This is difficult!', 'This is easy!'], answer: 'This is nonsense!' },
        { question: 'Oluwa o!', options: ['My God!', 'Oh no!', 'Wow!', 'Help me!'], answer: 'My God!' },
        { question: 'Mogbe!', options: ['Oh gosh!', 'I am finished!', 'I am in trouble!', 'I am done for!'], answer: 'Oh gosh!' },
        { question: 'Eyi oda!', options: ['It sucks!', "It's bad!", "It's not good!", "I don't like it!"], answer: 'It sucks!' },
        { question: 'Kilo ndamu e?', options: ["What's wrong with you?", 'Are you okay?', 'What are you doing?', 'Why are you angry?'], answer: "What's wrong with you?" },
        { question: 'S’onsiere ni?', options: ['Are you crazy?', 'Are you joking?', 'Are you serious?', 'Are you playing?'], answer: 'Are you crazy?' },
        { question: 'Kuroni’waju mi!', options: ['Get lost!', 'Go away!', 'Leave me alone!', 'Get out of my sight!'], answer: 'Get lost!' },
        { question: 'Fimi sile!', options: ['Leave me alone!', 'Let me be!', 'Don\'t bother me!', 'Go away!'], answer: 'Leave me alone!' },
        { question: 'Ko wunmi!', options: ["I'm not interested!", 'I don\'t want it!', 'I don\'t care!', 'It doesn\'t appeal to me!'], answer: "I'm not interested!" },
      ]
    },
  },
  {
    id: 'yor-names',
    languageId: 'yoruba',
    title: 'Yoruba Names',
    description: 'Learn common Yoruba names and their beautiful meanings.',
    duration: 20,
    difficulty: 'medium',
    content: {
      text: 'Yoruba names are rich in meaning and history. Here are some common ones.',
      imageUrl: getImageUrl('lesson-names'),
      vocabulary: [
        { word: 'Abayomi', meaning: 'born to bring joy' },
        { word: 'Babatunde', meaning: 'father has returned' },
        { word: 'Ayodele', meaning: 'Joy has come home' },
        { word: 'Damola', meaning: 'Mixed with wealth' },
        { word: 'Eniola', meaning: 'Person of wealth' },
        { word: 'Simisola', meaning: 'Rest in wealth' },
        { word: 'Tolulope', meaning: 'To God be the praise' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Abayomi', options: ['born to bring joy', 'born during a festival', 'father has returned', 'the mercy of God is in abundance'], answer: 'born to bring joy' },
        { question: 'Abebi', options: ['we asked to have her', 'born during the father\'s absence', 'born into royalty', 'Joy has come home'], answer: 'we asked to have her' },
        { question: 'Abidemi', options: ['born during the father\'s absence', 'born to bring joy', 'we asked to have her', 'My joy has arrived'], answer: 'born during the father\'s absence' },
        { question: 'Abiodun', options: ['born during a festival', 'born into royalty', 'father has returned', 'As God wishes'], answer: 'born during a festival' },
        { question: 'Abioye', options: ['born into royalty', 'born to bring joy', 'Mixed with wealth', 'Person of wealth'], answer: 'born into royalty' },
        { question: 'Ayodele', options: ['Joy has come home', 'My joy has arrived', 'father has returned', 'Give praise to the Lord'], answer: 'Joy has come home' },
        { question: 'Ayomide', options: ['My joy has arrived', 'Joy has come home', 'As God wishes', 'Carry me into wealth'], answer: 'My joy has arrived' },
        { question: 'Babatunde', options: ['father has returned', 'born to bring joy', 'Love has turned to joy', 'The anticipation of wealth'], answer: 'father has returned' },
        { question: 'Boluwatife', options: ['As God wishes', 'Mixed with wealth', 'Emerged into wealth', 'He brought joy'], answer: 'As God wishes' },
        { question: 'Damola', options: ['Mixed with wealth', 'Person of wealth', 'Wealthy person', 'I woke up with wealth'], answer: 'Mixed with wealth' },
        { question: 'Eniola', options: ['Person of wealth', 'Give praise to the Lord', 'I see joy', 'Love me'], answer: 'Person of wealth' },
        { question: 'Fiyinfoluwa', options: ['Give praise to the Lord', 'Carry me into wealth', 'The king loves me', 'Wealth has come home'], answer: 'Give praise to the Lord' },
        { question: 'Gbemisola', options: ['Carry me into wealth', 'Love has turned to joy', 'My God has come', 'Thank God'], answer: 'Carry me into wealth' },
        { question: 'Ifedayo', options: ['Love has turned to joy', 'The anticipation of wealth', 'I should be grateful', 'Honey mixed with wealth'], answer: 'Love has turned to joy' },
        { question: 'Iretiola', options: ['The anticipation of wealth', 'Emerged into wealth', 'Stay with me', 'Conquer'], answer: 'The anticipation of wealth' },
        { question: 'Jadesola', options: ['Emerged into wealth', 'He brought joy', 'Rest in wealth', 'Draw close to me'], answer: 'Emerged into wealth' },
        { question: 'Kayode', options: ['He brought joy', 'Wealthy person', 'Boy of joy', 'Mine is worthy of thanks'], answer: 'He brought joy' },
        { question: 'Lolade', options: ['Wealthy person', 'I woke up with wealth', 'Our situation is worthy of thanks', 'To God be the praise'], answer: 'Wealthy person' },
        { question: 'Mayowa', options: ['One who brings joy', 'I see joy', 'Image of the mother', 'Mother has returned'], answer: 'One who brings joy' },
        { question: 'Mobolaji', options: ['I woke up with wealth', 'Love me', 'Beautiful', 'The crown has met wealth'], answer: 'I woke up with wealth' },
        { question: 'Morayo', options: ['I see joy', 'The king loves me', 'The crown that came from over the sea', 'The crown befits me'], answer: 'I see joy' },
        { question: 'Nifemi', options: ['Love me', 'Wealth has come home', 'My God has come', 'Thank God'], answer: 'Love me' },
        { question: 'Obafemi', options: ['The king loves me', 'Carry me into wealth', 'Give praise to the Lord', 'I should be grateful'], answer: 'The king loves me' },
        { question: 'Oladele', options: ['Wealth has come home', 'My God has come', 'Follow me home', 'Build a home for me'], answer: 'Wealth has come home' },
        { question: 'Olumide', options: ['My God has come', 'Thank God', 'A joy to behold', 'Wait and enjoy life'], answer: 'My God has come' },
        { question: 'Oluwaseun', options: ['Thank God', 'I should be grateful', 'Sorrow becomes joy', 'Honor confers a crown'], answer: 'Thank God' },
        { question: 'Opeyemi', options: ['I should be grateful', 'Honey mixed with wealth', 'Child born after twins', 'Born on a Friday'], answer: 'I should be grateful' },
        { question: 'Oyindamola', options: ['Honey mixed with wealth', 'Stay with me', 'The care of God', 'Born on a Friday'], answer: 'Honey mixed with wealth' },
        { question: 'Rotimi', options: ['Stay with me', 'Conquer', 'This one will not die', 'I am grateful'], answer: 'Stay with me' },
        { question: 'Segun', options: ['Conquer', 'Rest in wealth', 'I have become wealthy', 'I have someone to cherish'], answer: 'Conquer' },
        { question: 'Simisola', options: ['Rest in wealth', 'Draw close to me', 'The joy is multiplied', 'My wealth is increased'], answer: 'Rest in wealth' },
        { question: 'Sunkanmi', options: ['Draw close to me', 'Boy of joy', 'Wealth has come home', 'God loves me'], answer: 'Draw close to me' },
        { question: 'Tayo', options: ['Boy of joy', 'Mine is worthy of thanks', 'God has given me to cherish', 'God brings joy'], answer: 'Boy of joy' },
        { question: 'Temitope', options: ['Mine is worthy of thanks', 'Our situation is worthy of thanks', 'God creates wealth', 'God is great'], answer: 'Mine is worthy of thanks' },
        { question: 'Tiwatope', options: ['Our situation is worthy of thanks', 'To God be the praise', 'A child who met wealth at home', 'A child is worth joy'], answer: 'Our situation is worthy of thanks' },
        { question: 'Tolulope', options: ['To God be the praise', 'Image of the mother', 'A child is as worthy as wealth', 'born to be cherished'], answer: 'To God be the praise' },
        { question: 'Yejide', options: ['Image of the mother', 'Mother has returned', 'one who is sweet to have', 'born into wealth'], answer: 'Image of the mother' },
        { question: 'Yewande', options: ['Mother has returned', 'Beautiful', 'one who possesses', 'warrior'], answer: 'Mother has returned' },
      ]
    },
  },
  {
    id: 'yor-emergency',
    languageId: 'yoruba',
    title: 'Emergency Survival Phrases',
    description: 'Crucial phrases for emergency situations.',
    duration: 18,
    difficulty: 'hard',
    content: {
      text: 'Stay safe with these important survival phrases.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Egbawa o!', meaning: 'Help!' },
        { word: 'Ina!', meaning: 'Fire!' },
        { word: 'Ole!', meaning: 'Thief!' },
        { word: 'Epe olopa!', meaning: 'Call the police!' },
        { word: 'Epe dokita!', meaning: 'Call a doctor!' },
        { word: 'Moferi dokita', meaning: 'I need a doctor' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Egbawa o!', options: ['Help!', 'Stop!', 'Fire!', 'Run!'], answer: 'Help!' },
        { question: 'Oto!', options: ['Stop!', 'Go!', 'Wait!', 'Look!'], answer: 'Stop!' },
        { question: 'Ina!', options: ['Fire!', 'Water!', 'Danger!', 'Thief!'], answer: 'Fire!' },
        { question: 'Ole!', options: ['Thief!', 'Police!', 'Help!', 'Stop!'], answer: 'Thief!' },
        { question: 'Sare!', options: ['Run!', 'Walk!', 'Jump!', 'Hide!'], answer: 'Run!' },
        { question: 'Egbara di', options: ['Watch out!', 'Be careful!', 'Look!', 'Listen!'], answer: 'Watch out!' },
        { question: 'Epe olopa!', options: ['Call the police!', 'Call a doctor!', 'Call for help!', 'Call the ambulance!'], answer: 'Call the police!' },
        { question: 'Epe dokita!', options: ['Call a doctor!', 'Call the police!', 'Call a nurse!', 'Call my family!'], answer: 'Call a doctor!' },
        { question: 'Epe oko tongbeyan lo si ile iwosan', options: ['Call the ambulance!', 'Call a taxi!', 'Call a fire truck!', 'Call a car!'], answer: 'Call the ambulance!' },
        { question: 'S’owa daada!', options: ['Are you okay?', 'Are you hurt?', 'Are you sick?', 'Are you lost?'], answer: 'Are you okay?' },
        { question: 'Ara mi oya', options: ['I feel sick', 'I am fine', 'I am tired', 'I am happy'], answer: 'I feel sick' },
        { question: 'Moferi dokita', options: ['I need a doctor', 'I need help', 'I need water', 'I need to rest'], answer: 'I need a doctor' },
        { question: 'Ijamba', options: ['Accident', 'Problem', 'Emergency', 'Danger'], answer: 'Accident' },
        { question: 'Majele ounje', options: ['Food poisoning', 'Stomach ache', 'Headache', 'Fever'], answer: 'Food poisoning' },
        { question: 'Ibo ni ile oloogun oyinbo to sunmon ju?', options: ['Where is the closest pharmacy?', 'Where is the hospital?', 'Where is the doctor?', 'Where can I buy medicine?'], answer: 'Where is the closest pharmacy?' },
        { question: 'Eeyan nsese nibi?', options: ['It hurts here', 'I feel pain here', 'This place is sore', 'Touch here'], answer: 'It hurts here' },
        { question: 'Ogba kiakia!', options: ["It's urgent!", "It's important!", "It's an emergency!", "It's serious!"], answer: "It's urgent!" },
        { question: 'Fara bale!', options: ['Calm down!', 'Be quiet!', 'Listen!', 'Relax!'], answer: 'Calm down!' },
        { question: 'Ara re aya!', options: ['You will be okay!', 'You will be fine!', 'Don\'t worry!', 'It will pass!'], answer: 'You will be okay!' },
        { question: 'Se ole ranmi lowo?', options: ['Can you help me?', 'Can I help you?', 'Do you need help?', 'Can someone help?'], answer: 'Can you help me?' },
        { question: 'Se mole ran e lowo?', options: ['Can I help you?', 'Can you help me?', 'May I assist you?', 'What can I do for you?'], answer: 'Can I help you?' },
      ]
    },
  },

  // IGBO LESSONS
  {
    id: 'igb-intro',
    languageId: 'igbo',
    title: 'Introducing Yourself',
    description: 'Learn how to introduce yourself and share basic information in Igbo.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'Introduce yourself and get to know others in Igbo.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Gini bụ aha gị?', meaning: "What's your name?" },
        { word: 'Aha m bụ...', meaning: 'My name is...' },
        { word: 'E si ebee?', meaning: 'Where are you from?' },
        { word: 'A si m na...', meaning: "I'm from..." },
        { word: 'Ọ na-atọ m ụtọ izute gị', meaning: 'Nice to meet you!' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Gini bụ aha gị?', options: ["What's your name?", 'How are you?', 'Where are you from?', 'How old are you?'], answer: "What's your name?" },
        { question: 'Aha m bụ...', options: ['My name is...', 'Your name is...', 'I am from...', 'I am...'], answer: 'My name is...' },
        { question: 'E si ebee?', options: ['Where are you from?', "What's your name?", 'Where do you live?', 'What do you do?'], answer: 'Where are you from?' },
        { question: 'A si m na...', options: ["I'm from...", 'I live in...', 'My home is...', 'I come from...'], answer: "I'm from..." },
        { question: 'Ọ na-atọ m ụtọ izute gị', options: ['Nice to meet you!', 'It is a pleasure', 'Good to see you', 'Welcome!'], answer: 'Nice to meet you!' },
      ]
    },
  },
  {
    id: 'igb-greetings',
    languageId: 'igbo',
    title: 'Igbo Greetings',
    description: 'Learn common ways to greet people in Igbo.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'Greetings are a vital part of Igbo culture. Learn these essential phrases.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Ndewo', meaning: 'Hello' },
        { word: 'Kedu?', meaning: 'How are you?' },
        { word: 'Ọ dị mma', meaning: 'I am fine' },
        { word: 'I bọọla chi?', meaning: 'Good morning?' },
        { word: 'Ka omesia', meaning: 'Goodbye' },
        { word: 'Daalu', meaning: 'Thank you' },
        { word: 'Nnọọ', meaning: 'Welcome' },
        { word: 'Gini bụ aha gị?', meaning: 'What is your name?' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ndewo', options: ['Hello', 'Goodbye', 'Thank you', 'How are you?'], answer: 'Hello' },
        { question: 'Kedu?', options: ['How are you?', 'What is your name?', 'Good morning', 'Welcome'], answer: 'How are you?' },
        { question: 'Ọ dị mma', options: ['I am fine', 'I am okay', 'Not bad', 'I am good'], answer: 'I am fine' },
        { question: 'I bọọla chi?', options: ['Good morning?', 'Did you sleep well?', 'How was your night?', 'Is it morning?'], answer: 'Good morning?' },
        { question: 'Ka omesia', options: ['Goodbye', 'See you later', 'Until tomorrow', 'Take care'], answer: 'Goodbye' },
        { question: 'Daalu', options: ['Thank you', 'Please', 'Sorry', 'Excuse me'], answer: 'Thank you' },
        { question: 'Nnọọ', options: ['Welcome', 'Come in', 'Sit down', 'Hello'], answer: 'Welcome' },
        { question: 'Gini bụ aha gị?', options: ['What is your name?', 'Who are you?', 'Where are you from?', 'How old are you?'], answer: 'What is your name?' },
        { question: 'Aha m bụ...', options: ['My name is...', 'I am called...', 'My name is called...', 'I am...'], answer: 'My name is...' },
        { question: 'Biko', options: ['Please', 'Sorry', 'Thank you', 'Excuse me'], answer: 'Please' },
      ]
    },
  },
  {
    id: 'igb-family',
    languageId: 'igbo',
    title: 'Igbo Family Members',
    description: 'Learn the words for family members in Igbo.',
    duration: 12,
    difficulty: 'easy',
    content: {
      text: 'Talk about your family with these Igbo words.',
      imageUrl: getImageUrl('lesson-family'),
      vocabulary: [
        { word: 'Nna', meaning: 'Father' },
        { word: 'Nne', meaning: 'Mother' },
        { word: 'Nwanne nwoke', meaning: 'Brother' },
        { word: 'Nwanne nwaanyị', meaning: 'Sister' },
        { word: 'Nwa', meaning: 'Child' },
        { word: 'Di', meaning: 'Husband' },
        { word: 'Nwunye', meaning: 'Wife' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Nna', options: ['Father', 'Mother', 'Brother', 'Sister'], answer: 'Father' },
        { question: 'Nne', options: ['Mother', 'Father', 'Aunt', 'Uncle'], answer: 'Mother' },
        { question: 'Nwanne nwoke', options: ['Brother', 'Sister', 'Cousin', 'Friend'], answer: 'Brother' },
        { question: 'Nwanne nwaanyị', options: ['Sister', 'Brother', 'Aunt', 'Niece'], answer: 'Sister' },
        { question: 'Nwa', options: ['Child', 'Baby', 'Son', 'Daughter'], answer: 'Child' },
        { question: 'Di', options: ['Husband', 'Wife', 'Fiance', 'Partner'], answer: 'Husband' },
        { question: 'Nwunye', options: ['Wife', 'Husband', 'Fiancee', 'Partner'], answer: 'Wife' },
        { question: 'Nna nna', options: ['Grandfather', 'Father', 'Great-grandfather', 'Uncle'], answer: 'Grandfather' },
        { question: 'Nne nne', options: ['Grandmother', 'Mother', 'Great-grandmother', 'Aunt'], answer: 'Grandmother' },
      ]
    },
  },
  {
    id: 'igb-short-expressions',
    languageId: 'igbo',
    title: 'Short Expressions & Words',
    description: 'Essential words and short phrases for everyday use.',
    duration: 15,
    difficulty: 'easy',
    content: {
      text: 'Quickly learn useful single words and short expressions in Igbo.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Ee', meaning: 'Yes' },
        { word: 'Mba', meaning: 'No' },
        { word: 'Ọma', meaning: 'Good' },
        { word: 'Ọjọọ', meaning: 'Bad' },
        { word: 'Taa', meaning: 'Today' },
        { word: 'Echi', meaning: 'Tomorrow' },
        { word: 'Ụnyahụ', meaning: 'Yesterday' },
        { word: 'Gịnị?', meaning: 'What?' },
        { word: 'Onye?', meaning: 'Who?' },
        { word: 'Ebee?', meaning: 'Where?' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ee', options: ['Yes', 'No', 'Good', 'Bad'], answer: 'Yes' },
        { question: 'Mba', options: ['No', 'Yes', 'Please', 'Thank you'], answer: 'No' },
        { question: 'Ọma', options: ['Good', 'Bad', 'Big', 'Small'], answer: 'Good' },
        { question: 'Ọjọọ', options: ['Bad', 'Good', 'Hot', 'Cold'], answer: 'Bad' },
        { question: 'Taa', options: ['Today', 'Tomorrow', 'Yesterday', 'Now'], answer: 'Today' },
        { question: 'Echi', options: ['Tomorrow', 'Today', 'Yesterday', 'Later'], answer: 'Tomorrow' },
        { question: 'Ụnyahụ', options: ['Yesterday', 'Today', 'Tomorrow', 'Now'], answer: 'Yesterday' },
        { question: 'Ugbu a', options: ['Now', 'Later', 'Today', 'Then'], answer: 'Now' },
        { question: 'Gịnị?', options: ['What?', 'Who?', 'Where?', 'When?'], answer: 'What?' },
        { question: 'Onye?', options: ['Who?', 'What?', 'How?', 'Why?'], answer: 'Who?' },
        { question: 'Ebee?', options: ['Where?', 'When?', 'What?', 'Who?'], answer: 'Where?' },
      ]
    },
  },
  {
    id: 'igb-farewell',
    languageId: 'igbo',
    title: 'Farewell Expressions',
    description: 'Learn how to say goodbye in various situations.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'End conversations politely with these Igbo farewells.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Ka omesia', meaning: 'Goodbye' },
        { word: 'Ka anyị hụ ọzọ', meaning: 'See you again' },
        { word: 'Jee nke ọma', meaning: 'Go well' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ka omesia', options: ['Goodbye', 'See you later', 'Until tomorrow', 'Take care'], answer: 'Goodbye' },
        { question: 'Ka anyị hụ ọzọ', options: ['See you again', 'See you later', 'Goodbye', 'Until we meet'], answer: 'See you again' },
        { question: 'Jee nke ọma', options: ['Go well', 'Safe journey', 'Take care', 'Goodbye'], answer: 'Go well' },
      ]
    },
  },
  {
    id: 'igb-holidays',
    languageId: 'igbo',
    title: 'Holidays and Wishes',
    description: 'Share good wishes during holidays and special occasions in Igbo.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'Celebrate with friends and family using these festive Igbo phrases.',
      imageUrl: getImageUrl('lesson-family'),
      vocabulary: [
        { word: 'Ezi ekeresimesi', meaning: 'Merry Christmas' },
        { word: 'Afọ ọhụrụ ọma', meaning: 'Happy New Year' },
        { word: 'Ezi ncheta ọmụmụ', meaning: 'Happy Birthday' },
        { word: 'Kelechi gọzie gị', meaning: 'May God bless you' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ezi ekeresimesi', options: ['Merry Christmas', 'Happy New Year', 'Happy Birthday', 'Congratulations'], answer: 'Merry Christmas' },
        { question: 'Afọ ọhụrụ ọma', options: ['Happy New Year', 'Merry Christmas', 'Happy Holidays', 'Happy Easter'], answer: 'Happy New Year' },
        { question: 'Ezi ncheta ọmụmụ', options: ['Happy Birthday', 'Happy Anniversary', 'Congratulations', 'Good luck'], answer: 'Happy Birthday' },
        { question: 'Kelechi gọzie gị', options: ['May God bless you', 'Congratulations', 'Good luck', 'Thank you'], answer: 'May God bless you' },
      ]
    },
  },
  {
    id: 'igb-misunderstanding',
    languageId: 'igbo',
    title: 'Solving a Misunderstanding',
    description: 'Phrases to help you when you don’t understand in Igbo.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'Clear up confusion with these helpful Igbo phrases.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Biko, kwuo ya ọzọ', meaning: 'Please, say it again' },
        { word: 'Aghọtaghị m', meaning: "I don't understand" },
        { word: 'Amaghị m', meaning: "I don't know" },
        { word: 'Biko, jiri nwayọọ kwuo okwu', meaning: 'Please, speak slowly' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Biko, kwuo ya ọzọ', options: ['Please, say it again', 'I don\'t understand', 'Speak slowly', 'What do you mean?'], answer: 'Please, say it again' },
        { question: 'Aghọtaghị m', options: ["I don't understand", "I don't know", "I'm not sure", "I can't hear"], answer: "I don't understand" },
        { question: 'Amaghị m', options: ["I don't know", "I don't understand", "I forgot", "I am not sure"], answer: "I don't know" },
        { question: 'Biko, jiri nwayọọ kwuo okwu', options: ['Please, speak slowly', 'Please, speak up', 'Please, repeat', 'Please, explain'], answer: 'Please, speak slowly' },
      ]
    },
  },
  {
    id: 'igb-market',
    languageId: 'igbo',
    title: 'At the Market',
    description: 'Learn phrases for buying and selling at an Igbo market.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'Navigate a bustling market with these essential Igbo phrases.',
      imageUrl: getImageUrl('lesson-market'),
      vocabulary: [
        { word: 'Ego ole ka ọ bụ?', meaning: 'How much is it?' },
        { word: 'Biko, wetulata ya', meaning: 'Please, reduce the price' },
        { word: 'Achọrọ m ịzụ...', meaning: 'I want to buy...' },
        { word: 'Nke a dị mma', meaning: 'This one is good' },
        { word: 'Inwere nke ọzọ?', meaning: 'Do you have another one?' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ego ole ka ọ bụ?', options: ['How much is it?', 'What is the price?', 'Is it expensive?', 'Can I buy it?'], answer: 'How much is it?' },
        { question: 'Biko, wetulata ya', options: ['Please, reduce the price', 'Please, give me a discount', 'It is too expensive', 'I don\'t have enough money'], answer: 'Please, reduce the price' },
        { question: 'Achọrọ m ịzụ...', options: ['I want to buy...', 'I am looking for...', 'Do you have...?', 'Where can I find...?'], answer: 'I want to buy...' },
        { question: 'Nke a dị mma', options: ['This one is good', 'I like this one', 'This is nice', 'This is what I want'], answer: 'This one is good' },
        { question: 'Inwere nke ọzọ?', options: ['Do you have another one?', 'Is there another type?', 'Can I see another one?', 'Show me a different one'], answer: 'Do you have another one?' },
        { question: 'Were ya', options: ['Take it', 'Give it to me', 'Wrap it for me', 'I will take it'], answer: 'Take it' },
        { question: 'Kee ya maka m', options: ['Wrap it for me', 'Put it in a bag', 'Package it for me', 'Give me a bag'], answer: 'Wrap it for me' },
      ]
    },
  },
  {
    id: 'igb-money',
    languageId: 'igbo',
    title: 'Counting Money',
    description: 'Learn words and phrases related to money and currency.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'Learn how to talk about money and prices in Igbo.',
      imageUrl: getImageUrl('lesson-money'),
      vocabulary: [
        { word: 'Ego ole?', meaning: 'How much money?' },
        { word: 'Ego', meaning: 'Money' },
        { word: 'Ọ dị ọnụ', meaning: 'It is expensive' },
        { word: 'Ọ dị ọnụ ala', meaning: 'It is cheap' },
        { word: 'I nwere chere?', meaning: 'Do you have change?' },
        { word: 'Naira', meaning: 'Naira (Nigerian Currency)' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ego ole?', options: ['How much money?', 'What is the price?', 'Do you have money?', 'Is it free?'], answer: 'How much money?' },
        { question: 'Ego', options: ['Money', 'Coin', 'Price', 'Wealth'], answer: 'Money' },
        { question: 'Ọ dị ọnụ', options: ['It is expensive', 'It is cheap', 'It is affordable', 'It is new'], answer: 'It is expensive' },
        { question: 'Ọ dị ọnụ ala', options: ['It is cheap', 'It is expensive', 'It is small', 'It is big'], answer: 'It is cheap' },
        { question: 'I nwere chere?', options: ['Do you have change?', 'Can I have change?', 'Where is the change?', 'This is not my change'], answer: 'Do you have change?' },
        { question: 'Naira', options: ['Naira (Nigerian Currency)', 'Money', 'Cash', 'Dollars'], answer: 'Naira (Nigerian Currency)' },
        { question: 'Achọrọ m ịkwụ ụgwọ', options: ['I want to pay', 'I want to buy', 'I want to see', 'I want to leave'], answer: 'I want to pay' },
      ]
    },
  },
  {
    id: 'igb-numbers',
    languageId: 'igbo',
    title: 'Counting in Igbo',
    description: 'Learn to count from one to one hundred in Igbo.',
    duration: 18,
    difficulty: 'medium',
    content: {
        text: 'Learn numbers to get you started with counting up to 100.',
        imageUrl: getImageUrl('lesson-counting'),
        vocabulary: [
          { word: 'Otu', meaning: 'One' },
          { word: 'Abụọ', meaning: 'Two' },
          { word: 'Atọ', meaning: 'Three' },
          { word: 'Iri', meaning: 'Ten' },
          { word: 'Iri abụọ', meaning: 'Twenty' },
          { word: 'Nari', meaning: 'One hundred' },
        ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Otu', options: ['One', 'Two', 'Three', 'Four'], answer: 'One' },
        { question: 'Abụọ', options: ['Two', 'One', 'Five', 'Six'], answer: 'Two' },
        { question: 'Atọ', options: ['Three', 'Four', 'Two', 'Seven'], answer: 'Three' },
        { question: 'Anọ', options: ['Four', 'Five', 'One', 'Eight'], answer: 'Four' },
        { question: 'Ise', options: ['Five', 'Six', 'Three', 'Nine'], answer: 'Five' },
        { question: 'Isii', options: ['Six', 'Seven', 'Four', 'Ten'], answer: 'Six' },
        { question: 'Asaa', options: ['Seven', 'Eight', 'Five', 'One'], answer: 'Seven' },
        { question: 'Asatọ', options: ['Eight', 'Nine', 'Six', 'Two'], answer: 'Eight' },
        { question: 'Itoolu', options: ['Nine', 'Ten', 'Seven', 'Three'], answer: 'Nine' },
        { question: 'Iri', options: ['Ten', 'One', 'Eight', 'Four'], answer: 'Ten' },
        { question: 'Iri na otu', options: ['Eleven', 'Twelve', 'Thirteen', 'Fourteen'], answer: 'Eleven' },
        { question: 'Iri na abụọ', options: ['Twelve', 'Eleven', 'Fifteen', 'Sixteen'], answer: 'Twelve' },
        { question: 'Iri abụọ', options: ['Twenty', 'Thirty', 'Forty', 'Fifty'], answer: 'Twenty' },
        { question: 'Iri abụọ na ise', options: ['Twenty-five', 'Thirty-five', 'Forty-five', 'Fifty-five'], answer: 'Twenty-five' },
        { question: 'Iri atọ', options: ['Thirty', 'Twenty', 'Sixty', 'Seventy'], answer: 'Thirty' },
        { question: 'Iri anọ', options: ['Forty', 'Fifty', 'Eighty', 'Ninety'], answer: 'Forty' },
        { question: 'Iri ise', options: ['Fifty', 'Sixty', 'Forty', 'One hundred'], answer: 'Fifty' },
        { question: 'Iri isii', options: ['Sixty', 'Seventy', 'Eighty', 'Ninety'], answer: 'Sixty' },
        { question: 'Iri asaa', options: ['Seventy', 'Sixty', 'Eighty', 'Ninety'], answer: 'Seventy' },
        { question: 'Iri asatọ', options: ['Eighty', 'Seventy', 'Ninety', 'One hundred'], answer: 'Eighty' },
        { question: 'Iri itoolu', options: ['Ninety', 'Eighty', 'One hundred', 'Seventy'], answer: 'Ninety' },
        { question: 'Nari', options: ['One hundred', 'One thousand', 'Fifty', 'Ninety'], answer: 'One hundred' },
      ]
    },
  },
  {
    id: 'igb-daily-expressions',
    languageId: 'igbo',
    title: 'Daily Expressions',
    description: 'Phrases you will use in your daily life in Igbo.',
    duration: 12,
    difficulty: 'medium',
    content: {
      text: 'Common Igbo expressions for day-to-day situations.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Agụụ na-agụ m', meaning: "I'm hungry" },
        { word: 'Akpịrị na-akpọ m nkụ', meaning: "I'm thirsty" },
        { word: 'Oge agaala', meaning: "It's late" },
        { word: 'E jisikwala ike', meaning: 'Well done' },
        { word: 'Aghọtaghị m', meaning: "I don't understand" },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Agụụ na-agụ m', options: ["I'm hungry", "I'm thirsty", "I'm tired", "I'm happy"], answer: "I'm hungry" },
        { question: 'Akpịrị na-akpọ m nkụ', options: ["I'm thirsty", "I'm hungry", "I'm full", "I'm sleepy"], answer: "I'm thirsty" },
        { question: 'Oge agaala', options: ["It's late", "It's early", "What time is it?", "It's time"], answer: "It's late" },
        { question: 'E jisikwala ike', options: ['Well done', 'Thank you', 'Keep trying', 'Good job'], answer: 'Well done' },
        { question: 'Aghọtaghị m', options: ["I don't understand", "I don't know", "I can't hear you", "I don't agree"], answer: "I don't understand" },
      ]
    },
  },
  {
    id: 'igb-names',
    languageId: 'igbo',
    title: 'Igbo Names',
    description: 'Learn common Igbo names and their beautiful meanings.',
    duration: 20,
    difficulty: 'medium',
    content: {
      text: 'Igbo names often have deep meanings. Here are some common ones.',
      imageUrl: getImageUrl('lesson-names'),
      vocabulary: [
        { word: 'Chiamaka', meaning: 'God is beautiful' },
        { word: 'Chidinma', meaning: 'God is good' },
        { word: 'Ngozi', meaning: 'Blessing' },
        { word: 'Emeka', meaning: 'Great deeds' },
        { word: 'Obinna', meaning: "Father's heart" },
        { word: 'Uchechukwu', meaning: "God's will" },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Adanna', options: ['Her father\'s daughter', 'God\'s gift', 'Beauty', 'Mother\'s joy'], answer: 'Her father\'s daughter' },
        { question: 'Adaeze', options: ['Daughter of a king', 'Princess', 'First daughter', 'Queen'], answer: 'Daughter of a king' },
        { question: 'Akachi', options: ['The hand of God', 'God\'s wealth', 'Child of God', 'God\'s power'], answer: 'The hand of God' },
        { question: 'Amara', options: ['Grace', 'Love', 'Joy', 'Peace'], answer: 'Grace' },
        { question: 'Chiamaka', options: ['God is beautiful', 'God is great', 'God is good', 'God is love'], answer: 'God is beautiful' },
        { question: 'Chibueze', options: ['God is the king', 'God is my strength', 'God is with us', 'God is everything'], answer: 'God is the king' },
        { question: 'Chidinma', options: ['God is good', 'God is beautiful', 'God is merciful', 'God is faithful'], answer: 'God is good' },
        { question: 'Chinedu', options: ['God leads', 'God guides', 'God protects', 'God provides'], answer: 'God leads' },
        { question: 'Chinonso', options: ['God is near', 'God is with me', 'God is my helper', 'God is my rock'], answer: 'God is near' },
        { question: 'Chukwuemeka', options: ['God has done great things', 'God is wonderful', 'Thank you God', 'God is powerful'], answer: 'God has done great things' },
        { question: 'Emeka', options: ['Great deeds', 'The one who has done well', 'Successful one', 'Winner'], answer: 'Great deeds' },
        { question: 'Ifeanyi', options: ['Nothing is impossible for God', 'God\'s power', 'God\'s will', 'Everything is in God\'s hands'], answer: 'Nothing is impossible for God' },
        { question: 'Ngozi', options: ['Blessing', 'Gift', 'Favor', 'Grace'], answer: 'Blessing' },
        { question: 'Obinna', options: ['Father\'s heart', 'The heart of the father', 'Father\'s favorite', 'Like the father'], answer: 'Father\'s heart' },
        { question: 'Uchechukwu', options: ['God\'s will', 'God\'s plan', 'God\'s thought', 'God\'s purpose'], answer: 'God\'s will' },
        { question: 'Chizara', options: ['God answers prayers', 'God is beautiful', 'God is good', 'God is love'], answer: 'God answers prayers' },
        { question: 'Ikenna', options: ['Power of the father', 'God\'s power', 'Strength', 'The father\'s strength'], answer: 'Power of the father' },
        { question: 'Nkechi', options: ['God\'s own', 'What God has given', 'God\'s gift', 'Precious'], answer: 'God\'s own' },
        { question: 'Ogechi', options: ['God\'s time', 'Time', 'Destiny', 'The right time'], answer: 'God\'s time' },
        { question: 'Somtochukwu', options: ['Praise God with me', 'Join me to praise God', 'God is worthy of praise', 'Thank God'], answer: 'Praise God with me' },
        { question: 'Tobechukwu', options: ['Praise God', 'Worship God', 'Exalt God', 'Glorify God'], answer: 'Praise God' },
        { question: 'Ugochukwu', options: ['God\'s glory', 'Pride of God', 'God\'s honor', 'God\'s eagle'], answer: 'God\'s glory' },
        { question: 'Azubike', options: ['The back is strength', 'Support is strength', 'The past is strength', 'Unity is strength'], answer: 'The back is strength' },
        { question: 'Chioma', options: ['Good God', 'Good luck', 'Good destiny', 'Good spirit'], answer: 'Good God' },
        { question: 'Ezinne', options: ['Good mother', 'True mother', 'Precious mother', 'Great mother'], answer: 'Good mother' },
        { question: 'Goziem', options: ['Show me favor', 'Bless me', 'God has blessed me', 'God shows favor'], answer: 'Bless me' },
        { question: 'Lotanna', options: ['Remember the father', 'Father\'s memory', 'Think of the father', 'The father remembers'], answer: 'Remember the father' },
        { question: 'Munachimso', options: ['I am with God', 'God is with me', 'My God is near', 'I walk with God'], answer: 'I am with God' },
        { question: 'Ndidi', options: ['Patience', 'Endurance', 'Perseverance', 'Hope'], answer: 'Patience' },
        { question: 'Odera', options: ['As God has written', 'Destiny', 'What is written is written', 'Once it is written'], answer: 'As God has written' },
      ]
    },
  },
  {
    id: 'igb-emergency',
    languageId: 'igbo',
    title: 'Emergency Phrases',
    description: 'Crucial Igbo phrases for emergency situations.',
    duration: 18,
    difficulty: 'hard',
    content: {
      text: 'Stay safe with these important survival phrases in Igbo.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Nyere m aka!', meaning: 'Help!' },
        { word: 'Kwụsị!', meaning: 'Stop!' },
        { word: 'Ọkụ!', meaning: 'Fire!' },
        { word: 'Onye ohi!', meaning: 'Thief!' },
        { word: 'Kpọọ ndị uwe ojii!', meaning: 'Call the police!' },
        { word: 'Achọrọ m dọkịta', meaning: 'I need a doctor' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Nyere m aka!', options: ['Help!', 'Stop!', 'Fire!', 'Thief!'], answer: 'Help!' },
        { question: 'Kwụsị!', options: ['Stop!', 'Go!', 'Run!', 'Wait!'], answer: 'Stop!' },
        { question: 'Ọkụ!', options: ['Fire!', 'Water!', 'Danger!', 'Police!'], answer: 'Fire!' },
        { question: 'Onye ohi!', options: ['Thief!', 'Help!', 'Police!', 'Stop!'], answer: 'Thief!' },
        { question: 'Kpọọ ndị uwe ojii!', options: ['Call the police!', 'Call a doctor!', 'Call for help!', 'Call an ambulance!'], answer: 'Call the police!' },
        { question: 'Ahụ adịghị m', options: ["I feel sick", "I am hurt", "I am tired", "I am lost"], answer: "I feel sick" },
        { question: 'Achọrọ m dọkịta', options: ['I need a doctor', 'I need help', 'I need medicine', 'I need to go to the hospital'], answer: 'I need a doctor' },
      ]
    },
  },


  // HAUSA LESSONS
  {
    id: 'hau-intro',
    languageId: 'hausa',
    title: 'Introducing Yourself',
    description: 'Learn how to introduce yourself and share basic information in Hausa.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'Introduce yourself and get to know others in Hausa.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Mene ne sunanka?', meaning: "What's your name?" },
        { word: 'Sunana...', meaning: 'My name is...' },
        { word: 'Daga ina kake?', meaning: 'Where are you from?' },
        { word: 'Ni daga...', meaning: "I'm from..." },
        { word: 'Na ji daɗin haɗuwa da kai', meaning: 'Nice to meet you!' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Mene ne sunanka?', options: ["What's your name?", 'How are you?', 'Where are you from?', 'How old are you?'], answer: "What's your name?" },
        { question: 'Sunana...', options: ['My name is...', 'Your name is...', 'I am from...', 'I am...'], answer: 'My name is...' },
        { question: 'Daga ina kake?', options: ['Where are you from?', "What's your name?", 'Where do you live?', 'What do you do?'], answer: 'Where are you from?' },
        { question: 'Ni daga...', options: ["I'm from...", 'I live in...', 'My home is...', 'I come from...'], answer: "I'm from..." },
        { question: 'Na ji daɗin haɗuwa da kai', options: ['Nice to meet you!', 'It is a pleasure', 'Good to see you', 'Welcome!'], answer: 'Nice to meet you!' },
      ]
    },
  },
  {
    id: 'hau-greetings',
    languageId: 'hausa',
    title: 'Hausa Greetings',
    description: 'Learn essential greetings in the Hausa language.',
    duration: 10,
    difficulty: 'easy',
    content: {
      text: 'Start conversations in Hausa with these common greetings.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Sannu', meaning: 'Hello' },
        { word: 'Ina kwana?', meaning: 'Good morning (How did you sleep?)' },
        { word: 'Lafiya lau', meaning: 'Fine / In good health' },
        { word: 'Yaya aiki?', meaning: 'How is work?' },
        { word: 'Sai anjima', meaning: 'See you later' },
        { word: 'Na gode', meaning: 'Thank you' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Sannu', options: ['Hello', 'Goodbye', 'Thank you', 'How are you?'], answer: 'Hello' },
        { question: 'Ina kwana?', options: ['Good morning (How did you sleep?)', 'Good afternoon', 'Good evening', 'How are you?'], answer: 'Good morning (How did you sleep?)' },
        { question: 'Lafiya lau', options: ['Fine / In good health', 'Not bad', 'I am okay', 'Very well'], answer: 'Fine / In good health' },
        { question: 'Yaya aiki?', options: ['How is work?', 'How are you doing?', 'What\'s up?', 'How is the family?'], answer: 'How is work?' },
        { question: 'Sai anjima', options: ['See you later', 'Goodbye', 'Until tomorrow', 'Take care'], answer: 'See you later' },
        { question: 'Na gode', options: ['Thank you', 'Please', 'You are welcome', 'Sorry'], answer: 'Thank you' },
        { question: 'Sunana...', options: ['My name is...', 'I am...', 'My name is called...', 'I am called...'], answer: 'My name is...' },
        { question: 'Don Allah', options: ['Please', 'Thank you', 'Sorry', 'Excuse me'], answer: 'Please' },
        { question: 'Barka da zuwa', options: ['Welcome', 'Come in', 'Sit down', 'Hello'], answer: 'Welcome' },
      ]
    },
  },
  {
    id: 'hau-family',
    languageId: 'hausa',
    title: 'Hausa Family Members',
    description: 'Learn the words for family members in Hausa.',
    duration: 12,
    difficulty: 'easy',
    content: {
      text: 'In Hausa, "Uba" means father and "Uwa" means mother. "Yaro" is boy and "Yarinya" is girl.',
      imageUrl: getImageUrl('lesson-family'),
      vocabulary: [
        { word: 'Uba', meaning: 'Father' },
        { word: 'Uwa', meaning: 'Mother' },
        { word: 'Ɗan\'uwa', meaning: 'Brother' },
        { word: 'Yar\'uwa', meaning: 'Sister' },
        { word: 'Yaro', meaning: 'Boy / Son' },
        { word: 'Miji', meaning: 'Husband' },
        { word: 'Mata', meaning: 'Wife' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Uba', options: ['Father', 'Mother', 'Brother', 'Sister'], answer: 'Father' },
        { question: 'Uwa', options: ['Mother', 'Father', 'Aunt', 'Uncle'], answer: 'Mother' },
        { question: 'Ɗan\'uwa', options: ['Brother', 'Sister', 'Cousin', 'Friend'], answer: 'Brother' },
        { question: 'Yar\'uwa', options: ['Sister', 'Brother', 'Aunt', 'Niece'], answer: 'Sister' },
        { question: 'Yaro', options: ['Boy / Son', 'Girl / Daughter', 'Child', 'Baby'], answer: 'Boy / Son' },
        { question: 'Miji', options: ['Husband', 'Wife', 'Fiance', 'Partner'], answer: 'Husband' },
        { question: 'Mata', options: ['Wife', 'Husband', 'Fiancee', 'Partner'], answer: 'Wife' },
        { question: 'Kaka', options: ['Grandparent (Grandfather/Grandmother)', 'Parent', 'Elder', 'Ancestor'], answer: 'Grandparent (Grandfather/Grandmother)' },
      ]
    },
  },
  {
    id: 'hau-short-expressions',
    languageId: 'hausa',
    title: 'Short Expressions & Words',
    description: 'Essential words and short phrases for everyday use.',
    duration: 15,
    difficulty: 'easy',
    content: {
      text: 'Quickly learn useful single words and short expressions in Hausa.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Eh', meaning: 'Yes' },
        { word: 'A\'a', meaning: 'No' },
        { word: 'Lafiya', meaning: 'Fine / Good' },
        { word: 'Mummuna', meaning: 'Bad / Ugly' },
        { word: 'Yau', meaning: 'Today' },
        { word: 'Gobe', meaning: 'Tomorrow' },
        { word: 'Jiya', meaning: 'Yesterday' },
        { word: 'Yanzu', meaning: 'Now' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Eh', options: ['Yes', 'No', 'Good', 'Bad'], answer: 'Yes' },
        { question: 'A\'a', options: ['No', 'Yes', 'Please', 'Okay'], answer: 'No' },
        { question: 'Lafiya', options: ['Fine / Good', 'Bad', 'Big', 'Small'], answer: 'Fine / Good' },
        { question: 'Mummuna', options: ['Bad / Ugly', 'Good / Fine', 'Hot', 'Cold'], answer: 'Bad / Ugly' },
        { question: 'Yau', options: ['Today', 'Tomorrow', 'Yesterday', 'Now'], answer: 'Today' },
        { question: 'Gobe', options: ['Tomorrow', 'Today', 'Yesterday', 'Later'], answer: 'Tomorrow' },
        { question: 'Jiya', options: ['Yesterday', 'Today', 'Tomorrow', 'Now'], answer: 'Yesterday' },
        { question: 'Yanzu', options: ['Now', 'Later', 'Today', 'Then'], answer: 'Now' },
        { question: 'Me?', options: ['What?', 'Who?', 'Where?', 'When?'], answer: 'What?' },
        { question: 'Wa?', options: ['Who?', 'What?', 'How?', 'Why?'], answer: 'Who?' },
        { question: 'Ina?', options: ['Where?', 'When?', 'What?', 'Who?'], answer: 'Where?' },
      ]
    },
  },
  {
    id: 'hau-farewell',
    languageId: 'hausa',
    title: 'Farewell Expressions',
    description: 'Learn how to say goodbye in various situations.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'End conversations politely with these Hausa farewells.',
      imageUrl: getImageUrl('lesson-greetings'),
      vocabulary: [
        { word: 'Sai anjima', meaning: 'See you later' },
        { word: 'Sai gobe', meaning: 'See you tomorrow' },
        { word: 'Allah ya kiyaye hanya', meaning: 'May God protect the way (safe journey)' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Sai anjima', options: ['See you later', 'Goodbye', 'Until tomorrow', 'Take care'], answer: 'See you later' },
        { question: 'Sai gobe', options: ['See you tomorrow', 'See you soon', 'Goodbye', 'Good night'], answer: 'See you tomorrow' },
        { question: 'Allah ya kiyaye hanya', options: ['May God protect the way (safe journey)', 'Go well', 'Goodbye', 'Travel safely'], answer: 'May God protect the way (safe journey)' },
      ]
    },
  },
  {
    id: 'hau-holidays',
    languageId: 'hausa',
    title: 'Holidays and Wishes',
    description: 'Share good wishes during holidays and special occasions in Hausa.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'Celebrate with friends and family using these festive Hausa phrases.',
      imageUrl: getImageUrl('lesson-family'),
      vocabulary: [
        { word: 'Barka da Kirsimeti', meaning: 'Merry Christmas' },
        { word: 'Barka da sabuwar shekara', meaning: 'Happy New Year' },
        { word: 'Barka da ranar haihuwa', meaning: 'Happy Birthday' },
        { word: 'Barka da Sallah', meaning: 'Happy Eid festival' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Barka da Kirsimeti', options: ['Merry Christmas', 'Happy New Year', 'Happy Birthday', 'Happy Eid'], answer: 'Merry Christmas' },
        { question: 'Barka da sabuwar shekara', options: ['Happy New Year', 'Merry Christmas', 'Happy Holidays', 'Happy Birthday'], answer: 'Happy New Year' },
        { question: 'Barka da ranar haihuwa', options: ['Happy Birthday', 'Happy Anniversary', 'Congratulations', 'Good luck'], answer: 'Happy Birthday' },
        { question: 'Barka da Sallah', options: ['Happy Eid festival', 'Happy new month', 'Happy celebration', 'Congratulations'], answer: 'Happy Eid festival' },
      ]
    },
  },
  {
    id: 'hau-misunderstanding',
    languageId: 'hausa',
    title: 'Solving a Misunderstanding',
    description: 'Phrases to help you when you don’t understand in Hausa.',
    duration: 8,
    difficulty: 'easy',
    content: {
      text: 'Clear up confusion with these helpful Hausa phrases.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Ban gane ba', meaning: "I don't understand" },
        { word: 'Ban sani ba', meaning: "I don't know" },
        { word: 'Don Allah, a maimaita', meaning: 'Please, repeat' },
        { word: 'A hankali don Allah', meaning: 'Slowly, please' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ban gane ba', options: ["I don't understand", "I don't know", "I can't hear you", "I don't agree"], answer: "I don't understand" },
        { question: 'Ban sani ba', options: ["I don't know", "I don't understand", "I forgot", "I am not sure"], answer: "I don't know" },
        { question: 'Don Allah, a maimaita', options: ['Please, repeat', 'Please, speak slowly', 'Please, explain', 'Please, speak up'], answer: 'Please, repeat' },
        { question: 'A hankali don Allah', options: ['Slowly, please', 'Faster, please', 'Louder, please', 'Quietly, please'], answer: 'Slowly, please' },
      ]
    },
  },
  {
    id: 'hau-market',
    languageId: 'hausa',
    title: 'At the Market',
    description: 'Learn phrases for buying and selling at a Hausa market.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'Navigate a bustling market with these essential Hausa phrases.',
      imageUrl: getImageUrl('lesson-market'),
      vocabulary: [
        { word: 'Nawa ne?', meaning: 'How much is it?' },
        { word: 'Don Allah, a rage min', meaning: 'Please, reduce the price' },
        { word: 'Ina so in saya...', meaning: 'I want to buy...' },
        { word: 'Wannan yana da kyau', meaning: 'This one is good' },
        { word: 'Akwai wani?', meaning: 'Do you have another one?' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Nawa ne?', options: ['How much is it?', 'What is the price?', 'Is it expensive?', 'Can I buy it?'], answer: 'How much is it?' },
        { question: 'Don Allah, a rage min', options: ['Please, reduce the price', 'Please, give me a discount', 'It is too expensive', 'I don\'t have enough money'], answer: 'Please, reduce the price' },
        { question: 'Ina so in saya...', options: ['I want to buy...', 'I am looking for...', 'Do you have...?', 'Where can I find...?'], answer: 'I want to buy...' },
        { question: 'Wannan yana da kyau', options: ['This one is good', 'I like this one', 'This is nice', 'This is what I want'], answer: 'This one is good' },
        { question: 'Akwai wani?', options: ['Do you have another one?', 'Is there another type?', 'Can I see another one?', 'Show me a different one'], answer: 'Do you have another one?' },
      ]
    },
  },
  {
    id: 'hau-money',
    languageId: 'hausa',
    title: 'Counting Money',
    description: 'Learn words and phrases related to money and currency.',
    duration: 15,
    difficulty: 'medium',
    content: {
      text: 'Learn how to talk about money and prices in Hausa.',
      imageUrl: getImageUrl('lesson-money'),
      vocabulary: [
        { word: 'Nawa ne kuɗin?', meaning: 'How much is the money (price)?' },
        { word: 'Kuɗi', meaning: 'Money' },
        { word: 'Yana da tsada', meaning: 'It is expensive' },
        { word: 'Ba shi da tsada', meaning: 'It is not expensive / cheap' },
        { word: 'Kana da canji?', meaning: 'Do you have change?' },
        { word: 'Naira', meaning: 'Naira (Nigerian Currency)' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Nawa ne kuɗin?', options: ['How much is the money (price)?', 'Do you have money?', 'Is the money enough?', 'Where is the money?'], answer: 'How much is the money (price)?' },
        { question: 'Kuɗi', options: ['Money', 'Price', 'Wealth', 'Change'], answer: 'Money' },
        { question: 'Yana da tsada', options: ['It is expensive', 'It is cheap', 'It is a lot', 'It is small'], answer: 'It is expensive' },
        { question: 'Ba shi da tsada', options: ['It is not expensive / cheap', 'It is expensive', 'It is free', 'I will not pay'], answer: 'It is not expensive / cheap' },
        { question: 'Kana da canji?', options: ['Do you have change?', 'Can I get change?', 'Is this my change?', 'Where is the change?'], answer: 'Do you have change?' },
        { question: 'Naira', options: ['Naira (Nigerian Currency)', 'Money', 'Cash', 'Coin'], answer: 'Naira (Nigerian Currency)' },
        { question: 'Ina so in biya', options: ['I want to pay', 'I want to leave', 'I want to buy', 'I want a receipt'], answer: 'I want to pay' },
      ],
    },
  },
  {
    id: 'hau-numbers',
    languageId: 'hausa',
    title: 'Counting in Hausa',
    description: 'Learn to count from one to one hundred in Hausa.',
    duration: 18,
    difficulty: 'medium',
    content: {
        text: 'Learn numbers to get you started with counting up to 100.',
        imageUrl: getImageUrl('lesson-counting'),
        vocabulary: [
          { word: 'Ɗaya', meaning: 'One' },
          { word: 'Biyu', meaning: 'Two' },
          { word: 'Goma', meaning: 'Ten' },
          { word: 'Ashirin', meaning: 'Twenty' },
          { word: 'Ɗari', meaning: 'One hundred' },
        ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Ɗaya', options: ['One', 'Two', 'Three', 'Four'], answer: 'One' },
        { question: 'Biyu', options: ['Two', 'One', 'Five', 'Six'], answer: 'Two' },
        { question: 'Uku', options: ['Three', 'Four', 'Two', 'Seven'], answer: 'Three' },
        { question: 'Huɗu', options: ['Four', 'Five', 'One', 'Eight'], answer: 'Four' },
        { question: 'Biyar', options: ['Five', 'Six', 'Three', 'Nine'], answer: 'Five' },
        { question: 'Shida', options: ['Six', 'Seven', 'Four', 'Ten'], answer: 'Six' },
        { question: 'Bakwai', options: ['Seven', 'Eight', 'Five', 'One'], answer: 'Seven' },
        { question: 'Takwas', options: ['Eight', 'Nine', 'Six', 'Two'], answer: 'Eight' },
        { question: 'Tara', options: ['Nine', 'Ten', 'Seven', 'Three'], answer: 'Nine' },
        { question: 'Goma', options: ['Ten', 'One', 'Eight', 'Four'], answer: 'Ten' },
        { question: 'Goma sha ɗaya', options: ['Eleven', 'Twelve', 'Thirteen', 'Fourteen'], answer: 'Eleven' },
        { question: 'Ashirin', options: ['Twenty', 'Thirty', 'Forty', 'Fifty'], answer: 'Twenty' },
        { question: 'Ashirin da biyar', options: ['Twenty-five', 'Thirty-five', 'Fifteen', 'Five'], answer: 'Twenty-five' },
        { question: 'Talatin', options: ['Thirty', 'Twenty', 'Sixty', 'Seventy'], answer: 'Thirty' },
        { question: 'Arba\'in', options: ['Forty', 'Fifty', 'Eighty', 'Ninety'], answer: 'Forty' },
        { question: 'Hamsin', options: ['Fifty', 'Sixty', 'Forty', 'One hundred'], answer: 'Fifty' },
        { question: 'Sittin', options: ['Sixty', 'Seventy', 'Fifty', 'Eighty'], answer: 'Sixty' },
        { question: 'Saba\'in', options: ['Seventy', 'Eighty', 'Sixty', 'Ninety'], answer: 'Seventy' },
        { question: 'Tamanin', options: ['Eighty', 'Ninety', 'Seventy', 'One hundred'], answer: 'Eighty' },
        { question: 'Tasa\'in', options: ['Ninety', 'One hundred', 'Eighty', 'Seventy'], answer: 'Ninety' },
        { question: 'Ɗari', options: ['One hundred', 'One thousand', 'Ninety', 'Fifty'], answer: 'One hundred' },
      ]
    },
  },
  {
    id: 'hau-daily-expressions',
    languageId: 'hausa',
    title: 'Daily Expressions',
    description: 'Phrases you will use in your daily life in Hausa.',
    duration: 12,
    difficulty: 'medium',
    content: {
      text: 'Common Hausa expressions for day-to-day situations.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'Yunwa nake ji', meaning: "I'm hungry" },
        { word: 'Kishi nake ji', meaning: "I'm thirsty" },
        { word: 'Ban gane ba', meaning: "I don't understand" },
        { word: 'Angama', meaning: 'It is finished' },
        { word: 'Madalla', meaning: 'Excellent / Well done' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Yunwa nake ji', options: ["I'm hungry", "I'm thirsty", "I'm tired", "I'm happy"], answer: "I'm hungry" },
        { question: 'Kishi nake ji', options: ["I'm thirsty", "I'm hungry", "I'm full", "I'm sleepy"], answer: "I'm thirsty" },
        { question: 'Ban gane ba', options: ["I don't understand", "I don't know", "I can't hear you", "I don't agree"], answer: "I don't understand" },
        { question: 'Angama', options: ['It is finished', 'It has started', 'It is good', 'It is bad'], answer: 'It is finished' },
        { question: 'Madalla', options: ['Excellent / Well done', 'Thank you', 'Good job', 'That is right'], answer: 'Excellent / Well done' },
      ]
    },
  },
  {
    id: 'hau-names',
    languageId: 'hausa',
    title: 'Hausa Names',
    description: 'Learn common Hausa names and their beautiful meanings.',
    duration: 20,
    difficulty: 'medium',
    content: {
      text: 'Hausa names are often related to Islamic tradition and day of birth. Here are some common ones.',
      imageUrl: getImageUrl('lesson-names'),
      vocabulary: [
        { word: 'Aisha', meaning: 'Living, prosperous' },
        { word: 'Fatima', meaning: 'Captivating, a woman who abstains' },
        { word: 'Hassan', meaning: 'Handsome, beautiful' },
        { word: 'Musa', meaning: 'A prophet\'s name (Moses)' },
        { word: 'Danjuma', meaning: 'Born on a Friday' },
        { word: 'Garba', meaning: 'Born on a Saturday' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'Abubakar', options: ['Companion of the Prophet', 'The truthful one', 'The chosen one', 'The noble one'], answer: 'Companion of the Prophet' },
        { question: 'Aisha', options: ['Living, prosperous', 'The mother of believers', 'Pious one', 'Light'], answer: 'Living, prosperous' },
        { question: 'Aliyu', options: ['Exalted, noble', 'The fourth caliph', 'Lion of God', 'The victorious'], answer: 'Exalted, noble' },
        { question: 'Amina', options: ['Trustworthy, faithful', 'Mother of the Prophet', 'Pious', 'Respected'], answer: 'Trustworthy, faithful' },
        { question: 'Fatima', options: ['Captivating, a woman who abstains', 'Daughter of the Prophet', 'The shining one', 'Pure'], answer: 'Captivating, a woman who abstains' },
        { question: 'Ibrahim', options: ['Father of many nations', 'Prophet of God', 'The friend of God', 'The obedient one'], answer: 'Father of many nations' },
        { question: 'Hadiza', options: ['First wife of the Prophet (Khadijah)', 'The great one', 'Respected lady', 'The wise one'], answer: 'First wife of the Prophet (Khadijah)' },
        { question: 'Hassan', options: ['Handsome, beautiful', 'Grandson of the Prophet', 'The good one', 'The charitable one'], answer: 'Handsome, beautiful' },
        { question: 'Musa', options: ['A prophet\'s name (Moses)', 'The one who draws out', 'Saved from water', 'The chosen one'], answer: 'A prophet\'s name (Moses)' },
        { question: 'Umar', options: ['Life, long-lived', 'The second caliph', 'The one who distinguishes between right and wrong', 'The strong one'], answer: 'Life, long-lived' },
        { question: 'Usman', options: ['The chosen one', 'A companion of the Prophet', 'The third caliph', 'The wise one'], answer: 'The chosen one' },
        { question: 'Zainab', options: ['A fragrant flower', 'Daughter of the Prophet', 'The beautiful one', 'Generous'], answer: 'A fragrant flower' },
        { question: 'Balarabe', options: ['Boy born on a Wednesday', 'Boy born on a Tuesday', 'Boy born on a Thursday', 'Boy born on a Friday'], answer: 'Boy born on a Wednesday' },
        { question: 'Danjuma', options: ['Born on a Friday', 'Born on a Saturday', 'Born on a Sunday', 'Born on a Monday'], answer: 'Born on a Friday' },
        { question: 'Garba', options: ['Born on a Saturday', 'Born on a Friday', 'Born on a Sunday', 'Born on a Monday'], answer: 'Born on a Saturday' },
        { question: 'Jummai', options: ['Girl born on a Friday', 'Girl born on a Saturday', 'Girl born on a Sunday', 'Girl born on a Monday'], answer: 'Girl born on a Friday' },
        { question: 'Laraba', options: ['Girl born on a Wednesday', 'Girl born on a Tuesday', 'Girl born on a Thursday', 'Girl born on a Friday'], answer: 'Girl born on a Wednesday' },
        { question: 'Mairo', options: ['One who has been given a child (Mary)', 'Gift', 'Blessing', 'Precious'], answer: 'One who has been given a child (Mary)' },
        { question: 'Rabi', options: ['Spring', 'Fourth child', 'Queen', 'Harvest'], answer: 'Spring' },
        { question: 'Sani', options: ['The second one', 'Second son', 'Twin', 'Junior'], answer: 'The second one' },
        { question: 'Tanimu', options: ['Born during litigation', 'Born during a journey', 'Born during a festival', 'Born during a storm'], answer: 'Born during litigation' },
        { question: 'Yakubu', options: ['A prophet\'s name (Jacob)', 'A prophet\'s name (Joseph)', 'A prophet\'s name (Isaac)', 'A prophet\'s name (Ishmael)'], answer: 'A prophet\'s name (Jacob)' },
        { question: 'Adamu', options: ['A prophet\'s name (Adam)', 'First man', 'Man', 'Earth'], answer: 'A prophet\'s name (Adam)' },
        { question: 'Hauwa', options: ['A prophet\'s wife\'s name (Eve)', 'First woman', 'Woman', 'Life'], answer: 'A prophet\'s wife\'s name (Eve)' },
        { question: 'Isa', options: ['A prophet\'s name (Jesus)', 'Savior', 'Messiah', 'The anointed one'], answer: 'A prophet\'s name (Jesus)' },
        { question: 'Yusuf', options: ['A prophet\'s name (Joseph)', 'The beautiful one', 'The dreamer', 'The favored one'], answer: 'A prophet\'s name (Joseph)' },
      ]
    },
  },
  {
    id: 'hau-emergency',
    languageId: 'hausa',
    title: 'Emergency Phrases',
    description: 'Crucial Hausa phrases for emergency situations.',
    duration: 18,
    difficulty: 'hard',
    content: {
      text: 'Stay safe with these important survival phrases in Hausa.',
      imageUrl: getImageUrl('lesson-phrases'),
      vocabulary: [
        { word: 'A taimaka!', meaning: 'Help!' },
        { word: 'Tsaya!', meaning: 'Stop!' },
        { word: 'Wuta!', meaning: 'Fire!' },
        { word: 'An yi sata!', meaning: 'There is a thief!' },
        { word: 'Kira yan sanda!', meaning: 'Call the police!' },
        { word: 'Ina neman likita', meaning: 'I need a doctor' },
      ]
    },
    exercises: {
      speakingPractice: [],
      quizzes: [
        { question: 'A taimaka!', options: ['Help!', 'Stop!', 'Fire!', 'Thief!'], answer: 'Help!' },
        { question: 'Tsaya!', options: ['Stop!', 'Go!', 'Run!', 'Wait!'], answer: 'Stop!' },
        { question: 'Wuta!', options: ['Fire!', 'Water!', 'Danger!', 'Police!'], answer: 'Fire!' },
        { question: 'An yi sata!', options: ['There is a thief!', 'Help!', 'Police!', 'Stop!'], answer: 'There is a thief!' },
        { question: 'Kira yan sanda!', options: ['Call the police!', 'Call a doctor!', 'Call for help!', 'Call an ambulance!'], answer: 'Call the police!' },
        { question: 'Bana jin dadi', options: ["I feel sick", "I am hurt", "I am tired", "I am lost"], answer: "I feel sick" },
        { question: 'Ina neman likita', options: ['I need a doctor', 'I need help', 'I need medicine', 'I need to go to the hospital'], answer: 'I need a doctor' },
      ]
    },
  },
];


export const badges: Badge[] = [
    {
        id: 'badge-first-lesson',
        name: 'First Step',
        description: 'Completed your very first lesson. The journey begins!',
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

    




    