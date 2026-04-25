// src/data/wordBank.js
// ET / S1 level — Phrasal Verbs + Idioms + Vocabulary
// Each entry includes a fun example sentence and Chinese translation

export const WORD_BANK = [
  {
    id: "pv001",
    word: "give up",
    type: "phrasal verb",
    category: "phrasal_verb",
    phonetic: "/ɡɪv ʌp/",
    definition: "To stop trying to do something; to quit",
    chinese: "放棄",
    example: "Don't give up on your English — even superheroes had to practise!",
    exampleChinese: "不要放棄學英文——就連超級英雄也需要練習！",
  },
  {
    id: "pv002",
    word: "figure out",
    type: "phrasal verb",
    category: "phrasal_verb",
    phonetic: "/ˈfɪɡər aʊt/",
    definition: "To understand or find the answer by thinking carefully",
    chinese: "弄明白；想出辦法",
    example: "I finally figured out the maths puzzle after drinking my third cup of Milo!",
    exampleChinese: "喝完第三杯美祿後，我終於想通了那道數學題！",
  },
  {
    id: "pv003",
    word: "run out of",
    type: "phrasal verb",
    category: "phrasal_verb",
    phonetic: "/rʌn aʊt əv/",
    definition: "To use all of something so that none is left",
    chinese: "用完；耗盡",
    example: "We ran out of time in the exam — always wear a watch!",
    exampleChinese: "我們在考試中沒有時間了——記得要戴手錶！",
  },
  {
    id: "pv004",
    word: "get along with",
    type: "phrasal verb",
    category: "phrasal_verb",
    phonetic: "/ɡet əˈlɒŋ wɪð/",
    definition: "To have a friendly, pleasant relationship with someone",
    chinese: "與⋯相處融洽",
    example: "She gets along with everyone in class — she even made friends with the class hamster!",
    exampleChinese: "她和班上每個人都相處得很好——她甚至和班上的倉鼠交上了朋友！",
  },
  {
    id: "pv005",
    word: "put off",
    type: "phrasal verb",
    category: "phrasal_verb",
    phonetic: "/pʊt ɒf/",
    definition: "To delay doing something until a later time",
    chinese: "推遲；拖延",
    example: "Stop putting off your homework — your future self will thank you!",
    exampleChinese: "不要再拖延功課了——未來的你會感謝現在的你的！",
  },
];

// Additional quiz wrong-answer pool
export const WRONG_DEFINITIONS = [
  "To eat a large meal very quickly",
  "A type of traditional British dessert",
  "To arrive somewhere very early in the morning",
  "Feeling extremely happy after good news",
  "To paint something a bright colour",
  "A method of counting in reverse order",
  "To accidentally drop something valuable",
  "Feeling nervous before a big event",
];

export const CAT_ENCOURAGEMENTS = [
  "Purrfect pronunciation! 🐾 Keep going!",
  "Meow! That sounded brilliant! Try again even louder!",
  "You're doing AMAZING! This cat gives you 5 paws! 🐱",
  "Wow, a real English star is born! Meow!",
  "Great effort! Even I can't speak English that well! 😸",
  "Paws up for that recording! You're getting better every try!",
];
