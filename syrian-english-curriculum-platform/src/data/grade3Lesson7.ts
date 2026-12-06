import type { Lesson } from "./curriculum";
import g3L7Dialogue from "../assets/g3/g3-l7-p1-dialogue.jpg";
import g3L7Learn from "../assets/g3/g3-l7-p2-learn.jpg";
import g3L7Tick from "../assets/g3/g3-l7-p2-tick.jpg";
import g3L7Play from "../assets/g3/g3-l7-p2-play.jpg";
import g3L7Ask from "../assets/g3/g3-l7-p3-ask.jpg";
import g3L7Sound from "../assets/g3/g3-l7-p3-sound.jpg";
import g3L7W1Times from "../assets/g3/g3-l7-w1-times.jpg";
import g3L7W2Alarms from "../assets/g3/g3-l7-w2-alarms.jpg";
import g3L7W2Pictures from "../assets/g3/g3-l7-w2-pictures.jpg";

/* =========================================================================
   GRADE 3 · LESSON 7 — UNIT 7 · TV PROGRAMMES
   Pupil's Book pp. 21–23 · Workbook pp. 21–23
   Built from the supplied pages: the printed tasks are recreated as
   answerable lesson blocks, listening scripts are printed in full, and only
   cropped task illustrations from the book are used (never a full page scan).
   ========================================================================= */

export const GRADE_3_LESSON_7: Lesson = {
  id: "g3-l7",
  number: 7,
  title: "Unit 7 · TV Programmes",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "TV Programmes",
          subtitle: "Pupil's Book · Unit 7 opening",
          quotes: [
            { text: "What time does the football match start?", author: "Dad" },
            { text: "It starts at half past two. Let's watch it together.", author: "Sam" },
            { text: "I don't like football. I prefer cartoons. They start at quarter to four.", author: "Sara" },
            { text: "Does the quiz show start at three o'clock? — No, it doesn't. It starts at five o'clock.", author: "Grandpa and Sam" },
            { text: "I love films. There is a good film tonight. It starts at quarter past six.", author: "Mona" },
          ],
          sideNotes: [
            "Speaking: ask and answer about TV programmes and their times.",
            "Listening: tick the right clock and sing the TV song.",
            "Reading: read the family dialogue about today's TV programmes.",
            "Vocabulary: TV programme words and the four ways to tell the time.",
            "Grammar: telling the time; What time does it start?; like, love and prefer.",
            "Pronunciation: the sound sl in sleep and slide.",
            "Writing: write about your favourite TV programme and when it starts.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read: TV time",
          intro:
            "Your teacher reads the dialogue aloud; the full script is printed here so you can read along and check every answer at home. The family is looking at today's TV programmes.",
          paragraphs: [
            "Dad: What time does the football match start?",
            "Sam: It starts at half past two. Let's watch it together.",
            "Sara: I don't like football. I prefer cartoons. They start at quarter to four.",
            "Grandpa: Does the quiz show start at three o'clock?",
            "Sam: No, it doesn't. It starts at five o'clock.",
            "Mona: I love films. There is a good film tonight. It starts at quarter past six.",
            "Mum: The cooking programme starts at ten o'clock in the morning.",
          ],
          keyWords: ["football match", "cartoons", "quiz show", "prefer", "tonight"],
          tasks: [
            {
              label: "1",
              prompt: "What time does the football match start?",
              options: ["At half past two", "At quarter to four", "At five o'clock"],
              answer: "At half past two",
            },
            {
              label: "2",
              prompt: "What does Sara prefer?",
              options: ["Cartoons", "Football", "Films"],
              answer: "Cartoons",
            },
            {
              label: "3",
              prompt: "Does the quiz show start at three o'clock?",
              options: ["Yes, it does", "No, it doesn't", "No, it starts at ten o'clock"],
              answer: "No, it doesn't",
            },
            {
              label: "4",
              prompt: "What time does the film start?",
              options: ["At quarter past six", "At ten o'clock", "At half past two"],
              answer: "At quarter past six",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "image",
          src: g3L7Dialogue,
          alt: "Five story panels: Dad and Sam talking about the football match at half past two, Sara preferring cartoons at quarter to four, Grandpa asking about the quiz show at five o'clock, the family hearing about the film at quarter past six, and everyone watching the cooking programme at ten o'clock.",
          caption: "The family and today's TV programmes",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick the right clock",
          intro:
            "Look at the three rows of clocks, then listen and tick the right clock in each row. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: It's half past seven. Tick the second clock. — Number two: It's eleven o'clock. Tick the first clock. — Number three: It's quarter past one. Tick the first clock.”",
          image: {
            src: g3L7Tick,
            alt: "Three rows of two clocks: row one shows quarter past seven and half past seven, row two shows eleven o'clock and quarter to one, row three shows quarter past one and quarter to two.",
            caption: "Tick the clock you hear",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Row 1",
              options: ["quarter past seven", "half past seven"],
              answer: "half past seven",
            },
            {
              label: "2",
              prompt: "Row 2",
              options: ["eleven o'clock", "quarter to one"],
              answer: "eleven o'clock",
            },
            {
              label: "3",
              prompt: "Row 3",
              options: ["quarter past one", "quarter to two"],
              answer: "quarter past one",
            },
          ],
          note: "In row 1 the two clocks show the same hour: the first is quarter past seven, the second is half past seven.",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: telling the time",
          intro:
            "The clock shows the time in four ways. Read the table with the four clock faces from the Let's learn box.",
          columns: [
            {
              heading: "QUARTER PAST",
              formula: "minute hand at 3 · 5:15",
              examples: [{ en: "It's quarter past five.", ar: "الساعة الخامسة والربع." }],
            },
            {
              heading: "HALF PAST",
              formula: "minute hand at 6 · 5:30",
              examples: [{ en: "It's half past five.", ar: "الساعة الخامسة والنصف." }],
            },
            {
              heading: "QUARTER TO",
              formula: "minute hand at 9 · 5:45",
              examples: [{ en: "It's quarter to six.", ar: "الساعة السادسة إلا ربعاً." }],
            },
            {
              heading: "O'CLOCK",
              formula: "minute hand at 12 · 6:00",
              examples: [{ en: "It's six o'clock.", ar: "الساعة السادسة تمامًا." }],
            },
          ],
          image: {
            src: g3L7Learn,
            alt: "Four clock faces: quarter past five, half past five, quarter to six and six o'clock.",
            caption: "Four ways to tell the time",
          },
          note: "Use at with times: the film starts at quarter past six.",
        },
        {
          kind: "image",
          src: g3L7Play,
          alt: "Three children playing with a clock card on the classroom carpet, asking What time is it? and answering It is quarter past five.",
          caption: "Let's play: What time is it?",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer: What time is it?",
          intro:
            "Play the clock game with your partner, then ask and answer about your favourite TV programmes. Use the pictures and the clock cards.",
          image: {
            src: g3L7Ask,
            alt: "Two boys in a park asking about favourite TV programmes and what time the animals programme starts.",
            caption: "What's your favourite TV programme?",
          },
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "What time is it? (the clock shows quarter past five)",
              answer: "It is quarter past five.",
              answerLabel: "Model",
            },
            {
              label: "2",
              prompt: "What's your favourite TV programme?",
              answer: "My favourite TV programme is the animals programme.",
              answerLabel: "Model",
            },
            {
              label: "3",
              prompt: "What time does it start?",
              answer: "It starts at quarter past three.",
              answerLabel: "Model",
            },
            {
              label: "4",
              prompt: "Do you like football or cartoons?",
              answer: "I prefer cartoons.",
              answerLabel: "Model",
            },
            {
              label: "5",
              prompt: "What time does the cooking programme start?",
              answer: "It starts at ten o'clock in the morning.",
              answerLabel: "Model",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound sl",
          intro: "Listen, repeat and notice the sl sound at the beginning of each word.",
          groups: [
            { label: "sl", hint: "two sounds together, like in sleep", words: ["sleep", "slide"] },
          ],
        },
        {
          kind: "image",
          src: g3L7Sound,
          alt: "The sound sl with two pictures: a boy sleeping in bed and a playground slide.",
          caption: "sleep · slide",
        },
        {
          kind: "writingTask",
          title: "Writing · My favourite TV programme",
          intro:
            "Write about your favourite TV programme in six to eight sentences. Say what it is, what time it starts and why you like it. Use the frame to plan, then write in your own words.",
          bank: ["My favourite TV programme is …", "It starts at …", "I like it because …", "After it, I watch …", "At night, my family …"],
          modelTitle: "Plan first",
          model: ["My programme: … · Its time: …", "Why I like it: … · What my family watches: …"],
          models: [
            {
              title: "Model Answer 1 · The animals programme",
              content: [
                "My favourite TV programme is the animals programme. It starts at quarter past three on Sunday afternoon. I like it because I love animals very much. In the programme, I can see lions, monkeys, birds and dolphins. The dolphins swim in the sea and jump out of the water. The programme finishes at half past three. After it, I watch cartoons with my little brother at quarter to four. At night, my family watches a good film together. The film starts at quarter past six. We watch TV at the weekend, and I never watch TV late at night.",
              ],
            },
            {
              title: "Model Answer 2 · The football match",
              content: [
                "My favourite TV programme is the football match. It starts at half past two on Friday. My father and I watch it together on the big TV in the living room. I like football because it is fast and exciting. My favourite team plays very well, and I always cheer for them. After the match, I watch the quiz show at five o'clock. The quiz show is funny, and I learn new words from it. On Saturday morning, my mother watches the cooking programme at ten o'clock. She likes it, but I prefer football. TV is fun when the family watches together.",
              ],
            },
          ],
        },
      ],
    },
    {
      key: "workbook",
      title: "Workbook",
      blocks: [
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick or cross",
          intro:
            "Listen to the three sentences and tick the sentences that are right and cross the sentences that are wrong. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “1: The cartoons start at half past seven. — 2: The cooking programme starts at quarter past ten. — 3: The quiz show starts at quarter to nine.”",
          variant: "tf",
          items: [
            {
              label: "1",
              prompt: "The cartoons start at half past eight.",
              options: ["True ✓", "False ✗"],
              answer: "False ✗",
            },
            {
              label: "2",
              prompt: "The cooking programme starts at quarter past ten.",
              options: ["True ✓", "False ✗"],
              answer: "True ✓",
            },
            {
              label: "3",
              prompt: "The quiz show starts at quarter to nine.",
              options: ["True ✓", "False ✗"],
              answer: "True ✓",
            },
          ],
          note: "The script says half past seven for the cartoons, not half past eight: that sentence is wrong.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look, read and write",
          intro:
            "Look at the three pictures and their clocks, then write the time in each sentence.",
          image: {
            src: g3L7W1Times,
            alt: "Three line-art pictures with clocks: a boy having lunch with a clock at quarter past two, a girl watching TV with a clock at half past seven, and children playing in the garden with a clock at quarter to five.",
            caption: "Read the clock in each picture",
          },
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "He has lunch at … . (the first picture)",
              answer: "quarter past two",
            },
            {
              label: "2",
              prompt: "She watches TV at … . (the second picture)",
              answer: "half past seven",
            },
            {
              label: "3",
              prompt: "They play in the garden at … . (the third picture)",
              answer: "quarter to five",
            },
          ],
          note: "The minute hand at 3 means quarter past; at 6 it means half past; at 9 it means quarter to the next hour.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look, read and circle",
          intro:
            "Look at the three alarm clocks and circle the right word in each sentence.",
          image: {
            src: g3L7W2Alarms,
            alt: "Three alarm clocks showing quarter past six, quarter to three and eleven o'clock.",
            caption: "Three clocks, three sentences",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "The film starts at (quarter / half) past six.",
              options: ["quarter", "half"],
              answer: "quarter",
            },
            {
              label: "2",
              prompt: "It's quarter (past / to) three.",
              options: ["past", "to"],
              answer: "to",
            },
            {
              label: "3",
              prompt: "The cooking programme (start / starts) at eleven o'clock.",
              options: ["start", "starts"],
              answer: "starts",
            },
          ],
          note: "With he, she or one programme, the verb takes -s: the programme starts.",
        },
        {
          kind: "image",
          src: g3L7W2Pictures,
          alt: "Four line-art pictures: two cooks in a kitchen, a football goal with players, a cartoon rabbit, and three players at a quiz show.",
          caption: "Which programme is each picture?",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Look, and write",
          intro:
            "Look at the four pictures and write the right TV programme from the word bank under each one.",
          bank: ["football", "quiz show", "cartoons", "cooking programme"],
          items: [
            {
              label: "1",
              prompt: "The picture of the two cooks in the kitchen:",
              answer: "cooking programme",
            },
            {
              label: "2",
              prompt: "The picture of the goal and the players:",
              answer: "football",
            },
            {
              label: "3",
              prompt: "The picture of the cartoon rabbit:",
              answer: "cartoons",
            },
            {
              label: "4",
              prompt: "The picture of the quiz with the three players:",
              answer: "quiz show",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · Fill in the spaces",
          intro:
            "Use the word bank to complete the sentences. Each word is used once.",
          bank: ["starts", "to", "match", "show"],
          items: [
            { label: "1", prompt: "What time does the quiz …… start?", answer: "show" },
            { label: "2", prompt: "It …… at quarter past seven.", answer: "starts" },
            { label: "3", prompt: "The football …… finishes at eight o'clock.", answer: "match" },
            { label: "4", prompt: "Cartoons start at quarter …… four.", answer: "to" },
          ],
          note: "A football match is a game; a quiz show is a TV programme.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Capital letters and full stops",
          intro:
            "Remember the box: Tom likes football. He plays football on Friday. Names, days and the word I start with capital letters, and every sentence ends with a full stop. Rewrite the sentences with capital letters and full stops. The example on the page is: max watches cartoons on friday — Max watches cartoons on Friday.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "my favourite programme is quiz show",
              answer: "My favourite programme is quiz show.",
            },
            {
              label: "2",
              prompt: "tom loves films",
              answer: "Tom loves films.",
            },
            {
              label: "3",
              prompt: "i watch the cooking programme on monday",
              answer: "I watch the cooking programme on Monday.",
            },
          ],
          note: "Check three things in every sentence: the capital letter at the start, the capital I, and the full stop at the end.",
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "TV programme", ar: "بَرْنامَج تِلِفِزْيوني" },
        { en: "football match", ar: "مُباراة كُرة القَدَم" },
        { en: "cartoons", ar: "رُسوم مُتَحَرِّكة" },
        { en: "quiz show", ar: "بَرْنامَج مُسابَقات" },
        { en: "cooking programme", ar: "بَرْنامَج الطَّبْخ" },
        { en: "animals programme", ar: "بَرْنامَج الحَيَوانات" },
        { en: "film", ar: "فيلم" },
        { en: "tonight", ar: "اللَّيْلَة" },
        { en: "start", ar: "يَبْدَأ" },
        { en: "finish", ar: "يَنْتَهي" },
        { en: "o'clock", ar: "تَمامًا (الساعة)" },
        { en: "quarter past", ar: "والرُّبْع" },
        { en: "half past", ar: "والنِّصْف" },
        { en: "quarter to", ar: "إِلاّ رُبْعاً" },
        { en: "prefer", ar: "يُفَضِّل" },
        { en: "sleep", ar: "يَنام" },
        { en: "slide", ar: "زُحْلِيقَة" },
      ],
      grammar: [
        {
          title: "Telling the time: o'clock, quarter past, half past, quarter to",
          explanation:
            "Use four ways to tell the time. When the minute hand is at 12, say the hour with o'clock: it's six o'clock. When the minute hand is at 3, say quarter past the hour: it's quarter past five. When it is at 6, say half past: it's half past five. When it is at 9, say quarter to the NEXT hour: at 5:45 we say it's quarter to six. Use at before a time in a sentence: the film starts at quarter past six.",
          examples: [
            { en: "It's six o'clock.", ar: "الساعة السادسة تمامًا." },
            { en: "It's quarter past five.", ar: "الساعة الخامسة والربع." },
            { en: "It's quarter to six.", ar: "الساعة السادسة إلا ربعاً." },
          ],
        },
        {
          title: "Asking about time: What time does it start?",
          explanation:
            "To ask about the time of a programme, use What time with do or does. With I, you, we and they, use do: What time do the cartoons start? With he, she or one programme, use does and keep the base verb: What time does the football match start? Answer with at + the time: It starts at half past two. In the answer the verb takes -s with one thing: it starts, the film starts, the programme finishes.",
          examples: [
            { en: "What time does the football match start?", ar: "متى تبدأ مباراة كرة القدم؟" },
            { en: "It starts at half past two.", ar: "تبدأ في الثانية والنصف." },
            { en: "What time do the cartoons start? — At quarter to four.", ar: "متى تبدأ الرسوم المتحركة؟ — في الرابعة إلا ربعاً." },
          ],
        },
        {
          title: "like, love and prefer for programmes",
          explanation:
            "Use like and love with a noun to say what you enjoy: I like cartoons. I love films. Use prefer when you choose one thing over another: I don't like football. I prefer cartoons. For negatives, use don't with I, you, we and they: I don't like football. With he, she or one name, use likes, loves and prefers with -s: Sara likes cartoons. After like, love and prefer, use a noun or a verb with -ing.",
          examples: [
            { en: "I love films.", ar: "أُحِبّ الأَفْلام." },
            { en: "I don't like football. I prefer cartoons.", ar: "لا أُحِبّ كرة القَدَم. أُفَضِّل الرُّسوم المُتَحَرِّكة." },
            { en: "Sara prefers cartoons.", ar: "تُفَضِّل سارا الرُّسوم المُتَحَرِّكة." },
          ],
        },
      ],
    },
    {
      key: "test",
      title: "Lesson Test",
      blocks: [
        {
          kind: "quiz",
          title: "Lesson Test · Unit 7 · TV Programmes",
          intro:
            "Ten questions on the time, the TV programmes and the new grammar. Choose one answer for each question.",
          questions: [
            {
              prompt: "The football match starts at half … two.",
              options: ["past", "to", "in"],
              answer: "past",
              explanation: "Half past two means 2:30.",
            },
            {
              prompt: "It's 5:45. It's quarter … six.",
              options: ["past", "to", "at"],
              answer: "to",
              explanation: "At 45 minutes, we say quarter to the next hour: quarter to six.",
            },
            {
              prompt: "What time … the quiz show start?",
              options: ["do", "does", "is"],
              answer: "does",
              explanation: "With one programme, use does: What time does the quiz show start?",
            },
            {
              prompt: "It … at five o'clock.",
              options: ["start", "starts", "starting"],
              answer: "starts",
              explanation: "With it, the verb takes -s: it starts.",
            },
            {
              prompt: "I don't like football. I … cartoons.",
              options: ["prefer", "prefers", "preferring"],
              answer: "prefer",
              explanation: "With I, use the base verb: I prefer.",
            },
            {
              prompt: "The cooking programme starts at ten … in the morning.",
              options: ["o'clock", "clock", "hours"],
              answer: "o'clock",
              explanation: "We say ten o'clock for the exact hour.",
            },
            {
              prompt: "… time does the film start?",
              options: ["What", "Where", "Who"],
              answer: "What",
              explanation: "We ask about the time with What time.",
            },
            {
              prompt: "Does the quiz show start at three o'clock?",
              options: ["Yes, it does", "No, it doesn't. It starts at five o'clock", "No, it starts at ten o'clock in the morning"],
              answer: "No, it doesn't. It starts at five o'clock",
              explanation: "In the dialogue, the quiz show starts at five o'clock.",
            },
            {
              prompt: "The cartoons start at quarter … four.",
              options: ["to", "past", "in"],
              answer: "to",
              explanation: "Quarter to four means 3:45.",
            },
            {
              prompt: "She … TV at half past seven.",
              options: ["watch", "watches", "watching"],
              answer: "watches",
              explanation: "With she, add -es after ch: she watches.",
            },
          ],
        },
      ],
    },
  ],
};
