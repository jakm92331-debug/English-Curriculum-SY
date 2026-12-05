import type { Lesson } from "./curriculum";
import fiveSensesKids from "../assets/g5-l4-five-senses-kids.jpg";
import describeSenses from "../assets/g5-l4-describe-senses.jpg";
import wbDescribe from "../assets/g5-l4-wb-describe.jpg";

/* =========================================================================
   GRADE 5 · LESSON 4 — UNIT 4 · THE FIVE SENSES
   Pupil's Book pp. 12–14 · Workbook pp. 14–16
   -------------------------------------------------------------------------
   Built in the platform's own design, like Grade 8 Lesson 1:
   an opening board, listening tasks with printed scripts, speaking tasks
   with the book's illustrations, pronunciation sound boards (/uː/ and /ɪ/),
   reading passages on the five senses and how to protect them, sorting
   boards for sense adjectives, Let's learn grammar boards on sense verbs and
   Wh-questions, writing tasks with two 85+ word model answers each, and a
   ten-question interactive Lesson Test.
   ========================================================================= */

export const GRADE_5_LESSON_4: Lesson = {
  id: "g5-l4",
  number: 4,
  title: "Unit 4 · The Five Senses",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "The Five Senses",
          subtitle: "Pupil's Book · Unit 4 opening",
          quotes: [
            {
              text: "The five senses are the ministers of the soul.",
              author: "Leonardo da Vinci",
            },
            {
              text: "Keep your eyes open and your ears listening — the world has a new story every morning.",
              author: "Traditional proverb",
            },
            {
              text: "Look deep into nature, and then you will understand everything better.",
              author: "Albert Einstein",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about how things smell, feel, taste, sound and look, and say which body part we use for each sense.",
            "Listening: describing everyday objects and numbering the five senses.",
            "Vocabulary: the five senses, body organs and sensory adjectives (sweet, sour, bitter, salty, soft, loud, bright …).",
            "Reading: how we use our five senses every day to enjoy the world around us.",
            "Grammar: sense verbs + adjectives (smells, tastes, feels, sounds, looks) and present simple Wh-questions.",
            "Pronunciation: /uː/ in fruit and juice, and /ɪ/ in building and guitar.",
            "Writing: write a paragraph about your five senses.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and choose",
          intro:
            "Pupil's Book page 12, exercise 1. Listen to your teacher read the five sentences (printed in the script below) and choose a, b or c.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "My car is ……………….",
              options: ["a. yellow", "b. green", "c. white"],
              answer: "a. yellow",
            },
            {
              label: "2",
              prompt: "Lemons taste ……………….",
              options: ["a. sweet", "b. sour", "c. bitter"],
              answer: "b. sour",
            },
            {
              label: "3",
              prompt: "Salma doesn't like ……………… music.",
              options: ["a. loud", "b. slow", "c. quiet"],
              answer: "a. loud",
            },
            {
              label: "4",
              prompt: "Do you smell my ……………… perfume?",
              options: ["a. strong", "b. nice", "c. cool"],
              answer: "b. nice",
            },
            {
              label: "5",
              prompt: "Jana's hair feels ……………….",
              options: ["a. soft", "b. dry", "c. wet"],
              answer: "a. soft",
            },
          ],
          note:
            "Script: 1 “Look outside! My car is yellow.” · 2 “Lemons taste sour.” · 3 “Salma doesn't like loud music.” · 4 “Do you smell my nice perfume?” · 5 “Jana's hair feels soft.”",
        },
        {
          kind: "matchingExercise",
          title: "Listening · Listen and number the five senses",
          intro:
            "Pupil's Book page 12, exercise 2. The book shows five round pictures (flowers with a nose, a house and trees with an eye, a radio with an ear, an ice-cream cone with a mouth and tongue, and a pencil with a hand). Match each sentence from the platform's script with its picture.",
          rightPool: [
            "Circle 1 — flowers and a nose (smell)",
            "Circle 2 — a house in the trees and an eye (sight)",
            "Circle 3 — a radio with musical notes and an ear (hearing)",
            "Circle 4 — an ice-cream cone and a tongue (taste)",
            "Circle 5 — a red pencil and an open hand (touch)",
          ],
          pairs: [
            {
              left: "1. “I hear music on the radio with my ears.”",
              answer: "Circle 3 — a radio with musical notes and an ear (hearing)",
            },
            {
              left: "2. “I smell the lovely flowers with my nose.”",
              answer: "Circle 1 — flowers and a nose (smell)",
            },
            {
              left: "3. “I taste cold, sweet ice cream with my tongue.”",
              answer: "Circle 4 — an ice-cream cone and a tongue (taste)",
            },
            {
              left: "4. “I touch and hold my pencil with my hand.”",
              answer: "Circle 5 — a red pencil and an open hand (touch)",
            },
            {
              left: "5. “I see the house and the green trees with my eyes.”",
              answer: "Circle 2 — a house in the trees and an eye (sight)",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look, ask and answer",
          intro:
            "Pupil's Book page 12, exercise 3. Look at the picture of the five children and practise two questions for each child with your partner, following the book's model.",
          image: {
            src: fiveSensesKids,
            alt: "Five children standing in a row: a boy smelling a pink flower, a boy holding and stroking an orange cat, a boy tasting a red apple, a child cupping a hand to an ear to listen, and a boy looking through a small telescope.",
            caption: "Five children using their senses: smelling a flower · stroking a cat · tasting an apple · listening · looking",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Boy 1 (flower): Do you like the smell of flowers? / How does the flower smell?",
              answerLabel: "Book model",
              answer: "Yes, I do. (or: No, I don't.) — It smells nice.",
            },
            {
              label: "2",
              prompt: "Boy 2 (cat): Do you like touching cats? / How does the cat's fur feel?",
              answerLabel: "Suggested answer",
              answer: "Yes, I do. — It feels soft and warm.",
            },
            {
              label: "3",
              prompt: "Boy 3 (apple): Do you like eating apples? / How does the apple taste?",
              answerLabel: "Suggested answer",
              answer: "Yes, I do. — It tastes sweet and delicious.",
            },
            {
              label: "4",
              prompt: "Child 4 (listening): Do you like the sound of birds? / How does the song sound?",
              answerLabel: "Suggested answer",
              answer: "Yes, I do. — It sounds quiet and lovely.",
            },
            {
              label: "5",
              prompt: "Boy 5 (telescope): Do you like looking at the sky? / How do the stars look?",
              answerLabel: "Suggested answer",
              answer: "Yes, I do. — They look bright and beautiful.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look and describe",
          intro:
            "Pupil's Book page 13, exercise 4. Look at the picture of the five green boards and say a full sentence for each sense, using “I … with my ….”",
          image: {
            src: describeSenses,
            alt: "Five green chalkboards in a row showing children demonstrating each verb: smell (a boy smelling a flower), feel (a girl hugging a pink teddy bear), see (a girl looking through a magnifying glass), hear (a girl wearing headphones), and taste (a girl drinking juice with a straw).",
            caption: "Smell · feel · see · hear · taste — match each verb with its body organ",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "smell → ?",
              answerLabel: "Book model",
              answer: "I smell with my nose.",
            },
            {
              label: "2",
              prompt: "feel → ?",
              answerLabel: "Suggested answer",
              answer: "I feel with my hands / my skin.",
            },
            {
              label: "3",
              prompt: "see → ?",
              answerLabel: "Suggested answer",
              answer: "I see with my eyes.",
            },
            {
              label: "4",
              prompt: "hear → ?",
              answerLabel: "Suggested answer",
              answer: "I hear with my ears.",
            },
            {
              label: "5",
              prompt: "taste → ?",
              answerLabel: "Suggested answer",
              answer: "I taste with my tongue.",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /uː/ and /ɪ/ in ui and u",
          intro:
            "Pupil's Book page 12, pronunciation box. Notice the spelling ui: in fruit and juice it makes the long /uː/ sound, while in building and guitar the u is silent or part of the short /ɪ/ sound!",
          groups: [
            {
              label: "/uː/",
              hint: "ui = long /uː/, as in moon and blue",
              words: ["fruit", "juice"],
            },
            {
              label: "/ɪ/",
              hint: "ui = short /ɪ/, as in sit and big",
              words: ["building", "guitar"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Put each word into /uː/ or /ɪ/: building · fruit · guitar · juice",
              answer: [
                "/uː/: fruit, juice.",
                "/ɪ/: building, guitar.",
              ],
            },
            {
              label: "Notice",
              prompt: "Which two letters appear in all four words, even though they make two different vowel sounds?",
              answer: "The letters ui appear in fruit, juice, building and guitar.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Before you read: answer the questions",
          intro: "Pupil's Book page 13, exercise 5. Answer these two warm-up questions before reading the text.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "What can you see now?",
              answerLabel: "Suggested answer",
              answer: "I can see my teacher, my classmates, the board, desks and books.",
            },
            {
              label: "2",
              prompt: "What is your favourite food?",
              answerLabel: "Suggested answer",
              answer: "My favourite food is pizza (or: fruit salad / grilled chicken) because it tastes delicious.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Our Five Senses",
          intro: "Pupil's Book page 13, exercise 6. Read the text and do the tasks below.",
          paragraphs: [
            "We use our five senses every day. They are sight, touch, smell, taste and hearing. They help us understand and enjoy the world around us. When we look at the sky, we see very far stars. We can hear sounds that are low or loud. We can touch things that are soft or hard. Different foods have different tastes. Sweet, bitter, bland and sour. We smell things that are good or bad. We smell flowers and perfumes. Eyes for sight, nose for smell, tongue for taste, skin for touch and ears for hearing.",
          ],
          keyWords: ["sight", "touch", "smell", "taste", "hearing", "bitter", "bland", "sour", "perfume"],
          tasks: [
            {
              label: "a · 1",
              prompt: "True (T) or false (F): All foods taste the same.",
              answer: "False — different foods have different tastes (sweet, bitter, bland and sour).",
            },
            {
              label: "a · 2",
              prompt: "True (T) or false (F): We can touch flowers.",
              answer: "True — we can touch things around us, as well as see and smell flowers.",
            },
            {
              label: "a · 3",
              prompt: "True (T) or false (F): Our hands can only feel soft things.",
              answer: "False — we can touch things that are soft or hard.",
            },
            {
              label: "a · 4",
              prompt: "True (T) or false (F): We know that something is sweet when we taste it.",
              answer: "True — sweet is one of the tastes we feel with our tongue.",
            },
          ],
          taskVariant: "tf",
        },
        {
          kind: "sortBoard",
          title: "Vocabulary · Match the adjectives with the senses",
          intro:
            "Pupil's Book page 13, exercise 6b. Match the adjectives printed in the orange grid with the five senses, then add one more adjective of your own for each sense.",
          bank: ["bright", "delicious", "hot", "bitter", "sweet", "cold", "beautiful"],
          columns: [
            { label: "sight", hint: "what we see", tone: "ochre" },
            { label: "smell", hint: "what we smell", tone: "vermilion" },
            { label: "hearing", hint: "what we hear", tone: "teal" },
            { label: "touch", hint: "what we feel", tone: "ink" },
            { label: "taste", hint: "what we taste", tone: "ochre" },
          ],
          items: [
            {
              label: "sight",
              prompt: "Adjectives for sight + one extra adjective:",
              answer: "bright, beautiful · Extra: colourful / far / dark",
            },
            {
              label: "smell",
              prompt: "Adjectives for smell + one extra adjective:",
              answer: "sweet, delicious (or nice) · Extra: strong / fresh / good",
            },
            {
              label: "hearing",
              prompt: "Adjectives for hearing + one extra adjective:",
              answer: "(none in the seven printed words, or soft/beautiful music) · Extra: loud / low / quiet",
            },
            {
              label: "touch",
              prompt: "Adjectives for touch + one extra adjective:",
              answer: "hot, cold · Extra: soft / hard / wet / dry",
            },
            {
              label: "taste",
              prompt: "Adjectives for taste + one extra adjective:",
              answer: "delicious, bitter, sweet · Extra: sour / salty / bland / spicy",
            },
          ],
          note:
            "Notice how some adjectives fit two senses naturally — for example, sweet can describe a taste (sweet cake) or a smell (a sweet rose), and delicious can describe how food smells or tastes.",
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · Sense verbs and questions",
          intro:
            "Pupil's Book page 14. Sense verbs (look, smell, taste, sound, feel) are followed by an ADJECTIVE, and in questions we use do with I / you / we / they and does with he / she / it.",
          columns: [
            {
              heading: "1 · I / you / we / they",
              formula: "do + subject + base verb?",
              examples: [
                { en: "I hear loud sounds from the street.", ar: "أسمع أصواتاً عالية من الشارع." },
                { en: "What do you hear?", ar: "ماذا تسمع؟" },
                { en: "Flowers smell nice.", ar: "الأزهار رائحتها جميلة." },
              ],
            },
            {
              heading: "2 · He / she / it / singular noun",
              formula: "does + subject + base verb?",
              examples: [
                { en: "The cat feels soft.", ar: "القطة ملمسها ناعم." },
                { en: "How does it feel?", ar: "كيف يبدو ملمسها؟" },
                { en: "Hot chocolate tastes sweet.", ar: "الشوكولا الساخنة طعمها حلو." },
              ],
            },
          ],
          note:
            "Remember: after don't, doesn't, do and does, never add -s to the verb! “How does the jacket feel?” · “Lemons don't taste salty.”",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct answer between brackets",
          intro: "Pupil's Book page 14, exercise 7. Pick the right verb or auxiliary for each sentence.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Flowers (smell, smells) nice.",
              options: ["smell", "smells"],
              answer: "smell",
            },
            {
              label: "2",
              prompt: "Hot chocolate (tastes, feels) sweet.",
              options: ["tastes", "feels"],
              answer: "tastes",
            },
            {
              label: "3",
              prompt: "How (do, does) the jacket feel?",
              options: ["do", "does"],
              answer: "does",
            },
            {
              label: "4",
              prompt: "Lemons don't (taste, tastes) salty.",
              options: ["taste", "tastes"],
              answer: "taste",
            },
            {
              label: "5",
              prompt: "The music (sounds, looks) loud.",
              options: ["sounds", "looks"],
              answer: "sounds",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete using Wh-questions or full answers",
          intro:
            "Pupil's Book page 14, exercise 8. Write full answers for 1 and 2, and write the missing Wh-questions for 3 and 4.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "How does wood feel? → …………………………………",
              answer: "It feels hard. (or: Wood feels hard.)",
            },
            {
              label: "2",
              prompt: "What sound do you hear? → …………………………………",
              answer: "I hear loud music. (or: I hear birds singing outside.)",
            },
            {
              label: "3",
              prompt: "…………………………………? → It tastes sweet.",
              answer: "How does it taste? (or: How does the cake taste?)",
            },
            {
              label: "4",
              prompt: "…………………………………? → She looks pretty.",
              answer: "How does she look? (or: What does she look like?)",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write about the five senses",
          intro:
            "Pupil's Book page 14, exercise 9. Complete the paragraph beginning “I have got five senses. I smell with …” to explain how you use all five senses every day.",
          bank: [
            "eyes",
            "nose",
            "ears",
            "tongue",
            "hands / skin",
            "smells nice",
            "tastes sweet",
            "feels soft",
            "sounds loud",
            "looks bright",
          ],
          modelTitle: "The starter from the book",
          model: [
            "I have got five senses.",
            "I smell with ………………………………………………….",
            "I ………………………………………………………………….",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "I have got five senses, and I use them every single day to understand the world around me. I smell with my nose, and I love the fresh smell of jasmine flowers in our garden. I see with my eyes; I can see colourful birds in the trees and bright stars in the sky at night. I hear with my ears, whether the sound is quiet rain or loud music from the street. I taste delicious food with my tongue — apples taste sweet, while lemons taste sour. Finally, I touch and feel things with my hands and skin, like my little cat's soft fur.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I have got five senses: sight, hearing, smell, taste and touch. I smell with my nose when my mother bakes warm bread in the morning, and it smells wonderful. I see with my eyes so I can read my favourite stories and watch my friends in the playground. I hear with my ears when my teacher explains the lesson or when my brother plays the guitar. I taste with my tongue, so I know if a drink is sweet, bitter or sour. I feel with my skin and hands when water is cold or a blanket feels soft and warm.",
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
          kind: "readingPassage",
          title: "Reading · How to protect your senses?",
          intro: "Workbook page 14, exercise 1. Read the text carefully and do tasks a and b.",
          paragraphs: [
            "To protect our senses, we should follow a healthy lifestyle, exercise, eat healthy food and avoid smoking. Also do the following:",
          ],
          bullets: [
            "Sight — have proper lighting when reading; wear sunglasses; avoid looking at a screen or focusing on something close for a long time.",
            "Hearing — avoid loud sounds; keep your ears clean.",
            "Taste — keep your teeth healthy; reduce salt in food.",
            "Smell — avoid strong and chemical smells; use natural treatments.",
            "Touch — keep your skin clean; don't touch chemicals.",
          ],
          keyWords: ["protect", "lifestyle", "sunglasses", "screen", "chemicals", "healthy"],
          tasks: [
            {
              label: "a · 1",
              prompt: "True (T) or false (F): We shouldn't look at the sun.",
              answer: "True — we should wear sunglasses to protect our sight from bright sunlight.",
            },
            {
              label: "a · 2",
              prompt: "True (T) or false (F): It's good to hear loud sounds.",
              answer: "False — we should avoid loud sounds to protect our hearing.",
            },
            {
              label: "a · 3",
              prompt: "True (T) or false (F): A lot of salt can affect the sense of smell.",
              answer: "False — we reduce salt in food to protect the sense of taste, not smell.",
            },
            {
              label: "a · 4",
              prompt: "True (T) or false (F): Watching TV for a long time is bad for your eyes.",
              answer: "True — we should avoid looking at a screen for a long time.",
            },
            {
              label: "a · 5",
              prompt: "True (T) or false (F): Healthy teeth help you to taste better.",
              answer: "True — under Taste, the text says: keep your teeth healthy.",
            },
          ],
          taskVariant: "tf",
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Fill in the spaces with the words in the box",
          intro: "Workbook page 14, exercise 1b. Complete each sun-safety tip using the five words from the blue box.",
          bank: ["shade", "hat", "sun cream", "clothes", "sunglasses"],
          items: [
            {
              label: "1",
              prompt: "Always wear a ……………… when you are walking in the sun.",
              answer: "hat",
            },
            {
              label: "2",
              prompt: "……………… will help you to protect your eyes from the sun.",
              answer: "Sunglasses",
            },
            {
              label: "3",
              prompt: "Apply a lot of ……………… to protect your skin.",
              answer: "sun cream",
            },
            {
              label: "4",
              prompt: "Wear cotton ……………… to protect your body skin.",
              answer: "clothes",
            },
            {
              label: "5",
              prompt: "Play in the ……………… to protect yourself from the sun.",
              answer: "shade",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match each sentence with its body part",
          intro: "Workbook page 15, exercise 2. Match each sentence with the body organ from the box.",
          rightPool: ["nose", "eyes", "ears", "tongue", "hand"],
          pairs: [
            { left: "a. You look happy.", answer: "eyes" },
            { left: "b. The rose smells nice.", answer: "nose" },
            { left: "c. The rabbit feels soft.", answer: "hand" },
            { left: "d. The music sounds loud.", answer: "ears" },
            { left: "e. The pizza tastes salty.", answer: "tongue" },
          ],
        },
        {
          kind: "choiceBoard",
          title: "Listening · Listen and choose the right word",
          intro:
            "Workbook page 15, exercise 5. Read the platform's listening script (or listen to your teacher read it) and choose the word you hear.",
          items: [
            {
              label: "a",
              prompt: "“The cat's fur feels soft.” — The cat's (tail / fur) feels soft.",
              choices: [
                { label: "a", text: "tail" },
                { label: "b", text: "fur" },
              ],
              answer: "b. fur",
            },
            {
              label: "b",
              prompt: "“The song sounds slow.” — The song sounds (slow / fast).",
              choices: [
                { label: "a", text: "slow" },
                { label: "b", text: "fast" },
              ],
              answer: "a. slow",
            },
            {
              label: "c",
              prompt: "“The cake tastes sweet.” — The (cake / chocolate) tastes sweet.",
              choices: [
                { label: "a", text: "cake" },
                { label: "b", text: "chocolate" },
              ],
              answer: "a. cake",
            },
            {
              label: "d",
              prompt: "“The boy looks happy.” — The boy (looks / seems) happy.",
              choices: [
                { label: "a", text: "looks" },
                { label: "b", text: "seems" },
              ],
              answer: "a. looks",
            },
            {
              label: "e",
              prompt: "“The food smells nice.” — The food (tastes / smells) nice.",
              choices: [
                { label: "a", text: "tastes" },
                { label: "b", text: "smells" },
              ],
              answer: "b. smells",
            },
          ],
          note:
            "Script: a “The cat's fur feels soft.” · b “The song sounds slow.” · c “The cake tastes sweet.” · d “The boy looks happy.” · e “The food smells nice.”",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and act",
          intro:
            "Workbook page 15, exercise 6. Your teacher calls out sensory classroom actions like “Look at the door!” and pupils mime the action using the right sense organ. Practise with the script below.",
          variant: "open",
          items: [
            {
              label: "a",
              prompt: "“Look at the door!” (printed example — a boy shading his eyes and looking)",
              answerLabel: "Action",
              answer: "Turn your head and point your eyes toward the classroom door (sight).",
            },
            {
              label: "b",
              prompt: "“Smell a nice rose!”",
              answerLabel: "Action",
              answer: "Hold an imaginary flower up to your nose and breathe in (smell).",
            },
            {
              label: "c",
              prompt: "“Listen to the quiet rain!”",
              answerLabel: "Action",
              answer: "Cup your hand behind your ear and listen carefully (hearing).",
            },
            {
              label: "d",
              prompt: "“Touch something hard!”",
              answerLabel: "Action",
              answer: "Place your hand flat on your wooden desk (touch).",
            },
            {
              label: "e",
              prompt: "“Taste a sour lemon!”",
              answerLabel: "Action",
              answer: "Pretend to bite a slice of lemon and make a sour face (taste).",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look at the pictures and describe",
          intro:
            "Workbook page 16, exercise 7. Look at the picture showing four items (a lemon, a rabbit, a glass of iced juice and a slice of pizza) and describe each one with a sense verb and an adjective.",
          image: {
            src: wbDescribe,
            alt: "Four line drawings in a row: half a lemon with a leaf, a fluffy rabbit, a tall glass of cold drink with ice cubes, and a hot slice of pizza with melted cheese and mushrooms.",
            caption: "Describe each item: lemon · rabbit · cold drink · pizza",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 — the lemon:",
              answerLabel: "Suggested answer",
              answer: "The lemon tastes sour. / It looks yellow.",
            },
            {
              label: "2",
              prompt: "Picture 2 — the rabbit:",
              answerLabel: "Suggested answer",
              answer: "The rabbit feels soft.",
            },
            {
              label: "3",
              prompt: "Picture 3 — the glass with ice cubes:",
              answerLabel: "Suggested answer",
              answer: "The juice feels cold and tastes sweet.",
            },
            {
              label: "4",
              prompt: "Picture 4 — the slice of pizza:",
              answerLabel: "Suggested answer",
              answer: "The pizza smells delicious and tastes salty (or hot).",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write (do or does)",
          intro: "Workbook page 15, exercise 3. Complete each Wh-question with do or does.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "When ……………… you listen to slow music?",
              answer: "do",
            },
            {
              label: "2",
              prompt: "Why ……………… Omar feel sad?",
              answer: "does",
            },
            {
              label: "3",
              prompt: "Where ……………… the cat sleep?",
              answer: "does",
            },
            {
              label: "4",
              prompt: "How ……………… they feel in the holiday?",
              answer: "do",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Grammar · Match the questions with their answers",
          intro: "Workbook page 15, exercise 4. Match each Wh-question on the left with its answer on the right.",
          rightPool: [
            "a. Spicy food.",
            "b. In the morning.",
            "c. With a knife and fork.",
            "d. To the supermarket.",
          ],
          pairs: [
            { left: "1. How does she eat pizza?", answer: "c. With a knife and fork." },
            { left: "2. Where do they go?", answer: "d. To the supermarket." },
            { left: "3. When do you usually listen to music?", answer: "b. In the morning." },
            { left: "4. What food do you like?", answer: "a. Spicy food." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Put the words in the right order",
          intro:
            "Workbook page 16, exercise 8. Reorder the words to make present simple Wh-questions. Follow the pattern: Wh-word + do / does + subject + base verb …?",
          variant: "fill",
          items: [
            {
              label: "a",
              prompt: "does / Hani / to / Damascus / When / travel → ?",
              answer: "When does Hani travel to Damascus?",
            },
            {
              label: "b",
              prompt: "What / you / food / do / prefer → ?",
              answer: "What food do you prefer?",
            },
            {
              label: "c",
              prompt: "does / John / What / like / look → ?",
              answer: "What does John look like?",
            },
            {
              label: "d",
              prompt: "you / play / do / football / Where → ?",
              answer: "Where do you play football?",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Complete the paragraph",
          intro:
            "Workbook page 16, exercise 9. Start from the printed sentence “I use my hands to feel the cat's fur.” and write a paragraph about how you use all your senses and how you protect them.",
          bank: [
            "I use my hands to",
            "I use my eyes to",
            "I use my ears to",
            "I use my nose to",
            "I use my tongue to",
            "protect my senses",
            "sunglasses",
            "healthy food",
          ],
          modelTitle: "The starter line from the workbook",
          model: [
            "I use my hands to feel the cat's fur.",
            "…………………………………………………………………………………………",
            "…………………………………………………………………………………………",
            "…………………………………………………………………………………………",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "I use my hands to feel the cat's fur, and it always feels warm and soft. I use my eyes to see the green trees in the park and to read my school books in good light. I use my ears to hear birds singing in the morning and slow, peaceful music in the evening. I use my nose to smell roses and my mother's delicious soup in the kitchen. Finally, I use my tongue to taste sweet fruit and cold juice, and I take care of all five senses every day.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I use my hands to feel the cat's fur and to touch cold water when I wash my face in the morning. I use my eyes to look at far stars at night, and I always wear sunglasses when I walk in the bright sun. I use my ears to listen to my teacher, and I avoid loud sounds that can hurt my hearing. I use my nose to smell fresh air and stay away from strong chemicals. I also use my tongue to taste healthy food with very little salt.",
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
        { en: "five senses", ar: "الحواس الخمس" },
        { en: "sight", ar: "حاسة البصر" },
        { en: "hearing", ar: "حاسة السمع" },
        { en: "smell", ar: "حاسة الشم / يشم" },
        { en: "taste", ar: "حاسة التذوق / يتذوق" },
        { en: "touch", ar: "حاسة اللمس / يلمس" },
        { en: "to feel", ar: "يشعر / يبدو ملمسه" },
        { en: "to see", ar: "يرى" },
        { en: "to hear", ar: "يسمع" },
        { en: "to sound", ar: "يبدو صوته" },
        { en: "to look", ar: "يبدو شكله / ينظر" },
        { en: "eyes", ar: "العينان" },
        { en: "nose", ar: "الأنف" },
        { en: "ears", ar: "الأذنان" },
        { en: "tongue", ar: "اللسان" },
        { en: "skin", ar: "الجلد" },
        { en: "hand", ar: "اليد" },
        { en: "sweet", ar: "حلو المذاق" },
        { en: "sour", ar: "حامض" },
        { en: "bitter", ar: "مرّ" },
        { en: "salty", ar: "مالح" },
        { en: "bland", ar: "عديم الطعم / خفيف المذاق" },
        { en: "spicy", ar: "حار / كثير التوابل" },
        { en: "delicious", ar: "لذيذ / شهي" },
        { en: "soft", ar: "ناعم" },
        { en: "hard", ar: "قاسٍ / صلب" },
        { en: "hot", ar: "ساخن / حار" },
        { en: "cold", ar: "بارد" },
        { en: "wet", ar: "مبلل / رطب" },
        { en: "dry", ar: "جاف" },
        { en: "loud", ar: "عالٍ / مرتفع الصوت" },
        { en: "quiet", ar: "هادئ / منخفض الصوت" },
        { en: "bright", ar: "ساطع / مشرق" },
        { en: "perfume", ar: "عطر" },
        { en: "fur", ar: "فرو" },
        { en: "to protect", ar: "يحمي" },
        { en: "lifestyle", ar: "نمط حياة" },
        { en: "sunglasses", ar: "نظارات شمسية" },
        { en: "sun cream", ar: "كريم واقٍ من الشمس" },
        { en: "shade", ar: "ظلّ" },
        { en: "chemicals", ar: "مواد كيميائية" },
        { en: "fruit", ar: "فاكهة" },
        { en: "juice", ar: "عصير" },
        { en: "building", ar: "مبنى / بناية" },
        { en: "guitar", ar: "غيتار (قيثارة)" },
      ],
      grammar: [
        {
          title: "Verbs of the senses + adjective",
          explanation:
            "We use the five sense verbs — look, smell, taste, sound and feel — to describe things around us. After these verbs, we use an ADJECTIVE (nice, sweet, sour, soft, hard, loud, happy), not an adverb.\n\nIn the present simple, add -s when the subject is singular (he, she, it, hot chocolate, the music, the rabbit), and use the base form when the subject is plural (flowers, lemons, they).",
          examples: [
            { en: "Flowers smell nice.", ar: "الأزهار رائحتها جميلة." },
            { en: "Hot chocolate tastes sweet.", ar: "الشوكولا الساخنة طعمها حلو." },
            { en: "The rabbit feels soft.", ar: "الأرنب ملمسه ناعم." },
            { en: "The music sounds loud.", ar: "الموسيقى تبدو صاخبة." },
            { en: "You look happy, and she looks pretty.", ar: "تبدو سعيداً، وهي تبدو جميلة." },
          ],
        },
        {
          title: "Present simple Wh-questions with do and does",
          explanation:
            "To ask for information in the present simple, use the pattern:\nWh-word (What / Where / When / Why / How) + do / does + subject + base verb?\n\nUse do with I, you, we, they and plural nouns. Use does with he, she, it and singular nouns (Omar, Hani, John, wood, the jacket, the cat). Remember: the main verb has NO -s in the question!",
          examples: [
            { en: "What do you hear? — I hear loud sounds from the street.", ar: "ماذا تسمع؟ — أسمع أصواتاً عالية من الشارع." },
            { en: "How does the jacket feel? — It feels soft.", ar: "كيف يبدو ملمس السترة؟ — ملمسها ناعم." },
            { en: "When does Hani travel to Damascus?", ar: "متى يسافر هاني إلى دمشق؟" },
            { en: "What does John look like?", ar: "كيف يبدو شكل جون؟" },
          ],
        },
        {
          title: "The five senses and their organs",
          explanation:
            "Each of our five senses belongs to a body part:\n• Sight → eyes (I see with my eyes.)\n• Smell → nose (I smell with my nose.)\n• Hearing → ears (I hear with my ears.)\n• Taste → tongue (I taste with my tongue.)\n• Touch → skin / hands (I touch and feel with my hands and skin.)",
          examples: [
            { en: "Eyes for sight, nose for smell, tongue for taste.", ar: "العينان للبصر، والأنف للشم، واللسان للتذوق." },
            { en: "Skin for touch and ears for hearing.", ar: "الجلد للمس والأذنان للسمع." },
            { en: "I use my hands to feel the cat's fur.", ar: "أستخدم يديّ لأتحسس فرو القطة." },
          ],
        },
        {
          title: "Pronunciation · the letters ui in /uː/ and /ɪ/",
          explanation:
            "English spelling can represent different vowel sounds with the same two letters ui:\n• Long /uː/ in fruit (/fruːt/) and juice (/dʒuːs/).\n• Short /ɪ/ in building (/ˈbɪldɪŋ/) and guitar (/ɡɪˈtɑːr/).",
          examples: [
            { en: "fruit · juice (/uː/)", ar: "فاكهة · عصير (صوت uː طويل)" },
            { en: "building · guitar (/ɪ/)", ar: "بناية · غيتار (صوت ɪ قصير)" },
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
          title: "Lesson Test · Unit 4 · The Five Senses",
          intro:
            "Ten questions from Unit 4 — the five senses, adjectives, protecting our senses, pronunciation and Wh-questions. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Which part of the body do we use for the sense of taste?",
              options: ["ears", "nose", "tongue", "skin"],
              answer: "tongue",
              explanation: "The reading states: “Eyes for sight, nose for smell, tongue for taste, skin for touch and ears for hearing.”",
            },
            {
              prompt: "Lemons don't taste sweet; they taste ______.",
              options: ["sour", "loud", "bright", "soft"],
              answer: "sour",
              explanation: "Sour is the taste of lemons.",
            },
            {
              prompt: "Choose the correct verb: “Hot chocolate ______ sweet.”",
              options: ["feels", "sounds", "tastes", "looks"],
              answer: "tastes",
              explanation: "Sweet describes flavour, so we use tastes.",
            },
            {
              prompt: "Choose the correct form: “Flowers ______ nice.”",
              options: ["smells", "smell", "smelling", "is smell"],
              answer: "smell",
              explanation: "Flowers is plural, so it takes the base verb smell without -s.",
            },
            {
              prompt: "Complete the question: “How ______ the jacket feel?”",
              options: ["do", "does", "is", "are"],
              answer: "does",
              explanation: "The jacket is singular (it), so the question takes does + base verb feel.",
            },
            {
              prompt: "“Lemons don't ______ salty.”",
              options: ["tastes", "taste", "tasting", "tasted"],
              answer: "taste",
              explanation: "After don't, the verb always stays in the base form: taste.",
            },
            {
              prompt: "According to the Workbook text, how can we protect our sense of hearing?",
              options: [
                "Listen to very loud music every day",
                "Reduce salt in food",
                "Avoid loud sounds and keep our ears clean",
                "Wear sunglasses when reading",
              ],
              answer: "Avoid loud sounds and keep our ears clean",
              explanation: "Under Hearing, the text advises: avoid loud sounds and keep your ears clean.",
            },
            {
              prompt: "What should you apply to protect your skin when walking in the sun?",
              options: ["sun cream", "sunglasses", "chemicals", "salt"],
              answer: "sun cream",
              explanation: "We apply sun cream to protect our skin, and wear sunglasses for our eyes.",
            },
            {
              prompt: "Which pair of words has the short /ɪ/ vowel sound?",
              options: [
                "fruit and juice",
                "building and guitar",
                "fruit and guitar",
                "juice and building",
              ],
              answer: "building and guitar",
              explanation: "Fruit and juice have long /uː/, while building and guitar have short /ɪ/.",
            },
            {
              prompt: "Choose the correct question order for: does / Hani / to / Damascus / When / travel?",
              options: [
                "When Hani does travel to Damascus?",
                "When does Hani travel to Damascus?",
                "When does Hani travels to Damascus?",
                "Does when Hani travel to Damascus?",
              ],
              answer: "When does Hani travel to Damascus?",
              explanation: "Wh-word (When) + does + subject (Hani) + base verb (travel) + to Damascus?",
            },
          ],
        },
      ],
    },
  ],
};
