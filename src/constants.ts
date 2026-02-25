import { Section } from './types';

export const TEST_DATA: Section[] = [
  {
    id: 'grammar-1',
    title: 'Grammar',
    instruction: '1 Tick (✓) the correct sentences. Underline and correct the mistakes with the past simple.',
    questions: [
      { id: 'g1-1', type: 'fill', instruction: '1 Yesterday we playd tennis.', text: '[blank]', correctAnswers: ['played'], isExample: true },
      { id: 'g1-2', type: 'fill', instruction: '2 Sam and Helen watch TV last night.', text: '[blank]', correctAnswers: ['watched'] },
      { id: 'g1-3', type: 'fill', instruction: '3 We learnt about science in class.', text: '[blank]', correctAnswers: ['✓', 'correct'] },
      { id: 'g1-4', type: 'fill', instruction: '4 My brother cleanied the kitchen.', text: '[blank]', correctAnswers: ['cleaned'] },
      { id: 'g1-5', type: 'fill', instruction: '5 Lin started a new job last week.', text: '[blank]', correctAnswers: ['✓', 'correct'] },
      { id: 'g1-6', type: 'fill', instruction: '6 I not liked reading at school.', text: '[blank]', correctAnswers: ['didn’t like', 'did not like'] },
      { id: 'g1-7', type: 'fill', instruction: '7 They stayied in an expensive hotel.', text: '[blank]', correctAnswers: ['stayed'] },
      { id: 'g1-8', type: 'fill', instruction: '8 We visited not the museum.', text: '[blank]', correctAnswers: ['didn’t visit', 'did not visit'] },
      { id: 'g1-9', type: 'fill', instruction: '9 Jamila cooked dinner on Friday.', text: '[blank]', correctAnswers: ['✓', 'correct'] },
      { id: 'g1-10', type: 'fill', instruction: '10 Aliya traveled to Paris last month.', text: '[blank]', correctAnswers: ['travelled', '✓', 'correct'] },
    ]
  },
  {
    id: 'grammar-2',
    title: 'Grammar',
    instruction: '2 Complete the sentences with the past simple form of the verb in brackets.',
    questions: [
      { id: 'g2-1', type: 'fill', instruction: '', text: '1 Kyle [blank] (get up) at 8a.m. today.', correctAnswers: ['got up'], isExample: true },
      { id: 'g2-2', type: 'fill', instruction: '', text: '2 We [blank] (eat) fish for lunch.', correctAnswers: ['ate'] },
      { id: 'g2-3', type: 'fill', instruction: '', text: '3 Yesterday, I [blank] (have) a chicken sandwich.', correctAnswers: ['had'] },
      { id: 'g2-4', type: 'fill', instruction: '', text: '4 My parents [blank] (go) to China on holiday.', correctAnswers: ['went'] },
      { id: 'g2-5', type: 'fill', instruction: '', text: '5 Ali [blank] (buy) a new computer.', correctAnswers: ['bought'] },
      { id: 'g2-6', type: 'fill', instruction: '', text: '6 Last year, I [blank] (forget) my sister’s birthday.', correctAnswers: ['forgot'] },
      { id: 'g2-7', type: 'fill', instruction: '', text: '7 Sarah [blank] (meet) me in the park yesterday.', correctAnswers: ['met'] },
      { id: 'g2-8', type: 'fill', instruction: '', text: '8 Look! I [blank] (take) some great photos at the party.', correctAnswers: ['took'] },
    ]
  },
  {
    id: 'grammar-3',
    title: 'Grammar',
    instruction: '3 Put the words in the correct order to make past simple questions.',
    questions: [
      { id: 'g3-1', type: 'order', instruction: '1 do / you / yesterday / what / did', words: ['do', 'you', 'yesterday', 'what', 'did'], correctAnswers: ['What did you do yesterday?'], isExample: true },
      { id: 'g3-2', type: 'order', instruction: '2 good / have / Did / they / holiday / a', words: ['good', 'have', 'Did', 'they', 'holiday', 'a'], correctAnswers: ['Did they have a good holiday?'] },
      { id: 'g3-3', type: 'order', instruction: '3 there / When / you / get / did', words: ['there', 'When', 'you', 'get', 'did'], correctAnswers: ['When did you get there?'] },
      { id: 'g3-4', type: 'order', instruction: '4 evening / you / a / nice / Did / have', words: ['evening', 'you', 'a', 'nice', 'Did', 'have'], correctAnswers: ['Did you have a nice evening?'] },
      { id: 'g3-5', type: 'order', instruction: '5 did / Nico / Where / last / go / weekend', words: ['did', 'Nico', 'Where', 'last', 'go', 'weekend'], correctAnswers: ['Where did Nico go last weekend?'] },
      { id: 'g3-6', type: 'order', instruction: '6 meet / he / Who / there / did', words: ['meet', 'he', 'Who', 'there', 'did'], correctAnswers: ['Who did he meet there?'] },
      { id: 'g3-7', type: 'order', instruction: '7 arrive / did / Lisa / time / What', words: ['arrive', 'did', 'Lisa', 'time', 'What'], correctAnswers: ['What time did Lisa arrive?'] },
    ]
  },
  {
    id: 'vocabulary-4',
    title: 'Vocabulary',
    instruction: '4 Complete the sentences with the correct word. The first letter is given.',
    questions: [
      { id: 'v4-1', type: 'spelling', clue: 'John l o s t', instruction: '1 John lost his phone last week.', correctAnswers: ['lost'], isExample: true },
      { id: 'v4-2', type: 'spelling', clue: 'Sally s', instruction: '2 Sally [blank] to me on the phone yesterday.', correctAnswers: ['spoke'] },
      { id: 'v4-3', type: 'spelling', clue: 'Tim r', instruction: '3 Tim [blank] to work because he was late.', correctAnswers: ['ran'] },
      { id: 'v4-4', type: 'spelling', clue: 'car b', instruction: '4 Peter didn’t go to work yesterday because his car [blank] down.', correctAnswers: ['broke'] },
      { id: 'v4-5', type: 'spelling', clue: 'Anna t', instruction: '5 Anna [blank] her coat because it was cold.', correctAnswers: ['took'] },
      { id: 'v4-6', type: 'spelling', clue: 'children f', instruction: '6 The children [blank] bad because they were late for school.', correctAnswers: ['felt'] },
      { id: 'v4-7', type: 'spelling', clue: 'Mary w', instruction: '7 Mary [blank] last Saturday because the shop was very busy.', correctAnswers: ['worked'] },
    ]
  },
  {
    id: 'vocabulary-5',
    title: 'Vocabulary',
    instruction: '5 Complete the sentences with the words in the box.',
    options: ['liked', 'listened', 'lived', 'lost', 'played', 'talked', 'travelled', 'watched'],
    questions: [
      { id: 'v5-1', type: 'fill', instruction: '', text: '1 Charu [blank] in a small town when she was young.', correctAnswers: ['lived'], isExample: true },
      { id: 'v5-2', type: 'fill', instruction: '', text: '2 I [blank] about my weekend with my friends.', correctAnswers: ['talked'] },
      { id: 'v5-3', type: 'fill', instruction: '', text: '3 Yesterday, I [blank] my phone. I can’t find it now!', correctAnswers: ['lost'] },
      { id: 'v5-4', type: 'fill', instruction: '', text: '4 Matt and Harry [blank] a film last night.', correctAnswers: ['watched'] },
      { id: 'v5-5', type: 'fill', instruction: '', text: '5 Yesterday, we [blank] by bus to the beach.', correctAnswers: ['travelled'] },
      { id: 'v5-6', type: 'fill', instruction: '', text: '6 The train was old, but I [blank] it.', correctAnswers: ['liked'] },
      { id: 'v5-7', type: 'fill', instruction: '', text: '7 They [blank] tennis last weekend.', correctAnswers: ['played'] },
      { id: 'v5-8', type: 'fill', instruction: '', text: '8 We [blank] to music last weekend.', correctAnswers: ['listened'] },
    ]
  },
  {
    id: 'vocabulary-6',
    title: 'Vocabulary',
    instruction: '6 Choose the correct word, a or b.',
    questions: [
      { id: 'v6-1', type: 'choice', instruction: '1 I spoke [blank] my father yesterday.', options: ['to', 'by'], correctAnswers: ['to'], isExample: true },
      { id: 'v6-2', type: 'choice', instruction: '2 We travelled [blank] bus to work last week.', options: ['with', 'by'], correctAnswers: ['by'] },
      { id: 'v6-3', type: 'choice', instruction: '3 They talked [blank] the weather.', options: ['for', 'about'], correctAnswers: ['about'] },
      { id: 'v6-4', type: 'choice', instruction: '4 They lived [blank] the north of Japan.', options: ['in', 'to'], correctAnswers: ['in'] },
      { id: 'v6-5', type: 'choice', instruction: '5 The children played [blank] friends in the park.', options: ['to', 'with'], correctAnswers: ['with'] },
      { id: 'v6-6', type: 'choice', instruction: '6 Sasha lived [blank] his grandmother when he was young.', options: ['about', 'with'], correctAnswers: ['with'] },
    ]
  },
  {
    id: 'function-7',
    title: 'Function',
    instruction: '7 Complete the conversations with the words in the box. Then match each completed phrase with functions a–d.',
    options: ['bad', 'Good', 'Hello', 'later', 'things', 'well'],
    questions: [
      { id: 'f7-1', type: 'fill', instruction: 'Conversation 1', text: 'A: 1 [blank]. (a)', correctAnswers: ['Hello'], isExample: true },
      { id: 'f7-2', type: 'fill', instruction: '', text: 'A: How are 2 [blank]? Function: [blank]', correctAnswers: ['things', 'b'], points: 2 },
      { id: 'f7-3', type: 'fill', instruction: '', text: 'B: Not 3 [blank], thanks. And you? Function: [blank]', correctAnswers: ['bad', 'c'], points: 2 },
      { id: 'f7-4', type: 'fill', instruction: '', text: 'B: Great. See you 4 [blank]. Function: [blank]', correctAnswers: ['later', 'd'], points: 2 },
      { id: 'f7-5', type: 'fill', instruction: 'Conversation 2', text: 'A: 5 [blank] morning. Function: [blank]', correctAnswers: ['Good', 'a'], points: 2 },
      { id: 'f7-6', type: 'fill', instruction: '', text: 'B: I’m very 6 [blank], thank you. Function: [blank]', correctAnswers: ['well', 'c'], points: 2 },
    ]
  }
];
