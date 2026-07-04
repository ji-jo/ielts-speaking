export interface QA {
  question: string
  modelAnswer?: string
}

export interface CueCard {
  topic: string
  prompt: string
  bulletPoints: string[]
  closingLine: string
  modelAnswer?: string
}

export interface TestSet {
  id: string
  title: string
  part1: QA[]
  part2: CueCard
  part3: QA[]
}

export const testSets: TestSet[] = [
  {
    id: 'hometown',
    title: 'Hometown & Daily Life',
    part1: [
      { question: 'Can you tell me about your hometown?' },
      { question: 'What do you like most about the place you live?' },
      { question: 'Do you work or are you a student?' },
      { question: 'What do you usually do in your free time?' },
    ],
    part2: {
      topic: 'Describe a place you visit often',
      prompt: 'You should say:',
      bulletPoints: [
        'where this place is',
        'how often you go there',
        'what you do there',
      ],
      closingLine: 'and explain why you like visiting this place.',
    },
    part3: [
      { question: 'Do people in your country visit public places as much as before?' },
      { question: 'How have places for relaxation changed in the last 20 years?' },
      { question: 'Do you think local governments should invest more in public spaces?' },
    ],
  },
  {
    id: 'technology',
    title: 'Technology & Communication',
    part1: [
      { question: 'Do you use your phone a lot every day?' },
      { question: 'What apps do you use most often?' },
      { question: 'How has technology changed the way you communicate with friends?' },
      { question: 'Do you prefer calling or texting?' },
    ],
    part2: {
      topic: 'Describe a piece of technology you find useful',
      prompt: 'You should say:',
      bulletPoints: [
        'what it is',
        'how often you use it',
        'how you learned to use it',
      ],
      closingLine: 'and explain why you find it useful.',
    },
    part3: [
      { question: 'How has technology changed the way people work?' },
      { question: 'Do you think older people find it difficult to adapt to new technology?' },
      { question: 'What are the disadvantages of relying too much on technology?' },
    ],
  },
  {
    id: 'education',
    title: 'Education & Learning',
    part1: [
      { question: 'What did you study, or what are you studying now?' },
      { question: 'Did you enjoy school when you were a child?' },
      { question: 'What subject did you find most difficult?' },
      { question: 'Do you think you will study again in the future?' },
    ],
    part2: {
      topic: 'Describe a teacher who has influenced you',
      prompt: 'You should say:',
      bulletPoints: [
        'who this person is',
        'what subject they taught',
        'what was special about them',
      ],
      closingLine: 'and explain how they influenced you.',
    },
    part3: [
      { question: 'What makes a good teacher?' },
      { question: 'Do you think technology will replace teachers in the future?' },
      { question: 'How does education differ between rural and urban areas in your country?' },
    ],
  },
]
