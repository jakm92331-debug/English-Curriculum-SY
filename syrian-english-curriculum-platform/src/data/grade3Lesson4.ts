import type { Lesson } from "./curriculum";
import g3L4Dialogue from "../assets/g3/g3-l4-p1-dialogue.jpg";
import g3L4Senses from "../assets/g3/g3-l4-p2-senses.jpg";
import g3L4Tick from "../assets/g3/g3-l4-p3-tick.jpg";
import g3L4W1Parts from "../assets/g3/g3-l4-w1-parts.jpg";

/* =========================================================================
   GRADE 3 · LESSON 4 — UNIT 4 · MY FIVE SENSES
   Pupil's Book pp. 12–14 · Workbook pp. 12–14
   Built from the supplied pages: the printed tasks are recreated as
   answerable lesson blocks, listening scripts are printed in full, and only
   cropped task illustrations are used (never a scan of a book page).
   ========================================================================= */

export const GRADE_3_LESSON_4: Lesson = {
  id: "g3-l4",
  number: 4,
  title: "Unit 4 · My Five Senses",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "My Five Senses",
          subtitle: "Pupil's Book · Unit 4 opening",
          quotes: [
            { text: "Let's buy some cakes. They smell nice.", author: "Sara" },
            { text: "The cakes taste delicious. I like chocolate cakes.", author: "Adam" },
            { text: "I can see a colourful butterfly. Wow! It looks beautiful.", author: "Adam" },
            { text: "Can you hear the birds? — Yes, I can. But I can't see them.", author: "Sara and Adam" },
            { text: "It's a lovely cat. Can I touch it? — Yes, you can.", author: "Sara and Mum" },
          ],
          sideNotes: [
            "Speaking: talk about what your five senses do every day.",
            "Listening: follow the bakery dialogue, tick the right sense and sing the senses song.",
            "Reading: read the dialogue and answer questions about the cakes, the butterfly and the cat.",
            "Vocabulary: the senses, the parts of the body and the numbers 31 to 50.",
            "Grammar: sense verbs and can; look, smell, taste and feel + adjective.",
            "Pronunciation: the sound oa in coat and goat.",
            "Writing: write about your favourite sense.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read at the bakery",
          intro:
            "Your teacher reads the dialogue aloud; the full script is printed here so you can read along and check every answer at home. Sara and Adam are at the bakery with their mum.",
          paragraphs: [
            "Sara: Let's buy some cakes. They smell nice.",
            "Adam: The cakes taste delicious. I like chocolate cakes.",
            "Adam: I can see a colourful butterfly. Wow! It looks beautiful.",
            "Sara: Can you hear the birds?",
            "Adam: Yes, I can. But I can't see them.",
            "Sara: It's a lovely cat. Can I touch it?",
            "Mum: Yes, you can.",
            "Sara: It's small and soft. I like cats.",
          ],
          keyWords: ["cakes", "smell", "taste", "butterfly", "hear", "soft"],
          tasks: [
            {
              label: "1",
              prompt: "What do the children want to buy?",
              options: ["Some cakes", "Some books", "Some flowers"],
              answer: "Some cakes",
            },
            {
              label: "2",
              prompt: "What can the boy see in the sky?",
              options: ["A bird", "A colourful butterfly", "A kite"],
              answer: "A colourful butterfly",
            },
            {
              label: "3",
              prompt: "Can Sara see the birds?",
              options: ["Yes, she can", "No, she can't", "She can see one bird"],
              answer: "No, she can't",
            },
            {
              label: "4",
              prompt: "What is the cat like?",
              options: ["Big and fast", "Small and soft", "Old and grey"],
              answer: "Small and soft",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "image",
          src: g3L4Dialogue,
          alt: "Four story panels: children buying cakes at a bakery, eating cakes, seeing a colourful butterfly, hearing birds they cannot see, and touching a small soft cat with their mum.",
          caption: "Sara and Adam use their five senses",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer with your senses",
          intro:
            "Ask and answer with a partner about your day. Use I can and the five sense verbs.",
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "What can you see in the classroom?",
              answer: "I can see the board and the desks.",
              answerLabel: "Model",
            },
            {
              label: "2",
              prompt: "What can you hear in the street?",
              answer: "I can hear the cars and the birds.",
              answerLabel: "Model",
            },
            {
              label: "3",
              prompt: "What can you smell in the kitchen?",
              answer: "I can smell the food.",
              answerLabel: "Model",
            },
            {
              label: "4",
              prompt: "What can you taste at lunch?",
              answer: "I can taste the rice and the chicken.",
              answerLabel: "Model",
            },
            {
              label: "5",
              prompt: "What can you touch at home?",
              answer: "I can touch my soft cat.",
              answerLabel: "Model",
            },
          ],
          note: "Answer with full sentences: I can + the sense verb + the thing.",
        },
        {
          kind: "image",
          src: g3L4Senses,
          alt: "A girl pointing to her eye, ear, nose, mouth and hand with the five sense verbs beside each part of the body.",
          caption: "Five senses, five parts of the body",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: the five senses",
          intro:
            "We use five verbs for the five senses, and every sense works with a part of the body. Look at the picture and read the table.",
          columns: [
            {
              heading: "SEE",
              formula: "with my eyes",
              examples: [{ en: "I can see a butterfly.", ar: "أستطيع أن أرى فراشة." }],
            },
            {
              heading: "HEAR",
              formula: "with my ears",
              examples: [{ en: "I can hear the birds.", ar: "أستطيع سماع العصافير." }],
            },
            {
              heading: "SMELL",
              formula: "with my nose",
              examples: [{ en: "I can smell the cakes.", ar: "أستطيع شمّ رائحة الكعكات." }],
            },
            {
              heading: "TASTE",
              formula: "with my mouth",
              examples: [{ en: "I can taste the chocolate.", ar: "أستطيع تذوق الشوكولاتة." }],
            },
            {
              heading: "TOUCH",
              formula: "with my hands",
              examples: [{ en: "I can touch the soft cat.", ar: "أستطيع لمس القطة الناعمة." }],
            },
          ],
          note: "Remember: see + eyes, hear + ears, smell + nose, taste + mouth, touch + hands.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick the sense",
          intro:
            "Look at the picture of the tree, the cat, the apple, the flowers and the telephone, then listen and choose the right sense for each thing. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: This is a tall tree. I can see it in the garden. — Number two: The cat is small and soft. I can touch it with my hand. — Number three: This apple is red and sweet. I can taste it with my mouth. — Number four: The flowers are beautiful. They smell nice. — Number five: Listen! The telephone is ringing. I can hear it.”",
          image: {
            src: g3L4Tick,
            alt: "A tall tree, a small cat, a red apple, flowers in a vase and a telephone, each beside the five sense words.",
            caption: "Which sense helps with each thing?",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "The tree:",
              options: ["see", "hear", "taste"],
              answer: "see",
            },
            {
              label: "2",
              prompt: "The cat:",
              options: ["touch", "smell", "hear"],
              answer: "touch",
            },
            {
              label: "3",
              prompt: "The apple:",
              options: ["see", "taste", "touch"],
              answer: "taste",
            },
            {
              label: "4",
              prompt: "The flowers:",
              options: ["smell", "taste", "hear"],
              answer: "smell",
            },
            {
              label: "5",
              prompt: "The telephone:",
              options: ["hear", "see", "touch"],
              answer: "hear",
            },
          ],
          note: "We see the tree, touch the cat, taste the apple, smell the flowers and hear the telephone.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Sing: I have two eyes",
          intro:
            "Sing the song with your class and answer the questions. Script: “I have two eyes, so I can see. / And a nose to smell. / I have ten fingers, that can touch. / They do it very well! / I have two ears, so I can hear. / The birds up in the trees.”",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "How many eyes have I got?",
              options: ["Two", "Ten", "One"],
              answer: "Two",
            },
            {
              label: "2",
              prompt: "What can my nose do?",
              options: ["It can smell", "It can hear", "It can touch"],
              answer: "It can smell",
            },
            {
              label: "3",
              prompt: "What can my fingers do?",
              options: ["They can touch", "They can see", "They can hear"],
              answer: "They can touch",
            },
            {
              label: "4",
              prompt: "Where are the birds?",
              options: ["Up in the trees", "On the ground", "In the house"],
              answer: "Up in the trees",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Repeat: ten, twenty, thirty, forty, fifty",
          intro:
            "Listen to the numbers and repeat, then write each number in words. Script: “Ten, twenty, thirty, forty, fifty.”",
          variant: "fill",
          items: [
            { label: "1", prompt: "10", answer: "ten" },
            { label: "2", prompt: "20", answer: "twenty" },
            { label: "3", prompt: "30", answer: "thirty" },
            { label: "4", prompt: "40", answer: "forty" },
            { label: "5", prompt: "50", answer: "fifty" },
          ],
          note: "Watch the spellings: forty has ou, and fifty has an f like five.",
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound oa",
          intro: "Listen, repeat and notice the long o sound in the middle of each word.",
          groups: [
            { label: "oa", hint: "a long o sound, like in coat", words: ["coat", "goat"] },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · My favourite sense",
          intro:
            "Choose one of your five senses and write about it in six to eight sentences. Say what you can see, hear, smell, taste or touch every day. Use the frame to plan, then write in your own words.",
          bank: ["My favourite sense is …", "I can see / hear / smell / taste / touch …", "In the morning, I …", "After school, I …", "I love my … because …"],
          modelTitle: "Plan first",
          model: ["My sense: … · What it does: …", "Three things I sense every day: … · Why I love it: …"],
          models: [
            {
              title: "Model Answer 1 · Sight, my favourite sense",
              content: [
                "My favourite sense is sight because I can see many beautiful things every day. In the morning, I see the sun and the blue sky from my window. I see my colourful school bag on the chair and my books on the desk. On the way to school, I see the trees, the flowers and the cars in the street. In the classroom, I see my friends and my teacher at the board. After school, I play in the park and I see the birds up in the trees. At night, I see the moon and the stars. My eyes help me read and write every day. I love my eyes because they show me the wonderful world around me. That is why sight is my favourite sense.",
              ],
            },
            {
              title: "Model Answer 2 · Hearing, my favourite sense",
              content: [
                "My favourite sense is hearing because I can hear many lovely sounds every day. In the morning, I hear the birds singing in the trees. I hear my mother calling me for breakfast, and I hear my little brother laughing at the table. On the way to school, I hear the cars and the bicycle bells in the street. In the classroom, I hear my teacher and my friends speaking English. After school, I hear the telephone and I hear my grandfather telling stories. At night, I hear the wind outside my window. My ears help me learn and talk to people. I love my ears because they bring me happy sounds. That is why hearing is my favourite sense.",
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
          title: "Reading · Look and write the words",
          intro:
            "Look at the picture of the parts of the body, then complete each word. The picture shows a nose, an eye, an ear, a mouth and a hand.",
          image: {
            src: g3L4W1Parts,
            alt: "Line-art sheet with a nose, an eye, an ear, a mouth and a hand, and small pictures of a cupcake, flowers and the moon.",
            caption: "Parts of the body for the five senses",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "I smell with this: n _ _ e", answer: "nose" },
            { label: "2", prompt: "I see with this: e _ e", answer: "eye" },
            { label: "3", prompt: "I hear with this: e _ r", answer: "ear" },
            { label: "4", prompt: "I taste with this: m _ _ th", answer: "mouth" },
            { label: "5", prompt: "I touch with this: h _ _ d", answer: "hand" },
          ],
          note: "Every part works with one sense: nose smells, eye sees, ear hears, mouth tastes and hand touches.",
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · Fill in the spaces",
          intro:
            "Use the word bank to complete the sentences. Each word is used once.",
          bank: ["see", "smell", "hear", "taste", "touch"],
          items: [
            { label: "1", prompt: "I can …… with my ears.", answer: "hear" },
            { label: "2", prompt: "I can …… with my eyes.", answer: "see" },
            { label: "3", prompt: "I can …… with my hands.", answer: "touch" },
            { label: "4", prompt: "I can …… with my mouth.", answer: "taste" },
            { label: "5", prompt: "I can …… with my nose.", answer: "smell" },
          ],
          note: "The body words help you: ears hear, eyes see, hands touch, mouth tastes and nose smells.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read and circle the right word",
          intro: "Read each sentence and circle the right word in the brackets.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "The cakes (touch / taste) delicious.",
              options: ["touch", "taste"],
              answer: "taste",
            },
            {
              label: "2",
              prompt: "The flowers (smell / hear) beautiful.",
              options: ["smell", "hear"],
              answer: "smell",
            },
            {
              label: "3",
              prompt: "I can't (touch / see) the sky with my hand.",
              options: ["touch", "see"],
              answer: "touch",
            },
            {
              label: "4",
              prompt: "I can (see / taste) the moon at night.",
              options: ["see", "taste"],
              answer: "see",
            },
          ],
          note: "Delicious food tastes good; flowers smell nice; the sky is too high to touch; we see the moon at night.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and circle the number you hear",
          intro:
            "Listen to the three rows and circle the number you hear in each one. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Row a: twenty-four. — Row b: thirty-eight. — Row c: forty-five.”",
          variant: "mcq",
          items: [
            {
              label: "a",
              prompt: "Row a",
              options: ["21", "24", "28", "29"],
              answer: "24",
            },
            {
              label: "b",
              prompt: "Row b",
              options: ["32", "35", "38", "39"],
              answer: "38",
            },
            {
              label: "c",
              prompt: "Row c",
              options: ["40", "45", "42", "48"],
              answer: "45",
            },
          ],
          note: "Say the numbers before you listen: twenty-one, twenty-four, twenty-eight, twenty-nine …",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Write the missing numbers",
          intro:
            "The pumpkins stand in a line from thirty-one to fifty. The line reads: thirty-one, thirty-two, …, …, thirty-five, …, thirty-seven, …, …, forty, …, …, forty-three, forty-four, …, forty-six, …, forty-eight, forty-nine, fifty. Write the missing numbers in words.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Number 33", answer: "thirty-three" },
            { label: "2", prompt: "Number 34", answer: "thirty-four" },
            { label: "3", prompt: "Number 36", answer: "thirty-six" },
            { label: "4", prompt: "Number 38", answer: "thirty-eight" },
            { label: "5", prompt: "Number 39", answer: "thirty-nine" },
            { label: "6", prompt: "Number 41", answer: "forty-one" },
            { label: "7", prompt: "Number 42", answer: "forty-two" },
            { label: "8", prompt: "Number 45", answer: "forty-five" },
            { label: "9", prompt: "Number 47", answer: "forty-seven" },
          ],
          note: "The tens are thirty, forty and fifty; the numbers after them are thirty-one, thirty-two and so on.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look and write",
          intro:
            "Look at the two things in each line and write a full sentence with the right sense verb.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "The eye and the car:",
              answer: "I can see a car.",
            },
            {
              label: "2",
              prompt: "The nose and the rose:",
              answer: "I can smell a rose.",
            },
            {
              label: "3",
              prompt: "The mouth and the orange:",
              answer: "I can taste an orange.",
            },
            {
              label: "4",
              prompt: "The hand and the rabbit:",
              answer: "I can touch a rabbit.",
            },
          ],
          note: "The example on the page is: I can see a car. Copy the pattern for the other three lines.",
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "hear", ar: "يَسْمَع" },
        { en: "taste", ar: "يَتَذَوَّق" },
        { en: "see", ar: "يَرَى" },
        { en: "smell", ar: "يَشُمّ" },
        { en: "touch", ar: "يَلْمِس" },
        { en: "eye", ar: "عَيْن" },
        { en: "ear", ar: "أُذُن" },
        { en: "nose", ar: "أَنْف" },
        { en: "mouth", ar: "فَم" },
        { en: "hand", ar: "يَد" },
        { en: "tongue", ar: "لِسَان" },
        { en: "cake", ar: "كَعْكَة" },
        { en: "chocolate", ar: "شوكولاتة" },
        { en: "butterfly", ar: "فَراشة" },
        { en: "bird", ar: "طائر" },
        { en: "cat", ar: "قِطَّة" },
        { en: "soft", ar: "ناعِم" },
        { en: "delicious", ar: "لَذيذ" },
        { en: "colourful", ar: "مُلَوَّن" },
        { en: "beautiful", ar: "جَميل" },
        { en: "lovely", ar: "رائِع" },
        { en: "coat", ar: "مِعْطَف" },
        { en: "goat", ar: "ماعِز" },
        { en: "ten", ar: "عَشَرة" },
        { en: "thirty-one", ar: "واحِد وَثالِثون" },
        { en: "thirty-two", ar: "اثْنان وَثالِثون" },
        { en: "thirty-three", ar: "ثالِثة وَثالِثون" },
        { en: "thirty-four", ar: "أَرْبَعة وَثالِثون" },
        { en: "thirty-five", ar: "خَمْسة وَثالِثون" },
        { en: "thirty-six", ar: "سِتّة وَثالِثون" },
        { en: "thirty-seven", ar: "سَبْعة وَثالِثون" },
        { en: "thirty-eight", ar: "ثَمانِية وَثالِثون" },
        { en: "thirty-nine", ar: "تِسْعة وَثالِثون" },
        { en: "forty", ar: "أَرْبَعون" },
        { en: "forty-one", ar: "واحِد وَأَرْبَعون" },
        { en: "forty-two", ar: "اثْنان وَأَرْبَعون" },
        { en: "forty-three", ar: "ثالِثة وَأَرْبَعون" },
        { en: "forty-four", ar: "أَرْبَعة وَأَرْبَعون" },
        { en: "forty-five", ar: "خَمْسة وَأَرْبَعون" },
        { en: "forty-six", ar: "سِتّة وَأَرْبَعون" },
        { en: "forty-seven", ar: "سَبْعة وَأَرْبَعون" },
        { en: "forty-eight", ar: "ثَمانِية وَأَرْبَعون" },
        { en: "forty-nine", ar: "تِسْعة وَأَرْبَعون" },
        { en: "fifty", ar: "خَمْسون" },
      ],
      grammar: [
        {
          title: "The five senses: see, hear, smell, taste, touch",
          explanation:
            "We use five verbs for the five senses: see, hear, smell, taste and touch. Every sense works with a part of the body: we see with our eyes, hear with our ears, smell with our nose, taste with our mouth and touch with our hands. These are action verbs, so after can and can't we use the base form: I can see, I can't hear. When you answer a question about the senses, repeat the right verb and the right part of the body.",
          examples: [
            { en: "I can see a colourful butterfly.", ar: "أستطيع أن أرى فراشة ملوّنة." },
            { en: "Can you hear the birds?", ar: "هل تستطيع سماع العصافير؟" },
            { en: "I can taste the cake with my mouth.", ar: "أستطيع تذوق الكعكة بفمي." },
          ],
        },
        {
          title: "Sense verbs + adjective: it looks beautiful",
          explanation:
            "The verbs look, smell, taste and feel can describe how something is. After these sense verbs we use an adjective, not a noun: the cakes taste delicious, the flowers smell nice and the cat feels soft. We do not use a or an before the adjective: say it looks beautiful, not it looks a beautiful. The verb agrees with the thing we describe: the cakes taste, the cake tastes. This pattern is different from be + adjective: the cat is small and soft.",
          examples: [
            { en: "The cakes taste delicious.", ar: "الكعكات طعمها لذيذ." },
            { en: "It looks beautiful.", ar: "تبدو جميلة." },
            { en: "The cat is small and soft.", ar: "القطة صغيرة وناعمة." },
          ],
        },
        {
          title: "can and can't with the senses",
          explanation:
            "We use can and can't to talk about what the senses do. After can and can't we always use the base form of the verb: I can see, I can't see them, not I can't to see. To ask about a sense, put can before the subject: Can I touch it? — Yes, you can. The short answers are Yes, I can. and No, I can't. For what someone does every day, use the simple verb without can: I see the butterfly every morning.",
          examples: [
            { en: "I can see a butterfly, but I can't see the birds.", ar: "أستطيع أن أرى فراشة، لكنني لا أستطيع رؤية العصافير." },
            { en: "Can I touch the cat? — Yes, you can.", ar: "هل يمكنني لمس القطة؟ — نعم، يمكنك." },
            { en: "I can smell the flowers in the garden.", ar: "أستطيع شمّ رائحة الأزهار في الحديقة." },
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
          title: "Lesson Test · Unit 4 · My Five Senses",
          intro:
            "Ten questions on the senses, the parts of the body, sense verbs and can. Choose one answer for each question.",
          questions: [
            {
              prompt: "I can see with my … .",
              options: ["ears", "eyes", "hands"],
              answer: "eyes",
              explanation: "We see with our eyes and hear with our ears.",
            },
            {
              prompt: "The cakes … delicious.",
              options: ["look", "taste", "hear"],
              answer: "taste",
              explanation: "Cakes are food, so they taste delicious.",
            },
            {
              prompt: "… you hear the birds in the trees?",
              options: ["Do", "Are", "Can"],
              answer: "Can",
              explanation: "We ask about the senses with can: Can you hear…?",
            },
            {
              prompt: "I can smell the flowers with my … .",
              options: ["nose", "mouth", "tongue"],
              answer: "nose",
              explanation: "The nose helps us smell the flowers.",
            },
            {
              prompt: "The cat is small and … .",
              options: ["soft", "delicious", "hungry"],
              answer: "soft",
              explanation: "Soft means easy to press: the cat is small and soft.",
            },
            {
              prompt: "The butterfly … beautiful.",
              options: ["looks", "smells", "tastes"],
              answer: "looks",
              explanation: "We look at the butterfly: it looks beautiful.",
            },
            {
              prompt: "I can touch the rabbit with my … .",
              options: ["hands", "eyes", "ears"],
              answer: "hands",
              explanation: "We touch things with our hands.",
            },
            {
              prompt: "… I touch the cat? — Yes, you can.",
              options: ["Do", "Can", "Am"],
              answer: "Can",
              explanation: "To ask about a sense we put can first: Can I touch…?",
            },
            {
              prompt: "The flowers … nice in the garden.",
              options: ["smell", "hear", "touch"],
              answer: "smell",
              explanation: "Flowers have a nice smell: they smell nice.",
            },
            {
              prompt: "How many senses have we got?",
              options: ["Two", "Five", "Ten"],
              answer: "Five",
              explanation: "We have got five senses: see, hear, smell, taste and touch.",
            },
          ],
        },
      ],
    },
  ],
};
