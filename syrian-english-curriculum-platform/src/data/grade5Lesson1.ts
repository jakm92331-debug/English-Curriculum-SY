import type { Lesson } from "./curriculum";

/* =========================================================================
   GRADE 5 · LESSON 1 — UNIT 1 · AT SCHOOL
   Pupil's Book pp. 3–5 · Workbook pp. 5–7
   -------------------------------------------------------------------------
   The lesson is rebuilt in the platform's own design, like Grade 8 Lesson 1:
   an opening board, a speaking scene, a reading text with its glossary, the
   book's tables and tasks written out as interactive blocks, and a writing
   task with two model answers. No page scan of the book is reproduced.
   ========================================================================= */

export const GRADE_5_LESSON_1: Lesson = {
  id: "g5-l1",
  number: 1,
  title: "Unit 1 · At School",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "At School",
          subtitle: "Pupil's Book · Unit 1 opening",
          quotes: [
            {
              text: "A school is a building that has four walls — with tomorrow inside.",
              author: "Lon Watters",
            },
            {
              text: "The beautiful thing about learning is that no one can take it away from you.",
              author: "B. B. King",
            },
            {
              text: "Education is the key to unlock the golden door of freedom.",
              author: "George Washington Carver",
            },
          ],
          sideNotes: [
            "Speaking: name the places in our school and say where we have each subject.",
            "Vocabulary: school places, classroom rules and the stages of school.",
            "Reading: a text about schools in Syria and in Britain.",
            "Grammar: have to and has to for rules and obligations.",
            "Pronunciation: the silent h in what, when, why, hour, honest and honour.",
            "Writing: write your own classroom rules.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Where do we have each lesson?",
          intro:
            "Look at the places around your school, then answer with a full sentence. The pattern is: “Where do you have …?” — “I have … in the ….”",
          variant: "open",
          items: [
            {
              prompt: "Where do you have science?",
              answerLabel: "Suggested answer",
              answer: "I have science in the science lab.",
            },
            {
              prompt: "Where do you have computer lessons?",
              answerLabel: "Suggested answer",
              answer: "I have computer lessons in the computer lab.",
            },
            {
              prompt: "Where do you borrow books?",
              answerLabel: "Suggested answer",
              answer: "I borrow books from the library.",
            },
            {
              prompt: "Where do you play with your friends at break?",
              answerLabel: "Suggested answer",
              answer: "I play with my friends in the playground.",
            },
            {
              prompt: "Where do you have lunch at school?",
              answerLabel: "Suggested answer",
              answer: "I have lunch in the canteen.",
            },
            {
              prompt: "Which of these places do you like best? Why?",
              answerLabel: "Suggested answer",
              answer:
                "I like the library best because it is quiet, and I can read a story there every day.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Don't run in the corridor",
          intro:
            "Pupil's Book page 4, exercise 4. Work with a partner: look at the four pictures of the book and say the rule for each one. Picture 1 is a library with pupils reading; picture 2 is two pupils in school uniform; picture 3 is a messy classroom; picture 4 is children running in the classroom. The speech bubble says: “Don't run in the corridor, you have to walk.”",
          variant: "open",
          items: [
            {
              prompt: "Picture 1: What do you have to do in the library?",
              answerLabel: "Suggested answer",
              answer: "We have to be quiet in the library.",
            },
            {
              prompt: "Picture 2: What do you have to wear at school?",
              answerLabel: "Suggested answer",
              answer: "We have to wear a school uniform.",
            },
            {
              prompt: "Picture 3: What do you have to do with your classroom?",
              answerLabel: "Suggested answer",
              answer: "We have to keep our classroom clean and tidy.",
            },
            {
              prompt: "Picture 4: Do you have to run in the classroom?",
              answerLabel: "Suggested answer",
              answer: "No, we don't. We have to walk and be careful.",
            },
            {
              prompt: "And in the corridor, what do you have to do?",
              answerLabel: "Suggested answer",
              answer: "We don't have to run in the corridor — we have to walk.",
            },
          ],
        },
        {
          kind: "choiceBoard",
          title: "Listening · Places in the school",
          intro:
            "Your teacher reads one sentence for each number. Listen, then choose the place the sentence describes. The platform's script for the recording is printed below the answers, so the task works in class and at home.",
          items: [
            {
              prompt: "“We write in our copybooks and listen to the teacher here.”",
              choices: [
                { label: "a", text: "classroom" },
                { label: "b", text: "science lab" },
              ],
              answer: "a. classroom",
            },
            {
              prompt: "“The children run and play football here at break.”",
              choices: [
                { label: "a", text: "computer lab" },
                { label: "b", text: "playground" },
              ],
              answer: "b. playground",
            },
            {
              prompt: "“This room is quiet, and there are shelves full of stories.”",
              choices: [
                { label: "a", text: "library" },
                { label: "b", text: "playground" },
              ],
              answer: "a. library",
            },
            {
              prompt: "“There are taps, soap and mirrors in this room.”",
              choices: [
                { label: "a", text: "bathroom" },
                { label: "b", text: "classroom" },
              ],
              answer: "a. bathroom",
            },
            {
              prompt: "“We put on white coats and do experiments here.”",
              choices: [
                { label: "a", text: "science lab" },
                { label: "b", text: "bathroom" },
              ],
              answer: "a. science lab",
            },
            {
              prompt: "“There are sixteen desks and a big board in this room.”",
              choices: [
                { label: "a", text: "computer lab" },
                { label: "b", text: "classroom" },
              ],
              answer: "b. classroom",
            },
          ],
          note:
            "Script: 1 “We write in our copybooks and listen to the teacher here.” · 2 “The children run and play football here at break.” · 3 “This room is quiet, and there are shelves full of stories.” · 4 “There are taps, soap and mirrors in this room.” · 5 “We put on white coats and do experiments here.” · 6 “There are sixteen desks and a big board in this room.”",
        },
        {
          kind: "matchingExercise",
          title: "Listening · Match the rules with the pictures",
          intro:
            "Pupil's Book page 3, exercise 2. The book plays a recording and the pupils number six pictures: a pupil raising a hand at a desk, a mobile phone with a red line across it, a pupil answering a question, a pupil shouting, a girl saying “Shhh” and a pupil putting paper in the bin. The audio is not on this site, so match each rule with its picture. In class, your teacher numbers them in the order you hear.",
          rightPool: [
            "1. a pupil raising a hand at a desk",
            "2. a mobile phone with a red line across it",
            "3. a pupil standing up and answering",
            "4. a pupil shouting across the room",
            "5. a girl saying “Shhh”",
            "6. a pupil putting paper in the bin",
          ],
          pairs: [
            { left: "a. Raise your hand before you speak.", answer: "1. a pupil raising a hand at a desk" },
            { left: "b. Don't bring your mobile phone to school.", answer: "2. a mobile phone with a red line across it" },
            { left: "c. Answer the question, please.", answer: "3. a pupil standing up and answering" },
            { left: "d. Don't shout in the classroom.", answer: "4. a pupil shouting across the room" },
            { left: "e. Be quiet, please.", answer: "5. a girl saying “Shhh”" },
            { left: "f. Keep your classroom clean.", answer: "6. a pupil putting paper in the bin" },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · Silent h",
          intro:
            "Pupil's Book page 3, the pronunciation box. In what, when and why the letters wh are pronounced /w/ — so the h is not heard. In hour, honest and honour the h is silent too, and the word begins with a vowel sound, which is why we say an hour.",
          groups: [
            {
              label: "wh- = /w/",
              hint: "the h disappears: /wɒt/, /wen/, /waɪ/",
              words: ["what", "when", "why"],
            },
            {
              label: "silent h",
              hint: "the word starts with a vowel sound: an hour, an honest man",
              words: ["hour", "honest", "honour"],
            },
          ],
          items: [
            {
              label: "Say it",
              prompt: "Which words have a silent h: hat · hour · home · honest · honour · behind?",
              answer: [
                "Silent h: hour, honest, honour.",
                "The h is pronounced in hat, home and behind.",
              ],
            },
            {
              label: "a / an",
              prompt: "Complete: ……… hour · ……… honest boy · ……… honour · ……… hat",
              answer: "an hour · an honest boy · an honour · a hat",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Reading · Before you read: school stages and grades",
          intro:
            "This is the chart from the Pupil's Book. Look at it well: the words nursery, basic or primary and secondary will come back in the reading.",
          head: ["School", "Nursery", "Basic / Primary", "Secondary"],
          rows: [
            { label: "Grade", cells: ["KG 1 – 2 – 3", "1 – 9", "10 – 11 – 12"], tone: "ochre" },
          ],
          note:
            "In Syria, basic school covers grades 1 to 9. In Britain, primary school covers the first years, and secondary school starts at the age of eleven.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Before you read: fill in the blanks",
          intro:
            "Use the chart above to complete each sentence with nursery, basic or secondary.",
          variant: "fill",
          items: [
            {
              label: "a",
              prompt: "Lili is 4 years old, she is in the …………… school.",
              answer: "nursery",
            },
            {
              label: "b",
              prompt: "Anna is 13 years old, she is in the …………… school.",
              answer: "basic",
            },
            {
              label: "c",
              prompt: "Adam is 7 years old, he is in the …………… school.",
              answer: "basic",
            },
            {
              label: "d",
              prompt: "Rasha is 17 years old, she is in the …………… school.",
              answer: "secondary",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Schools in Syria and Britain",
          intro: "Read the text carefully, then do the two tasks under it.",
          paragraphs: [
            "In Britain, children go to nursery school when they are three. All children have to go to primary school when they are five and then to secondary school when they are eleven. They have to take special exams when they are eighteen to go to university.",
            "However, in Syria children go to nursery school at the age of three. All children have to go to the basic school when they are six. Then they begin the secondary school at the age of fifteen. In order to go to university, they have to pass special exams.",
          ],
          keyWords: ["nursery school", "primary school", "secondary school", "university", "exam"],
          tasks: [
            {
              label: "a",
              prompt: "Fill in the chart with the age: Syria — Nursery / Basic or Primary / Secondary.",
              answer: "Nursery: 3 · Basic / Primary: 6 · Secondary: 15",
            },
            {
              label: "a",
              prompt: "Fill in the chart with the age: Britain — Nursery / Basic or Primary / Secondary.",
              answer: "Nursery: 3 · Primary: 5 · Secondary: 11",
            },
          ],
          taskVariant: "fill",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Write true (T) or false (F)",
          intro: "Read each sentence and decide whether the text says it or not.",
          variant: "tf",
          items: [
            {
              label: "a",
              prompt: "In Britain, students go to primary school when they are six.",
              answer: "False — they go when they are five.",
            },
            {
              label: "b",
              prompt: "In Syria, students go to nursery school then to basic school.",
              answer: "True.",
            },
            {
              label: "c",
              prompt: "Both in Britain and Syria, they have to take special exams to go to university.",
              answer: "True.",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · have to and has to",
          intro:
            "We use have to and has to to talk about rules: things we are obliged to do.",
          columns: [
            {
              heading: "I / we / you / they + have to",
              formula: "have to + base verb",
              examples: [
                { en: "I have to listen to the teacher.", ar: "يجب أن أستمع إلى المعلم." },
                {
                  en: "Do we have to wear a school uniform? Yes, we do. / No, we don't.",
                  ar: "هل يجب أن نرتدي زياً مدرسياً؟ نعم. / لا.",
                },
                {
                  en: "You don't have to bring a sandwich with you. There's a canteen here.",
                  ar: "ليس عليك أن تحضر شطيرة. يوجد مقصف هنا.",
                },
              ],
            },
            {
              heading: "he / she / it + has to",
              formula: "has to + base verb",
              examples: [
                { en: "He has to listen to the teacher.", ar: "يجب عليه أن يستمع إلى المعلم." },
                {
                  en: "Does she have to wear a school uniform? Yes, she does. / No, she doesn't.",
                  ar: "هل يجب عليها أن ترتدي زياً مدرسياً؟ نعم. / لا.",
                },
                {
                  en: "He doesn't have to bring a sandwich with him. There's a canteen here.",
                  ar: "ليس عليه أن يحضر شطيرة. يوجد مقصف هنا.",
                },
              ],
            },
          ],
          note:
            "In the question we say Does she have to …? — not “Does she has to”. After don't and doesn't we always use have to.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Circle the correct word",
          intro: "Choose the word that completes each line of the dialogue.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "What do you (has to / have to) do in the classroom?",
              options: ["1. has to", "2. have to"],
              answer: "2. have to",
            },
            {
              label: "2",
              prompt: "We (have to / has to) arrive on time.",
              options: ["1. have to", "2. has to"],
              answer: "1. have to",
            },
            {
              label: "3",
              prompt: "Do you (has to / have to) do your homework at school?",
              options: ["1. has to", "2. have to"],
              answer: "2. have to",
            },
            {
              label: "4",
              prompt: "No, we (doesn't / don't) have to do our homework at school, we (has to / have to) do it at home.",
              options: ["1. doesn't · has to", "2. don't · have to"],
              answer: "2. don't · have to",
            },
            {
              label: "5",
              prompt: "Does Nadia (have to / has to) wear a skirt and a jacket?",
              options: ["1. have to", "2. has to"],
              answer: "1. have to",
            },
            {
              label: "6",
              prompt: "Yes, she (has to wear / wears) a skirt and a jacket.",
              options: ["1. has to wear", "2. wears"],
              answer: "1. has to wear",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Put the words in the right order",
          intro: "Write each sentence correctly. Every sentence is a school rule.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "We / please / have / say / to / thank / and / you",
              answer: "We have to say please and thank you.",
            },
            {
              label: "2",
              prompt: "don't / to / We / have / homework / at / do / school",
              answer: "We don't have to do homework at school.",
            },
            {
              label: "3",
              prompt: "you / Do / follow / have / instructions / to?",
              answer: "Do you have to follow instructions?",
            },
            {
              label: "4",
              prompt: "has / She / uniform. / wear / a / to / school",
              answer: "She has to wear a school uniform.",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write your classroom rules",
          intro:
            "Think about your own classroom. Write four or five rules with have to and don't have to, then join them into a short text.",
          bank: ["have to", "has to", "don't have to", "arrive on time", "raise my hand", "keep the classroom clean", "be quiet", "wear a school uniform"],
          modelTitle: "Writing frame",
          model: [
            "In my classroom, we have to ………………. We also have to ……………….",
            "We don't have to ………………. Our teacher says we have to ……………….",
            "I think these rules are important because ……………….",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "In my classroom, we have to arrive on time every morning. We also have to listen to the teacher and raise our hands before we speak. We have to keep the classroom clean, and we have to wear our school uniform. We don't have to bring our mobile phones to school, and we don't have to do our homework in the classroom. Our teacher says we have to walk in the corridor, not run. I think these rules are important because they help every student learn in a quiet and safe place, and they teach us to respect our teachers and our classmates. When everybody follows the rules, the lesson is easier and much more enjoyable for all of us.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My classroom has a short list of rules on the wall, and every student knows them by heart. We have to be quiet when the teacher is speaking, and we have to put our hand up when we want to answer a question. Every student has to bring a copybook and a pen, and has to do the homework at home, not in class. We don't have to buy our own books because the school gives them to us at the beginning of the year, and we don't have to wear a lab coat in the classroom either — only in the science lab. In the playground we have to play gently, and we don't have to shout to be heard. Our teacher has one golden rule: we have to respect each other. I like these rules because they are simple and fair, and because a classroom without rules is a noisy place where nobody can learn anything at all.",
              ],
            },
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
          kind: "wordBankExercise",
          title: "Vocabulary · Fill in the spaces",
          intro: "Use the words in the box. One word is used twice.",
          bank: ["classroom", "science lab", "computer lab", "playground", "bathroom", "library"],
          items: [
            { label: "a", prompt: "I wash my hands in the ……………….", answer: "bathroom" },
            {
              label: "b",
              prompt: "We do chemical experiments in the ……………….",
              answer: "science lab",
            },
            { label: "c", prompt: "I borrow books from the ……………….", answer: "library" },
            {
              label: "d",
              prompt: "There are sixteen desks in our ……………….",
              answer: "classroom",
            },
            {
              label: "e",
              prompt: "They work on computers in the ……………….",
              answer: "computer lab",
            },
            { label: "f", prompt: "We play games in the ……………….", answer: "playground" },
          ],
          note: "All six words in the box are used, each one once. Note that answer c is “library” even though the sentence has “from”: we borrow books from the library.",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Read and match the rules with the pictures",
          intro:
            "Page 5, exercise 2. The book has six pictures in a column: a pupil raising a hand at a desk, a pupil putting paper in the bin, a mobile phone with a red line across it, a girl saying “Shhh”, a circular sign with a child running, and a boy saying “please” and “thank you”. Match each rule with its picture.",
          rightPool: [
            "1. a pupil raising a hand at a desk",
            "2. a pupil putting paper in the bin",
            "3. a mobile phone with a red line across it",
            "4. a girl saying “Shhh”",
            "5. a circular sign with a child running",
            "6. a boy saying “please” and “thank you”",
          ],
          pairs: [
            {
              left: "a. I have to leave my mobile phone at home.",
              answer: "3. a mobile phone with a red line across it",
            },
            {
              left: "b. I have to raise my hand before speaking.",
              answer: "1. a pupil raising a hand at a desk",
            },
            { left: "c. I have to arrive on time.", answer: "5. a circular sign with a child running" },
            { left: "d. I have to be quiet in the classroom.", answer: "4. a girl saying “Shhh”" },
            { left: "e. I have to keep my classroom clean.", answer: "2. a pupil putting paper in the bin" },
            {
              left: "f. I have to say “please” and “thank you”.",
              answer: "6. a boy saying “please” and “thank you”",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Grammar · Read and match",
          intro:
            "Page 6, exercise 4. Match the beginning of each sentence with its end.",
          rightPool: [
            "a. You have to come to class on time.",
            "b. you have to say please and thank you.",
            "c. you have to raise your hand.",
            "d. you don't have to bring a sandwich with you.",
          ],
          pairs: [
            { left: "1. When you have a question,", answer: "c. you have to raise your hand." },
            {
              left: "2. When you need something,",
              answer: "b. you have to say please and thank you.",
            },
            {
              left: "3. There's a canteen in the school,",
              answer: "d. you don't have to bring a sandwich with you.",
            },
            { left: "4. Don't be late.", answer: "a. You have to come to class on time." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Where are they?",
          intro:
            "Workbook page 6, exercise 3. The book plays five short situations and the pupils match each name with a place. The audio is not on this site, so the platform writes its own script, printed in each answer: read it, then say where the pupil is.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Nader", answer: "science lab — “I am wearing a white coat and looking at a plant.”" },
            { label: "2", prompt: "Majed", answer: "computer lab — “I am typing on a computer.”" },
            { label: "3", prompt: "Maha", answer: "playground — “I am running and playing with my friends.”" },
            { label: "4", prompt: "Dana", answer: "library — “I am reading a story book quietly.”" },
            {
              label: "5",
              prompt: "Lama",
              answer: "classroom — “I am writing at my desk and the teacher is talking.”",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Put the stages in the right order",
          intro:
            "Workbook page 6, exercise 5. The box gives three stages out of order — Basic, Secondary, Nursery — and the task is to put them in the order a pupil goes through them. This task has no recording: it follows the chart of Pupil's Book page 4.",
          variant: "fill",
          items: [
            { label: "1", prompt: "first stage", answer: "Nursery" },
            { label: "2", prompt: "second stage", answer: "Basic" },
            { label: "3", prompt: "third stage", answer: "Secondary" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Ameer's school",
          intro:
            "Read the text. Every underlined verb in the book is written in bold here — decide what it should be.",
          paragraphs: [
            "Hi! I am Ameer. My new school is very big. It has a big playground, a big library, three computer labs, twenty classrooms, three science labs, four bathrooms and a canteen. It's my first day. Our teacher **have to** read the roll call and **tells** us that we **has to** wear our school uniform. We have to **arrives** at school on time. We can play in the playground, but we **have** walk in the corridors. We don't **has to** do our homework at school. We can read books in the library but we have to **keeps** quiet there. What about you, what **does** you have to do in your classroom?",
          ],
          keyWords: ["roll call", "corridor", "canteen", "uniform"],
          tasks: [
            { label: "1", prompt: "teacher have to → ?", answer: "has to" },
            {
              label: "2",
              prompt: "and tells us → ?",
              answer:
                "tell — after has to, both verbs stay in the base form: has to read … and tell us …",
            },
            { label: "3", prompt: "we has to wear → ?", answer: "have to" },
            { label: "4", prompt: "have to arrives → ?", answer: "arrive" },
            { label: "5", prompt: "we have walk → ?", answer: "have to walk" },
            { label: "6", prompt: "don't has to → ?", answer: "don't have to" },
            { label: "7", prompt: "have to keeps → ?", answer: "have to keep" },
            { label: "8", prompt: "what does you have to do → ?", answer: "what do you have to do" },
          ],
          taskVariant: "fill",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Write true (T) or false (F)",
          intro: "Use Ameer's text to decide.",
          variant: "tf",
          items: [
            { label: "1", prompt: "There is a place to eat in.", answer: "True — there is a canteen." },
            { label: "2", prompt: "There are only two science labs.", answer: "False — there are three." },
            { label: "3", prompt: "They can read in the library.", answer: "True." },
            { label: "4", prompt: "They can run in the classroom.", answer: "False — they have to be quiet and walk in the corridors." },
            { label: "5", prompt: "They have to keep quiet in the library.", answer: "True." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Things they don't have to do",
          intro: "Write two things the students in Ameer's school don't have to do.",
          variant: "fill",
          items: [
            { label: "1", prompt: "They don't have to ……………….", answer: "do their homework at school." },
            {
              label: "2",
              prompt: "They ………………. (a second sentence of your own, in the same pattern)",
              answer:
                "Model: They don't have to keep their bags in the classroom. Ameer's text gives only one clear example — homework — so the second sentence is open.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Four classroom rules from the text",
          intro: "Write four rules that Ameer's school gives to its students.",
          variant: "fill",
          items: [
            { label: "1", prompt: "They have to ……………….", answer: "wear their school uniform." },
            { label: "2", prompt: "They ……………….", answer: "have to arrive at school on time." },
            { label: "3", prompt: "……………….", answer: "They have to walk in the corridors." },
            { label: "4", prompt: "……………….", answer: "They have to keep quiet in the library." },
          ],
        },

      ],
    },

    /* ───────────────────── VOCABULARY AND GRAMMAR ─────────────────────── */
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "classroom", ar: "غرفة الصف" },
        { en: "science lab", ar: "مختبر العلوم" },
        { en: "computer lab", ar: "مختبر الحاسوب" },
        { en: "library", ar: "المكتبة" },
        { en: "playground", ar: "ساحة اللعب" },
        { en: "bathroom", ar: "الحمّام" },
        { en: "canteen", ar: "المقصف" },
        { en: "corridor", ar: "الممر" },
        { en: "school uniform", ar: "الزي المدرسي" },
        { en: "roll call", ar: "التفقد / مناداة الأسماء" },
        { en: "classroom rules", ar: "قواعد الصف" },
        { en: "to have to", ar: "يجب أن / يتعيّن أن" },
        { en: "to raise your hand", ar: "ترفع يدك" },
        { en: "to arrive on time", ar: "تصل في الوقت المحدد" },
        { en: "to borrow", ar: "يستعير" },
        { en: "to be quiet", ar: "أن تكون هادئاً" },
        { en: "chemical experiment", ar: "تجربة كيميائية" },
        { en: "nursery school", ar: "مدرسة الحضانة" },
        { en: "basic school", ar: "مرحلة التعليم الأساسي" },
        { en: "primary school", ar: "المدرسة الابتدائية" },
        { en: "secondary school", ar: "المدرسة الثانوية" },
        { en: "stage", ar: "مرحلة" },
        { en: "grade", ar: "صف دراسي / علامة" },
        { en: "age", ar: "عمر" },
        { en: "university", ar: "الجامعة" },
        { en: "exam", ar: "امتحان" },
        { en: "silent h", ar: "حرف H صامت" },
        { en: "hour", ar: "ساعة" },
        { en: "honest", ar: "صادق" },
        { en: "honour", ar: "شرف / تكريم" },
      ],
      grammar: [
        {
          title: "Have to / has to · obligation",
          explanation:
            "We use have to with I, we, you and they, and has to with he, she and it. It means that something is necessary because it is a rule.\n\nAfter do, does, don't and doesn't we always use have to: Do you have to …? She doesn't have to …\n\nRemember the difference: don't have to means it is not necessary, but mustn't means it is forbidden. In this unit the book uses don't have to.",
          examples: [
            { en: "I have to listen to the teacher.", ar: "يجب أن أستمع إلى المعلم." },
            { en: "She has to wear a school uniform.", ar: "يجب عليها أن ترتدي الزي المدرسي." },
            { en: "Do we have to wear a uniform? Yes, we do. / No, we don't.", ar: "هل يجب أن نرتدي زياً موحداً؟ نعم. / لا." },
            { en: "He doesn't have to bring a sandwich.", ar: "ليس عليه أن يحضر شطيرة." },
            { en: "They don't have to do their homework at school.", ar: "ليس عليهم أن يؤدوا واجباتهم في المدرسة." },
          ],
        },
        {
          title: "The three stages of school",
          explanation:
            "A school life in Syria has three stages: nursery school from the age of three, basic school from the age of six (grades 1 to 9) and secondary school from the age of fifteen (grades 10 to 12).\n\nIn Britain the stages are similar but the ages are different: nursery at three, primary at five and secondary at eleven. In both countries students have to pass special exams to go to university.",
          examples: [
            { en: "Lili is four years old. She is in nursery school.", ar: "ليلى عمرها أربع سنوات. هي في الحضانة." },
            { en: "Adam is seven years old. He is in basic school.", ar: "آدم عمره سبع سنوات. هو في التعليم الأساسي." },
            { en: "In Britain, children start secondary school at eleven.", ar: "في بريطانيا يبدأ الأطفال المدرسة الثانوية في الحادية عشرة." },
            { en: "Rasha is seventeen. She is in secondary school.", ar: "رشا في السابعة عشرة. هي في المدرسة الثانوية." },
          ],
        },
        {
          title: "The silent h",
          explanation:
            "The letter h is not pronounced in hour, honest and honour — these words begin with a vowel sound: an hour, an honest man, an honour.\n\nIn what, when and why the letters wh are pronounced /w/, so the h is not heard either: /wɒt/, /wen/, /waɪ/.\n\nThe h is pronounced in he, hat, home and behind.",
          examples: [
            { en: "what · when · why", ar: "ماذا · متى · لماذا — تُلفظ wh مثل /w/" },
            { en: "hour · honest · honour", ar: "ساعة · صادق · شرف — الـ h صامتة" },
            { en: "an hour · an honest boy", ar: "ساعة · ولد صادق — نستخدم an لأن الكلمة تبدأ بصوت علة" },
          ],
        },
        {
          title: "Talking about the places of a school",
          explanation:
            "We use in with the rooms and places of a school: in the classroom, in the science lab, in the library, in the playground. We use from with borrow: I borrow books from the library. We use at with school itself: at school, at break.",
          examples: [
            { en: "I have science in the science lab.", ar: "لديّ علوم في مختبر العلوم." },
            { en: "We play in the playground at break.", ar: "نلعب في ساحة اللعب وقت الاستراحة." },
            { en: "She borrows stories from the library.", ar: "هي تستعير قصصاً من المكتبة." },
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
          title: "Lesson Test · Unit 1 · At School",
          intro:
            "Ten questions from this lesson — vocabulary, reading and grammar. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Where do students do chemical experiments?",
              options: ["In the science lab", "In the library", "In the canteen", "In the bathroom"],
              answer: "In the science lab",
              explanation: "A chemical experiment belongs to the science lab.",
            },
            {
              prompt: "Where can students borrow books?",
              options: ["In the playground", "In the library", "In the computer lab", "In the corridor"],
              answer: "In the library",
              explanation: "We borrow books from the library.",
            },
            {
              prompt: "Which subject pronouns take have to?",
              options: ["He, she and it", "I, we, you and they", "She and it only", "Only I"],
              answer: "I, we, you and they",
              explanation: "Have to goes with I / we / you / they; has to with he / she / it.",
            },
            {
              prompt: "Choose the correct sentence.",
              options: [
                "She have to arrive on time.",
                "She has to arrive on time.",
                "She has arrive on time.",
                "She has to arrives on time.",
              ],
              answer: "She has to arrive on time.",
              explanation: "She takes has to, and the verb after to stays in the base form.",
            },
            {
              prompt: "Which word completes the question correctly? “Does she ______ to wear a uniform?”",
              options: ["has", "have", "having", "had"],
              answer: "have",
              explanation: "After does we use have to, never has to.",
            },
            {
              prompt: "At what age do children in Syria start basic school, according to the text?",
              options: ["Three", "Five", "Six", "Fifteen"],
              answer: "Six",
              explanation: "The text says children go to basic school at the age of six.",
            },
            {
              prompt: "In Britain, when do children start secondary school?",
              options: ["At five", "At eleven", "At fifteen", "At eighteen"],
              answer: "At eleven",
              explanation: "British children start secondary school at eleven; in Syria at fifteen.",
            },
            {
              prompt: "Which word has a silent h?",
              options: ["hat", "home", "hour", "behind"],
              answer: "hour",
              explanation: "The h in hour is silent, so we say an hour.",
            },
            {
              prompt: "“You don't have to bring a sandwich.” This means ______.",
              options: [
                "you must not bring a sandwich",
                "it is not necessary to bring a sandwich",
                "you have to bring a sandwich",
                "you cannot bring a sandwich",
              ],
              answer: "it is not necessary to bring a sandwich",
              explanation: "Don't have to = it is not necessary. Mustn't would mean it is forbidden.",
            },
            {
              prompt: "Complete: We ______ walk in the corridors; we mustn't run.",
              options: ["has to", "have to", "having to", "to have"],
              answer: "have to",
              explanation: "We takes have to, and the sentence describes a school rule.",
            },
          ],
        },
      ],
    },
  ],
};
