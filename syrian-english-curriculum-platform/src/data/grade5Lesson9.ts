import type { Lesson } from "./curriculum";
import instruments from "../assets/g5-l9-p1-instruments.jpg";
import concertTalk from "../assets/g5-l9-p2-kids-scene.jpg";
import bandStage from "../assets/g5-l9-p3-band-stage.jpg";
import goingToPics from "../assets/g5-l9-p4-going-to-pics.jpg";
import misspelled from "../assets/g5-l9-w1-misspelled.jpg";
import actOut from "../assets/g5-l9-w2-act-out.jpg";
import talkPics from "../assets/g5-l9-w3-talk-pics.jpg";
import listenBoxes from "../assets/g5-l9-w4-listen-boxes.jpg";
import lilysList from "../assets/g5-l9-w5-lilys-list.jpg";

/* =========================================================================
   GRADE 5 · LESSON 9 — UNIT 9 · MUSIC
   Pupil's Book pp. 30–32 · Workbook pp. 30–33
   -------------------------------------------------------------------------
   Built in the platform's own design, like Grade 8 Lesson 1:
   an opening board, listening tasks with printed scripts, speaking tasks
   with the book's illustrations, a pronunciation sound board (/æ/ and /ɑː/),
   the reading “My friends and I are in a band called MJ” with its own
   tasks, be going to as a grammar board, the Workbook readings “People
   listen to music” and Lily's list with their tasks, writing with two
   85+ word model answers each, and a ten-question interactive Lesson Test.
   All illustrations are taken from the book pages.
   ========================================================================= */

export const GRADE_5_LESSON_9: Lesson = {
  id: "g5-l9",
  number: 9,
  title: "Unit 9 · Music",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Music",
          subtitle: "Pupil's Book · Unit 9 opening",
          quotes: [
            {
              text: "Without music, life would be a mistake.",
              author: "Friedrich Nietzsche",
            },
            {
              text: "Music expresses that which cannot be put into words.",
              author: "Victor Hugo",
            },
            {
              text: "Where words fail, music speaks.",
              author: "Hans Christian Andersen",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about the concert and what you are going to do.",
            "Listening: choosing the speaker and repeating the names of the instruments.",
            "Vocabulary: instruments (piano, violin, tambourine, flute, keyboard, drum) and music styles.",
            "Reading: “My friends and I are in a band called MJ” — a concert at the Smile Theatre.",
            "Grammar: be going to for plans in the future — am / is / are + going to + verb.",
            "Pronunciation: the sounds /æ/ in cat, mat, bat and /ɑː/ in car, far, jar.",
            "Writing: complete the paragraph about your plans for tomorrow.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and choose the speaker",
          intro:
            "Pupil's Book page 30, exercise 1. Listen to the platform's script (your teacher reads it) and choose the right speaker — Salma, Sally or Danny — for each sentence.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "“I am going to play the violin.”",
              options: ["a Salma", "b Sally", "c Danny"],
              answer: "a Salma",
            },
            {
              label: "2",
              prompt: "“Are you going to play the tambourine?”",
              options: ["a Salma", "b Sally", "c Danny"],
              answer: "b Sally",
            },
            {
              label: "3",
              prompt: "“I am going to play the drums.”",
              options: ["a Danny", "b Sally", "c Salma"],
              answer: "a Danny",
            },
            {
              label: "4",
              prompt: "“Lily is going to play the flute.”",
              options: ["a Sally", "b Danny", "c Salma"],
              answer: "c Salma",
            },
          ],
          note:
            "Script: “1 Salma: I am going to play the violin. 2 Sally: Are you going to play the tambourine? — Yes, I am! 3 Danny: I am going to play the drums. 4 Salma: Lily is going to play the flute.”",
        },
        {
          kind: "image",
          src: instruments,
          alt: "A row of six musical instruments with their names: piano, violin, tambourine, flute, keyboard and drum.",
          caption: "Listen and repeat the instrument words",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and repeat",
          intro:
            "Pupil's Book page 30, exercise 2. Listen to the six instrument words below and repeat each one after the speaker.",
          variant: "open",
          items: [
            { label: "1", prompt: "piano", answerLabel: "Say it", answer: "piano — Dana is going to play the piano." },
            { label: "2", prompt: "violin", answerLabel: "Say it", answer: "violin — Salma is going to play the violin." },
            { label: "3", prompt: "tambourine", answerLabel: "Say it", answer: "tambourine — a small round drum you shake." },
            { label: "4", prompt: "flute", answerLabel: "Say it", answer: "flute — Lily is going to play the flute." },
            { label: "5", prompt: "keyboard", answerLabel: "Say it", answer: "keyboard — an instrument like a small piano." },
            { label: "6", prompt: "drum", answerLabel: "Say it", answer: "drum — Naya is going to play the drums." },
          ],
          note:
            "Script: “One — piano. Two — violin. Three — tambourine. Four — flute. Five — keyboard. Six — drum.”",
        },
        {
          kind: "image",
          src: concertTalk,
          alt: "A girl and a boy talking: the girl asks what he is going to do in the concert, and the boy answers that he is going to play the guitar.",
          caption: "Ask and answer about the concert",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro:
            "Pupil's Book page 30, exercise 3. Practise the dialogue in the picture with your partner, then answer with your own plan for the concert.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "What are you going to do in the concert?",
              answerLabel: "Book model",
              answer: "I am going to play the guitar.",
            },
            {
              label: "2",
              prompt: "Your turn: What is your partner going to do?",
              answerLabel: "Suggested answer",
              answer: "He / She is going to sing. (answers vary)",
            },
            {
              label: "3",
              prompt: "Ask: Are you going to play the drums?",
              answerLabel: "Suggested answer",
              answer: "Yes, I am. / No, I'm not. I am going to play the keyboard. (answers vary)",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /æ/ and /ɑː/",
          intro:
            "Pupil's Book page 30, pronunciation box. The sound /æ/ is short and open, with the mouth wide: cat, mat, bat. The sound /ɑː/ is long and open, with the mouth round: car, far, jar. Say each word and listen to the vowel.",
          groups: [
            {
              label: "/æ/",
              hint: "cat · mat · bat — short, wide mouth",
              words: ["cat", "mat", "bat"],
            },
            {
              label: "/ɑː/",
              hint: "car · far · jar — long, open mouth",
              words: ["car", "far", "jar"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Put each word into /æ/ or /ɑː/: jar · bat · car · cat · far · mat",
              answer: ["/æ/: bat, cat, mat.", "/ɑː/: jar, car, far."],
            },
            {
              label: "Say it",
              prompt: "Read the sentence and find the /æ/ words: “The fat cat sat on the mat.”",
              answer: "fat, cat, sat and mat all have the /æ/ sound.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Before you read, answer the questions",
          intro: "Pupil's Book page 31, exercise 5. Answer the two questions before you read the text.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "What is your favourite musical instrument? Can you play it?",
              answerLabel: "Suggested answer",
              answer: "My favourite instrument is the guitar. Yes, I can play it a little. (answers vary)",
            },
            {
              label: "2",
              prompt: "What is your favourite band? Have you ever been to a concert?",
              answerLabel: "Suggested answer",
              answer: "My favourite band is … No, I haven't been to a concert yet. (answers vary)",
            },
          ],
        },
        {
          kind: "image",
          src: bandStage,
          alt: "Six children on a stage with a guitar, a piano and drums, performing together as a band in front of a curtain.",
          caption: "The band “MJ” at the Smile Theatre",
        },
        {
          kind: "readingPassage",
          title: "Reading · A band called MJ",
          intro: "Pupil's Book page 31, exercise 6. Read about the band “MJ” and do the tasks below.",
          paragraphs: [
            "My friends and I are in a band called “MJ”. We are going to play music next week in a concert at the “Smile Theatre”. We are excited. Lily is going to sing. She has a nice voice and she's good at singing. Amer wrote the song and Maha composed the music. I am going to play the guitar. I quite like it. Dana is going to play the piano and Naya is going to play the drums. They are talented. I am sure we will have fun. The audience will cheer and clap for us.",
          ],
          keyWords: ["band", "concert", "excited", "composed", "talented", "audience"],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Choose the correct answer a, b or c",
          intro: "Pupil's Book page 31, exercise 6a. Answer from the text about the band “MJ”.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "What is going to happen at the theatre?",
              options: ["a a play", "b a festival", "c a concert"],
              answer: "c a concert",
            },
            {
              label: "2",
              prompt: "When are they going to play in the theatre?",
              options: ["a next Monday", "b last Tuesday", "c next week"],
              answer: "c next week",
            },
            {
              label: "3",
              prompt: "Lily is the ………",
              options: ["a teacher", "b singer", "c player"],
              answer: "b singer",
            },
            {
              label: "4",
              prompt: "What did Maha do?",
              options: ["a She wrote the song", "b She played the guitar", "c She composed the music"],
              answer: "c She composed the music",
            },
          ],
          note: "“We are going to play music next week in a concert …” · “Lily is going to sing.” · “Amer wrote the song and Maha composed the music.”",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Match",
          intro:
            "Pupil's Book page 31, exercise 6b. Match each sentence on the left with its ending on the right. All three items of the right-hand list are used — one for each sentence.",
          rightPool: ["a in reading music books.", "b at singing.", "c playing the guitar."],
          pairs: [
            { left: "1 My friend is good", answer: "b at singing." },
            { left: "2 She quite likes", answer: "c playing the guitar." },
            { left: "3 I am interested", answer: "a in reading music books." },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · be going to — talking about plans",
          intro:
            "Pupil's Book page 32. We use be going to to talk about plans and things we have already decided to do in the future. The verb be changes with the subject (am / is / are), then going to, then the base form of the verb.",
          columns: [
            {
              heading: "1 · Affirmative",
              formula: "subject + am / is / are + going to + verb",
              examples: [
                { en: "I am going to play the guitar in the concert.", ar: "سأعزف على الجيتار في الحفل." },
                { en: "She is going to sing a song.", ar: "هي ستغني أغنية." },
                { en: "We are going to have a party tonight.", ar: "سنقضي حفلة الليلة." },
              ],
            },
            {
              heading: "2 · Negative",
              formula: "subject + am / is / are + not + going to + verb",
              examples: [
                { en: "She is not going to go to the concert.", ar: "هي لن تذهب إلى الحفل." },
                { en: "I am not going to play the drums.", ar: "لن أعزف على الطبل." },
              ],
            },
            {
              heading: "3 · Questions",
              formula: "Am / Is / Are + subject + going to + verb …?",
              examples: [
                { en: "What are you going to do in the concert?", ar: "ماذا ستفعل في الحفل؟" },
                { en: "Is she going to play the flute? — Yes, she is.", ar: "هل ستعزف على الناي؟ — نعم." },
              ],
            },
          ],
          note:
            "Careful! am goes with I, is goes with he / she / it, are goes with you / we / they: “I am going”, “She is going”, “They are going”. After going to, the verb never takes -s or -ing: “She is going to play”, not “She is going to plays”.",
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · Fill in the spaces with am, is or are",
          intro:
            "Pupil's Book page 32, exercise 7. Complete the four sentences with am, is or are before “going to”.",
          bank: ["am", "is", "are"],
          items: [
            { label: "1", prompt: "We ………… going to sing songs.", answer: "are" },
            { label: "2", prompt: "I ………… going to the beach.", answer: "am" },
            { label: "3", prompt: "He ………… going to play a guitar.", answer: "is" },
            { label: "4", prompt: "They ………… going swimming.", answer: "are" },
          ],
        },
        {
          kind: "image",
          src: goingToPics,
          alt: "Four pictures: a girl playing the guitar with the sentence “She is going to play the guitar”, a girl jumping, children singing together, and children at a party.",
          caption: "Look and write what they are going to do",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Look and write",
          intro:
            "Pupil's Book page 32, exercise 8. Look at the four pictures and write what each person or group is going to do. The first sentence is done for you.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 (the girl with the guitar):",
              answerLabel: "Book model",
              answer: "She is going to play the guitar.",
            },
            {
              label: "2",
              prompt: "Picture 2 (the girl jumping):",
              answerLabel: "Suggested answer",
              answer: "She is going to jump. / She is going to dance.",
            },
            {
              label: "3",
              prompt: "Picture 3 (the children singing together):",
              answerLabel: "Suggested answer",
              answer: "They are going to sing songs.",
            },
            {
              label: "4",
              prompt: "Picture 4 (the children at the party):",
              answerLabel: "Suggested answer",
              answer: "They are going to have a party.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct time expression",
          intro:
            "Pupil's Book page 32, exercise 9. Read each sentence and choose the correct time expression in brackets.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "I am going to sing in the concert ………",
              options: ["yesterday", "next week"],
              answer: "next week",
            },
            {
              label: "2",
              prompt: "We are going to go to the theatre ………",
              options: ["tomorrow", "last week"],
              answer: "tomorrow",
            },
            {
              label: "3",
              prompt: "She is going to listen to music ………",
              options: ["always", "in the evening"],
              answer: "in the evening",
            },
          ],
          note: "be going to talks about the future, so we use next week, tomorrow and in the evening — never yesterday or last week.",
        },
        {
          kind: "writingTask",
          title: "Writing · Complete the paragraph",
          intro:
            "Pupil's Book page 32, exercise 10. The book gives you the start of a paragraph about tomorrow. Continue it with your own plans — use be going to.",
          bank: [
            "Today, I have lots of things to do!",
            "I am going to …",
            "my friends are going to …",
            "We are going to …",
            "tomorrow",
          ],
          modelTitle: "The start from the book",
          model: [
            "Today, I have lots of things to do! I am going to clean my room because my friends are going to visit me tomorrow. We …",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Today, I have lots of things to do! I am going to clean my room because my friends are going to visit me tomorrow. We are going to play in the garden first, and then we are going to listen to music together. I am going to bring my new guitar and play the song we learned at school. My sister is going to make a big cake for us, and my brother is going to take photos of the party. In the evening we are going to watch a film about a famous band. I am sure we will have a wonderful day, and I am not going to sleep early because we will talk and laugh for a long time.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Today, I have lots of things to do! I am going to tidy my desk because my friends are going to visit me tomorrow. We are going to walk to the Smile Theatre in the morning because our class is going to give a small concert there. I am going to play the piano, Lina is going to sing, and Omar is going to play the drums. After the concert we are going to eat ice cream near the park. My mother is going to take a video of us, and we are going to watch it at home. I am going to practise my piece two times tonight, so I am not going to make a mistake on the stage.",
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
          kind: "image",
          src: misspelled,
          alt: "A table with six instruments and their misspelled names: tembourine, peano, flut, drams, keyboord and Violeen, with a dotted line under each word for the correction.",
          caption: "Correct the mistake — write the right spelling under each word",
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Correct the mistake",
          intro:
            "Workbook page 30, exercise 1. Each instrument name in the table is spelled wrongly. Write the correct spelling on the dotted line.",
          bank: ["tambourine", "piano", "flute", "drums", "keyboard", "violin"],
          items: [
            { label: "1", prompt: "tembourine", answer: "tambourine" },
            { label: "2", prompt: "peano", answer: "piano" },
            { label: "3", prompt: "flut", answer: "flute" },
            { label: "4", prompt: "drams", answer: "drums" },
            { label: "5", prompt: "keyboord", answer: "keyboard" },
            { label: "6", prompt: "Violeen", answer: "violin" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · People listen to music",
          intro: "Workbook page 31, exercise 2. Read the text and do the tasks below.",
          paragraphs: [
            "People listen to music when they are happy or sad. You can see musicians in the streets. They play all types of music, pop, hip hop, jazz and classical. The guitar, the flute, the piano and the harp are used to play western music. On the other hand, the oud, mizmar, qanun and tabla are used to play Arabian music. People go to concerts to listen to their favourite singers. Beethoven, Bach and Sayed Darwish are famous musicians throughout history.",
          ],
          keyWords: ["musicians", "types", "western", "Arabian", "concerts", "famous"],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Choose the correct answer",
          intro: "Workbook page 31, exercise 2a. Answer from the text “People listen to music”.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Pop, hip hop and jazz are ………",
              options: ["a musicians", "b types of music", "c places to play music"],
              answer: "b types of music",
            },
            {
              label: "2",
              prompt: "The oud, mizmar and qanun are ……… instruments.",
              options: ["a cooking", "b fishing", "c musical"],
              answer: "c musical",
            },
            {
              label: "3",
              prompt: "The flute and the piano are used to play ……… music.",
              options: ["a northern", "b western", "c southern"],
              answer: "b western",
            },
            {
              label: "4",
              prompt: "Beethoven and Darwish are ………",
              options: ["a doctors", "b teachers", "c musicians"],
              answer: "c musicians",
            },
          ],
          note: "“The guitar, the flute, the piano and the harp are used to play western music.” · “Beethoven, Bach and Sayed Darwish are famous musicians.”",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Fill in the spaces with the words in the box",
          intro:
            "Workbook page 31, exercise 2b. Complete the four sentences with the words from the book's box.",
          bank: ["concert", "famous", "musician", "favourite"],
          items: [
            { label: "1", prompt: "She listened to her …………… music.", answer: "favourite" },
            { label: "2", prompt: "He is a …………… singer.", answer: "famous" },
            { label: "3", prompt: "The …………… played the guitar in the street.", answer: "musician" },
            { label: "4", prompt: "They are going to a …………… tonight.", answer: "concert" },
          ],
        },
        {
          kind: "image",
          src: actOut,
          alt: "A boy holding a guitar and a girl talking: she asks what kind of music he likes and when he listens to music, and he answers pop music and in his free time.",
          caption: "Act out the conversation",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Act out the conversation",
          intro:
            "Workbook page 31, exercise 3. Practise the conversation in the picture with your partner, then ask the same questions with your own answers.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "What kind of music do you like?",
              answerLabel: "Book model",
              answer: "I like pop music.",
            },
            {
              label: "2",
              prompt: "When do you listen to music?",
              answerLabel: "Book model",
              answer: "I listen to music in my free time.",
            },
            {
              label: "3",
              prompt: "Your turn: What kind of music does your friend like?",
              answerLabel: "Suggested answer",
              answer: "He / She likes classical music. (answers vary)",
            },
          ],
        },
        {
          kind: "image",
          src: talkPics,
          alt: "Three pictures with captions: a boy with a guitar — “I am good at playing the guitar”, a boy with headphones — “He is interested in music”, a girl singing — “She likes singing.”",
          caption: "Look at the pictures and make sentences",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look at the pictures and make sentences",
          intro:
            "Workbook page 31, exercise 4. Use the words in the book's box — like, be good at, be interested in — to make a sentence about each picture.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 (the boy with the guitar):",
              answerLabel: "Book caption",
              answer: "I am good at playing the guitar.",
            },
            {
              label: "2",
              prompt: "Picture 2 (the boy with headphones):",
              answerLabel: "Book caption",
              answer: "He is interested in music.",
            },
            {
              label: "3",
              prompt: "Picture 3 (the girl singing):",
              answerLabel: "Book caption",
              answer: "She likes singing.",
            },
            {
              label: "4",
              prompt: "Now make your own sentence:",
              answerLabel: "Suggested answer",
              answer: "I am good at playing the tambourine. (answers vary)",
            },
          ],
          note: "like + -ing · be good at + -ing · be interested in + -ing — the verb always ends in -ing after these phrases.",
        },
        {
          kind: "image",
          src: listenBoxes,
          alt: "A row of eight boxes with the instrument names violin, drums, guitar, tambourine, keyboard, harp, flute and oud, with a circle under each box for ticking.",
          caption: "Listen and tick the instruments you hear",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick",
          intro:
            "Workbook page 32, exercise 5. Listen to the platform's script and tick the circle under each instrument you hear.",
          variant: "open",
          items: [
            { label: "violin", prompt: "Tick if you hear it:", answer: "Tick — the script mentions the violin." },
            { label: "drums", prompt: "Tick if you hear it:", answer: "Tick — the script mentions the drums." },
            { label: "guitar", prompt: "Tick if you hear it:", answer: "Tick — the script mentions the guitar." },
            { label: "tambourine", prompt: "Tick if you hear it:", answer: "No tick — not in the script." },
            { label: "keyboard", prompt: "Tick if you hear it:", answer: "Tick — the script mentions the keyboard." },
            { label: "harp", prompt: "Tick if you hear it:", answer: "No tick — not in the script." },
            { label: "flute", prompt: "Tick if you hear it:", answer: "Tick — the script mentions the flute." },
            { label: "oud", prompt: "Tick if you hear it:", answer: "Tick — the script mentions the oud." },
          ],
          note:
            "Script: “In our concert you will hear many instruments. Salma is going to play the violin. Naya is going to play the drums. I am going to play the guitar. Amer is going to play the keyboard. Lily is going to play the flute, and our friend Karim is going to play the oud.”",
        },
        {
          kind: "image",
          src: lilysList,
          alt: "A box titled Lily's list with six activities and ticks or crosses: join a music club tick, go to a concert cross, play the piano tick, buy a ticket for the concert tick, dance in the concert cross, have a party tick.",
          caption: "Lily's list — what she is and isn't going to do",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Read and complete Lily's list",
          intro:
            "Workbook page 32, exercise 6. Read (or listen to) the platform's script and put a tick ✓ or a cross ✗ next to each thing on Lily's list. The answers are shown below.",
          variant: "tf",
          items: [
            { label: "1", prompt: "join a music club", answer: "✓ — “I am going to join the music club.”" },
            { label: "2", prompt: "go to a concert", answer: "✗ — “I am not going to go to the concert.”" },
            { label: "3", prompt: "play the piano", answer: "✓ — “I am going to practise the piano.”" },
            { label: "4", prompt: "buy a ticket for the concert", answer: "✓ — “My mother is going to buy a ticket for me.”" },
            { label: "5", prompt: "dance in the concert", answer: "✗ — “I am not going to dance in the concert.”" },
            { label: "6", prompt: "have a party", answer: "✓ — “We are going to have a party after the concert.”" },
          ],
          note:
            "Script: “Hi! I am Lily, and this is my list for next week. I am going to join the music club at school. I am not going to go to the concert on Friday because I have a test, but my mother is going to buy a ticket for me for next month. I am going to practise the piano every evening. I am not going to dance in the concert — I am going to play the piano instead. After the concert, we are going to have a party with the band.”",
        },
        {
          kind: "writingTask",
          title: "Writing · Write about what you are going to do this weekend",
          intro:
            "Workbook page 33, exercise 7. Complete the frame “This weekend, I …” and write about your plans. Use be going to in every sentence.",
          bank: [
            "This weekend, I …",
            "I am going to …",
            "My friends are going to …",
            "We are going to …",
            "on Saturday",
            "on Sunday",
          ],
          modelTitle: "The frame from the book",
          model: ["This weekend, I ………………………………………………………………………"],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "This weekend, I am going to visit my grandparents in the morning on Saturday, because my mother is going to cook lunch for all of us. I am going to bring my guitar and play the song my grandfather likes. In the afternoon I am going to do my homework, and then I am going to listen to music in my room. On Sunday my friends are going to come to my house. We are going to make a small band in the garden — Omar is going to play the drums, Lina is going to sing, and I am going to play the keyboard. In the evening we are going to watch a concert on television together.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "This weekend, I am going to have a very busy but happy time. On Saturday morning I am going to clean my room and help my mother in the kitchen, because we are going to have guests in the evening. I am going to set the table and my sister is going to make the salad. After lunch I am going to practise the violin for one hour — my teacher says I am going to play in the school concert next month. On Sunday I am going to go to the park with my cousins. We are going to play football and then listen to music on my brother's phone. I am not going to waste any minute of this weekend!",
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
        { en: "music", ar: "موسيقى" },
        { en: "musician", ar: "موسيقي" },
        { en: "instrument", ar: "آلة موسيقية" },
        { en: "piano", ar: "بيانو" },
        { en: "violin", ar: "كمان" },
        { en: "tambourine", ar: "دف / طبل صغير" },
        { en: "flute", ar: "ناي" },
        { en: "keyboard", ar: "بيانو كهربائي" },
        { en: "drum", ar: "طبل" },
        { en: "guitar", ar: "جيتار" },
        { en: "harp", ar: "قيثارة" },
        { en: "oud", ar: "عود" },
        { en: "band", ar: "فرقة موسيقية" },
        { en: "concert", ar: "حفل موسيقي" },
        { en: "stage", ar: "خشبة المسرح" },
        { en: "audience", ar: "الجمهور" },
        { en: "song", ar: "أغنية" },
        { en: "to sing", ar: "يغني" },
        { en: "to play", ar: "يعزف" },
        { en: "to dance", ar: "يرقص" },
        { en: "to clap", ar: "يصفق" },
        { en: "pop", ar: "بوب (نوع موسيقي)" },
        { en: "jazz", ar: "جاز" },
        { en: "classical", ar: "كلاسيكي" },
        { en: "excited", ar: "متحمس" },
        { en: "talented", ar: "موهوب" },
        { en: "to compose", ar: "يؤلف (موسيقاً)" },
        { en: "to write a song", ar: "يكتب أغنية" },
        { en: "voice", ar: "صوت" },
        { en: "favourite", ar: "مفضل" },
        { en: "to practise", ar: "يتدرب" },
        { en: "to cheer", ar: "يهتف" },
        { en: "free time", ar: "وقت فراغ" },
        { en: "to be good at", ar: "يكون جيداً في" },
        { en: "to be interested in", ar: "مهتم بـ" },
        { en: "going to", ar: "سوف (للخطط)" },
        { en: "weekend", ar: "عطلة نهاية الأسبوع" },
        { en: "to visit", ar: "يزور" },
        { en: "ticket", ar: "تذكرة" },
        { en: "club", ar: "نادي" },
      ],
      grammar: [
        {
          title: "be going to — talking about plans",
          explanation:
            "We use be going to to talk about plans and intentions — things we have already decided to do in the future. The structure is: subject + am / is / are + going to + base form of the verb.\n\nam goes with I (I am going to play …), is goes with he / she / it (She is going to sing …), and are goes with you / we / they (We are going to have a party …). Make it negative with not right after be: “She is not going to go to the concert.” Make a question by moving be before the subject: “What are you going to do?” · “Is she going to play the flute?”\n\nAfter going to, the verb never changes: no -s, no -ing, no to: “He is going to play”, never “He is going to plays”. We often use be going to with time words like tomorrow, next week, tonight and in the evening.",
          examples: [
            { en: "I am going to play the guitar in the concert.", ar: "سأعزف على الجيتار في الحفل." },
            { en: "She is going to sing. She is good at singing.", ar: "ستغني. هي جيدة في الغناء." },
            { en: "We are going to have a party tonight.", ar: "سنقضي حفلة الليلة." },
            { en: "What are you going to do in the concert?", ar: "ماذا ستفعل في الحفل؟" },
          ],
        },
        {
          title: "like, be good at and be interested in + -ing",
          explanation:
            "Three common ways to talk about the things we enjoy: like + -ing (“I like playing the guitar”), be good at + -ing (“She is good at singing”) and be interested in + -ing (“He is interested in music”). In all three, the word after the phrase ends in -ing — never the base form or to + verb: “good at playing”, not “good at play” and not “good at to play”.\n\nWith he / she / it the verb be changes (is), but like takes -s in the present simple: “She likes singing.” · “They like dancing.” For negatives use don't / doesn't: “I don't like jazz.” · “He isn't interested in classical music.”",
          examples: [
            { en: "I like pop music.", ar: "أحب موسيقى البوب." },
            { en: "She is good at singing.", ar: "هي جيدة في الغناء." },
            { en: "He is interested in music.", ar: "هو مهتم بالموسيقى." },
            { en: "I am good at playing the guitar.", ar: "أنا جيد في العزف على الجيتار." },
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
          title: "Lesson Test · Unit 9 · Music",
          intro:
            "Ten questions from Unit 9 — the instruments, the band “MJ”, be going to, the Workbook reading and pronunciation. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Who is going to play the violin?",
              options: ["Sally", "Salma", "Danny", "Lily"],
              answer: "Salma",
              explanation: "Exercise 1: “I am going to play the violin.” — a Salma.",
            },
            {
              prompt: "Where are the friends in the band “MJ” going to play next week?",
              options: ["At school", "In the park", "At the Smile Theatre", "At home"],
              answer: "At the Smile Theatre",
              explanation: "“We are going to play music next week in a concert at the Smile Theatre.”",
            },
            {
              prompt: "What is Lily going to do in the concert?",
              options: ["Sing", "Play the piano", "Play the drums", "Dance"],
              answer: "Sing",
              explanation: "“Lily is going to sing. She has a nice voice.”",
            },
            {
              prompt: "Who composed the music for the band's song?",
              options: ["Amer", "Maha", "Dana", "Naya"],
              answer: "Maha",
              explanation: "“Amer wrote the song and Maha composed the music.”",
            },
            {
              prompt: "“She ………… going to go to the concert.”",
              options: ["am", "is", "are", "be"],
              answer: "is",
              explanation: "She takes is: She is not going to go.",
            },
            {
              prompt: "“We ………… going to have a party tonight.”",
              options: ["is", "am", "are", "was"],
              answer: "are",
              explanation: "We takes are: We are going to have a party.",
            },
            {
              prompt: "Which sentence is correct?",
              options: [
                "He is going to plays the guitar.",
                "He is going to playing the guitar.",
                "He is going to play the guitar.",
                "He going to play the guitar.",
              ],
              answer: "He is going to play the guitar.",
              explanation: "After going to we use the base form of the verb: play.",
            },
            {
              prompt: "Which instrument name is spelled correctly?",
              options: ["tembourine", "tambourine", "tamborine", "tambourin"],
              answer: "tambourine",
              explanation: "The Workbook table corrects tembourine → tambourine.",
            },
            {
              prompt: "The oud, mizmar and qanun are used to play ……… music.",
              options: ["western", "Arabian", "pop", "jazz"],
              answer: "Arabian",
              explanation: "“The oud, mizmar, qanun and tabla are used to play Arabian music.”",
            },
            {
              prompt: "Which word has the /æ/ sound?",
              options: ["car", "far", "bat", "jar"],
              answer: "bat",
              explanation: "bat has /æ/ (like cat and mat); car, far and jar have /ɑː/.",
            },
          ],
        },
      ],
    },
  ],
};
