import type { TestSet } from './questions'

// Sourced from "Speaking - Ebi Tahasoni" course material (Part 2 sample topics
// with vocabulary and Part 3 discussion questions). Part 1 questions are
// written to match each set's subject so all three parts stay on one topic.

export const pdfTestSets: TestSet[] = [
  {
    id: 'pdf-historic-place',
    title: 'Interesting Historic Place',
    part1: [
      { question: 'Are there many historic places in the area where you live?' },
      { question: 'Do you often visit places of historical interest?' },
      { question: 'Have you ever visited a museum? What was it like?' },
      { question: 'Do you think old buildings should be preserved?' },
    ],
    part2: {
      topic: 'Describe an interesting historic place',
      prompt: 'You should say:',
      bulletPoints: ['what it is', 'where it is located', 'what you can see there now'],
      closingLine: 'and explain why this place is interesting.',
      modelAnswer:
        "I'd like to talk about Pasargad, the burial place of King Cyrus, located about 80km from Shiraz in the south of Iran. It's definitely one of the most interesting historical sites in the region. When you visit, you can see Cyrus's tomb and the remains of an old castle. What impressed me most is that it's a symbol of Iranian historical and cultural heritage — a great king, yet a very simple tomb.",
    },
    part3: [
      { question: 'How do people in your country feel about protecting historic buildings?' },
      {
        question:
          'Do you think an area can benefit from having an interesting historic place locally? In what way?',
      },
      { question: 'What do you think will happen to historic places or buildings in the future? Why?' },
      { question: 'How were you taught history when you were at school?' },
      { question: 'Are there other ways people can learn about history, apart from at school? How?' },
      { question: 'Do you think history will still be a school subject in the future? Why?' },
    ],
  },
  {
    id: 'pdf-impressive-city',
    title: 'A City That Impressed You',
    part1: [
      { question: 'What city do you live in? What is it like?' },
      { question: 'Have you visited many other cities?' },
      { question: 'Do you prefer living in a city or somewhere quieter?' },
      { question: 'What do you like most about the city you live in?' },
    ],
    part2: {
      topic: 'Describe a city you have visited which has impressed you',
      prompt: 'You should say:',
      bulletPoints: ['where it is located', 'why you visited it', 'what is there to see'],
      closingLine: 'and what you liked about it.',
      modelAnswer:
        "Isfahan is famous for Zayanderood, a beautiful river that runs through the city, and it's host to millions of visitors every year. I went there to visit some relatives, and what interested me most was that it was very clean and orderly despite all the traffic. There are many museums to visit, the restaurants are fantastic, and the local cuisine is excellent — the people are also very hospitable and friendly.",
    },
    part3: [
      { question: 'What are the main facilities in a large modern city?' },
      { question: 'How do you compare a modern city with a small town?' },
      { question: 'Do you prefer to live in a large modern city? Why?' },
      { question: 'What are the advantages and disadvantages of living in large cities?' },
      { question: 'Why, in your opinion, do people migrate from small towns to large cities?' },
      { question: 'How stressful is life in large cities nowadays? Has this always been this way?' },
      { question: 'How do you think cities will change in the future?' },
    ],
  },
  {
    id: 'pdf-favourite-author',
    title: 'Your Favourite Writer',
    part1: [
      { question: 'Do you like reading?' },
      { question: 'What kind of books do you usually read?' },
      { question: 'Did you read a lot as a child?' },
      { question: 'Do you prefer reading books or watching films?' },
    ],
    part2: {
      topic: 'Talk about your favourite writer (author)',
      prompt: 'You should say:',
      bulletPoints: ['who he/she is', 'what he/she usually writes about', 'what his or her best work is'],
      closingLine: 'and why you like this author.',
      modelAnswer:
        "My favourite author is Jules Verne, a French science-fiction writer who lived in the 19th century. He mostly wrote about adventure and imaginable, convincing futures. In one of his masterpieces, he describes a journey that's both exciting and unpredictable. The reason I'm a real fan of his is that, even within fantastic plots, he focused on delicate human emotions.",
    },
    part3: [
      { question: 'How interested are people in reading where you live?' },
      { question: 'How have the reading habits of people in your society changed in the past 20 years?' },
      { question: 'Do you think writers should be allowed to express their ideas in any way they desire?' },
      { question: 'Are people nowadays reading more books than they did before?' },
      { question: 'What kind of books do people mostly read in their free time in your country?' },
      { question: "Does people's interest in books change as they get older? How?" },
    ],
  },
  {
    id: 'pdf-tv-commercial',
    title: 'A TV Commercial You Like',
    part1: [
      { question: 'Do you watch a lot of television?' },
      { question: 'What kind of TV programmes do you like?' },
      { question: 'Do you often see advertisements when you watch TV?' },
      { question: 'Do you think advertisements influence what people buy?' },
    ],
    part2: {
      topic: 'Describe a TV commercial you like very much',
      prompt: 'You should say:',
      bulletPoints: [
        'which business or organisation sponsors it',
        'what it is about',
        'whether it has been successful',
      ],
      closingLine: 'and why you like it very much.',
      modelAnswer:
        "A commercial I really enjoy watching is an ad for a new toothbrush from Oral-B. It compares their product with ordinary products from other companies and demonstrates the capabilities of the new tool. The director has used special effects and animation to display the product's benefits, and the plot is very amusing — the comparison is made in a genuinely interesting way, which is why I like it so much.",
    },
    part3: [
      {
        question:
          "To what extent do you think people's decisions are affected by advertisement through the mass media?",
      },
      { question: 'What are the advantages and disadvantages of advertising?' },
      { question: 'What should people do in order not to be deceived by misleading advertisements?' },
      { question: 'What kind of advertisement is the most popular where you live?' },
      { question: 'In your opinion, is enough attention paid to marketing in your country?' },
      { question: 'What are the most important marketing strategies in your country?' },
    ],
  },
  {
    id: 'pdf-important-festival',
    title: 'An Important Festival',
    part1: [
      { question: 'Do you celebrate any festivals in your country?' },
      { question: 'What is your favourite festival or celebration?' },
      { question: 'How do people usually celebrate festivals where you live?' },
      { question: 'Did you enjoy festivals more as a child?' },
    ],
    part2: {
      topic: 'Describe a festival that is important in your country',
      prompt: 'You should say:',
      bulletPoints: ['when the festival occurs', 'what you did during it', 'what you like or dislike about it'],
      closingLine: 'and explain why this festival is important.',
      modelAnswer:
        "One festival that's very important where I live is held on the last Tuesday night of the year and marks the end of winter. People go out to the streets and countryside, young people dance around holding hands and chanting songs, and bonfires are lit here and there. I love this festival because it's a night of national pride and happiness, and the reason it holds such significance is that it connects us to a much older tradition.",
    },
    part3: [
      { question: 'Why do you think festivals are important events in the working year?' },
      {
        question:
          'Would you agree that the original significance of festivals is often lost today? Is it good or bad, do you think?',
      },
      { question: 'Do you think that new festivals will be introduced in the future? What kind?' },
      { question: 'What role do the media play in festivals, do you think?' },
      { question: "Do you think it's good or bad to watch festivals on TV? Why?" },
      { question: 'How may globalisation affect different festivals around the world?' },
    ],
  },
  {
    id: 'pdf-childhood-memory',
    title: 'A Childhood Memory',
    part1: [
      { question: 'Can you tell me about your childhood?' },
      { question: 'Where did you grow up?' },
      { question: 'What did you like to do as a child?' },
      { question: 'Do you remember much about your early school days?' },
    ],
    part2: {
      topic: 'Describe a memory of your childhood',
      prompt: 'You should say:',
      bulletPoints: [
        'when it happened',
        'what exactly happened',
        'whether you remember it as a pleasant or unpleasant memory',
      ],
      closingLine: 'and explain how it affected your later life.',
      modelAnswer:
        "One of the things I remember most clearly is a Friday morning when I was eight years old and my parents took me to the zoo. It was a really delightful day, and I still feel nostalgic thinking about it. This experience influenced my life in a number of ways — it's probably where my love of animals and nature first started, and that curiosity has stayed with me ever since.",
    },
    part3: [
      { question: 'What kinds of memories are more pleasant for people?' },
      { question: "Are pleasant memories linked to anything special in people's lives? How?" },
      { question: 'Does our interpretation of certain memories change as we grow older?' },
      { question: 'How do memories affect our choices in our lives?' },
      { question: 'What kinds of memories can you remember more clearly?' },
      { question: 'Why do people talk about their memories with others?' },
    ],
  },
  {
    id: 'pdf-favourite-shop',
    title: 'A Favourite Shop or Store',
    part1: [
      { question: 'Do you enjoy shopping?' },
      { question: 'What kind of shops do you usually visit?' },
      { question: 'Do you prefer shopping online or in person?' },
      { question: 'How often do you go shopping?' },
    ],
    part2: {
      topic: 'Talk about a favourite shop or store',
      prompt: 'You should say:',
      bulletPoints: ['where it is and what it looks like', 'what it sells', 'what you like to buy there'],
      closingLine: 'and say why you like the shop so much.',
      modelAnswer:
        "One of the stores I love to shop from is a small boutique called Rangarang, which sells designer items and posh clothes. The store has a beautiful interior — the windows are always full of colourful items like ties and shirts. The shopkeeper is very kind and tactful, and the salespeople are polite and helpful, which is really why my family and I love to buy our clothes there.",
    },
    part3: [
      { question: 'How do people decide on where to shop from in your country?' },
      { question: 'How popular are department stores and malls in your country?' },
      { question: 'Why do people tend to shop from malls and supermarkets in large cities?' },
      { question: 'Are large supermarkets a threat to smaller shops? How?' },
      { question: 'What are the advantages of shopping from large department stores? Are there any disadvantages?' },
      { question: 'In what ways can shops improve their service quality?' },
    ],
  },
  {
    id: 'pdf-holiday-resort',
    title: 'A Favourite Holiday Resort',
    part1: [
      { question: 'Do you enjoy travelling?' },
      { question: 'What kind of holidays do you like?' },
      { question: 'Do you prefer holidays in your own country or abroad?' },
      { question: 'Who do you usually go on holiday with?' },
    ],
    part2: {
      topic: 'Talk about your favourite holiday resort',
      prompt: 'You should say:',
      bulletPoints: ['where it is', 'when you last visited there', 'what you can do there'],
      closingLine: 'and explain why you like this place very much.',
      modelAnswer:
        "My best choice for a holiday resort is Kish Island in the Persian Gulf. There are exotic beaches there and the sun always shines — the weather is splendid, usually warm and sunny all year round. I often go there to relax, and we can go fishing and horseback riding all day long, which is why I like this place so much.",
    },
    part3: [
      { question: 'What sorts of holidaymakers tend to visit your country?' },
      { question: 'What are some of the major tourist attractions in your country?' },
      { question: 'What is the attitude of people in your country towards tourism and visitors from other countries?' },
      { question: 'How has the attitude of people in your country changed towards tourism in the past 20 years?' },
      { question: 'What are some of the advantages of tourism for local people? Are there any disadvantages?' },
      { question: 'How do you think international tourism can affect globalisation?' },
    ],
  },
  {
    id: 'pdf-admired-friend',
    title: 'A Friend You Admire',
    part1: [
      { question: 'Do you have a lot of friends?' },
      { question: 'How do you usually meet new friends?' },
      { question: 'What qualities do you look for in a friend?' },
      { question: 'Do you prefer having one close friend or a large group of friends?' },
    ],
    part2: {
      topic: 'Describe a friend whom you admire very much',
      prompt: 'You should say:',
      bulletPoints: [
        'how long you have known him or her',
        'whether your parents like him or her too',
        'what you do together',
      ],
      closingLine: 'and explain what is very admirable about him or her.',
      modelAnswer:
        "I've known my friend for about fifteen years. My parents initially were a little sceptical about her, but as they got to know her more, they started to like her too, and they look up to her quite a bit now. We usually get together to review lessons, chat on the phone to catch up, and go hiking on holidays. I admire her because she's always been hardworking and responsible.",
    },
    part3: [
      { question: 'What do you think are the most important qualities for friends to have?' },
      { question: 'Which are more important to people, their family or their friends? Why?' },
      { question: 'What do you think causes friendship to break up?' },
      { question: 'What other types of relationship, apart from friends or family, are important in life today?' },
      { question: 'Have relationships with neighbours where you live changed in recent years? How?' },
      { question: 'How important do you think it is for a person to spend some time alone? Why?' },
    ],
  },
]
