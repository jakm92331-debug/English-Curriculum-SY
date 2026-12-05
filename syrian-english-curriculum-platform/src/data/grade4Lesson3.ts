import type { Lesson } from "./curriculum";
import actions from "../assets/g4/g4-l3-p1-actions.jpg";
import clockDiagram from "../assets/g4/g4-l3-p2-clock-diagram.jpg";
import fourClocks from "../assets/g4/g4-l3-p3-four-clocks.jpg";
import actionsStrip from "../assets/g4/g4-l3-w1-actions-strip.jpg";
import clockChoices from "../assets/g4/g4-l3-w2-clock-choices.jpg";
import sandra from "../assets/g4/g4-l3-w3-sandra.jpg";

/* =========================================================================
   GRADE 4 · LESSON 3 — UNIT 3 · DAILY ROUTINE
   Pupil's Book pp. 9–11 · Workbook pp. 11–13
   ========================================================================= */

export const GRADE_4_LESSON_3: Lesson = {
  id: "g4-l3",
  number: 3,
  title: "Unit 3 · Daily Routine",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Daily Routine",
          subtitle: "Pupil's Book · Unit 3 opening",
          quotes: [
            {
              text: "The secret of your future is hidden in your daily routine.",
              author: "Mike Murdock",
            },
            {
              text: "We are what we repeatedly do.",
              author: "Will Durant",
            },
            {
              text: "Small steps every day lead to big results.",
              author: "Platform motto",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about morning routines and tell the time.",
            "Listening: Lily and Mum's actions, Dan's day and Sandra's timetable.",
            "Reading: Dan's daily routine and Sandra's working day.",
            "Vocabulary: daily actions, parts of the day, time and frequency.",
            "Grammar: present simple, third-person -s, do / does and questions.",
            "Pronunciation: the -s ending in watches, goes and studies.",
            "Writing: describe your own daily routine.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Lily and Mum",
          intro:
            "Look at the five pictures. Listen and tick the actions for Lily and Mum. Script: “Lily wakes up at six o'clock. She brushes her teeth before breakfast. Mum washes her face. She makes breakfast for the family. Then Mum goes to work.”",
          image: {
            src: actions,
            alt: "Five daily actions: a girl waking up, a girl washing her face, a girl brushing her teeth, a woman making breakfast and a woman going to work.",
            caption: "Daily actions: wake up · wash face · brush teeth · make breakfast · go to work",
          },
          variant: "tf",
          items: [
            { label: "Lily 1", prompt: "Lily wakes up.", answer: "True ✓" },
            { label: "Lily 2", prompt: "Lily washes her face.", answer: "False ✗" },
            { label: "Lily 3", prompt: "Lily brushes her teeth.", answer: "True ✓" },
            { label: "Lily 4", prompt: "Lily makes breakfast.", answer: "False ✗" },
            { label: "Lily 5", prompt: "Lily goes to work.", answer: "False ✗" },
            { label: "Mum 1", prompt: "Mum wakes up.", answer: "False ✗ — the script does not say this." },
            { label: "Mum 2", prompt: "Mum washes her face.", answer: "True ✓" },
            { label: "Mum 3", prompt: "Mum brushes her teeth.", answer: "False ✗ — the script does not say this." },
            { label: "Mum 4", prompt: "Mum makes breakfast.", answer: "True ✓" },
            { label: "Mum 5", prompt: "Mum goes to work.", answer: "True ✓" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Circle the correct verb",
          intro:
            "Read Lily's script and circle the correct word. “Hello, I'm Lily. I usually wake up at half past six. I wash my face and brush my teeth before I have breakfast at quarter past seven. My mum usually wakes up at half past six too. She washes her face and makes breakfast before she brushes her teeth. She always goes to work at quarter past eight.”",
          variant: "fill",
          items: [
            { label: "1", prompt: "I usually (wake up / wakes up) at half past six.", answer: "wake up" },
            { label: "2", prompt: "I (wash / washes) my face …", answer: "wash" },
            { label: "3", prompt: "… and (brush / brushes) my teeth …", answer: "brush" },
            { label: "4", prompt: "My mum usually (wake up / wakes up) at half past six too.", answer: "wakes up" },
            { label: "5", prompt: "She (wash / washes) her face …", answer: "washes" },
            { label: "6", prompt: "… and (make / makes) breakfast …", answer: "makes" },
            { label: "7", prompt: "… before she (brush / brushes) her teeth.", answer: "brushes" },
            { label: "8", prompt: "She always (go / goes) to work …", answer: "goes" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Morning routines",
          intro:
            "Ask and answer with a partner. Use the model and then give your own answers. Listen carefully to the he / she / it -s in the third question.",
          variant: "open",
          items: [
            {
              prompt: "What do you usually do in the morning?",
              answerLabel: "Book model",
              answer: "I usually brush my teeth and wash my face.",
            },
            {
              prompt: "What do you usually do in the afternoon?",
              answerLabel: "Suggested answer",
              answer: "I usually do my homework and play with my friends.",
            },
            {
              prompt: "What do you usually do in the evening?",
              answerLabel: "Suggested answer",
              answer: "I usually have dinner with my family and watch TV.",
            },
            {
              prompt: "What does your friend do every morning?",
              answerLabel: "Book model",
              answer: "He washes his face and gets dressed.",
            },
            {
              prompt: "What time do you get up?",
              answerLabel: "Personal answer",
              answer: "I get up at six o'clock.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Tell the time",
          intro:
            "Look at the clock diagram. Use past for minutes 1–30 and to for minutes 31–59. Practise asking and answering “What time do you …?”",
          image: {
            src: clockDiagram,
            alt: "A clock diagram showing o'clock, five past, ten past, quarter past, twenty past, half past, twenty-five to, twenty to, quarter to, ten to and five to.",
            caption: "Past on the right half of the clock · to on the left half",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "7:40", answer: "It's twenty to eight." },
            { label: "2", prompt: "6:00", answer: "It's six o'clock." },
            { label: "3", prompt: "5:15", answer: "It's quarter past five." },
            { label: "4", prompt: "1:30", answer: "It's half past one." },
            { label: "5", prompt: "3:45", answer: "It's quarter to four." },
            { label: "6", prompt: "8:10", answer: "It's ten past eight." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · What time is it?",
          intro:
            "Look at the four clocks and say the time. Then ask a partner “What time is it?” and answer.",
          image: {
            src: fourClocks,
            alt: "Four red clocks showing ten past ten, one o'clock, half past six and quarter to five.",
            caption: "Four times to say aloud",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Clock 1", answer: "It's ten past ten." },
            { label: "2", prompt: "Clock 2", answer: "It's one o'clock." },
            { label: "3", prompt: "Clock 3", answer: "It's half past six." },
            { label: "4", prompt: "Clock 4", answer: "It's quarter to five." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Before you read: guess about Dan",
          intro:
            "Look at Dan's picture and make three guesses. Then read the text to check them.",
          image: {
            src: fourClocks,
            alt: "Clocks used to think about the times in Dan's daily routine.",
            caption: "Use time words to predict Dan's routine",
          },
          variant: "open",
          items: [
            { prompt: "What time does Dan wake up?", answerLabel: "Your guess", answer: "I think he wakes up at half past six." },
            { prompt: "What time does he go to school?", answerLabel: "Your guess", answer: "I think he goes to school at seven o'clock." },
            { prompt: "Does he watch TV in the evening?", answerLabel: "Your guess", answer: "I think he sometimes watches TV." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Dan's daily routine",
          intro:
            "Read the text. Tick true or false, then choose the correct time for each activity.",
          paragraphs: [
            "Dan is an English boy. He lives in London. He is eleven years old. He lives with his family. He usually wakes up at half past six, brushes his teeth and gets dressed. At seven o'clock, he leaves for school. At three o'clock in the afternoon, he comes back home. He usually has lunch at half past three and then he does his homework. In the evening, he sometimes watches TV before he goes to bed at nine o'clock.",
          ],
          keyWords: ["usually", "wake up", "get dressed", "leave for school", "homework", "go to bed"],
          tasks: [
            { label: "a1", prompt: "Dan lives in Syria.", answer: "False ✗ — he lives in London." },
            { label: "a2", prompt: "He is ten years old.", answer: "False ✗ — he is eleven." },
            { label: "a3", prompt: "He wakes up at 7 o'clock.", answer: "False ✗ — he wakes up at 6:30." },
            { label: "a4", prompt: "He has lunch at home.", answer: "True ✓" },
            { label: "a5", prompt: "He goes to bed early.", answer: "True ✓ — at nine o'clock." },
            { label: "b1", prompt: "Dan wakes up at …", answer: "6:30 — half past six" },
            { label: "b2", prompt: "He goes to school at …", answer: "7:00 — seven o'clock" },
            { label: "b3", prompt: "He comes back home at …", answer: "3:00 — three o'clock" },
          ],
          taskVariant: "tf",
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · Present simple",
          intro:
            "We use the present simple for routines and habits. With I, you, we and they, use the base verb. With he, she and it, add -s, -es or change -y to -ies.",
          columns: [
            {
              heading: "I / you / we / they",
              formula: "base verb",
              examples: [
                { en: "I get up at six.", ar: "أستيقظ السادسة." },
                { en: "We make the bed.", ar: "نرتّب السرير." },
                { en: "They watch TV.", ar: "يشاهدون التلفاز." },
              ],
            },
            {
              heading: "he / she / it",
              formula: "verb + -s / -es / -ies",
              examples: [
                { en: "He gets up at six.", ar: "هو يستيقظ السادسة." },
                { en: "She watches TV.", ar: "هي تشاهد التلفاز." },
                { en: "It makes noise.", ar: "إنه يصدر ضجيجاً." },
              ],
            },
          ],
          note:
            "Spelling: watch → watches, go → goes, study → studies. After do / does, use the base verb: Does he go to school at seven?",
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The -s and -es endings",
          intro:
            "The third-person ending has three sounds. Listen to the words and repeat them. The spelling is the same -s or -es, but the pronunciation changes.",
          groups: [
            {
              label: "/s/",
              hint: "after voiceless sounds such as /k/, /p/ and /t/",
              words: ["gets", "stops", "makes"],
            },
            {
              label: "/z/",
              hint: "after voiced sounds such as vowels, /b/, /g/ and /v/",
              words: ["goes", "plays", "watches"],
            },
            {
              label: "/ɪz/",
              hint: "after /s/, /ʃ/, /tʃ/ and /dʒ/; an extra syllable is heard",
              words: ["washes", "watches", "studies"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Say the words and put them in the correct sound group: gets · goes · washes · makes · studies · plays",
              answer: [
                "/s/: gets, makes.",
                "/z/: goes, plays.",
                "/ɪz/: washes, studies.",
              ],
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Draw and write",
          intro:
            "Look at the four clocks. Complete the sentences with wake, wakes, watch or watches.",
          image: {
            src: fourClocks,
            alt: "Four clocks showing six o'clock, quarter to six, quarter past seven and half past nine.",
            caption: "Use the clock times to complete the routines",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "I … up at six o'clock.", answer: "wake" },
            { label: "2", prompt: "My mum … up at quarter to six.", answer: "wakes" },
            { label: "3", prompt: "I … TV at quarter past seven.", answer: "watch" },
            { label: "4", prompt: "My mum … TV at half past nine.", answer: "watches" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Complete the morning song",
          intro:
            "Script: “Good morning! Good morning! It's time to get up. Good morning! Good morning! It's time to get up. I have to get up. I wash my face. I brush my hair. I get dressed. There's such a lot to do! It's time to wake up, I have to have breakfast. I brush my teeth. There's such a lot to do!” Read the song and fill the spaces with get, have, get up, brush or wash. Then sing or chant it together.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Good morning! It's time to … up.", answer: "get" },
            { label: "2", prompt: "I have to … my face.", answer: "wash" },
            { label: "3", prompt: "I … my hair.", answer: "brush" },
            { label: "4", prompt: "I … dressed.", answer: "get" },
            { label: "5", prompt: "I have to … breakfast.", answer: "have" },
            { label: "6", prompt: "I … my teeth.", answer: "brush" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Complete your routine",
          intro:
            "Complete the sentences with your own information. Use the present simple and a time expression in each sentence.",
          variant: "open",
          items: [
            { label: "1", prompt: "I wake up at … in the morning.", answerLabel: "Example", answer: "I wake up at six o'clock in the morning." },
            { label: "2", prompt: "I wash my face and …", answerLabel: "Example", answer: "I wash my face and brush my teeth." },
            { label: "3", prompt: "I go to school at …", answerLabel: "Example", answer: "I go to school at half past seven." },
            { label: "4", prompt: "In the afternoon, I …", answerLabel: "Example", answer: "In the afternoon, I do my homework and play football." },
            { label: "5", prompt: "In the evening, I … before I …", answerLabel: "Example", answer: "In the evening, I watch TV before I go to bed." },
          ],
        },
      ],
    },

    /* ──────────────────────────── WORKBOOK ────────────────────────────── */
    {
      key: "workbook",
      title: "Workbook",
      blocks: [
        {
          kind: "matchingExercise",
          title: "Vocabulary · Read and match the actions",
          intro:
            "Look at the seven pictures. Match each action with the correct picture number. Every picture is used once.",
          rightPool: [
            "1. wake up",
            "2. wash face",
            "3. comb hair",
            "4. get dressed",
            "5. go to school",
            "6. brush teeth",
            "7. make the bed",
          ],
          pairs: [
            { left: "I comb my hair.", answer: "3. comb hair" },
            { left: "I brush my teeth.", answer: "6. brush teeth" },
            { left: "I get dressed.", answer: "4. get dressed" },
            { left: "I wake up.", answer: "1. wake up" },
            { left: "I go to school.", answer: "5. go to school" },
            { left: "I wash my face.", answer: "2. wash face" },
            { left: "I make my bed.", answer: "7. make the bed" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Picture check",
          intro:
            "Look at the action pictures and say what the person does in each one. Use a full sentence.",
          image: {
            src: actionsStrip,
            alt: "A vertical strip of seven pictures: waking up, washing the face, combing hair, getting dressed, going to school, brushing teeth and making the bed.",
            caption: "Seven daily actions",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "Picture 1", answer: "I wake up." },
            { label: "2", prompt: "Picture 2", answer: "I wash my face." },
            { label: "3", prompt: "Picture 3", answer: "I comb my hair." },
            { label: "4", prompt: "Picture 4", answer: "I get dressed." },
            { label: "5", prompt: "Picture 5", answer: "I go to school." },
            { label: "6", prompt: "Picture 6", answer: "I brush my teeth." },
            { label: "7", prompt: "Picture 7", answer: "I make my bed." },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · get, gets, wash or washes",
          intro:
            "Use the words in the box. Use gets or washes with Sam; use get or wash with I.",
          bank: ["get", "gets", "wash", "washes"],
          items: [
            { label: "1", prompt: "I … up at 6:30 in the morning.", answer: "get" },
            { label: "2", prompt: "I … my face.", answer: "wash" },
            { label: "3", prompt: "I … dressed.", answer: "get" },
            { label: "4", prompt: "Sam … up at 7 o'clock.", answer: "gets" },
            { label: "5", prompt: "Sam … his face.", answer: "washes" },
            { label: "6", prompt: "Sam … dressed.", answer: "gets" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and circle the time",
          intro:
            "Look at the two choices for each number. Your teacher reads the time. Circle the correct one. Script: 1 “It's five o'clock.” 2 “It's quarter past five.” 3 “It's half past one.” 4 “It's quarter to four.”",
          image: {
            src: clockChoices,
            alt: "Four rows of clock choices: five or seven o'clock; quarter past five or quarter past twelve; half past one or half past four; quarter to four or quarter to one.",
            caption: "Choose the time you hear",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "five o'clock / seven o'clock", answer: "It's five o'clock." },
            { label: "2", prompt: "quarter past five / quarter past twelve", answer: "It's quarter past five." },
            { label: "3", prompt: "half past one / half past four", answer: "It's half past one." },
            { label: "4", prompt: "quarter to four / quarter to one", answer: "It's quarter to four." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write the time",
          intro:
            "Look at the five clocks and write the time in words. Use o'clock, past, half past or to.",
          image: {
            src: clockChoices,
            alt: "Clock faces used for writing times in English.",
            caption: "Write each time in words",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Clock A: 10:30", answer: "It's half past ten." },
            { label: "2", prompt: "Clock B: 12:00", answer: "It's twelve o'clock." },
            { label: "3", prompt: "Clock C: 9:15", answer: "It's quarter past nine." },
            { label: "4", prompt: "Clock D: 1:00", answer: "It's one o'clock." },
            { label: "5", prompt: "Clock E: 3:20", answer: "It's twenty past three." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer about your routine",
          intro:
            "Work with a partner. Ask the two questions and give full answers. Then ask two more questions of your own.",
          variant: "open",
          items: [
            {
              prompt: "What time do you usually get up?",
              answerLabel: "Book model",
              answer: "I usually get up at six o'clock.",
            },
            {
              prompt: "What time do you usually go to school?",
              answerLabel: "Suggested answer",
              answer: "I usually go to school at half past seven.",
            },
            {
              prompt: "What do you usually do after school?",
              answerLabel: "Suggested answer",
              answer: "I usually do my homework and play with my friends.",
            },
            {
              prompt: "What time do you go to bed?",
              answerLabel: "Personal answer",
              answer: "I go to bed at nine o'clock.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening · Sandra's day",
          intro:
            "Listen to the script and choose the correct verb in each pair. Read the text again to check your choices. “My name's Sandra. I'm a teacher. I go to school by car at 7:45. I study English lessons at 8:15. I finish school at 1:15. Then I go home and have lunch. In the afternoon, I clean my house and prepare the lessons. In the evening, I have dinner with my family, then I enjoy watching TV. I go to bed at 10 o'clock.”",
          paragraphs: [
            "My name's Sandra. I'm a teacher. I go to school by car at 7:45. I study English lessons at 8:15. I finish school at 1:15. Then I go home and have lunch. In the afternoon, I clean my house and prepare the lessons. In the evening, I have dinner with my family, then I enjoy watching TV. I go to bed at 10 o'clock.",
          ],
          keyWords: ["teacher", "by car", "finish", "prepare", "enjoy watching"],
          tasks: [
            { label: "1", prompt: "I (go / come) to school by car at 7:45.", answer: "go" },
            { label: "2", prompt: "I (study / teach) English lessons at 8:15.", answer: "study" },
            { label: "3", prompt: "I (leave / finish) school at 1:15.", answer: "finish" },
            { label: "4", prompt: "In the afternoon, I (clean / do) my house …", answer: "clean" },
            { label: "5", prompt: "In the evening, I (have / eat) dinner with my family …", answer: "have" },
            { label: "6", prompt: "… then I (enjoy / watch) TV.", answer: "enjoy" },
          ],
          taskVariant: "fill",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Tick the correct answer",
          intro:
            "Look at Sandra's picture and read her text again. Tick the correct choice in each row.",
          image: {
            src: sandra,
            alt: "Sandra, a smiling teacher, standing beside a board and holding a pointer.",
            caption: "Sandra's working day",
          },
          variant: "mcq",
          items: [
            { label: "a", prompt: "Sandra is …", options: ["1. a teacher", "2. a pupil"], answer: "1. a teacher" },
            { label: "b", prompt: "Sandra teaches …", options: ["1. English", "2. Arabic"], answer: "1. English" },
            { label: "c", prompt: "Sandra goes to school by …", options: ["1. bus", "2. car"], answer: "2. car" },
            { label: "d", prompt: "Sandra has lunch …", options: ["1. at school", "2. at home"], answer: "2. at home" },
            { label: "e", prompt: "Sandra goes to bed …", options: ["1. at 9:00", "2. at 10:00"], answer: "2. at 10:00" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the paragraph",
          intro:
            "Complete the paragraph with the correct form of the verbs in brackets. Use the present simple.",
          variant: "fill",
          items: [
            { label: "1", prompt: "I (wake) … up at 6:30 in the morning.", answer: "wake" },
            { label: "2", prompt: "I (wash) … my face and (brush) … my teeth.", answer: "wash · brush" },
            { label: "3", prompt: "I go to school at 7:30.", answer: "go — correct as written" },
            { label: "4", prompt: "In the afternoon, I (do) … my homework and (play) … football.", answer: "do · play" },
            { label: "5", prompt: "In the evening, I (have) … dinner before I (go) … to bed.", answer: "have · go" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · My daily routine",
          intro:
            "Write a paragraph about your daily routine. Include at least six sentences, three times and two frequency adverbs. Use the present simple and remember the -s with he / she / it.",
          modelTitle: "Writing frame",
          model: [
            "I usually wake up at … and get dressed.",
            "I go to school at … In the afternoon, I …",
            "I always / sometimes / never … before I go to bed at …",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "I usually wake up at six o'clock in the morning. I make my bed, wash my face and brush my teeth. Then I have breakfast with my family and pack my school bag. I go to school at half past seven with my brother. Lessons start at eight o'clock, and we have lunch at noon. In the afternoon, I do my homework and sometimes play football with my friends. I always help my mother in the kitchen before dinner. In the evening, I watch television for half an hour and read a short story. I never go to bed late. I usually go to bed at nine o'clock because I want to be ready for the next school day.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My name is Hala, and this is my daily routine. I get up at quarter past six every morning. I usually have a shower, get dressed and comb my hair. My mother makes breakfast, and I always help her set the table. I leave home at seven o'clock and walk to school with my cousin. School finishes at half past one, and I have lunch at home with my family. In the afternoon, I usually revise my lessons and tidy my room. Sometimes I chat with my friends or draw a picture. In the evening, we have dinner together and talk about our day. I often read before bed, and I never use my phone late at night. I go to sleep at ten o'clock.",
              ],
            },
          ],
        },
      ],
    },

    /* ───────────────────── VOCABULARY AND GRAMMAR ─────────────────────── */
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "daily routine", ar: "روتين يومي" },
        { en: "wake up", ar: "يستيقظ" },
        { en: "get up", ar: "ينهض من السرير" },
        { en: "wash my face", ar: "يغسل وجهه" },
        { en: "brush my teeth", ar: "ينظف أسنانه" },
        { en: "comb my hair", ar: "يسرّح شعره" },
        { en: "make my bed", ar: "يرتّب سريره" },
        { en: "get dressed", ar: "يلبس ملابسه" },
        { en: "have breakfast", ar: "يتناول الفطور" },
        { en: "make breakfast", ar: "يحضّر الفطور" },
        { en: "go to school", ar: "يذهب إلى المدرسة" },
        { en: "go to work", ar: "يذهب إلى العمل" },
        { en: "do homework", ar: "يقوم بالواجب" },
        { en: "watch TV", ar: "يشاهد التلفاز" },
        { en: "go to bed", ar: "يذهب إلى السرير" },
        { en: "morning", ar: "صباح" },
        { en: "afternoon", ar: "بعد الظهر" },
        { en: "evening", ar: "مساء" },
        { en: "always", ar: "دائماً" },
        { en: "usually", ar: "عادةً" },
        { en: "sometimes", ar: "أحياناً" },
        { en: "never", ar: "أبداً" },
        { en: "o'clock", ar: "تمام الساعة" },
        { en: "quarter past", ar: "والربع" },
        { en: "half past", ar: "والنصف" },
        { en: "quarter to", ar: "إلا الربع" },
        { en: "teacher", ar: "معلّم" },
        { en: "pupil", ar: "تلميذ" },
        { en: "study", ar: "يدرس" },
        { en: "finish", ar: "ينهي" },
        { en: "leave", ar: "يغادر" },
        { en: "clean", ar: "ينظّف" },
        { en: "prepare", ar: "يُحضّر" },
        { en: "have lunch", ar: "يتناول الغداء" },
        { en: "have dinner", ar: "يتناول العشاء" },
        { en: "enjoy", ar: "يستمتع" },
        { en: "by car", ar: "بالسيارة" },
        { en: "on foot", ar: "سيراً على القدمين" },
        { en: "school day", ar: "يوم دراسي" },
        { en: "working day", ar: "يوم عمل" },
        { en: "timetable", ar: "جدول زمني" },
        { en: "time", ar: "وقت" },
        { en: "what time", ar: "ما الوقت" },
        { en: "gets", ar: "ينهض / يستيقظ" },
        { en: "goes", ar: "يذهب" },
        { en: "watches", ar: "يشاهد" },
        { en: "washes", ar: "يغسل" },
        { en: "studies", ar: "يدرس" },
        { en: "makes", ar: "يصنع / يحضّر" },
        { en: "plays", ar: "يلعب" },
        { en: "stops", ar: "يتوقف" },
      ],
      grammar: [
        {
          title: "Present simple: affirmative routines",
          explanation:
            "Use the present simple to talk about routines, habits and things that happen regularly. Time expressions such as every day, usually, always, sometimes, never, in the morning and at six o'clock are common clues. With I, you, we and they, use the base form of the verb: I get up, they watch TV. With he, she and it, add -s to most verbs: He gets up, she watches TV. For verbs ending in -s, -sh, -ch, -x or -o, add -es: watches, washes, goes. For a consonant + y, change y to ies: studies. Do not add -s after modal or auxiliary verbs, and remember that the verb is the same after every singular subject, whether the subject is a person, a name or a thing.",
          examples: [
            { en: "I get up at six every day.", ar: "أستيقظ السادسة كل يوم." },
            { en: "She watches TV in the evening.", ar: "هي تشاهد التلفاز مساءً." },
            { en: "He goes to school by car.", ar: "هو يذهب إلى المدرسة بالسيارة." },
            { en: "My mother makes breakfast.", ar: "أمي تحضّر الفطور." },
            { en: "They play football after school.", ar: "يلعبون كرة القدم بعد المدرسة." },
          ],
        },
        {
          title: "Present simple: negatives and questions",
          explanation:
            "To make a negative sentence, use do not or don't with I, you, we and they, and does not or doesn't with he, she and it. After do or does, the main verb returns to the base form: He doesn't watches TV is incorrect; He doesn't watch TV is correct. To make a question, put do or does before the subject: Do you get up early? Does she go to school by bus? A wh-question begins with a question word: What time does he get up? Where do they live? Short answers repeat do, does or don't: Yes, I do; No, she doesn't. When the question word is what time, the answer is a time expression. Remember that the third-person -s belongs to the auxiliary does in a question, not to the main verb.",
          examples: [
            { en: "I don't watch TV late at night.", ar: "لا أشاهد التلفاز متأخراً." },
            { en: "She doesn't go to school by car.", ar: "هي لا تذهب إلى المدرسة بالسيارة." },
            { en: "Do you usually get up early?", ar: "هل تستيقظ عادةً مبكراً؟" },
            { en: "Does he study English? — Yes, he does.", ar: "هل يدرس الإنكليزية؟ — نعم." },
            { en: "What time do they have lunch?", ar: "متى يتناولون الغداء؟" },
          ],
        },
        {
          title: "Telling the time",
          explanation:
            "We use o'clock when there are no minutes: It's seven o'clock. For minutes one to thirty, use past: ten past six, quarter past five, half past eight. Quarter means fifteen minutes, and half means thirty minutes. For minutes thirty-one to fifty-nine, use to and name the next hour: twenty to eight, quarter to four. Do not say half to; say half past. In a full sentence about a routine, we usually add at before the time: I get up at half past six. When writing digital times, use a colon: 6:30. When speaking, choose either the past form or, in a more direct style, the digital form: six thirty. Both are understandable, but this unit practises the past / to forms.",
          examples: [
            { en: "It's five o'clock.", ar: "إنها الخامسة تماماً." },
            { en: "It's quarter past five.", ar: "إنها الخامسة والربع." },
            { en: "It's half past one.", ar: "إنها الواحدة والنصف." },
            { en: "It's quarter to four.", ar: "إنها الرابعة إلا الربع." },
            { en: "I go to school at twenty to eight.", ar: "أذهب إلى المدرسة الساعة السابعة إلا عشرين دقيقة." },
          ],
        },
        {
          title: "Adverbs of frequency",
          explanation:
            "Adverbs of frequency tell us how often something happens. Always means every time; usually means most of the time; sometimes means on some occasions; never means at no time. They normally come before the main verb: I always brush my teeth; she usually gets up early. With the verb be, the adverb comes after be: He is always late. In questions and negatives, the adverb usually comes after the subject and auxiliary: Does she often walk to school? They don't usually watch TV. A sentence with never is already negative in meaning, so we do not normally add another negative: I never don't go to bed late is incorrect; I never go to bed late is correct. Frequency adverbs can describe routines in the morning, afternoon and evening.",
          examples: [
            { en: "I always brush my teeth.", ar: "أنا دائماً أنظف أسناني." },
            { en: "She usually gets up early.", ar: "هي عادةً تستيقظ مبكراً." },
            { en: "They sometimes play football after school.", ar: "هم أحياناً يلعبون كرة القدم بعد المدرسة." },
            { en: "He is always happy.", ar: "هو دائماً سعيد." },
            { en: "I never go to bed late.", ar: "أنا لا أذهب إلى السرير متأخراً أبداً." },
          ],
        },
      ],
    },

    /* ────────────────────────────── TEST ──────────────────────────────── */
    {
      key: "test",
      title: "Lesson Test",
      blocks: [
        {
          kind: "quiz",
          title: "Lesson Test · Unit 3 · Daily Routine",
          intro:
            "Ten questions about routines, time and the expanded present-simple grammar. Choose one answer for each question.",
          questions: [
            {
              prompt: "Choose the correct sentence.",
              options: ["She go to school at seven.", "She goes to school at seven.", "She doesn't goes to school at seven.", "She going to school at seven."],
              answer: "She goes to school at seven.",
              explanation: "She takes the third-person -s: goes.",
            },
            {
              prompt: "Choose the correct negative sentence.",
              options: ["He doesn't watches TV.", "He don't watch TV.", "He doesn't watch TV.", "He not watches TV."],
              answer: "He doesn't watch TV.",
              explanation: "After doesn't, use the base verb watch.",
            },
            {
              prompt: "What time is 6:30?",
              options: ["Quarter past six", "Half past six", "Quarter to six", "Six o'clock"],
              answer: "Half past six",
              explanation: "Thirty minutes past the hour is half past.",
            },
            {
              prompt: "What time is 7:45?",
              options: ["Quarter past seven", "Half past seven", "Quarter to eight", "Quarter to seven"],
              answer: "Quarter to eight",
              explanation: "Forty-five minutes is fifteen minutes to the next hour.",
            },
            {
              prompt: "Where does Dan live?",
              options: ["Syria", "London", "Lattakia", "Aleppo"],
              answer: "London",
              explanation: "The reading says Dan lives in London.",
            },
            {
              prompt: "What time does Dan leave for school?",
              options: ["6:30", "7:00", "7:30", "3:00"],
              answer: "7:00",
              explanation: "The text says he leaves for school at seven o'clock.",
            },
            {
              prompt: "Choose the correct question.",
              options: ["Does she studies English?", "Does she study English?", "Do she studies English?", "Is she study English?"],
              answer: "Does she study English?",
              explanation: "Does + subject + base verb forms the question.",
            },
            {
              prompt: "Which word means “at no time”?",
              options: ["Always", "Usually", "Sometimes", "Never"],
              answer: "Never",
              explanation: "Never means at no time.",
            },
            {
              prompt: "Complete: “I usually wake up … six o'clock.”",
              options: ["in", "on", "at", "to"],
              answer: "at",
              explanation: "Use at with exact times.",
            },
            {
              prompt: "Sandra goes to school … car.",
              options: ["with", "by", "on", "in"],
              answer: "by",
              explanation: "The fixed phrase is by car.",
            },
          ],
        },
      ],
    },
  ],
};
