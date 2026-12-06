import type { Lesson } from "./curriculum";
import g3L5School from "../assets/g3/g3-l5-p1-school.jpg";
import g3L5Scenes from "../assets/g3/g3-l5-p2-scenes.jpg";
import g3L5Pictures from "../assets/g3/g3-l5-w1-pictures.jpg";
import g3L5Pairs from "../assets/g3/g3-l5-w2-pairs.jpg";
import subjectIcons from "../assets/g3/g3-l2-w1-subject-icons.jpg";

/* =========================================================================
   GRADE 3 · LESSON 5 — UNIT 5 · REVISION 1
   Pupil's Book pp. 15–17 · Workbook pp. 15–17
   A revision of Units 1 to 4: family, school subjects and places, the
   numbers 21 to 50, the five senses and the sounds oo, ou, ea and oa.
   ========================================================================= */

export const GRADE_3_LESSON_5: Lesson = {
  id: "g3-l5",
  number: 5,
  title: "Unit 5 · Revision 1",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Revision 1",
          subtitle: "Pupil's Book · Revision opening",
          quotes: [
            { text: "Revision is how good learning becomes strong learning.", author: "Platform motto" },
            { text: "When we look back at our work, we see how far we have come.", author: "Platform motto" },
            { text: "A good review today makes tomorrow's lesson easy.", author: "Platform motto" },
            { text: "Practice makes perfect, and revision is practice with a plan.", author: "Platform motto" },
          ],
          sideNotes: [
            "Speaking: talk about the school picture and the places at school.",
            "Listening: complete Sally's table and tick the right word for each sound.",
            "Reading: read the school picture and the five picture sentences.",
            "Vocabulary: family words, school words, flower, swim, sing, read and chick.",
            "Grammar: revision of have got, there is / there are and prepositions of place.",
            "Writing: project — make your own five-senses flower and write about it.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look at the picture, read then tick or cross",
          intro:
            "Look at the picture of the school and read the five sentences. Tick the sentences that are true and cross the sentences that are false.",
          image: {
            src: g3L5School,
            alt: "A school building with upstairs and downstairs floors, a library on the right of a laboratory, pupils playing basketball in the playground and a teacher outside.",
            caption: "The school picture · upstairs, downstairs and the playground",
          },
          variant: "tf",
          items: [
            {
              label: "1",
              prompt: "The classrooms are downstairs.",
              options: ["True ✓", "False ✗"],
              answer: "False ✗",
            },
            {
              label: "2",
              prompt: "The pupils are playing basketball.",
              options: ["True ✓", "False ✗"],
              answer: "True ✓",
            },
            {
              label: "3",
              prompt: "The teacher is in the classroom.",
              options: ["True ✓", "False ✗"],
              answer: "False ✗",
            },
            {
              label: "4",
              prompt: "The library is on the right of the laboratory.",
              options: ["True ✓", "False ✗"],
              answer: "True ✓",
            },
            {
              label: "5",
              prompt: "The laboratory is upstairs.",
              options: ["True ✓", "False ✗"],
              answer: "False ✗",
            },
          ],
          note: "Look carefully at the building: the classrooms are upstairs, and the laboratory is downstairs on the left of the library.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen then complete the table",
          intro:
            "Sally talks about herself. Listen and complete the table, then write your own answers in the last column. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Hello! My name is Sally. I've got two brothers and one sister. My favourite subject is Science. My favourite place at school is the library.”",
          variant: "fill",
          items: [
            { label: "1", prompt: "Sally's brothers:", answer: "two" },
            { label: "2", prompt: "Sally's sisters:", answer: "one" },
            { label: "3", prompt: "Her favourite subject:", answer: "Science" },
            { label: "4", prompt: "Her favourite place at school:", answer: "the library" },
            {
              label: "5",
              prompt: "Your own favourite subject:",
              answer: "My favourite subject is English.",
              answerLabel: "Personal answer",
            },
          ],
          note: "The table on the page has two columns: Sally and My name is… Write Sally's answers from the script and your own answers beside them.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick the right word",
          intro:
            "Listen to the four sounds and tick the word with the sound in each row. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: oo — door, zoo. — Number two: ou — basketball, mouse. — Number three: ea — meat, bed. — Number four: oa — coat, foot.”",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "The sound oo (door / zoo)",
              options: ["door", "zoo"],
              answer: "zoo",
            },
            {
              label: "2",
              prompt: "The sound ou (basketball / mouse)",
              options: ["basketball", "mouse"],
              answer: "mouse",
            },
            {
              label: "3",
              prompt: "The sound ea (meat / bed)",
              options: ["meat", "bed"],
              answer: "meat",
            },
            {
              label: "4",
              prompt: "The sound oa (coat / foot)",
              options: ["coat", "foot"],
              answer: "coat",
            },
          ],
          note: "oo in zoo is the long sound of Unit 1, ou in mouse is the sound of Unit 2, ea in meat and oa in coat are the sounds of Units 3 and 4.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read, match then circle",
          intro:
            "Look at the three pictures: the laboratory at the top, the playground in the middle and the library at the bottom. Read the sentences, match them with the pictures and circle the right word in the brackets.",
          image: {
            src: g3L5Scenes,
            alt: "Three small scenes: a school laboratory with flasks and a microscope, children playing basketball in the playground, and a school library with tall bookshelves.",
            caption: "The laboratory, the playground and the library",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "That is the playground. I (play / swim) with my friends here.",
              options: ["play", "swim"],
              answer: "play",
            },
            {
              label: "2",
              prompt: "This is the laboratory. We have (Sports / Science) here.",
              options: ["Sports", "Science"],
              answer: "Science",
            },
            {
              label: "3",
              prompt: "This is the library. We (read / sing) here.",
              options: ["read", "sing"],
              answer: "read",
            },
          ],
          note: "Match the picture to the place first: top picture — laboratory, middle picture — playground, bottom picture — library.",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: revision of Units 1 to 4",
          intro:
            "Read the table and remember the four grammar points of this term before the Lesson Test.",
          columns: [
            {
              heading: "HAVE GOT",
              formula: "I / you / we / they + have got",
              examples: [{ en: "I've got two brothers.", ar: "لديّ أخوان." }],
            },
            {
              heading: "THERE IS / THERE ARE",
              formula: "There is + one thing · There are + many things",
              examples: [{ en: "There are twenty flowers in the picture.", ar: "توجد عشرون زهرة في الصورة." }],
            },
            {
              heading: "PREPOSITIONS",
              formula: "in · on the right of · between · upstairs",
              examples: [{ en: "The library is on the right of the laboratory.", ar: "المكتبة على يمين المختبر." }],
            },
            {
              heading: "THE SENSES + CAN",
              formula: "can + see / hear / smell / taste / touch",
              examples: [{ en: "I can see the moon at night.", ar: "أستطيع أن أرى القمر في الليل." }],
            },
          ],
          note: "Use these four patterns in the revision tasks and in your five-senses flower project.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Talk about your school",
          intro:
            "Ask and answer with a partner about our school. Use the school picture and the revision table above.",
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "What is your favourite subject?",
              answer: "My favourite subject is Science.",
              answerLabel: "Model",
            },
            {
              label: "2",
              prompt: "What is your favourite place at school?",
              answer: "My favourite place at school is the library.",
              answerLabel: "Model",
            },
            {
              label: "3",
              prompt: "Where do the pupils play basketball?",
              answer: "They play basketball in the playground.",
              answerLabel: "Model",
            },
            {
              label: "4",
              prompt: "Where is the laboratory?",
              answer: "It is downstairs, on the left of the library.",
              answerLabel: "Model",
            },
            {
              label: "5",
              prompt: "How many brothers and sisters have you got?",
              answer: "I've got one brother and two sisters.",
              answerLabel: "Model",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Project: my five-senses flower",
          intro:
            "Choose one of the five senses and make your own flower for it. Put five things on the five petals and write about your flower. Use the frame to plan, then write in your own words.",
          bank: ["My … flower has five petals.", "On the first petal, I wrote …", "In the middle of my flower, I drew …", "I coloured my flower in …", "My class liked …"],
          modelTitle: "Plan first",
          model: ["My sense: … · My five petals: …", "The middle of my flower: … · The colours: …"],
          models: [
            {
              title: "Model Answer 1 · My taste flower",
              content: [
                "I chose the sense of taste for my flower, and I made five beautiful petals for it. On the first petal I wrote chocolate cake because it tastes delicious. On the second petal I wrote oranges because they taste sweet and fresh. On the third petal I wrote ice cream because it tastes cold and lovely in summer. On the fourth petal I wrote rice and chicken because it tastes hot and nice at lunch. On the fifth petal I wrote my mother's cake because it tastes the best of all. In the middle of my flower I drew a mouth and a tongue. I coloured my flower in yellow, red and green. My class liked my taste flower very much. It shows all my favourite foods and their delicious tastes.",
              ],
            },
            {
              title: "Model Answer 2 · My hearing flower",
              content: [
                "I chose the sense of hearing for my flower, and I made five long petals for it. On the first petal I wrote the birds because they sing in the trees every morning. On the second petal I wrote my mother because I hear her kind voice at home. On the third petal I wrote my teacher because I hear her in the classroom. On the fourth petal I wrote the telephone because I hear it when my aunt calls us. On the fifth petal I wrote my grandfather because I hear his stories in the evening. In the middle of my flower I drew two big ears. I coloured my flower in blue and purple. My friends liked my hearing flower, and now we all talk about our favourite sounds.",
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
          kind: "image",
          src: g3L5Pictures,
          alt: "Five line-art pictures: a bouquet of flowers, children playing basketball, three children standing together, an open science book and a family sitting on a sofa.",
          caption: "Look at the five pictures",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match the pictures",
          intro:
            "Match each sentence with the right picture. Every picture is used once. The letters a to e belong to the five pictures on the page.",
          rightPool: [
            "a. Picture 1 · a bouquet of beautiful flowers",
            "b. Picture 2 · children playing basketball",
            "c. Picture 3 · a girl with two boys",
            "d. Picture 4 · an open science book",
            "e. Picture 5 · a family sitting on a sofa in a flat",
          ],
          pairs: [
            { left: "1. There are twenty flowers.", answer: "a. Picture 1 · a bouquet of beautiful flowers" },
            { left: "2. The pupils are playing basketball.", answer: "b. Picture 2 · children playing basketball" },
            { left: "3. She's got two brothers.", answer: "c. Picture 3 · a girl with two boys" },
            { left: "4. Science is my favourite subject.", answer: "d. Picture 4 · an open science book" },
            { left: "5. My parents live in a flat.", answer: "e. Picture 5 · a family sitting on a sofa in a flat" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Odd one out",
          intro: "Read the four words in each line and choose the word that is different.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Science, Maths, gym, English",
              options: ["Science", "Maths", "gym", "English"],
              answer: "gym",
            },
            {
              label: "2",
              prompt: "twenty-three, Arabic, thirty, twenty-nine",
              options: ["twenty-three", "Arabic", "thirty", "twenty-nine"],
              answer: "Arabic",
            },
            {
              label: "3",
              prompt: "eye, nose, ear, cake",
              options: ["eye", "nose", "ear", "cake"],
              answer: "cake",
            },
            {
              label: "4",
              prompt: "computer, classroom, library, laboratory",
              options: ["computer", "classroom", "library", "laboratory"],
              answer: "computer",
            },
          ],
          note: "Line 1: gym is a place, not a subject. Line 2: Arabic is a subject, not a number. Line 3: cake is food, not a part of the body. Line 4: a computer is a thing, not a place.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick",
          intro:
            "Listen to the four sentences and tick the right picture in each row. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: Our school has got a big tree in the playground. Tick the first picture. — Number two: He is smelling a flower. Tick the first picture. — Number three: She is writing in her copybook. Tick the second picture. — Number four: I live in a house near the park. Tick the first picture.”",
          image: {
            src: g3L5Pairs,
            alt: "Four rows of picture pairs: a school with a tree and a school with a bus; a boy smelling a flower and a boy licking an ice cream; a boy reading and a girl writing; a house near a park and a house near a shop.",
            caption: "Four rows of pictures · tick the one you hear",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Row 1: the school with the … .",
              options: ["tree", "bus"],
              answer: "tree",
            },
            {
              label: "2",
              prompt: "Row 2: the boy is … .",
              options: ["smelling a flower", "tasting an ice cream"],
              answer: "smelling a flower",
            },
            {
              label: "3",
              prompt: "Row 3: the … is … .",
              options: ["boy is reading a book", "girl is writing in her copybook"],
              answer: "girl is writing in her copybook",
            },
            {
              label: "4",
              prompt: "Row 4: the house near the … .",
              options: ["park", "shop"],
              answer: "park",
            },
          ],
          note: "Listen for one word in each sentence: tree, smelling, writing and park.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Complete and say",
          intro:
            "Join the numbers from 1 to 50 on the page, then say what the picture is.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "Join the numbers 1 to 50. What is the picture?",
              answer: "It is a chick.",
            },
            {
              label: "2",
              prompt: "What do we call a baby hen in English?",
              answer: "a chick",
            },
          ],
          note: "Start at 1 and join the lines to 50. The small bird in the picture is a chick.",
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Write about your week",
          intro:
            "Look at the picture of the school subjects and complete the sentences about your week. The icons show a flask for Science, music notes for Music, a book for English, maths symbols for Maths and a palette for Art.",
          image: {
            src: subjectIcons,
            alt: "School subject icons: a flask for Science, music notes for Music, an open book for English, maths symbols for Maths and a palette for Art.",
            caption: "The school subjects of the week",
          },
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "I've got …… and …… on Sunday. (the flask and the music notes)",
              answer: "Science and Music",
            },
            {
              label: "2",
              prompt: "We've got …… and …… on Monday. (the English book and the maths symbols)",
              answer: "English and Maths",
            },
            {
              label: "3",
              prompt: "My favourite subject is …… . (the palette)",
              answer: "Art",
            },
            {
              label: "4",
              prompt: "I've got …… and …… today.",
              answer: "I've got Science and English today.",
              answerLabel: "Personal answer",
            },
          ],
          note: "Use have got with I and we: I've got Science and Music on Sunday.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look, match then write",
          intro:
            "Match the picture with the sound and the word, then write the word in the spaces.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "The broom: the sound oo — b r …… m",
              answer: "oo — broom",
            },
            {
              label: "2",
              prompt: "The house: the sound ou — h …… se",
              answer: "ou — house",
            },
            {
              label: "3",
              prompt: "The goat: the sound oa — g …… t",
              answer: "oa — goat",
            },
            {
              label: "4",
              prompt: "The boy is eating: the sound ea — …… t",
              answer: "ea — eat",
            },
          ],
          note: "Write the sound first, then the word: oo — broom, ou — house, oa — goat, ea — eat.",
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "flower", ar: "زَهْرة" },
        { en: "swim", ar: "يَسْبَح" },
        { en: "sing", ar: "يُغَنّي" },
        { en: "read", ar: "يَقْرَأ" },
        { en: "chick", ar: "كَتْكوت" },
        { en: "basketball", ar: "كَرَة السَّلّة" },
        { en: "playground", ar: "مَلْعَب" },
        { en: "laboratory", ar: "مُخْتَبَر" },
        { en: "library", ar: "مَكْتَبة" },
        { en: "Science", ar: "العُلوم" },
        { en: "Sports", ar: "الرِّياضة" },
        { en: "brother", ar: "أَخ" },
        { en: "parents", ar: "الوالِدان" },
        { en: "flat", ar: "شَقَّة" },
        { en: "computer", ar: "حاسوب" },
      ],
      grammar: [
        {
          title: "Revision: have got and there is / there are",
          explanation:
            "Use have got and has got for what people own or carry: I've got two brothers, Sally's got one sister. Use there is for one thing and there are for more than one thing in a place: There is a laboratory in our school. There are twenty flowers in the picture. In negatives we say there isn't and there aren't. Do not mix the two patterns: say I've got a computer, but There is a computer in my room.",
          examples: [
            { en: "Sally has got two brothers and one sister.", ar: "لدى سالي أخوان وأخت واحدة." },
            { en: "There is a library on the right of the laboratory.", ar: "توجد مكتبة على يمين المختبر." },
            { en: "There are twenty flowers in the picture.", ar: "توجد عشرون زهرة في الصورة." },
          ],
        },
        {
          title: "Revision: prepositions of place",
          explanation:
            "Use in for inside something: in the classroom, in a flat. Use on for on top of something: on the right, on the left. To compare two places, say on the right of and on the left of: the library is on the right of the laboratory. Use between for in the middle of two things: the gym is between the library and the playground. Use upstairs for the top floor and downstairs for the ground floor: the classrooms are upstairs; the laboratory is downstairs.",
          examples: [
            { en: "The library is on the right of the laboratory.", ar: "المكتبة على يمين المختبر." },
            { en: "The pupils are playing basketball in the playground.", ar: "يتعلّم التلاميذ كرة السلة في الملعب." },
            { en: "The classrooms are upstairs and the laboratory is downstairs.", ar: "الفصول في الأعلى والمختبر في الأسفل." },
          ],
        },
        {
          title: "Revision: the five senses and can",
          explanation:
            "Remember the five senses from Unit 4: we see with our eyes, hear with our ears, smell with our nose, taste with our mouth and touch with our hands. Use can and can't before the base verb to say what the senses do: I can see the moon. Can you hear the birds? After sense verbs look, smell, taste and feel we use an adjective: the flowers smell nice. Use this revision to talk about the pictures in this lesson.",
          examples: [
            { en: "I can see the moon at night.", ar: "أستطيع أن أرى القمر في الليل." },
            { en: "Can you hear the birds? — Yes, I can.", ar: "هل تستطيع سماع العصافير؟ — نعم، أستطيع." },
            { en: "The flowers smell nice.", ar: "الأزهار رائحتها لطيفة." },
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
          title: "Lesson Test · Unit 5 · Revision 1",
          intro:
            "Ten revision questions on the family, school places, the numbers, the senses and the sounds. Choose one answer for each question.",
          questions: [
            {
              prompt: "Sally has got two … and one sister.",
              options: ["brothers", "brother", "sisters"],
              answer: "brothers",
              explanation: "With two, the word is plural: two brothers.",
            },
            {
              prompt: "My favourite … is Science.",
              options: ["place", "subject", "book"],
              answer: "subject",
              explanation: "Science is a school subject.",
            },
            {
              prompt: "The library is … the right of the laboratory.",
              options: ["on", "in", "under"],
              answer: "on",
              explanation: "We say on the right of and on the left of.",
            },
            {
              prompt: "… you see the butterfly?",
              options: ["Can", "Do", "Are"],
              answer: "Can",
              explanation: "We ask about the senses with can: Can you see…?",
            },
            {
              prompt: "Which sound do you hear in the word mouse?",
              options: ["oo", "ou", "oa"],
              answer: "ou",
              explanation: "Mouse has the ou sound, like in house and basketball.",
            },
            {
              prompt: "We … basketball in the playground.",
              options: ["play", "playing", "plays"],
              answer: "play",
              explanation: "With we, use the base verb: we play.",
            },
            {
              prompt: "The flowers … nice in the garden.",
              options: ["smell", "smells", "smelling"],
              answer: "smell",
              explanation: "Flowers is plural, so the verb is smell.",
            },
            {
              prompt: "My parents live … a flat.",
              options: ["in", "on", "under"],
              answer: "in",
              explanation: "We live in a flat or in a house.",
            },
            {
              prompt: "What is a baby hen in English?",
              options: ["a chick", "a kitten", "a puppy"],
              answer: "a chick",
              explanation: "A baby hen is a chick, like in the dot-to-dot picture.",
            },
            {
              prompt: "Which number is written forty-five?",
              options: ["35", "45", "54"],
              answer: "45",
              explanation: "Forty-five is 45: forty is 40, then five more.",
            },
          ],
        },
      ],
    },
  ],
};
