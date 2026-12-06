import type { Lesson } from "./curriculum";
import g3L9Dialogue from "../assets/g3/g3-l9-p1-dialogue.jpg";
import g3L9Number from "../assets/g3/g3-l9-p3-number.jpg";
import g3L9Pairs from "../assets/g3/g3-l9-p4-pairs.jpg";
import g3L9Play from "../assets/g3/g3-l9-p5-play.jpg";
import g3L9Sound from "../assets/g3/g3-l9-p6-sound.jpg";
import g3L9W1Pics from "../assets/g3/g3-l9-w1-pics.jpg";
import g3L9W2Pics from "../assets/g3/g3-l9-w2-pics.jpg";
import g3L9W3Pics from "../assets/g3/g3-l9-w3-pics.jpg";

/* =========================================================================
   GRADE 3 · LESSON 9 — UNIT 9 · PLACES TO GO
   Pupil's Book pp. 27–29 · Workbook pp. 27–29
   Built from the supplied pages: the printed tasks are recreated as
   answerable lesson blocks, listening scripts are printed in full, and only
   cropped task illustrations from the book are used (never a full page scan).
   ========================================================================= */

export const GRADE_3_LESSON_9: Lesson = {
  id: "g3-l9",
  number: 9,
  title: "Unit 9 · Places to Go",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Places to Go",
          subtitle: "Pupil's Book · Unit 9 opening",
          quotes: [
            { text: "Where would you like to go at the weekend?", author: "Ali" },
            { text: "I like swimming. I'd like to go to the swimming pool.", author: "Sara" },
            { text: "I'd like to go to the amusement park. I like riding the Ferris wheel.", author: "Omar" },
            { text: "Do you prefer the swimming pool or the amusement park? — I prefer the amusement park.", author: "Ali and Tamer" },
            { text: "I prefer the library. I like reading books.", author: "Nour" },
          ],
          sideNotes: [
            "Speaking: ask and answer about places to go at the weekend.",
            "Listening: number the places and listen to the weekend plan.",
            "Reading: read the dialogue about the swimming pool and the amusement park.",
            "Vocabulary: places to go and the words would like and prefer.",
            "Grammar: I'd like to go to …; Do you prefer X or Y?; go to places.",
            "Pronunciation: the sound br in bread and brain.",
            "Writing: write about where you would like to go and why.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read: where would you like to go?",
          intro:
            "Your teacher reads the dialogue aloud; the full script is printed here so you can read along and check every answer at home. The friends are planning the weekend.",
          paragraphs: [
            "Ali: Where would you like to go at the weekend?",
            "Sara: I like swimming. I'd like to go to the swimming pool.",
            "Omar: I'd like to go to the amusement park. I like riding the Ferris wheel.",
            "Ali: Do you prefer the swimming pool or the amusement park?",
            "Tamer: I prefer the amusement park. I can play bumper cars and have fun.",
            "Nour: I prefer the library. I like reading books.",
          ],
          keyWords: ["swimming pool", "amusement park", "Ferris wheel", "bumper cars", "prefer"],
          tasks: [
            {
              label: "1",
              prompt: "Where would Sara like to go?",
              options: ["To the swimming pool", "To the amusement park", "To the library"],
              answer: "To the swimming pool",
            },
            {
              label: "2",
              prompt: "Why does Omar like the amusement park?",
              options: ["He likes riding the Ferris wheel", "He likes swimming", "He likes reading books"],
              answer: "He likes riding the Ferris wheel",
            },
            {
              label: "3",
              prompt: "What can Tamer play at the amusement park?",
              options: ["Bumper cars", "Chess", "Football"],
              answer: "Bumper cars",
            },
            {
              label: "4",
              prompt: "Where does Nour prefer to go?",
              options: ["To the library", "To the zoo", "To the beach"],
              answer: "To the library",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "image",
          src: g3L9Dialogue,
          alt: "Four story panels: friends in a park planning the weekend, a girl thinking of the swimming pool, children talking about the amusement park and bumper cars, and a girl preferring the library with its books.",
          caption: "Planning the weekend",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: would like and prefer",
          intro:
            "Use would like to say what you want, and prefer to choose between two places. Read the table with the patterns from the Let's learn box.",
          columns: [
            {
              heading: "I'D LIKE TO",
              formula: "I would like to + go to + place",
              examples: [{ en: "I'd like to go to the museum.", ar: "أُريدُ أن أَذْهَبَ إلى المُتْحَف." }],
            },
            {
              heading: "ASK",
              formula: "Do you prefer X or Y?",
              examples: [{ en: "Do you prefer the museum or the swimming pool?", ar: "هَل تُفَضِّل المُتْحَف أَم المَسْبَح؟" }],
            },
            {
              heading: "ANSWER",
              formula: "I prefer X.",
              examples: [{ en: "I prefer the museum.", ar: "أُفَضِّل المُتْحَف." }],
            },
          ],
          note: "I'd like is the short form of I would like: I'd like to go to the beach.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and number the pictures",
          intro:
            "Listen and write the number under each picture. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: the museum. — Number two: bumper cars. — Number three: the swimming pool. — Number four: the amusement park. — Number five: the Ferris wheel.”",
          image: {
            src: g3L9Number,
            alt: "Five pictures with empty circles: an amusement park, a Ferris wheel, a swimming pool, a museum and bumper cars.",
            caption: "Write the number under each picture",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "The amusement park: number …", answer: "4" },
            { label: "2", prompt: "The Ferris wheel: number …", answer: "5" },
            { label: "3", prompt: "The swimming pool: number …", answer: "3" },
            { label: "4", prompt: "The museum: number …", answer: "1" },
            { label: "5", prompt: "Bumper cars: number …", answer: "2" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer: Which place do you prefer?",
          intro:
            "Look at the four picture pairs and ask and answer with a partner. Use Do you prefer … or …? and answer with I prefer …",
          image: {
            src: g3L9Pairs,
            alt: "Four numbered pairs of places: restaurant or swimming pool, zoo or restaurant, beach or park, library or museum.",
            caption: "Do you prefer … or …?",
          },
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "Pair 1: Do you prefer the restaurant or the swimming pool?",
              answer: "I prefer the swimming pool.",
              answerLabel: "Model",
            },
            {
              label: "2",
              prompt: "Pair 2: Do you prefer the zoo or the restaurant?",
              answer: "I prefer the zoo.",
              answerLabel: "Model",
            },
            {
              label: "3",
              prompt: "Pair 3: Do you prefer the beach or the park?",
              answer: "I prefer the beach.",
              answerLabel: "Model",
            },
            {
              label: "4",
              prompt: "Pair 4: Do you prefer the library or the museum?",
              answer: "I prefer the library.",
              answerLabel: "Model",
            },
            {
              label: "5",
              prompt: "Where would you like to go at the weekend?",
              answer: "I'd like to go to the restaurant.",
              answerLabel: "Model",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Let's play. Look and say",
          intro:
            "Throw the dice, look at the place and say where you would like to go. The pictures show: 1 the park, 2 the swimming pool, 3 the restaurant, 4 the museum, 5 the swimming pool, 6 the amusement park.",
          image: {
            src: g3L9Play,
            alt: "A boy playing a dice game with six place pictures: park, swimming pool, restaurant, museum, swimming pool and amusement park.",
            caption: "I'd like to go to …",
          },
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "You are on picture 1 (the park):",
              answer: "I'd like to go to the park.",
              answerLabel: "Model",
            },
            {
              label: "2",
              prompt: "You are on picture 6 (the amusement park):",
              answer: "I'd like to go to the amusement park. I'd like to ride my bike.",
              answerLabel: "Model",
            },
            {
              label: "3",
              prompt: "You are on picture 4 (the museum):",
              answer: "I'd like to go to the museum.",
              answerLabel: "Model",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound br",
          intro: "Listen, repeat and notice the br sound at the beginning of each word.",
          groups: [
            { label: "br", hint: "two sounds together, like in bread", words: ["bread", "brain"] },
          ],
        },
        {
          kind: "image",
          src: g3L9Sound,
          alt: "The sound br with two pictures: a loaf of bread and a brain.",
          caption: "bread · brain",
        },
        {
          kind: "writingTask",
          title: "Writing · Where would you like to go?",
          intro:
            "Write about where you would like to go at the weekend in six to eight sentences. Say which places you prefer and why. Use the frame to plan, then write in your own words.",
          bank: ["At the weekend, I'd like to go to …", "I like …ing there.", "Do you prefer … or …?", "I prefer … because …", "My family likes …"],
          modelTitle: "Plan first",
          model: ["My place: … · What I do there: …", "My family's places: … · Why we like them: …"],
          models: [
            {
              title: "Model Answer 1 · The amusement park",
              content: [
                "At the weekend, I would like to go to the amusement park with my family. I like riding the Ferris wheel because I can see the whole city from the top. My little brother likes the bumper cars, and he plays them every time. Do you prefer the amusement park or the swimming pool? I prefer the amusement park, but my sister prefers the swimming pool. She likes swimming very much. After the amusement park, we can eat ice cream at the restaurant near the gate. I love weekends because we go to fun places together and have got a lovely time.",
              ],
            },
            {
              title: "Model Answer 2 · The museum and the beach",
              content: [
                "Where would you like to go at the weekend? I would like to go to the museum with my father. I like the museum because I can see old things and learn about history and Science. My mother prefers the beach. She likes swimming in the sea, and I like playing on the sand. My brother would like to go to the zoo. He likes animals very much, and his favourite animal is the monkey. On Sunday, we can visit the library and read books together. My family likes different places, but we always have fun together.",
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
          title: "Listening · Listen and number",
          intro:
            "Listen and write the number under each picture. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: the restaurant. — Number two: the swimming pool. — Number three: the zoo. — Number four: the museum. — Number five: the amusement park.”",
          image: {
            src: g3L9W1Pics,
            alt: "Five line-art pictures with empty circles: a restaurant with people at tables, a zoo with animals, an amusement park with a Ferris wheel and a carousel, a swimming pool and a museum.",
            caption: "Write the number under each picture",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "The restaurant: number …", answer: "1" },
            { label: "2", prompt: "The zoo: number …", answer: "3" },
            { label: "3", prompt: "The amusement park: number …", answer: "5" },
            { label: "4", prompt: "The swimming pool: number …", answer: "2" },
            { label: "5", prompt: "The museum: number …", answer: "4" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look, read then tick or cross",
          intro:
            "Look at the four pictures and read the four sentences. Tick the sentences that match the pictures and cross the sentences that do not.",
          image: {
            src: g3L9W2Pics,
            alt: "Four numbered line-art pictures: a swimming pool, an amusement park with a carousel and rides, a museum with exhibition halls, and a beach with children playing.",
            caption: "Picture 1 to 4",
          },
          variant: "tf",
          items: [
            {
              label: "1",
              prompt: "Picture 1: I'd like to go to the zoo.",
              options: ["True ✓", "False ✗"],
              answer: "False ✗",
            },
            {
              label: "2",
              prompt: "Picture 2: I'd like to go to the amusement park.",
              options: ["True ✓", "False ✗"],
              answer: "True ✓",
            },
            {
              label: "3",
              prompt: "Picture 3: I'd like to go to the swimming pool.",
              options: ["True ✓", "False ✗"],
              answer: "False ✗",
            },
            {
              label: "4",
              prompt: "Picture 4: I'd like to go to the beach.",
              options: ["True ✓", "False ✗"],
              answer: "True ✓",
            },
          ],
          note: "Picture 1 is the swimming pool and picture 3 is the museum: those two sentences are wrong.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read and write",
          intro:
            "Look at the four pictures and complete the name of each place. The example on the page is: bumper cars.",
          image: {
            src: g3L9W3Pics,
            alt: "Four line-art pictures: bumper cars, an amusement park with a Ferris wheel and carousel, a Ferris wheel with trees, and a swimming pool with swimmers.",
            caption: "Complete the name of each place",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "The first picture (the example):", answer: "bumper cars" },
            { label: "2", prompt: "a …… park", answer: "amusement" },
            { label: "3", prompt: "F…… wheel", answer: "Ferris" },
            { label: "4", prompt: "s……pool", answer: "swimming" },
          ],
          note: "Ferris wheel starts with a capital F because it is a name.",
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · Read and write",
          intro:
            "Use the word bank to complete the sentences. Each word is used once.",
          bank: ["like", "prefer", "Where", "or"],
          items: [
            { label: "1", prompt: "…… would you like to go?", answer: "Where" },
            { label: "2", prompt: "I'd …… to go to the beach.", answer: "like" },
            { label: "3", prompt: "Do you prefer the museum …… the park?", answer: "or" },
            { label: "4", prompt: "I …… the museum.", answer: "prefer" },
          ],
          note: "Would like tells what you want; prefer chooses between two things.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read and reorder",
          intro: "Put the words in the right order and write a full sentence.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "would / Where / you / like / to / go?",
              answer: "Where would you like to go?",
            },
            {
              label: "2",
              prompt: "you / prefer / or / the beach / Do / the restaurant?",
              answer: "Do you prefer the beach or the restaurant?",
            },
            {
              label: "3",
              prompt: "beach. / I / the / prefer",
              answer: "I prefer the beach.",
            },
          ],
          note: "A question with would like: Where would you like to go? A preference question: Do you prefer … or …?",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match",
          intro:
            "Match each sentence with the reason. Every reason is used once. The letters a to d belong to the four reasons.",
          rightPool: [
            "a. I like animals.",
            "b. I like Science.",
            "c. I like swimming.",
            "d. I like reading books.",
          ],
          pairs: [
            { left: "1. I'd like to go to the sea.", answer: "c. I like swimming." },
            { left: "2. I'd like to go to the library.", answer: "d. I like reading books." },
            { left: "3. I'd like to go to the zoo.", answer: "a. I like animals." },
            { left: "4. I'd like to go to the laboratory.", answer: "b. I like Science." },
          ],
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "amusement park", ar: "مَدينَة المَلاهي" },
        { en: "Ferris wheel", ar: "عَجَلَة الدَّوّار" },
        { en: "swimming pool", ar: "مَسْبَح" },
        { en: "museum", ar: "مُتْحَف" },
        { en: "bumper cars", ar: "سَيّارات الصَّدام" },
        { en: "restaurant", ar: "مَطْعَم" },
        { en: "zoo", ar: "حَديقة الحَيَوان" },
        { en: "beach", ar: "شاطِئ" },
        { en: "park", ar: "حَديقة" },
        { en: "sea", ar: "بَحْر" },
        { en: "weekend", ar: "عُطْلة نِهاية الأُسْبوع" },
        { en: "would like", ar: "يُريد، يَوَدّ" },
        { en: "prefer", ar: "يُفَضِّل" },
        { en: "bread", ar: "خُبْز" },
        { en: "brain", ar: "دِماغ" },
      ],
      grammar: [
        {
          title: "I'd like to go to … = I would like to",
          explanation:
            "Use I'd like to + verb to say politely what you want to do. I'd like is the short form of I would like. With a place, use go to + the place: I'd like to go to the museum. To ask about someone's wish, start with Where: Where would you like to go? Answer with I'd like to go to … or with a reason: I'd like to go to the sea. I like swimming.",
          examples: [
            { en: "I'd like to go to the museum.", ar: "أُريدُ أن أَذْهَبَ إلى المُتْحَف." },
            { en: "Where would you like to go at the weekend?", ar: "أَيْنَ تُريدُ أن تَذْهَبَ في عُطْلة نِهاية الأُسْبوع؟" },
            { en: "I'd like to go to the swimming pool.", ar: "أُريدُ أن أَذْهَبَ إلى المَسْبَح." },
          ],
        },
        {
          title: "Do you prefer X or Y? — I prefer X.",
          explanation:
            "Use prefer to choose one thing over another. To ask, use Do you prefer + the first place + or + the second place: Do you prefer the swimming pool or the amusement park? Answer with I prefer + the place you choose: I prefer the amusement park. With he or she, use prefers: she prefers the library. The word or joins the two choices in the question; do not use and.",
          examples: [
            { en: "Do you prefer the museum or the swimming pool?", ar: "هَل تُفَضِّل المُتْحَف أَم المَسْبَح؟" },
            { en: "I prefer the amusement park.", ar: "أُفَضِّل مَدينَة المَلاهي." },
            { en: "She prefers the library.", ar: "تُفَضِّل المَكْتَبة." },
          ],
        },
        {
          title: "Talking about places: go to the + place",
          explanation:
            "Use go to with places: go to the park, go to the zoo, go to the museum, go to the beach, go to the sea. Most places take the: the swimming pool, the amusement park, the restaurant. For the weekend, say at the weekend. After would like to, use the base verb go: I'd like to go, not I'd like to going. Use can to say what you can do there: I can play bumper cars and have fun.",
          examples: [
            { en: "We go to the park at the weekend.", ar: "نَذْهَبُ إلى الحَديقة في عُطْلة نِهاية الأُسْبوع." },
            { en: "I can play bumper cars and have fun.", ar: "أَسْتَطيعُ لَعْب سَيّارات الصَّدام والتَّسْرِيح." },
            { en: "Let's go to the beach!", ar: "هَيّا نَذْهَبُ إلى الشّاطِئ!" },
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
          title: "Lesson Test · Unit 9 · Places to Go",
          intro:
            "Ten questions on the places to go and the new grammar. Choose one answer for each question.",
          questions: [
            {
              prompt: "I'd … to go to the museum.",
              options: ["like", "likes", "liking"],
              answer: "like",
              explanation: "I'd like is the short form of I would like.",
            },
            {
              prompt: "… would you like to go at the weekend?",
              options: ["Where", "What", "Who"],
              answer: "Where",
              explanation: "We ask about a place with Where.",
            },
            {
              prompt: "Do you prefer the sea … the park?",
              options: ["or", "and", "but"],
              answer: "or",
              explanation: "A preference question joins the two choices with or.",
            },
            {
              prompt: "I … the amusement park.",
              options: ["prefer", "prefers", "preferring"],
              answer: "prefer",
              explanation: "With I, use the base verb: I prefer.",
            },
            {
              prompt: "She … to go to the library.",
              options: ["would like", "would likes", "like"],
              answer: "would like",
              explanation: "Would like stays the same with she: she would like.",
            },
            {
              prompt: "We can play bumper cars and … fun.",
              options: ["have", "has", "having"],
              answer: "have",
              explanation: "After can, use the base verb: can play and have.",
            },
            {
              prompt: "At the …, we visit the zoo.",
              options: ["weekend", "week", "weekday"],
              answer: "weekend",
              explanation: "We say at the weekend for Saturday and Sunday.",
            },
            {
              prompt: "Which sound do you hear at the beginning of bread and brain?",
              options: ["br", "cr", "sl"],
              answer: "br",
              explanation: "Bread and brain both start with the br sound.",
            },
            {
              prompt: "The swimming … is near the park.",
              options: ["pool", "pole", "pools"],
              answer: "pool",
              explanation: "The place is the swimming pool.",
            },
            {
              prompt: "I'd like to go to the … . I like reading books.",
              options: ["library", "zoo", "amusement park"],
              answer: "library",
              explanation: "We read books in the library.",
            },
          ],
        },
      ],
    },
  ],
};
