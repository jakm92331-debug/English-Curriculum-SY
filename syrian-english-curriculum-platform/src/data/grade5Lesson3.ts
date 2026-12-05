import type { Lesson } from "./curriculum";
import clockDiagram from "../assets/g5-l3-clock-diagram.jpg";
import wbClock from "../assets/g5-l3-wb-clock.jpg";

/* =========================================================================
   GRADE 5 · LESSON 3 — UNIT 3 · DAILY ROUTINES
   Pupil's Book pp. 9–11 · Workbook pp. 11–13
   -------------------------------------------------------------------------
   Built in the platform's own design, like Grade 8 Lesson 1:
   an opening board, speaking tasks with the book's clock diagram, listening
   tasks with their printed scripts, the book's frequency charts as reference
   boards, reading passages with their comprehension tasks, the Let's learn
   present simple board, pronunciation sound groups, writing tasks with two
   85+ word model answers each, and a ten-question interactive Lesson Test.
   ========================================================================= */

export const GRADE_5_LESSON_3: Lesson = {
  id: "g5-l3",
  number: 3,
  title: "Unit 3 · Daily Routines",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Daily Routines",
          subtitle: "Pupil's Book · Unit 3 opening",
          quotes: [
            {
              text: "The secret of your future is hidden in your daily routine.",
              author: "Mike Murdock",
            },
            {
              text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
              author: "Will Durant",
            },
            {
              text: "Early to bed and early to rise makes a man healthy, wealthy and wise.",
              author: "Benjamin Franklin",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about morning, afternoon and evening routines, and tell the time.",
            "Listening: daily actions and Eve's daily routine with frequency adverbs.",
            "Vocabulary: daily routines, parts of the day, telling the time and adverbs of frequency.",
            "Reading: Mira's Friday holiday with her family.",
            "Grammar: the present simple tense (affirmative, negative and questions).",
            "Pronunciation: the short /ɒ/ sound in not, hot, bomb and the long /ɔː/ sound in horse, law, caught.",
            "Writing: write sentences about your own daily routine.",
          ],
        },
        {
          kind: "choiceBoard",
          title: "Listening · Listen and choose a or b",
          intro:
            "Pupil's Book page 9, exercise 1. Look at each daily action and listen to your teacher read the sentence. Choose a or b. The platform's script is printed below the items so you can check your work at home.",
          items: [
            {
              label: "1",
              prompt: "Picture 1 — a boy stretching beside his bed in the morning: “I get up at six o'clock.”",
              choices: [
                { label: "a", text: "I get up at 6:00." },
                { label: "b", text: "I don't get up at 6:00." },
              ],
              answer: "a. I get up at 6:00.",
            },
            {
              label: "2",
              prompt: "Picture 2 — a shower running over a tub: “I have a shower every morning.”",
              choices: [
                { label: "a", text: "I don't have a shower." },
                { label: "b", text: "I have a shower." },
              ],
              answer: "b. I have a shower.",
            },
            {
              label: "3",
              prompt: "Picture 3 — a school bag filled with books and pencils: “I pack my bag before school.”",
              choices: [
                { label: "a", text: "I don't pack my bag." },
                { label: "b", text: "I pack my bag." },
              ],
              answer: "b. I pack my bag.",
            },
            {
              label: "4",
              prompt: "Picture 4 — a plate, glass, fork, spoon and knife neatly placed on a mat: “She sets the table for dinner.”",
              choices: [
                { label: "a", text: "She sets the table." },
                { label: "b", text: "She doesn't set the table." },
              ],
              answer: "a. She sets the table.",
            },
            {
              label: "5",
              prompt: "Picture 5 — a mobile phone screen showing chat messages: “I don't chat online on school nights.”",
              choices: [
                { label: "a", text: "I chat online." },
                { label: "b", text: "I don't chat online." },
              ],
              answer: "b. I don't chat online.",
            },
            {
              label: "6",
              prompt: "Picture 6 — a boy getting into bed early with the bedside lamp on: “I don't go to bed late.”",
              choices: [
                { label: "a", text: "I don't go to bed late." },
                { label: "b", text: "I go to bed late." },
              ],
              answer: "a. I don't go to bed late.",
            },
          ],
          note:
            "Script: 1 “I get up at 6:00.” · 2 “I have a shower.” · 3 “I pack my bag.” · 4 “She sets the table.” · 5 “I don't chat online.” · 6 “I don't go to bed late.”",
        },
        {
          kind: "readingPassage",
          title: "Listening · Eve's daily routine",
          intro:
            "Pupil's Book page 9, exercise 2. Read the platform's listening script (or listen to your teacher read it), then circle the correct frequency word for each number below.",
          paragraphs: [
            "Hi, I am Eve. My mum always wakes me up at six o'clock. I have a shower and get dressed, then I pack my bag and leave to school at eight o'clock. In the afternoon, I usually do my homework and I sometimes play computer games. In the evening, my mum cooks dinner and I usually set the table. Then I sometimes chat with my friends online before I go to bed. I never go to bed late. I always sleep at nine o'clock.",
          ],
          keyWords: ["always", "usually", "sometimes", "never", "get dressed", "set the table"],
          tasks: [
            {
              label: "1",
              prompt: "My mum (always / never) wakes me up at six o'clock.",
              answer: "always",
            },
            {
              label: "2",
              prompt: "In the afternoon, I (usually / always) do my homework …",
              answer: "usually",
            },
            {
              label: "3",
              prompt: "… and I (sometimes / never) play computer games.",
              answer: "sometimes",
            },
            {
              label: "4",
              prompt: "Then I (sometimes / usually) chat with my friends online before I go to bed.",
              answer: "sometimes",
            },
            {
              label: "5",
              prompt: "I (never / sometimes) go to bed late.",
              answer: "never",
            },
            {
              label: "6",
              prompt: "I (always / usually) sleep at nine o'clock.",
              answer: "always",
            },
          ],
          taskVariant: "fill",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer about your day",
          intro:
            "Pupil's Book page 9, exercise 3. Work with a partner using the prompts “What do you usually do …………?” and “What do you always do …………?” with the three time phrases: in the morning · in the afternoon · in the evening.",
          variant: "open",
          items: [
            {
              label: "a",
              prompt: "What do you usually do in the morning?",
              answerLabel: "Book model",
              answer: "I usually have breakfast.",
            },
            {
              label: "b",
              prompt: "What do you always do in the evening?",
              answerLabel: "Book model",
              answer: "I always go to bed early.",
            },
            {
              label: "c",
              prompt: "What do you usually do in the afternoon?",
              answerLabel: "Suggested answer",
              answer: "I usually do my homework and sometimes play with my brother.",
            },
            {
              label: "d",
              prompt: "What do you always do in the morning before school?",
              answerLabel: "Suggested answer",
              answer: "I always brush my teeth, get dressed and pack my bag.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Practise telling the time with a partner",
          intro:
            "Pupil's Book page 10, exercise 4. Look at the picture of the clock and practise asking and answering “What time do you …?” Use past for minutes 1 to 30 (the right side of the clock) and to for minutes 31 to 59 (the left side of the clock).",
          image: {
            src: clockDiagram,
            alt: "An orange octagonal clock showing the phrases around the dial: o'clock at 12, five past at 1, ten past at 2, quarter past at 3, twenty past at 4, twenty-five past at 5, it's half past at 6, twenty-five to at 7, twenty to at 8, quarter to at 9, ten to at 10, and five to at 11. Two speech bubbles say: What time do you go to school? — I go to school at twenty to eight.",
            caption: "Telling the time: past on the right half of the clock, to on the left half",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "What time do you go to school? (7:40)",
              answerLabel: "Book model",
              answer: "I go to school at twenty to eight.",
            },
            {
              label: "2",
              prompt: "What time do you get up? (6:00)",
              answerLabel: "Suggested answer",
              answer: "I get up at six o'clock.",
            },
            {
              label: "3",
              prompt: "What time do you have breakfast? (6:30)",
              answerLabel: "Suggested answer",
              answer: "I have breakfast at half past six.",
            },
            {
              label: "4",
              prompt: "What time do you do your homework? (3:15)",
              answerLabel: "Suggested answer",
              answer: "I do my homework at quarter past three.",
            },
            {
              label: "5",
              prompt: "What time do you go to bed? (8:45)",
              answerLabel: "Suggested answer",
              answer: "I go to bed at quarter to nine.",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /ɒ/ and /ɔː/",
          intro:
            "Pupil's Book page 9, pronunciation box. Listen to the difference between the short rounded vowel /ɒ/ (printed ɔ in the book) and the long vowel /ɔː/. Notice that bomb has a silent final b.",
          groups: [
            {
              label: "/ɒ/ (short o)",
              hint: "short vowel sound, as in not, hot and bomb (the second b in bomb is silent)",
              words: ["not", "hot", "bomb"],
            },
            {
              label: "/ɔː/ (long aw / or)",
              hint: "long vowel sound spelled or, aw or augh: horse, law, caught",
              words: ["horse", "law", "caught"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Put each word into the short /ɒ/ group or the long /ɔː/ group: not · horse · hot · law · bomb · caught",
              answer: [
                "Short /ɒ/: not, hot, bomb.",
                "Long /ɔː/: horse, law, caught.",
              ],
            },
            {
              label: "Spelling",
              prompt: "Which three spellings make the long /ɔː/ sound in this box, and which letter is silent in bomb?",
              answer: "The spellings or (horse), aw (law) and augh (caught) all make /ɔː/. The final b in bomb is silent.",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Reading · Before you read: adverbs of frequency chart",
          intro:
            "Pupil's Book page 10, exercise 5. Examine how often each adverb happens from Sunday to Thursday before you fill in the sentences.",
          head: ["Adverb", "Sun", "Mon", "Tue", "Wed", "Thu"],
          rows: [
            { label: "Always", cells: ["✓", "✓", "✓", "✓", "✓"], tone: "teal" },
            { label: "Usually", cells: ["✓", "✓", "✓", "✓", "✗"], tone: "ochre" },
            { label: "Sometimes", cells: ["✓", "✗", "✓", "✗", "✓"], tone: "ink" },
            { label: "Never", cells: ["✗", "✗", "✗", "✗", "✗"], tone: "vermilion" },
          ],
          note:
            "Always = every day (5 out of 5) · Usually = most days (4 out of 5) · Sometimes = some days (3 out of 5) · Never = not on any day (0 out of 5).",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Before you read: fill in the blanks",
          intro:
            "Use the ticks and crosses under each blank in the book to choose always, usually, sometimes or never.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "I ……………… get up at six o'clock. (✓ ✓ ✓ ✓ ✓)",
              answer: "always",
            },
            {
              label: "2",
              prompt: "I ……………… do my homework in the afternoon. (✓ ✓ ✓ ✓ ✗)",
              answer: "usually",
            },
            {
              label: "3",
              prompt: "I ……………… chat with my friends online. (✓ ✗ ✓ ✗ ✓)",
              answer: "sometimes",
            },
            {
              label: "4",
              prompt: "I ……………… go to bed late. (✗ ✗ ✗ ✗ ✗)",
              answer: "never",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Mira's Friday",
          intro:
            "Pupil's Book page 10, exercise 6. Read Mira's paragraph carefully and do the two tasks below. (Note: the printed book spells garage and housework without one letter; the clean spelling is used here.)",
          paragraphs: [
            "I am Mira, I love Friday. It's a holiday. I don't get up early. I usually take a shower and have breakfast with my family. Then I tidy my room and my brother cleans the garage, he doesn't ask me to help him. In the afternoon, I sometimes go out with my family on a picnic. We like to spend time together. In the evening, my father watches the news. My mother doesn't watch the news, she likes to cook dinner. The whole family shares in the housework. We never go to bed early on Thursdays so we always watch a film after dinner.",
          ],
          keyWords: ["holiday", "tidy my room", "garage", "picnic", "housework"],
          tasks: [
            {
              label: "a · 1",
              prompt: "True (T) or false (F): Mira likes weekends.",
              answer: "True — she loves Friday because it is a holiday.",
            },
            {
              label: "a · 2",
              prompt: "True (T) or false (F): She doesn't tidy her bedroom.",
              answer: "False — she tidies her room after breakfast.",
            },
            {
              label: "a · 3",
              prompt: "True (T) or false (F): Her mother doesn't cook dinner.",
              answer: "False — her mother likes to cook dinner.",
            },
            {
              label: "a · 4",
              prompt: "True (T) or false (F): Her dad watches the news.",
              answer: "True — in the evening, her father watches the news.",
            },
            {
              label: "a · 5",
              prompt: "True (T) or false (F): Mira goes to bed early on Saturdays.",
              answer:
                "False (not on Thursdays; the text says they never go to bed early on Thursdays, before Friday's holiday — on school nights like Saturday night they sleep early, or false because the text talks about Thursdays, not Saturdays).",
            },
          ],
          taskVariant: "tf",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Tell who",
          intro:
            "Pupil's Book page 10, exercise 6b. Write who does each action according to Mira's text.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "……………… loves Friday.",
              answer: "Mira",
            },
            {
              label: "2",
              prompt: "……………… cleans the house / shares in the housework.",
              answer: "The whole family (Mira tidies her room and her brother cleans the garage).",
            },
            {
              label: "3",
              prompt: "……………… doesn't watch news.",
              answer: "Mira's mother",
            },
            {
              label: "4",
              prompt: "……………… cooks dinner.",
              answer: "Mira's mother",
            },
            {
              label: "5",
              prompt: "……………… goes to bed early.",
              answer: "Nobody on Thursdays — the whole family never goes to bed early on Thursdays.",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · The present simple tense",
          intro:
            "Pupil's Book page 11. We use the present simple to talk about daily routines and habits.",
          columns: [
            {
              heading: "I / you / we / they",
              formula: "base verb · don't + verb · Do … + verb?",
              examples: [
                { en: "I drink milk in the morning.", ar: "أشرب الحليب في الصباح." },
                { en: "I don't drink milk in the morning.", ar: "لا أشرب الحليب في الصباح." },
                { en: "Do you drink milk in the morning?", ar: "هل تشرب الحليب في الصباح؟" },
              ],
            },
            {
              heading: "He / she / it",
              formula: "verb + -s / -es · doesn't + verb · Does … + verb?",
              examples: [
                { en: "He drinks milk in the morning.", ar: "هو يشرب الحليب في الصباح." },
                { en: "He doesn't drink milk in the morning.", ar: "هو لا يشرب الحليب في الصباح." },
                { en: "Does he drink milk in the morning?", ar: "هل يشرب الحليب في الصباح؟" },
              ],
            },
          ],
          note:
            "Watch out: have becomes has with he, she and it (Toni always has dinner). After doesn't and Does, the verb returns to its base form without -s: He doesn't drink · Does she play?",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose between brackets",
          intro: "Pupil's Book page 11, exercise 7. Choose the correct present simple form.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Lili never (play – plays) the piano at night.",
              options: ["play", "plays"],
              answer: "plays",
            },
            {
              label: "2",
              prompt: "(Does – Do) they go to the swimming pool on Fridays?",
              options: ["Does", "Do"],
              answer: "Do",
            },
            {
              label: "3",
              prompt: "Toni always (have – has) dinner.",
              options: ["have", "has"],
              answer: "has",
            },
            {
              label: "4",
              prompt: "Rida and Talin (help – helps) their parents in the kitchen.",
              options: ["help", "helps"],
              answer: "help",
            },
            {
              label: "5",
              prompt: "We (doesn't – don't) go to school by bus.",
              options: ["doesn't", "don't"],
              answer: "don't",
            },
            {
              label: "6",
              prompt: "(Does – Do) she play basketball?",
              options: ["Does", "Do"],
              answer: "Does",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Put the words in the right order",
          intro:
            "Pupil's Book page 11, exercise 8. Put the words in the right order. Remember that adverbs of frequency (always, usually, sometimes, never) come before the main verb.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "evening. / usually / pack / the / I / bag / my / in",
              answer: "I usually pack my bag in the evening.",
            },
            {
              label: "2",
              prompt: "sometimes / breakfast. / don't / We / have",
              answer: "Sometimes we don't have breakfast. (or: We sometimes don't have breakfast.)",
            },
            {
              label: "3",
              prompt: "they / Do / go / on / school / to / foot?",
              answer: "Do they go to school on foot?",
            },
            {
              label: "4",
              prompt: "Jad / football / always / every / plays / weekend",
              answer: "Jad always plays football every weekend.",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write sentences about your daily routine",
          intro:
            "Pupil's Book page 11, exercise 9. Complete the starter lines from the book, then expand them into a full paragraph about your morning, afternoon and evening routine using adverbs of frequency.",
          bank: [
            "always",
            "usually",
            "sometimes",
            "never",
            "wake up",
            "have breakfast",
            "pack my bag",
            "do my homework",
            "set the table",
            "go to bed early",
          ],
          modelTitle: "The starter frame from the book",
          model: [
            "1. I usually wake up at six o'clock in the morning.",
            "2. I sometimes ………………………………….",
            "3. I ………………………………… in the afternoon.",
            "4. I ………………………………….",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "I usually wake up at six o'clock in the morning. First, I wash my face, brush my teeth and get dressed in my school uniform. I always have breakfast with my mother and my sister before we leave the house at half past seven. I go to school on foot because our school is near our street. In the afternoon, I usually have lunch at two o'clock and then I do my homework quietly at my desk. After that, I sometimes play football with my friends in the neighbourhood. In the evening, I help my mother set the table for dinner, and I never go to bed late on school nights.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Every weekday follows a clear and happy routine in our house. I usually wake up at six o'clock in the morning, make my bed and take a quick shower. I sometimes drink a glass of warm milk and eat cheese sandwiches for breakfast. At quarter to eight, I carry my bag and walk to school with my cousin. In the afternoon, I always finish my homework first so the rest of the day is free. I sometimes read a storybook or chat online with my classmates for half an hour. In the evening, our whole family eats dinner together, watches a short programme and goes to sleep at nine o'clock.",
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
          kind: "matchingExercise",
          title: "Vocabulary · Read and match",
          intro:
            "Workbook page 11, exercise 1. Match each daily routine phrase on the left with its picture on the right.",
          rightPool: [
            "Picture A — a boy tucking in the covers and getting into bed at night",
            "Picture B — a boy putting books into his school backpack",
            "Picture C — a plate, glass, fork, spoon and knife on a mat",
            "Picture D — two children chatting in message bubbles on a screen",
            "Picture E — a boy putting on his shirt and trousers",
            "Picture F — a shower head spraying water over a tub",
            "Picture G — a boy stretching beside his bed as he wakes up",
          ],
          pairs: [
            {
              left: "1. Get up",
              answer: "Picture G — a boy stretching beside his bed as he wakes up",
            },
            {
              left: "2. Have a shower",
              answer: "Picture F — a shower head spraying water over a tub",
            },
            {
              left: "3. Pack a bag",
              answer: "Picture B — a boy putting books into his school backpack",
            },
            {
              left: "4. Go to bed",
              answer: "Picture A — a boy tucking in the covers and getting into bed at night",
            },
            {
              left: "5. Chat online",
              answer: "Picture D — two children chatting in message bubbles on a screen",
            },
            {
              left: "6. Get dressed",
              answer: "Picture E — a boy putting on his shirt and trousers",
            },
            {
              left: "7. Set the table",
              answer: "Picture C — a plate, glass, fork, spoon and knife on a mat",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · What time is it?",
          intro:
            "Workbook page 12, exercise 3. Use the twelve time phrases from the blue box: write each phrase in its place around the clock dial from 12 clockwise (1 = 5 minutes, 2 = 10 minutes …), then look at the clock below.",
          bank: [
            "o'clock",
            "five past",
            "ten past",
            "quarter past",
            "twenty past",
            "twenty-five past",
            "half past",
            "twenty-five to",
            "twenty to",
            "quarter to",
            "ten to",
            "five to",
          ],
          items: [
            { label: "12", prompt: "At 12 (top box):", answer: "o'clock" },
            { label: "1", prompt: "At 1 (5 minutes):", answer: "five past" },
            { label: "2", prompt: "At 2 (10 minutes):", answer: "ten past" },
            { label: "3", prompt: "At 3 (15 minutes):", answer: "quarter past" },
            { label: "4", prompt: "At 4 (20 minutes):", answer: "twenty past" },
            { label: "5", prompt: "At 5 (25 minutes):", answer: "twenty-five past" },
            { label: "6", prompt: "At 6 (30 minutes):", answer: "half past" },
            { label: "7", prompt: "At 7 (35 minutes):", answer: "twenty-five to" },
            { label: "8", prompt: "At 8 (40 minutes):", answer: "twenty to" },
            { label: "9", prompt: "At 9 (45 minutes):", answer: "quarter to" },
            { label: "10", prompt: "At 10 (50 minutes):", answer: "ten to" },
            { label: "11", prompt: "At 11 (55 minutes):", answer: "five to" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Look at the picture of the clock",
          intro: "Look at the picture of the clock in exercise 3 and answer the questions.",
          image: {
            src: wbClock,
            alt: "A round black-and-white clock face with the short hour hand pointing to 5 and the long minute hand pointing to 12, surrounded by twelve empty blue label boxes.",
            caption: "Workbook clock: twelve labels around the dial, hands at five o'clock",
          },
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "What time is it on the clock?",
              answer: "It's five o'clock. (The hour hand points to 5 and the minute hand points to 12.)",
            },
            {
              label: "2",
              prompt: "Which side of the clock uses past, and which side uses to?",
              answer: "The right side (1 to 6) uses past; the left side (7 to 11) uses to.",
            },
          ],
        },
        {
          kind: "choiceBoard",
          title: "Listening · Listen and choose",
          intro:
            "Workbook page 12, exercise 4. Listen to Sami talk about his weekday habits and choose a or b. The platform's script is printed under the task.",
          items: [
            {
              label: "1",
              prompt: "“On school days, my alarm rings early. I always get up at six o'clock.”",
              choices: [
                { label: "a", text: "I never get up at six o'clock." },
                { label: "b", text: "I always get up at six o'clock." },
              ],
              answer: "b. I always get up at six o'clock.",
            },
            {
              label: "2",
              prompt: "“After school I study first, and I never play football in the afternoon on weekdays.”",
              choices: [
                { label: "a", text: "I never play football in the afternoon." },
                { label: "b", text: "I always play football in the afternoon." },
              ],
              answer: "a. I never play football in the afternoon.",
            },
            {
              label: "3",
              prompt: "“After dinner, I usually chat with my friends online for twenty minutes.”",
              choices: [
                { label: "a", text: "I usually chat with my friends online." },
                { label: "b", text: "I never chat with my friends online." },
              ],
              answer: "a. I usually chat with my friends online.",
            },
            {
              label: "4",
              prompt: "“Only on Thursday night, I sometimes go to bed late.”",
              choices: [
                { label: "a", text: "I usually go to bed late." },
                { label: "b", text: "I sometimes go to bed late." },
              ],
              answer: "b. I sometimes go to bed late.",
            },
          ],
          note:
            "Script: 1 “I always get up at six o'clock.” · 2 “I never play football in the afternoon.” · 3 “I usually chat with my friends online.” · 4 “I sometimes go to bed late.”",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Dana's week chart",
          intro:
            "Workbook page 12, exercise 5. Look at Dana's chart from Sunday to Thursday. Don't forget to add -s or -es to the verb because the subject is Dana (she)!",
          head: ["Activity", "Sun.", "Mon.", "Tues.", "Wed.", "Thur."],
          rows: [
            { label: "Get up", cells: ["✓", "✓", "✓", "✓", "✓"], tone: "teal" },
            { label: "Pack", cells: ["✓", "✓", "✓", "✓", "✗"], tone: "ochre" },
            { label: "Go to school", cells: ["✓", "✗", "✓", "✗", "✓"], tone: "ink" },
            { label: "Watch", cells: ["✗", "✗", "✗", "✗", "✗"], tone: "vermilion" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Fill in the frequency adverbs and verbs",
          intro:
            "Complete the four sentences under Dana's chart with the right frequency adverb AND the third-person singular verb.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "Dana ……………… ……………… early in the morning. (example)",
              answer: "always gets up",
            },
            {
              label: "2",
              prompt: "She ……………… ……………… her bag in the evening.",
              answer: "usually packs",
            },
            {
              label: "3",
              prompt: "She ……………… ……………… on foot.",
              answer: "sometimes goes to school",
            },
            {
              label: "4",
              prompt: "She ……………… ……………… television at night.",
              answer: "never watches",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Reorder Dalia's daily routine",
          intro:
            "Workbook page 11, exercise 2. Number the six sentences from 1 to 6 to put Dalia's day in the right order from morning to night.",
          variant: "fill",
          items: [
            {
              label: "1st",
              prompt: "First action in the morning (a / b / c / d / e / f):",
              answer: "c. Dalia always wakes up early.",
            },
            {
              label: "2nd",
              prompt: "Second action in the morning:",
              answer: "a. She usually has breakfast and makes her bed.",
            },
            {
              label: "3rd",
              prompt: "Third action — leaving for the day:",
              answer: "f. She goes to school.",
            },
            {
              label: "4th",
              prompt: "Fourth action — after school:",
              answer: "b. In the afternoon, she studies and sometimes she plays the piano.",
            },
            {
              label: "5th",
              prompt: "Fifth action — later in the day:",
              answer: "e. In the evening, she sometimes chats with her friends online.",
            },
            {
              label: "6th",
              prompt: "Sixth action — at night:",
              answer: "d. She never goes to bed late.",
            },
          ],
          note: "Full order in the checkboxes: a = 2 · b = 4 · c = 1 · d = 6 · e = 5 · f = 3.",
        },
        {
          kind: "readingPassage",
          title: "Reading · Emma the nurse",
          intro:
            "Workbook page 13, exercise 6a. Read Emma's text. The eight numbered mistakes from the workbook are printed in bold — write the correct form for each one.",
          paragraphs: [
            "Hi! I am Emma. I am a nurse. I usually **(1) wakes** up at 6:30, but at weekends, I **(2) not get** up early. I brush my teeth and have breakfast. Then I get dressed and go to work. I **(3) doesn't have a** car, so I go to hospital with my friend, Sally, in her car.",
            "Sally and I **(4) starts** work at 8:00. We **(5) helps** doctors and take care of sick people. We always have lunch break at 1:00. We go back home at 5:00. I take a shower and Sally sets the table, then we have dinner at 6:30. In the evening, I watch TV, and Sally **(7) read** a book. We go to bed at 10:00.",
            "What **(8) does** you do in your day?",
          ],
          keyWords: ["nurse", "hospital", "brush my teeth", "lunch break", "take care of"],
          tasks: [
            { label: "1", prompt: "I usually (1) wakes up → ?", answer: "wake" },
            { label: "2", prompt: "I (2) not get up early → ?", answer: "don't get" },
            { label: "3", prompt: "I (3) doesn't have a car → ?", answer: "don't have a" },
            { label: "4", prompt: "Sally and I (4) starts work → ?", answer: "start" },
            { label: "5", prompt: "We (5) helps doctors → ?", answer: "help" },
            {
              label: "6",
              prompt: "Line 6 in the workbook box (notice the text jumps from 5 to 7):",
              answer:
                "No mistake 6 is underlined in the printed paragraph (the numbering jumps from 5 to 7); if your teacher counts “take care” or “go to the hospital”, follow class instructions, or leave 6 for 7 = reads and 8 = do.",
            },
            { label: "7", prompt: "Sally (7) read a book → ?", answer: "reads" },
            { label: "8", prompt: "What (8) does you do → ?", answer: "do" },
          ],
          taskVariant: "fill",
        },
        {
          kind: "referenceBoard",
          title: "Reading · Fill in Emma's daily routine",
          intro:
            "Workbook page 13, exercise 6b. Complete the three columns of Emma's day using third-person singular verbs, matching the book's examples (Wakes up · Has lunch · Takes a shower).",
          head: ["Time of day", "Emma's routine"],
          rows: [
            {
              label: "In the morning",
              cells: [
                "Wakes up at 6:30 · Brushes her teeth and has breakfast · Gets dressed and goes to work / hospital at 8:00 · Helps doctors and takes care of sick people",
              ],
              tone: "teal",
            },
            {
              label: "In the afternoon",
              cells: [
                "Has lunch at 1:00 · Goes back home at 5:00",
              ],
              tone: "ochre",
            },
            {
              label: "In the evening",
              cells: [
                "Takes a shower · Has dinner at 6:30 · Watches TV · Goes to bed at 10:00",
              ],
              tone: "ink",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write about your daily routine",
          intro:
            "Workbook page 13, exercise 7. Complete the six lines for morning, afternoon and evening, then join them into a complete paragraph.",
          bank: [
            "In the morning",
            "In the afternoon",
            "In the evening",
            "brush my teeth",
            "have breakfast",
            "go to school",
            "do my homework",
            "watch TV",
            "go to bed",
          ],
          modelTitle: "The frame from the workbook",
          model: [
            "In the morning, I ………………………………………………….",
            "I ……………………………………………………………………….",
            "In the afternoon, I ……………………………………………….",
            "I ……………………………………………………………………….",
            "In the evening, I ………………………………………………….",
            "I ……………………………………………………………………….",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "In the morning, I always wake up at half past six, wash my face and brush my teeth. I get dressed, eat a healthy breakfast with my parents and walk to school with my best friend at half past seven. In the afternoon, I come back home at two o'clock and have lunch with my family. I usually rest for twenty minutes, and then I do all my homework carefully. In the evening, I sometimes help my mother in the kitchen and set the table. I read a few pages of a story and go to bed at nine o'clock.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "In the morning, I get up early at six o'clock and make my bed straight away. I take a warm shower, put on my uniform and drink a cup of tea with cheese and olives before the school bus arrives. In the afternoon, I have a delicious lunch with my brother and talk about our lessons at school. I always finish my English and maths exercises before five o'clock, and I sometimes ride my bicycle in our courtyard. In the evening, I pack my school bag for the next day, chat briefly with my cousins and sleep early.",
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
        { en: "daily routine", ar: "الروتين اليومي" },
        { en: "to get up", ar: "ينهض من الفراش" },
        { en: "to wake up", ar: "يستيقظ" },
        { en: "to have a shower", ar: "يأخذ حماماً / يستحم" },
        { en: "to get dressed", ar: "يرتدي ملابسه" },
        { en: "to brush my teeth", ar: "أنظف أسناني بالفرشاة" },
        { en: "to make my bed", ar: "أرتب سريري" },
        { en: "to pack my bag", ar: "أوضّب حقيبتي" },
        { en: "to have breakfast", ar: "يتناول الفطور" },
        { en: "to have lunch", ar: "يتناول الغداء" },
        { en: "to have dinner", ar: "يتناول العشاء" },
        { en: "to set the table", ar: "يُعدّ المائدة" },
        { en: "to cook dinner", ar: "يطهو العشاء" },
        { en: "to tidy my room", ar: "أرتب غرفتي" },
        { en: "to do homework", ar: "يحل الواجب المنزلي" },
        { en: "to chat online", ar: "يدردش عبر الإنترنت" },
        { en: "to go to bed", ar: "يذهب إلى النوم" },
        { en: "on foot", ar: "سيراً على الأقدام" },
        { en: "always", ar: "دائماً" },
        { en: "usually", ar: "عادةً" },
        { en: "sometimes", ar: "أحياناً" },
        { en: "never", ar: "أبداً" },
        { en: "quarter past", ar: "والربع (بعد الساعة)" },
        { en: "half past", ar: "والنصف" },
        { en: "quarter to", ar: "إلا ربعاً" },
        { en: "holiday", ar: "عطلة" },
        { en: "weekend", ar: "عطلة نهاية الأسبوع" },
        { en: "picnic", ar: "نزهة" },
        { en: "garage", ar: "مرآب السيارات (الكراج)" },
        { en: "housework", ar: "الأعمال المنزلية" },
        { en: "nurse", ar: "ممرضة" },
        { en: "hospital", ar: "مستشفى" },
        { en: "not", ar: "ليس / لا" },
        { en: "bomb", ar: "قنبلة (حرف b الأخير صامت)" },
        { en: "horse", ar: "حصان" },
        { en: "law", ar: "قانون" },
        { en: "caught", ar: "أمسكَ / اصطادَ" },
      ],
      grammar: [
        {
          title: "The present simple tense · routines and habits",
          explanation:
            "We use the present simple to talk about things we do every day, every week or as part of our routine.\n\nWith I, you, we and they, we use the base form of the verb: I get up, we go, they help.\n\nWith he, she and it, we add -s or -es to the verb: he gets up, she watches, she goes. Have changes to has: Toni always has dinner.",
          examples: [
            { en: "I drink milk in the morning.", ar: "أشرب الحليب في الصباح." },
            { en: "He drinks milk in the morning.", ar: "هو يشرب الحليب في الصباح." },
            { en: "Sally sets the table, and Emma watches TV.", ar: "سالي تعدّ المائدة، وإيما تشاهد التلفاز." },
            { en: "Dana sometimes goes to school on foot.", ar: "دانا تذهب إلى المدرسة أحياناً سيراً على الأقدام." },
          ],
        },
        {
          title: "Present simple · negatives and questions",
          explanation:
            "For negatives, use don't with I / you / we / they, and doesn't with he / she / it. For questions, put Do or Does before the subject.\n\nImportant rule: after don't, doesn't, Do and Does, the main verb is ALWAYS in the base form without -s!",
          examples: [
            { en: "We don't go to school by bus.", ar: "نحن لا نذهب إلى المدرسة بالحافلة." },
            { en: "My mother doesn't watch the news.", ar: "أمي لا تشاهد الأخبار." },
            { en: "Do they go to school on foot?", ar: "هل يذهبون إلى المدرسة سيراً على الأقدام؟" },
            { en: "Does she play basketball?", ar: "هل تلعب كرة السلة؟" },
          ],
        },
        {
          title: "Adverbs of frequency · always, usually, sometimes, never",
          explanation:
            "Adverbs of frequency tell us how often something happens:\n• always (100% — every day)\n• usually (about 80% — most days)\n• sometimes (about 50% — some days)\n• never (0% — not on any day; never is already negative, so we do NOT use don't/doesn't with it).\n\nPosition: put the adverb BEFORE the main verb: I always sleep at nine o'clock. Lili never plays the piano at night.",
          examples: [
            { en: "I always get up at six o'clock.", ar: "أستيقظ دائماً في الساعة السادسة." },
            { en: "I usually pack my bag in the evening.", ar: "أوضّب حقيبتي عادةً في المساء." },
            { en: "I sometimes chat with my friends online.", ar: "أدردش أحياناً مع أصدقائي عبر الإنترنت." },
            { en: "Lili never plays the piano at night.", ar: "ليلي لا تعزف على البيانو في الليل أبداً." },
          ],
        },
        {
          title: "Telling the time and time prepositions",
          explanation:
            "Use o'clock on the hour (six o'clock). For minutes 1–30, use past the hour: five past, ten past, quarter past, twenty past, twenty-five past, half past. For minutes 31–59, count the minutes remaining to the NEXT hour: twenty-five to, twenty to, quarter to, ten to, five to.\n\nPrepositions of time in routines:\n• at + clock times and night/weekends (at six o'clock, at twenty to eight, at night, at weekends)\n• in + parts of the day (in the morning, in the afternoon, in the evening)\n• on + days of the week (on Fridays, on Thursdays).",
          examples: [
            { en: "What time do you go to school? — I go to school at twenty to eight.", ar: "متى تذهب إلى المدرسة؟ — أذهب إلى المدرسة في الثامنة إلا ثلثاً." },
            { en: "We always have lunch at one o'clock.", ar: "نتناول الغداء دائماً في الساعة الواحدة تماماً." },
            { en: "What do you usually do in the morning?", ar: "ماذا تفعل عادةً في الصباح؟" },
            { en: "We never go to bed early on Thursdays.", ar: "لا نذهب إلى النوم باكراً أبداً أيام الخميس." },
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
          title: "Lesson Test · Unit 3 · Daily Routines",
          intro:
            "Ten questions from Unit 3 — daily routines, frequency adverbs, telling the time, reading and the present simple. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Before dinner, I put the plates, forks and glasses on the mat. I ______.",
              options: ["pack my bag", "set the table", "get dressed", "make my bed"],
              answer: "set the table",
              explanation: "Putting plates, glasses and cutlery out for a meal is setting the table.",
            },
            {
              prompt: "How do we read the time 7:40 in words?",
              options: ["twenty past seven", "forty to eight", "twenty to eight", "quarter to eight"],
              answer: "twenty to eight",
              explanation: "7:40 is twenty minutes before eight o'clock: twenty to eight.",
            },
            {
              prompt: "Which adverb of frequency means 0% (not on any day of the week)?",
              options: ["always", "usually", "sometimes", "never"],
              answer: "never",
              explanation: "Never means not at any time (✗ ✗ ✗ ✗ ✗ on the chart).",
            },
            {
              prompt: "Choose the correct sentence: Lili ______ the piano at night.",
              options: ["never play", "never plays", "plays never", "don't never play"],
              answer: "never plays",
              explanation: "With Lili (she) the verb takes -s, and never comes before the main verb.",
            },
            {
              prompt: "Toni always ______ dinner with his family.",
              options: ["have", "has", "having", "is have"],
              answer: "has",
              explanation: "The third-person singular of have is has.",
            },
            {
              prompt: "______ they go to the swimming pool on Fridays?",
              options: ["Does", "Do", "Is", "Has"],
              answer: "Do",
              explanation: "With they, present simple questions begin with Do.",
            },
            {
              prompt: "Choose the correct negative sentence.",
              options: [
                "My mother doesn't watches the news.",
                "My mother don't watch the news.",
                "My mother doesn't watch the news.",
                "My mother not watch the news.",
              ],
              answer: "My mother doesn't watch the news.",
              explanation: "My mother (she) takes doesn't + base verb watch.",
            },
            {
              prompt: "In Mira's text, why does Mira love Friday?",
              options: [
                "Because she goes to school early.",
                "Because it's a holiday and she spends time with her family.",
                "Because her brother asks her to clean the garage.",
                "Because she goes to bed early on Thursdays.",
              ],
              answer: "Because it's a holiday and she spends time with her family.",
              explanation: "Mira says: “I love Friday. It's a holiday. I don't get up early … We like to spend time together.”",
            },
            {
              prompt: "Which word has the long vowel sound /ɔː/ like horse and law?",
              options: ["not", "hot", "bomb", "caught"],
              answer: "caught",
              explanation: "Horse, law and caught share the long /ɔː/ sound; not, hot and bomb have short /ɒ/.",
            },
            {
              prompt: "Choose the sentence with the words in the right order.",
              options: [
                "I pack usually my bag in the evening.",
                "I usually pack my bag in the evening.",
                "Usually my bag I pack in the evening.",
                "I pack my bag in usually the evening.",
              ],
              answer: "I usually pack my bag in the evening.",
              explanation: "Subject + adverb of frequency + main verb + object + time phrase.",
            },
          ],
        },
      ],
    },
  ],
};
