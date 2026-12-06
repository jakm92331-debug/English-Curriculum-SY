import type { Lesson } from "./curriculum";
import g3L6Dialogue from "../assets/g3/g3-l6-p1-dialogue.jpg";
import g3L6Pairs from "../assets/g3/g3-l6-w1-pairs.jpg";

/* =========================================================================
   GRADE 3 · LESSON 6 — UNIT 6 · MY DAILY ROUTINE
   Pupil's Book pp. 18–20 · Workbook pp. 18–20
   Built from the supplied pages: the printed tasks are recreated as
   answerable lesson blocks, listening scripts are printed in full, and only
   cropped task illustrations are used (never a scan of a book page).
   ========================================================================= */

export const GRADE_3_LESSON_6: Lesson = {
  id: "g3-l6",
  number: 6,
  title: "Unit 6 · My Daily Routine",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "My Daily Routine",
          subtitle: "Pupil's Book · Unit 6 opening",
          quotes: [
            { text: "What do you do every day? — I ride my bike to the park.", author: "Miss Sara and Mona" },
            { text: "I always brush my teeth and wash my hands.", author: "Tamer" },
            { text: "I often read a story with my grandfather.", author: "Mona" },
            { text: "I never stay late at night.", author: "Tamer" },
          ],
          sideNotes: [
            "Speaking: ask and answer about what you do every day.",
            "Listening: follow the routine dialogue, tick the right pictures and sing the routine song.",
            "Reading: read about Mona and Tamer and their daily routine.",
            "Vocabulary: always, usually, often, sometimes, never and routine words.",
            "Grammar: frequency adverbs and the present simple for routines.",
            "Pronunciation: the sound gr in grass and grapes.",
            "Writing: write about your family's daily routine.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read: what do you do every day?",
          intro:
            "Your teacher reads the dialogue aloud; the full script is printed here so you can read along and check every answer at home. Miss Sara asks her class about their daily routine.",
          paragraphs: [
            "Miss Sara: What do you do every day?",
            "Mona: I ride my bike to the park.",
            "Tamer: I always brush my teeth and wash my hands.",
            "Mona: I usually tidy my bedroom.",
            "Tamer: I sometimes use my computer.",
            "Mona: I often read a story with my grandfather.",
            "Tamer: I never stay late at night.",
          ],
          keyWords: ["every day", "always", "usually", "sometimes", "often", "never"],
          tasks: [
            {
              label: "1",
              prompt: "What does Mona do every day?",
              options: ["She rides her bike to the park", "She tidies the classroom", "She plays in the street"],
              answer: "She rides her bike to the park",
            },
            {
              label: "2",
              prompt: "What does Tamer always do?",
              options: ["He always brushes his teeth and washes his hands", "He always reads a story", "He always uses his computer"],
              answer: "He always brushes his teeth and washes his hands",
            },
            {
              label: "3",
              prompt: "Who does Mona read a story with?",
              options: ["Her grandmother", "Her grandfather", "Her brother"],
              answer: "Her grandfather",
            },
            {
              label: "4",
              prompt: "What does Tamer never do?",
              options: ["He never rides his bike", "He never stays late at night", "He never washes his hands"],
              answer: "He never stays late at night",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "image",
          src: g3L6Dialogue,
          alt: "Four story panels: a girl riding her bike to the park, a boy brushing his teeth at the sink, a girl tidying her bedroom, and a boy reading a story with his grandfather.",
          caption: "Mona and Tamer and their daily routine",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: how often do you do it?",
          intro:
            "The five flowers show how often something happens. Five flowers means always, no flowers and a cross means never. Read the table with the examples from the dialogue.",
          head: ["How often", "How many days out of five", "Example"],
          rows: [
            {
              label: "always",
              cells: ["5 of 5 days", "I always brush my teeth."],
              tone: "teal",
            },
            {
              label: "usually",
              cells: ["4 of 5 days", "I usually tidy my bedroom."],
              tone: "teal",
            },
            {
              label: "often",
              cells: ["3 of 5 days", "I often read a story."],
              tone: "ink",
            },
            {
              label: "sometimes",
              cells: ["2 of 5 days", "I sometimes use my computer."],
              tone: "ink",
            },
            {
              label: "never",
              cells: ["0 of 5 days — a cross", "I never stay late at night."],
              tone: "vermilion",
            },
          ],
          note: "The order from most to least is: always, usually, often, sometimes, never.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro:
            "Ask and answer with a partner. Use the routine words always, usually, often, sometimes and never in your answers.",
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "What do you do in the morning?",
              answer: "I always brush my teeth and wash my face.",
              answerLabel: "Model",
            },
            {
              label: "2",
              prompt: "What do you do in the afternoon?",
              answer: "I often ride my bike to the park.",
              answerLabel: "Model",
            },
            {
              label: "3",
              prompt: "What do you do with your grandfather?",
              answer: "I often read a story with my grandfather.",
              answerLabel: "Model",
            },
            {
              label: "4",
              prompt: "What do you usually do at home?",
              answer: "I usually tidy my bedroom.",
              answerLabel: "Model",
            },
            {
              label: "5",
              prompt: "What do you never do at night?",
              answer: "I never stay late at night.",
              answerLabel: "Model",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick",
          intro:
            "Listen to the two sentences and tick the right picture in each row. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: She usually rides her bike to the park. Tick the first picture. — Number two: He sometimes plays the guitar. Tick the second picture.”",
          image: {
            src: g3L6Pairs,
            alt: "Rows of picture pairs: a girl riding a bike and a girl tidying a wardrobe; a boy playing football and a boy playing a guitar; a girl washing dishes and children in a classroom; a girl washing her hands and a woman cooking while a girl sweeps; a boy on a bike and a boy flying a kite.",
            caption: "Tick the picture you hear",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Row 1: the girl is … .",
              options: ["riding her bike", "tidying the wardrobe"],
              answer: "riding her bike",
            },
            {
              label: "2",
              prompt: "Row 2: the boy is … .",
              options: ["playing football", "playing the guitar"],
              answer: "playing the guitar",
            },
          ],
          note: "Listen for usually in sentence one and sometimes in sentence two.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Sing: What does your friend do every day?",
          intro:
            "Sing the song with your class and answer the questions. Script: “What does your friend do every day? / He always goes to school. / He sometimes reads a story. / He often speaks English. / He never eats in the class. / What does he do every day? / He never runs. / He never shouts. / He always helps me, and I always help him.”",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Does the friend always go to school?",
              options: ["Yes, he always goes to school", "No, he never goes to school"],
              answer: "Yes, he always goes to school",
            },
            {
              label: "2",
              prompt: "What does he sometimes do?",
              options: ["He reads a story", "He shouts in the class"],
              answer: "He reads a story",
            },
            {
              label: "3",
              prompt: "What does he never do?",
              options: ["He never eats in the class", "He never speaks English"],
              answer: "He never eats in the class",
            },
            {
              label: "4",
              prompt: "What do the two friends always do?",
              options: ["They always help each other", "They never talk"],
              answer: "They always help each other",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound gr",
          intro: "Listen, repeat and notice the gr sound at the beginning of each word.",
          groups: [
            { label: "gr", hint: "two sounds together, like in grass", words: ["grass", "grapes"] },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write about your family",
          intro:
            "Write about what your family does every day in six to eight sentences. Use always, usually, often, sometimes and never. Use the frame to plan, then write in your own words.",
          bank: ["My … always / usually / often / sometimes / never …", "In the morning, …", "In the afternoon, …", "At night, …"],
          modelTitle: "Plan first",
          model: ["My family: … · Routines in the morning: …", "Routines in the afternoon and at night: … · How often: …"],
          models: [
            {
              title: "Model Answer 1 · The Haddad family's day",
              content: [
                "My family has got a busy daily routine. My father usually wakes up early in the morning and washes his face and hands. He always drinks tea before he goes to work. My mother usually cooks breakfast for us, and she sometimes sweeps the floor in the kitchen. I always brush my teeth and wash my hands before I eat. Then I usually tidy my bedroom and get my school bag ready. My little brother often plays with his ball in the garden. In the afternoon, we do our homework and help our mother. In the evening, my grandfather often reads a story, and we never stay late at night.",
              ],
            },
            {
              title: "Model Answer 2 · The Nasser family's week",
              content: [
                "Every day is different in my family. My sister always wakes up early and reads a story before school. She usually rides her bike to school with her friend. My father sometimes uses his computer in the evening to write his work, but he never works at the weekend. My mother often helps my aunt in the kitchen, and she always washes the dishes after dinner. I often play chess with my brother in the afternoon, and we sometimes play football in the street. On Friday, we visit our grandparents and drink tea together. My family is always kind and helpful, and we love our days together.",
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
          kind: "wordBankExercise",
          title: "Reading · Look, read and write",
          intro:
            "Look at the stars and write the right word from the word bank in each sentence. Five stars means always, four stars means usually, three stars means often, two stars means sometimes, and the cross means never.",
          bank: ["often", "never", "usually", "sometimes", "always"],
          items: [
            {
              label: "1",
              prompt: "Roy …… washes his hands with water and soap. (five stars)",
              answer: "always",
            },
            {
              label: "2",
              prompt: "Mary …… uses her computer. (three stars)",
              answer: "often",
            },
            {
              label: "3",
              prompt: "We …… run in the street. (a cross)",
              answer: "never",
            },
            {
              label: "4",
              prompt: "My friend …… reads a story. (two stars)",
              answer: "sometimes",
            },
            {
              label: "5",
              prompt: "I …… help my sister. (four stars)",
              answer: "usually",
            },
          ],
          note: "Count the stars before you write: 5 = always, 4 = usually, 3 = often, 2 = sometimes, cross = never.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Read, complete with never or always and say",
          intro:
            "Complete each sentence with never or always, then say the sentence aloud.",
          variant: "fill",
          items: [
            { label: "1", prompt: "I …… go to school at the weekend.", answer: "never" },
            { label: "2", prompt: "We …… eat in the classroom.", answer: "never" },
            { label: "3", prompt: "My brother …… washes his face and hands.", answer: "always" },
            { label: "4", prompt: "I …… speak English in my English class.", answer: "always" },
          ],
          note: "At the weekend there is no school, and we don't eat in the classroom: both take never.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick",
          intro:
            "Listen to the three sentences and tick the right picture in each row. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: Mary sometimes helps her mother wash the dishes. Tick the first picture. — Number two: My sister always sweeps the floor in the kitchen. Tick the second picture. — Number three: He often rides his bike in the park. Tick the first picture.”",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Row 3: Mary is … .",
              options: ["washing the dishes", "sitting in the classroom"],
              answer: "washing the dishes",
            },
            {
              label: "2",
              prompt: "Row 4: the girl is … .",
              options: ["washing her hands", "cooking and sweeping the floor"],
              answer: "cooking and sweeping the floor",
            },
            {
              label: "3",
              prompt: "Row 5: the boy is … .",
              options: ["riding his bike", "flying a kite"],
              answer: "riding his bike",
            },
          ],
          note: "Listen for the actions: dishes, sweeping and riding.",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match",
          intro: "Match the beginning of each sentence with its ending. Every ending is used once.",
          rightPool: [
            "a. his friends on Friday.",
            "b. at eight o'clock.",
            "c. football in the playground.",
            "d. delicious food.",
            "e. at school.",
          ],
          pairs: [
            { left: "1. Roy and his brother cook", answer: "d. delicious food." },
            { left: "2. The pupils never do their homework", answer: "e. at school." },
            { left: "3. We always go to bed", answer: "b. at eight o'clock." },
            { left: "4. Roy visits", answer: "a. his friends on Friday." },
            { left: "5. The pupils play", answer: "c. football in the playground." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Put the words in order",
          intro: "Put the words in the right order and write a full sentence.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "always / brushes / Ted / his teeth",
              answer: "Ted always brushes his teeth.",
            },
            {
              label: "2",
              prompt: "sister / sometimes / plays / My / the guitar",
              answer: "My sister sometimes plays the guitar.",
            },
            {
              label: "3",
              prompt: "often / I / chess / in the afternoon / play",
              answer: "I often play chess in the afternoon.",
            },
          ],
          note: "Put the frequency word before the main verb: Ted always brushes …",
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "always", ar: "دائِماً" },
        { en: "usually", ar: "غالِباً" },
        { en: "often", ar: "كَثيراً" },
        { en: "sometimes", ar: "أَحْياناً" },
        { en: "never", ar: "أَبَداً" },
        { en: "brush my teeth", ar: "أَغْسِلُ أَسْناني" },
        { en: "wash my hands", ar: "أَغْسِلُ يَدَيّ" },
        { en: "wash my face", ar: "أَغْسِلُ وَجْهي" },
        { en: "ride my bike", ar: "أَرْكَبُ دَرّاجَتي" },
        { en: "tidy my bedroom", ar: "أُرَتِّبُ غُرْفَة نَوْمي" },
        { en: "read a story", ar: "أَقْرَأُ قِصّة" },
        { en: "grandfather", ar: "جَدّ" },
        { en: "play chess", ar: "أَلْعَبُ الشَّطْرَنْج" },
        { en: "do homework", ar: "أَعْمَلُ الواجِبات" },
        { en: "guitar", ar: "قيثارة" },
        { en: "teeth", ar: "أَسْنان" },
        { en: "grass", ar: "عُشْب" },
        { en: "grapes", ar: "عِنَب" },
        { en: "night", ar: "لَيْل" },
        { en: "afternoon", ar: "بَعْدَ الظُّهْر" },
      ],
      grammar: [
        {
          title: "Frequency adverbs: always, usually, often, sometimes, never",
          explanation:
            "Use frequency adverbs to say how often you do something. The order from most to least is: always (every day), usually (most days), often (many days), sometimes (some days), never (no days). Put the adverb before the main verb: I always brush my teeth. With the verb be, put the adverb after it: He is never late. The adverb never makes the sentence negative, so do not add not with never.",
          examples: [
            { en: "I always brush my teeth in the morning.", ar: "دائِماً أَغْسِلُ أَسْناني في الصَّباح." },
            { en: "She usually tidies her bedroom.", ar: "غالِباً تُرَتِّبُ غُرْفَتَها." },
            { en: "I never stay late at night.", ar: "أَبَداً لا أَبْقى مُتَأَخِّراً في اللَّيْل." },
          ],
        },
        {
          title: "The present simple for daily routines",
          explanation:
            "Use the present simple for things you do every day. With I, you, we and they, use the base verb: I ride my bike. With he, she or one name, add -s to the verb: He rides his bike; She brushes her teeth. After ch, sh, s, x and o, add -es: washes, goes. To make questions, put do or does before the subject: What do you do every day? Does she tidy her bedroom? After does, use the base verb, never does tidies.",
          examples: [
            { en: "I ride my bike to the park.", ar: "أَرْكَبُ دَرّاجَتي إلى الحَديقة." },
            { en: "He always goes to school.", ar: "هُوَدائِماً يَذْهَبُ إلى المَدْرَسة." },
            { en: "Does she read a story at night?", ar: "هَل تَقْرَأُ قِصّة في اللَّيْل؟" },
          ],
        },
        {
          title: "Talking about time: every day, in the morning, at night",
          explanation:
            "Use every with a day or morning with no preposition: every day, every morning. Use in with parts of the day: in the morning, in the afternoon, in the evening. Use at with the clock and with night: at eight o'clock, at night, at the weekend. These time phrases can come at the beginning or the end of the sentence: In the afternoon, I play chess. I play chess in the afternoon.",
          examples: [
            { en: "I read a story every day.", ar: "أَقْرَأُ قِصّة كُلَّ يَوْم." },
            { en: "We do our homework in the afternoon.", ar: "نَعْمَلُ الواجِبات بَعْدَ الظُّهْر." },
            { en: "We go to bed at eight o'clock at night.", ar: "نَذْهَبُ إلى الفِراشِ الثّامِنة لَيْلاً." },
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
          title: "Lesson Test · Unit 6 · My Daily Routine",
          intro:
            "Ten questions on the frequency adverbs, the present simple and the daily routine words. Choose one answer for each question.",
          questions: [
            {
              prompt: "The adverb … means every day.",
              options: ["never", "sometimes", "always"],
              answer: "always",
              explanation: "Always means 5 out of 5 days: every day.",
            },
            {
              prompt: "He always … his teeth in the morning.",
              options: ["brush", "brushes", "brushing"],
              answer: "brushes",
              explanation: "With he, add -s to the verb: he brushes.",
            },
            {
              prompt: "I sometimes … my computer after school.",
              options: ["use", "uses", "using"],
              answer: "use",
              explanation: "With I, use the base verb: I use.",
            },
            {
              prompt: "We … stay late at night.",
              options: ["never", "not", "don't never"],
              answer: "never",
              explanation: "Never makes the sentence negative on its own.",
            },
            {
              prompt: "Does she … her bedroom every day?",
              options: ["tidies", "tidy", "tidying"],
              answer: "tidy",
              explanation: "After does, use the base verb: does she tidy.",
            },
            {
              prompt: "I often read a story … my grandfather.",
              options: ["with", "on", "under"],
              answer: "with",
              explanation: "We do things with people: with my grandfather.",
            },
            {
              prompt: "She … to school every day.",
              options: ["go", "goes", "going"],
              answer: "goes",
              explanation: "With she, add -es after o: she goes.",
            },
            {
              prompt: "… do you do every day?",
              options: ["What", "Where", "Who"],
              answer: "What",
              explanation: "We ask about routines with What do you do…?",
            },
            {
              prompt: "Which sound do you hear at the beginning of grass and grapes?",
              options: ["gr", "oa", "ou"],
              answer: "gr",
              explanation: "Grass and grapes both start with the gr sound.",
            },
            {
              prompt: "The adverb … means three out of five days.",
              options: ["usually", "often", "sometimes"],
              answer: "often",
              explanation: "Often means many days, about 3 of 5; usually is 4 of 5 and sometimes is 2 of 5.",
            },
          ],
        },
      ],
    },
  ],
};
