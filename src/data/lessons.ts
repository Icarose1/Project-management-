export type Level = 'Beginner' | 'Intermediate' | 'Advanced';
export type Category = 'Daily Life' | 'Academic Listening' | 'Discussion';

export interface VocabularyItem {
  word: string;
  definition: string;
  example: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number; // index
}

export interface Lesson {
  id: string;
  title: string;
  level: Level;
  category: Category;
  week: number;
  duration: string;
  audioUrl: string;
  imageUrl?: string;
  
  // Pre-Listening
  topicDescription: string;
  vocabulary: VocabularyItem[];
  predictionQuestion: string;
  warmUpActivity: string;
  
  // While-Listening
  transcript: string;
  quiz: Question[];
  
  // Post-Listening
  discussionQuestions: string[];
  speakingPrompt: string;
}

export const lessons: Lesson[] = [
  {
    id: '1',
    title: 'The Art of Coffee Brewing',
    level: 'Beginner',
    category: 'Daily Life',
    week: 1,
    duration: '3:45',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder
    topicDescription: 'Explore the basic techniques for making the perfect cup of coffee at home.',
    vocabulary: [
      { word: 'Brew', definition: 'To make beer or coffee', example: 'I like to brew my own coffee in the morning.' },
      { word: 'Aroma', definition: 'A pleasant smell', example: 'The aroma of fresh bread filled the house.' },
      { word: 'Grind', definition: 'To break something into small pieces or powder', example: 'You need to grind the coffee beans before brewing.' }
    ],
    predictionQuestion: 'Which coffee brewing method do you think is the easiest for beginners?',
    warmUpActivity: 'List three things you need to make coffee.',
    transcript: "Welcome to the Daily Life podcast. Today we are talking about coffee. Most people drink coffee every day, but do you know how to brew a perfect cup? First, you need fresh beans. Then, you must grind them to the right size. Finally, pour hot water slowly over the grounds...",
    quiz: [
      { id: 'q1', text: 'What is the first thing you need for a perfect cup of coffee?', options: ['Sugar', 'Fresh beans', 'Milk', 'A large mug'], correctAnswer: 1 },
      { id: 'q2', text: 'According to the audio, how should you pour the hot water?', options: ['Fast', 'Slowly', 'All at once', 'Wait until it is cold'], correctAnswer: 1 }
    ],
    discussionQuestions: [
      'Do you prefer coffee or tea? Why?',
      'How do you usually start your morning?'
    ],
    speakingPrompt: 'Describe your favorite morning routine in 1-2 minutes.'
  },
  {
    id: '2',
    title: 'University Campus Life',
    level: 'Intermediate',
    category: 'Academic Listening',
    week: 1,
    duration: '5:20',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    topicDescription: 'A discussion about the challenges and benefits of living on a university campus.',
    vocabulary: [
      { word: 'Dormitory', definition: 'A building where students live', example: 'I share a room in the dormitory with one other student.' },
      { word: 'Curriculum', definition: 'The subjects comprising a course of study', example: 'The university curriculum is very challenging.' },
      { word: 'Extracurricular', definition: 'Activities outside the regular course of study', example: 'I joined the drama club as an extracurricular activity.' }
    ],
    predictionQuestion: 'What are some problems students might face when living away from home for the first time?',
    warmUpActivity: 'Discuss with a partner: Would you prefer to live on campus or at home?',
    transcript: "In this episode, we interview students at State University about their campus experience. Many students find the transition to 'dorm life' difficult but rewarding. You are close to your classes and the library, but you also have to learn to live with roommates and manage your own schedule...",
    quiz: [
      { id: 'q1', text: 'What is one major benefit of living on campus mentioned in the interview?', options: ['Cheaper food', 'Closeness to classes', 'No rules', 'Better air'], correctAnswer: 1 },
      { id: 'q2', text: 'What do students have to learn to manage?', options: ['Their money only', 'Their schedule', 'The library books', 'The professor\'s time'], correctAnswer: 1 }
    ],
    discussionQuestions: [
      'What are the advantages of living with roommates?',
      'How do you handle homesickness?'
    ],
    speakingPrompt: 'If you could design the perfect university campus, what features would it have?'
  },
  {
    id: '3',
    title: 'The Future of AI in Education',
    level: 'Advanced',
    category: 'Academic Listening',
    week: 2,
    duration: '7:15',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    topicDescription: 'A lecture regarding the ethical and practical implications of using AI in the classroom.',
    vocabulary: [
      { word: 'Adaptive Learning', definition: 'An educational method which uses computer algorithms to deliver materials according to user needs', example: 'Adaptive learning platforms help students study at their own pace.' },
      { word: 'Integrity', definition: 'The quality of being honest and having strong moral principles', example: 'Academic integrity is essential when using AI tools.' },
      { word: 'Personalization', definition: 'The action of designing something to meet someone\'s individual requirements', example: 'AI allows for greater personalization of learning materials.' }
    ],
    predictionQuestion: 'Will AI eventually replace human teachers? Why or why not?',
    warmUpActivity: 'Name two AI tools you have used for studying.',
    transcript: "Good morning, everyone. Today's lecture focuses on Artificial Intelligence in the pedagogical landscape. We are seeing a shift towards adaptive learning systems that provide real-time personalization. However, this raises questions about academic integrity and the role of the educator as a mentor rather than just a source of information...",
    quiz: [
      { id: 'q1', text: 'According to the lecturer, what is the current shift in education?', options: ['Back to paper and pen', 'Towards adaptive learning systems', 'More exams', 'Less personalization'], correctAnswer: 1 },
      { id: 'q2', text: 'What is a major concern mentioned regarding AI tools?', options: ['Cost', 'Academic integrity', 'Internet speed', 'Battery life'], correctAnswer: 1 }
    ],
    discussionQuestions: [
      'How can AI help students learn faster?',
      'What are the risks of relying too much on AI?'
    ],
    speakingPrompt: 'Summarize the main arguments for and against the use of AI in education based on the lecture.'
  },
  {
    id: '4',
    title: 'Culture and Etiquette',
    level: 'Intermediate',
    category: 'Discussion',
    week: 2,
    duration: '4:50',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    topicDescription: 'Understanding social norms and expectations in different cultural contexts.',
    vocabulary: [
      { word: 'Etiquette', definition: 'The customary code of polite behavior in society', example: 'Proper table etiquette is important at formal dinners.' },
      { word: 'Norm', definition: 'Something that is usual, typical, or standard', example: 'It is the norm to shake hands when meeting someone new.' },
      { word: 'Taboo', definition: 'A social or religious custom prohibiting a particular practice', example: 'In some cultures, certain topics are considered taboo.' }
    ],
    predictionQuestion: 'What is one social norm in your country that might surprise a visitor?',
    warmUpActivity: 'Match common gestures (like bowing or waving) with their meanings in different cultures.',
    transcript: "Welcome back. Today we explore the world of etiquette. What is polite in London might be considered rude in Tokyo. We talk to three travelers about their 'culture shock' moments and what they learned about global social norms...",
    quiz: [
      { id: 'q1', text: 'What is the main topic of the discussion?', options: ['Travel photography', 'Global etiquette', 'Cooking classes', 'Language learning'], correctAnswer: 1 },
      { id: 'q2', text: 'According to the audio, social norms are:', options: ['The same everywhere', 'Different depending on the location', 'Not important anymore', 'Easy to guess'], correctAnswer: 1 }
    ],
    discussionQuestions: [
      'Have you ever experienced culture shock?',
      'Why is it important to learn about etiquette before traveling?'
    ],
    speakingPrompt: 'Give advice to a friend who is traveling to your country for the first time regarding social behavior.'
  },
  {
    id: '5',
    title: 'Job Interview Strategies',
    level: 'Advanced',
    category: 'Daily Life',
    week: 3,
    duration: '6:30',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    topicDescription: 'Professional tips on how to prepare for and succeed in a job interview.',
    vocabulary: [
      { word: 'Competency', definition: 'The ability to do something successfully or efficiently', example: 'You should highlight your core competencies during the interview.' },
      { word: 'Scenario', definition: 'A postulated sequence or development of events', example: 'The interviewer asked me to describe a difficult scenario at work.' },
      { word: 'Rapport', definition: 'A close and harmonious relationship', example: 'It is important to build rapport with the interviewer.' }
    ],
    predictionQuestion: 'What is the most difficult question you could be asked in a job interview?',
    warmUpActivity: 'Practice "The Elevator Pitch": Introduce yourself in 30 seconds.',
    transcript: "Landing your dream job starts with a successful interview. Today's career coach guest shares 'The STAR method' for answering behavioral questions. Situation, Task, Action, and Result. By using this structure, you can demonstrate your competencies clearly...",
    quiz: [
      { id: 'q1', text: 'What does the STAR method stand for?', options: ['Study, Talk, Act, Repeat', 'Situation, Task, Action, Result', 'Simple, True, Accurate, Real', 'Skills, Talents, Achievements, Roles'], correctAnswer: 1 },
      { id: 'q2', text: 'What should you build with the interviewer according to the coach?', options: ['A house', 'Rapport', 'A fence', 'Complexity'], correctAnswer: 1 }
    ],
    discussionQuestions: [
      'How do you stay calm during an interview?',
      'What are some good questions to ask an employer?'
    ],
    speakingPrompt: 'Describe a time you solved a problem at school or work using the STAR method.'
  },
  {
    id: '6',
    title: 'Modern Film Trends',
    level: 'Beginner',
    category: 'Discussion',
    week: 3,
    duration: '4:10',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    topicDescription: 'A lighthearted talk about why superhero movies are so popular right now.',
    vocabulary: [
      { word: 'Plot', definition: 'The main events of a play, novel, or movie', example: 'The plot of the movie was very exciting.' },
      { word: 'Cinematography', definition: 'The art of making motion pictures', example: 'The cinematography in the desert scene was beautiful.' },
      { word: 'Sequel', definition: 'A published, broadcast, or recorded work that continues the story of an earlier one', example: 'I can\'t wait to see the sequel to this movie.' }
    ],
    predictionQuestion: 'Why do people love watching sequels and franchises?',
    warmUpActivity: 'Vocalize: What is your all-time favorite movie and why?',
    transcript: "Hi everyone! Today we are talking about movies. Why are there so many superhero sequels? Is it because we love the characters, or just because the special effects are amazing? We talk to local fans at the cinema to find out...",
    quiz: [
      { id: 'q1', text: 'What is the main question asked in the audio?', options: ['Where to buy popcorn', 'Why superhero sequels are popular', 'How to act in a movie', 'Who directed the film'], correctAnswer: 1 },
      { id: 'q2', text: 'The speakers interview people at:', options: ['A school', 'A cinema', 'A park', 'A library'], correctAnswer: 1 }
    ],
    discussionQuestions: [
      'Do you prefer watching movies at home or in the theater?',
      'Who is your favorite movie character?'
    ],
    speakingPrompt: 'Briefly review the last movie you watched.'
  }
];
