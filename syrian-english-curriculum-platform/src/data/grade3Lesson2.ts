import type { Lesson } from "./curriculum";
import dialogue from "../assets/g3/g3-l2-p1-dialogue.jpg";
import learnTags from "../assets/g3/g3-l2-p2-learn-tags.jpg";
import timetable from "../assets/g3/g3-l2-p3-timetable.jpg";
import balloons from "../assets/g3/g3-l2-p4-balloons.jpg";
import subjectIcons from "../assets/g3/g3-l2-w1-subject-icons.jpg";
import apples from "../assets/g3/g3-l2-w2-apples.jpg";

/* =========================================================================
   GRADE 3 · LESSON 2 — UNIT 2 · SCHOOL SUBJECTS
   Pupil's Book pp. 6–8 · Workbook pp. 6–8
   Built from the supplied pages: the printed tasks are recreated as answerable
   lesson blocks, listening scripts are printed in full, and only cropped task
   illustrations are used (never a scan of a book page).
   ========================================================================= */

export const GRADE_3_LESSON_2: Lesson = {
  id: "g3-l2",
  number: 2,
  title: "Unit 2 · School Subjects",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "School Subjects",
          subtitle: "Pupil's Book · Unit 2 opening",
          quotes: [
            { text: "Every subject teaches us to see the world in a new way.", author: "Platform motto" },
            { text: "The lesson you love today may be your job tomorrow.", author: "Platform motto" },
            { text: "Art, music, numbers and words — school gives them all.", author: "Platform motto" },
          ],
          sideNotes: [
            "Speaking: ask about today's lessons and name your favourite lesson.",
            "Listening: follow the classroom dialogue and tick the right subject cards.",
            "Reading: read what the pupils say about their lessons this week.",
            "Vocabulary: school subjects, the days of the week and the numbers 21–30.",
            "Grammar: asking about lessons with have got; days with on.",
            "Pronunciation: the sound ou in house and mouse.",
            "Writing: write about your favourite lesson.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read: our lessons today",
          intro:
            "Your teacher reads the dialogue aloud; the full script is printed here so you can read along and check every answer at home. The pictures show the pupils talking about their lessons.",
          paragraphs: [
            "Ali: What lessons have we got today?",
            "Sami: Today we've got Maths and Science.",
            "Nour: What's your favourite lesson?",
            "Rami: My favourite lesson is Sports.",
            "Lina: Have we got Arabic today?",
            "Sara: No, we haven't. We've got Social Studies.",
            "Miss Rana: Hello, pupils! Open your books. We've got English today.",
            "Rami: Tomorrow, I've got Music. I like Music.",
            "Ali: On Tuesday, we've got Art. We need crayons.",
          ],
          keyWords: ["lessons", "Maths", "Science", "favourite", "Social Studies", "crayons"],
          tasks: [
            {
              label: "1",
              prompt: "What lessons have they got today?",
              options: ["Maths and Science", "Art and Music", "English and Arabic"],
              answer: "Maths and Science",
            },
            {
              label: "2",
              prompt: "What is Rami's favourite lesson?",
              options: ["Sports", "Music", "Science"],
              answer: "Sports",
            },
            {
              label: "3",
              prompt: "Have they got Arabic today?",
              options: ["Yes, they have", "No, they haven't", "Only on Tuesday"],
              answer: "No, they haven't",
            },
            {
              label: "4",
              prompt: "What do they need for Art?",
              options: ["Books", "Crayons", "Balls"],
              answer: "Crayons",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "image",
          src: dialogue,
          alt: "Four comic panels: two pupils talking about today's lessons at their desks; a teacher beside a green board telling the class to open their books; a boy thinking happily about Music; a boy holding crayons and a drawing pad.",
          caption: "Talking about the lessons of the week",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: What lessons have we got today?",
          intro:
            "The book's box shows how to ask about the day's lessons and how to name a favourite lesson. Learn the question first, then answer with the lessons of the day.",
          image: {
            src: learnTags,
            alt: "Two hanging lesson tags: a green tag with a bubbling science flask, and a blue tag with mathematics symbols.",
            caption: "What lessons have we got today? · My favourite lesson is Maths.",
          },
          columns: [
            {
              heading: "ASK",
              formula: "What lessons + have + we + got + today?",
              lines: ["Ask with have got when you want to know the lessons of the day."],
              examples: [
                { en: "What lessons have we got today?", ar: "ما الحصص التي لدينا اليوم؟" },
                { en: "Have we got Arabic today?", ar: "هل لدينا العربية اليوم؟" },
              ],
            },
            {
              heading: "ANSWER",
              formula: "Today + we've got + lesson and lesson",
              lines: ["Name the lessons; give a short answer with have or haven't."],
              examples: [
                { en: "Today we've got Maths and Science.", ar: "اليوم لدينا الرياضيات والعلوم." },
                { en: "No, we haven't. We've got Social Studies.", ar: "لا، ليس لدينا. لدينا الدراسات الاجتماعية." },
              ],
            },
            {
              heading: "FAVOURITE",
              formula: "My favourite lesson + is + lesson",
              lines: ["Say which lesson you like best with is."],
              examples: [
                { en: "My favourite lesson is Sports.", ar: "حصتي المفضلة هي الرياضة." },
                { en: "I like Music.", ar: "أحب الموسيقى." },
              ],
            },
          ],
          note: "Remember the short forms: we've got = we have got; we haven't = we have not.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer: the weekly timetable",
          intro:
            "Look at the picture of the boy holding the weekly timetable. The card shows: Monday — Science, Maths, Arabic, English; Tuesday — Arabic, Art, Sports; Wednesday — Music, Art, English, Arabic; Thursday — Art, Maths, Social Studies, Science. Ask and answer with a partner.",
          image: {
            src: timetable,
            alt: "A smiling boy holding up a large weekly timetable card with four day columns filled with small coloured subject blocks.",
            caption: "Monday to Thursday · ask about any day",
          },
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "What lessons have you got on Monday?",
              answer: "On Monday, I've got Science, Maths, Arabic and English.",
            },
            {
              label: "2",
              prompt: "What lessons have you got on Tuesday?",
              answer: "On Tuesday, I've got Arabic, Art and Sports.",
            },
            {
              label: "3",
              prompt: "What lessons have you got on Wednesday?",
              answer: "On Wednesday, I've got Music, Art, English and Arabic.",
            },
            {
              label: "4",
              prompt: "What lessons have you got on Thursday?",
              answer: "On Thursday, I've got Art, Maths, Social Studies and Science.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Repeat the numbers 21 to 30",
          intro:
            "Look at the picture of the balloons — one balloon for each number from 21 to 30. Your teacher reads this new platform script; the script is printed here so you can repeat at home. Script: “Twenty-one, twenty-two, twenty-three, twenty-four, twenty-five, twenty-six, twenty-seven, twenty-eight, twenty-nine, thirty.” Say each number after your teacher.",
          image: {
            src: balloons,
            alt: "Ten colourful balloons floating in a blue sky above a small school building.",
            caption: "21 – 30 · say every number in words",
          },
          variant: "fill",
          items: [
            { label: "21", prompt: "21 in words:", answer: "twenty-one" },
            { label: "22", prompt: "22 in words:", answer: "twenty-two" },
            { label: "23", prompt: "23 in words:", answer: "twenty-three" },
            { label: "24", prompt: "24 in words:", answer: "twenty-four" },
            { label: "25", prompt: "25 in words:", answer: "twenty-five" },
            { label: "26", prompt: "26 in words:", answer: "twenty-six" },
            { label: "27", prompt: "27 in words:", answer: "twenty-seven" },
            { label: "28", prompt: "28 in words:", answer: "twenty-eight" },
            { label: "29", prompt: "29 in words:", answer: "twenty-nine" },
            { label: "30", prompt: "30 in words:", answer: "thirty" },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound ou",
          intro: "Listen, repeat and notice the ou sound in the middle of each word.",
          groups: [
            { label: "ou", hint: "a sound like ow in cow", words: ["house", "mouse"] },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · What's your favourite lesson?",
          intro:
            "Write six to eight sentences about your school day: the lessons you have got today, your favourite lesson, and why you like it. Use the bank to help you.",
          bank: ["We've got … today.", "My favourite lesson is …", "I like … because …", "On Tuesday, I've got …", "We need … for …"],
          modelTitle: "Plan first",
          model: ["Today's lessons: … · Favourite lesson: …", "Why you like it: … · Things you need: …"],
          models: [
            {
              title: "Model Answer 1 · A day full of lessons",
              content: [
                "Today we've got Maths, Science, Art and English. My favourite lesson is Science because I like experiments and I want to understand how things work. In Science we learn about animals, plants and water, and our teacher shows us interesting pictures. I also like Art because we draw with crayons and paint beautiful pictures. On Tuesday, I've got Sports and I play football with my friends. At the end of the day, I am tired but happy. School lessons are fun, and every day I learn something new.",
              ],
            },
            {
              title: "Model Answer 2 · My favourite lesson is English",
              content: [
                "My favourite lesson is English. We've got English today, and I am very happy. In English we read nice stories, sing songs and learn new words every day. I like writing short sentences in my copybook, and I like talking to my friends in English. Our teacher is kind, and she helps us when a word is difficult. After English, we've got Maths and Social Studies. I like Maths too, but English is my best lesson because it is like a key to the world. One day, I want to read books from every country.",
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
          title: "Listening · Listen and tick",
          intro:
            "Look at the picture with the eight subject cards, two in each row. Your teacher reads this new platform script; the script is printed here so you can tick the right card at home. Script: “Number one: Two plus two is four. Today we've got Maths. Number two: I like letters and words. My favourite lesson is Arabic. Number three: Listen! We sing and clap in Music. Number four: I like colours. We paint and draw in Art.” Tick the correct card in each row.",
          image: {
            src: subjectIcons,
            alt: "Eight grey icon cards in two rows of four: maths symbols, a science flask, a book, an ornamental swirl, music notes, a running figure, a globe on a book, and an artist's palette.",
            caption: "Row 1: Maths or Science? · Row 2: English or Arabic? · Row 3: Music or Sports? · Row 4: Social Studies or Art?",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Row 1 (the maths symbols or the science flask):", answer: "Maths" },
            { label: "2", prompt: "Row 2 (the book or the calligraphy card):", answer: "Arabic" },
            { label: "3", prompt: "Row 3 (the music notes or the running figure):", answer: "Music" },
            { label: "4", prompt: "Row 4 (the globe or the palette):", answer: "Art" },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match the questions",
          intro: "Match each question with its answer. Every answer is used once.",
          rightPool: [
            "a. On Tuesday, I've got Maths.",
            "b. Today, we've got Art and Music.",
            "c. My favourite lesson is English.",
          ],
          pairs: [
            { left: "1. What lessons have we got today?", answer: "b. Today, we've got Art and Music." },
            { left: "2. What's your favourite lesson?", answer: "c. My favourite lesson is English." },
            { left: "3. What have you got on Tuesday?", answer: "a. On Tuesday, I've got Maths." },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Reading · Match the numbers and words",
          intro: "Match each number with its word. Every word is used once.",
          rightPool: ["twenty-nine", "twenty-two", "thirty", "twenty-one", "twenty-eight", "twenty-three"],
          pairs: [
            { left: "1. 21", answer: "twenty-one" },
            { left: "2. 28", answer: "twenty-eight" },
            { left: "3. 30", answer: "thirty" },
            { left: "4. 23", answer: "twenty-three" },
            { left: "5. 29", answer: "twenty-nine" },
            { left: "6. 22", answer: "twenty-two" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Write the missing numbers",
          intro:
            "Look at the picture of the apple chain. Follow the chain from 21 to 30: six apples show 21, 22, 24, 27, 28 and 30, and the four apples with dots are missing. Write each missing number, in figures and in words.",
          image: {
            src: apples,
            alt: "A winding vine of ten apples: six show the numbers 21, 22, 24, 27, 28 and 30; four are blank with dots.",
            caption: "21 → 30 · the missing apples are 23, 25, 26 and 29",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "After 22 and before 24:", answer: "23 (twenty-three)" },
            { label: "2", prompt: "After 24:", answer: "25 (twenty-five)" },
            { label: "3", prompt: "After 25 and before 27:", answer: "26 (twenty-six)" },
            { label: "4", prompt: "After 28 and before 30:", answer: "29 (twenty-nine)" },
          ],
          note: "The full chain: 21, 22, 23, 24, 25, 26, 27, 28, 29, 30.",
        },
        {
          kind: "image",
          src: subjectIcons,
          alt: "Eight grey icon cards in two rows of four: maths symbols, a science flask, a book, an ornamental swirl, music notes, a running figure, a globe on a book, and an artist's palette.",
          caption: "The subject picture cards: English book · science flask · running figure · maths symbols",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Look and complete the timetable",
          intro:
            "Look at the picture cards of the subjects above: the book is English, the flask is Science, the running figure is Sports and the maths symbols are Maths. Complete each day's lessons with the words in the bank.",
          bank: ["English", "Science", "Sports", "Maths"],
          items: [
            { label: "1", prompt: "Sunday: Maths, Art, …… , Arabic. (the English book)", answer: "English" },
            { label: "2", prompt: "Monday: …… , Music, Arabic, English. (the science flask)", answer: "Science" },
            { label: "3", prompt: "Tuesday, second lesson: …… . (the running figure)", answer: "Sports" },
            { label: "4", prompt: "Tuesday, fourth lesson: …… . (the maths symbols)", answer: "Maths" },
          ],
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "lesson", ar: "حِصّة" },
        { en: "subject", ar: "مادّة دراسية" },
        { en: "favourite", ar: "المُفَضَّل" },
        { en: "today", ar: "اليَوْم" },
        { en: "tomorrow", ar: "غَداً" },
        { en: "Maths", ar: "الرِّياضيّات" },
        { en: "Science", ar: "العُلوم" },
        { en: "Arabic", ar: "اللُّغة العَرَبيّة" },
        { en: "English", ar: "اللُّغة الإنجليزيّة" },
        { en: "Music", ar: "الموسيقى" },
        { en: "Art", ar: "الفَنّ" },
        { en: "Sports", ar: "الرِّياضة" },
        { en: "Social Studies", ar: "الدِّراسات الاجتماعيّة" },
        { en: "crayons", ar: "أقلام التَّلوين" },
        { en: "timetable", ar: "جَدْوَل الحَصَص" },
        { en: "twenty-one", ar: "واحِد وعِشرون" },
        { en: "twenty-two", ar: "اثنان وعِشرون" },
        { en: "twenty-three", ar: "لاثة وعِشرون" },
        { en: "twenty-four", ar: "أربَعة وعِشرون" },
        { en: "twenty-five", ar: "خَمسة وعِشرون" },
        { en: "twenty-six", ar: "سِتّة وعِشرون" },
        { en: "twenty-seven", ar: "سَبعة وعِشرون" },
        { en: "twenty-eight", ar: "ثَمانية وعِشرون" },
        { en: "twenty-nine", ar: "تِسعة وعِشرون" },
        { en: "thirty", ar: "ثالِثون" },
        { en: "house", ar: "مَنْزِل" },
        { en: "mouse", ar: "فَأْر" },
      ],
      grammar: [
        {
          title: "Asking about lessons with have got",
          explanation:
            "Use have got to ask and answer about the lessons of the day. The question puts have before we: What lessons have we got today? For a yes-or-no question, start with Have: Have we got Arabic today? Answer with a short form: Yes, we have. / No, we haven't. Then add the full sentence: No, we haven't. We've got Social Studies. Notice the short forms: we've got = we have got; we haven't = we have not. Do not use do or does in these questions — have got carries its own question form: Have we got…?, not Do we have got…?",
          examples: [
            { en: "What lessons have we got today?", ar: "ما الحصص التي لدينا اليوم؟" },
            { en: "Have we got Arabic today? — No, we haven't.", ar: "هل لدينا العربية اليوم؟ — لا." },
            { en: "Today we've got Maths and Science.", ar: "اليوم لدينا الرياضيات والعلوم." },
          ],
        },
        {
          title: "Days and time words: on Tuesday, today, tomorrow",
          explanation:
            "Use on before the name of a day: on Monday, on Tuesday, on Sunday. Do not use a preposition with today and tomorrow: Today we've got Maths; Tomorrow I've got Music. When the day comes first, add a comma in writing: On Tuesday, we've got Art. You can also put the day at the end without a comma: We've got Art on Tuesday. The day names always begin with a capital letter: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
          examples: [
            { en: "On Tuesday, we've got Art.", ar: "يوم الثلاثاء لدينا الفنّ." },
            { en: "Tomorrow, I've got Music.", ar: "غداً لديّ الموسيقى." },
            { en: "We have English on Monday.", ar: "لدينا الإنجليزية يوم الاثنين." },
          ],
        },
        {
          title: "Talking about what you like and what you need",
          explanation:
            "Use like with a noun to say what you enjoy: I like Music. Use because to give a reason: I like Music because it is fun. Use need to say what a lesson requires: We need crayons for Art. After I, you, we and they, use the base verb like; after he, she or one name, add -s: Rami likes Sports. The word for comes before the lesson that needs the thing: crayons for Art, books for English. In speaking, I like can be followed by the -ing form of a verb too: I like drawing, I like singing.",
          examples: [
            { en: "I like Music.", ar: "أحبّ الموسيقى." },
            { en: "Rami likes Sports.", ar: "رامي يحبّ الرياضة." },
            { en: "We need crayons for Art.", ar: "نحتاج أقلام التلوين للرسم." },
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
          title: "Lesson Test · Unit 2 · School Subjects",
          intro:
            "Ten questions on the dialogue, school subjects, the numbers 21–30, and the expanded Grammar section. Choose one answer for each question.",
          questions: [
            {
              prompt: "Complete: What lessons … we got today?",
              options: ["have", "do", "has"],
              answer: "have",
              explanation: "Ask with have got: What lessons have we got today?",
            },
            {
              prompt: "Complete: … we got Arabic today? — No, we haven't.",
              options: ["Do", "Have", "Are"],
              answer: "Have",
              explanation: "A yes-or-no question with have got starts with Have.",
            },
            {
              prompt: "My favourite lesson … Sports.",
              options: ["is", "are", "has"],
              answer: "is",
              explanation: "Name a favourite with My favourite lesson is … .",
            },
            {
              prompt: "On Tuesday, we've got Art. We need … .",
              options: ["books", "crayons", "balls"],
              answer: "crayons",
              explanation: "In the dialogue, Ali says they need crayons for Art.",
            },
            {
              prompt: "How do we write 28 in words?",
              options: ["twenty-eight", "twenty-nine", "eighteen"],
              answer: "twenty-eight",
              explanation: "28 = twenty-eight.",
            },
            {
              prompt: "Which one is a school subject?",
              options: ["Kitchen", "Social Studies", "Playground"],
              answer: "Social Studies",
              explanation: "Social Studies is one of the lessons in the timetable.",
            },
            {
              prompt: "Complete: … English today. Open your books.",
              options: ["We've got", "We has got", "We are got"],
              answer: "We've got",
              explanation: "Miss Rana says “We've got English today.”",
            },
            {
              prompt: "Which number is between 24 and 26?",
              options: ["twenty-four", "twenty-five", "twenty-seven"],
              answer: "twenty-five",
              explanation: "The chain is 24, 25, 26 — so the middle number is twenty-five.",
            },
            {
              prompt: "The ou sound is in …",
              options: ["zoo and broom", "house and mouse", "meat and eat"],
              answer: "house and mouse",
              explanation: "The pronunciation work of the lesson is the sound ou.",
            },
            {
              prompt: "Complete: … got Maths and Science today.",
              options: ["Today we've", "Today we has", "Today we are"],
              answer: "Today we've",
              explanation: "Use we've got = we have got for the lessons of the day.",
            },
          ],
        },
      ],
    },
  ],
};
