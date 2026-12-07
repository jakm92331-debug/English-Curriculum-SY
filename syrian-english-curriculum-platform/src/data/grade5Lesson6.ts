import type { Lesson } from "./curriculum";
import healthyPics from "../assets/g5-l6-p1-healthy-pics.jpg";
import talkKids from "../assets/g5-l6-p2-talk-kids.jpg";
import foodPhotos from "../assets/g5-l6-p4-food-photos.jpg";
import platePics from "../assets/g5-l6-w1-plate-pics.jpg";
import goodBad from "../assets/g5-l6-w3-good-bad.jpg";
import whosWho from "../assets/g5-l6-w4-whos-who.jpg";
import thomasFamily from "../assets/g5-l6-w8-thomas-family.jpg";

/* =========================================================================
   GRADE 5 · LESSON 6 — UNIT 6 · HEALTHY LIFESTYLE
   Pupil's Book pp. 21–23 · Workbook pp. 22–24
   -------------------------------------------------------------------------
   Built in the platform's own design, like Grade 8 Lesson 1:
   an opening board, listening tasks with printed scripts, speaking tasks
   with the book's illustrations, a pronunciation sound board (/əʊ/ and /ɔː/),
   the "My Plate" reading with its tasks, the food groups as reference boards,
   should / shouldn't / Why don't you as grammar boards, writing advice with
   two 85+ word model answers each, and a ten-question interactive Lesson
   Test. All illustrations are taken from the book pages.
   ========================================================================= */

export const GRADE_5_LESSON_6: Lesson = {
  id: "g5-l6",
  number: 6,
  title: "Unit 6 · Healthy Lifestyle",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Healthy Lifestyle",
          subtitle: "Pupil's Book · Unit 6 opening",
          quotes: [
            {
              text: "Let food be thy medicine and medicine be thy food.",
              author: "Hippocrates",
            },
            {
              text: "Early to bed and early to rise makes a man healthy, wealthy and wise.",
              author: "Benjamin Franklin",
            },
            {
              text: "Take care of your body. It's the only place you have to live.",
              author: "Jim Rohn",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about sleep, healthy food and exercise.",
            "Listening: numbering pictures about a healthy lifestyle and choosing the right answers.",
            "Vocabulary: food groups (grains, dairy, fish and meat, fruit and vegetables) and healthy habits.",
            "Reading: “My Plate” — the four groups of food we need every day.",
            "Grammar: should / shouldn't for advice and Why don't you …? for suggestions.",
            "Pronunciation: /əʊ/ in so, know, no and /ɔː/ in saw, more, for.",
            "Writing: write advice to your friend on how to live a healthy life.",
          ],
        },
        {
          kind: "image",
          src: healthyPics,
          alt: "Three pictures with empty number circles above them: a family holding sports equipment (dumbbells, a tennis racket, a ball), a food pyramid full of different foods, and a boy sleeping in bed at night with a moon in the window.",
          caption: "Listen and number the three pictures",
        },
        {
          kind: "matchingExercise",
          title: "Listening · Listen and number",
          intro:
            "Pupil's Book page 21, exercise 1a. Your teacher reads the platform's script below (or read it with a partner). Match each sentence with its picture, then write the numbers 1–3 in the circles.",
          rightPool: [
            "Picture 1 — the family with sports equipment",
            "Picture 2 — the food pyramid",
            "Picture 3 — the boy sleeping in bed",
          ],
          pairs: [
            {
              left: "1. “We sleep about eight hours every night. Sleep gives us energy.”",
              answer: "Picture 3 — the boy sleeping in bed",
            },
            {
              left: "2. “We eat healthy food from the four groups every day.”",
              answer: "Picture 2 — the food pyramid",
            },
            {
              left: "3. “We exercise together as a family to stay strong and active.”",
              answer: "Picture 1 — the family with sports equipment",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen again and choose a, b or c",
          intro:
            "Pupil's Book page 21, exercise 1b. Listen to the script again and choose the right answer.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Living a healthy lifestyle is ……",
              options: ["a difficult", "b easy", "c not easy"],
              answer: "b easy",
            },
            {
              label: "2",
              prompt: "To be healthy you should ……",
              options: ["a drink coffee", "b exercise", "c call the doctor"],
              answer: "b exercise",
            },
            {
              label: "3",
              prompt: "Relaxing can help you ……",
              options: ["a stay active", "b eat well", "c improve your health"],
              answer: "c improve your health",
            },
          ],
          note:
            "Script: “Living a healthy lifestyle is easy and fun! To be healthy you should eat well, sleep enough and exercise every day. Relaxing can help you improve your health, too. Don't spend a long time playing computer games — walk, play and laugh with your friends instead!”",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro:
            "Pupil's Book page 21, exercise 2. Ask and answer the three questions with your partner, following the book's model answers in the picture.",
          image: {
            src: talkKids,
            alt: "A girl with blonde hair in a red T-shirt and a boy in a green T-shirt talking to each other.",
            caption: "Ask your partner: sleep · healthy food · exercise",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "How many hours do you sleep every night?",
              answerLabel: "Book model",
              answer: "I usually sleep about 8 hours.",
            },
            {
              label: "2",
              prompt: "What healthy food do you eat?",
              answerLabel: "Book model",
              answer: "I eat a lot of fruit and vegetables.",
            },
            {
              label: "3",
              prompt: "How often do you exercise?",
              answerLabel: "Book model",
              answer: "I exercise every day.",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /əʊ/ and /ɔː/",
          intro:
            "Pupil's Book page 21, pronunciation box. The words so, know and no all have the long /əʊ/ sound (the o says its name). The words saw, more and for have the different /ɔː/ sound — the mouth is more open and round.",
          groups: [
            {
              label: "/əʊ/",
              hint: "so · know · no — the o says its name",
              words: ["so", "know", "no"],
            },
            {
              label: "/ɔː/",
              hint: "saw · more · for — open, round mouth",
              words: ["saw", "more", "for"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Put each word into /əʊ/ or /ɔː/: for · no · saw · know · more · so",
              answer: ["/əʊ/: no, know, so.", "/ɔː/: for, saw, more."],
            },
            {
              label: "Notice",
              prompt:
                "Which word has the same sound as go — no or more?",
              answer: "no — go and no both have the /əʊ/ sound.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Read and practise — What is good / bad for your health?",
          intro:
            "Pupil's Book page 22, exercise 3. Practise the three bubbles with your partner: the question “What is good / bad for your health?” and the two answers about sweets and exercise. Then give your own examples.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Ask: What is good / bad for your health?",
              answerLabel: "Book model",
              answer: "What is good for your health? What is bad for your health?",
            },
            {
              label: "2",
              prompt: "Answer about sweets:",
              answerLabel: "Book model",
              answer: "Eating too many sweets is bad for me.",
            },
            {
              label: "3",
              prompt: "Answer about exercise:",
              answerLabel: "Book model",
              answer: "Exercise is good for me.",
            },
            {
              label: "4",
              prompt: "Give two more examples of your own:",
              answerLabel: "Suggested answer",
              answer:
                "Eating fruit and vegetables is good for me. / Sleeping late is bad for me.",
            },
          ],
        },
        {
          kind: "image",
          src: foodPhotos,
          alt: "Four photographs in a row with empty labels under them: bowls of grains and cereals with bread, a glass of milk with rice and cheese, a plate of fish and cold cuts, and a basket of colourful fruit and vegetables.",
          caption: "Label the four food groups",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Before you read, write the food groups",
          intro:
            "Pupil's Book page 22, exercise 4. Look at the four photos and write the name of each food group under it. Use the word bank from the book.",
          bank: ["fruit and vegetables", "grains", "dairy", "fish and meat"],
          items: [
            {
              label: "1",
              prompt: "Photo 1 (bread, cereals and rice):",
              answer: "grains",
            },
            {
              label: "2",
              prompt: "Photo 2 (milk, cheese and rice pudding):",
              answer: "dairy",
            },
            {
              label: "3",
              prompt: "Photo 3 (fish and cold cuts on a plate):",
              answer: "fish and meat",
            },
            {
              label: "4",
              prompt: "Photo 4 (colourful fruit and vegetables in a basket):",
              answer: "fruit and vegetables",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · My Plate",
          intro:
            "Pupil's Book page 22, exercise 5. Read the text and do the tasks below.",
          paragraphs: [
            "Healthy eating could be easy and fun. When you eat the right food, you will feel good and have more energy. There are four main groups of food you need every day. Dairy makes your teeth and bones strong. Meat and fish are good for you. They give you energy to work and play. Grains should be in every meal. When you eat wheat, cereal or rice, you will have a healthy heart. Fruit and vegetables are the most important part of a healthy diet. They are full of vitamins. You also need fat. Healthy food is delicious.",
          ],
          keyWords: ["energy", "dairy", "grains", "vitamins", "diet", "fat"],
          tasks: [
            {
              label: "a · 1",
              prompt: "True (T) or false (F): It is boring to be healthy.",
              answer: "False — the text says healthy eating can be easy and fun, and healthy food is delicious.",
            },
            {
              label: "a · 2",
              prompt: "True (T) or false (F): The right food makes you happy and strong.",
              answer: "True — when you eat the right food you feel good and have more energy.",
            },
            {
              label: "a · 3",
              prompt: "True (T) or false (F): Meat and fish give you energy to work and play.",
              answer: "True — “They give you energy to work and play.”",
            },
            {
              label: "a · 4",
              prompt: "True (T) or false (F): Fruit and vegetables don't have vitamins.",
              answer: "False — fruit and vegetables are full of vitamins.",
            },
          ],
          taskVariant: "tf",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Choose a, b or c",
          intro: "Pupil's Book page 22, exercise 5b. Answer from the text “My Plate”.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "The groups of food are ………",
              options: ["a three", "b four", "c five"],
              answer: "b four",
            },
            {
              label: "2",
              prompt: "To have strong teeth and bones you need to eat ………",
              options: ["a dairy", "b grains", "c fruit and vegetables"],
              answer: "a dairy",
            },
            {
              label: "3",
              prompt: "Wheat, cereal and rice are ………",
              options: ["a fruit", "b dairy", "c grains"],
              answer: "c grains",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · should / shouldn't / Why don't you",
          intro:
            "Pupil's Book page 23. We use should and shouldn't to give advice, and Why don't you …? to make a friendly suggestion. All three are followed by the base form of the verb.",
          columns: [
            {
              heading: "1 · should — good advice",
              formula: "subject + should + base verb",
              examples: [
                { en: "You should get enough sleep.", ar: "ينبغي أن تحصل على نوم كافٍ." },
                { en: "Everyone should drink lots of water.", ar: "على الجميع أن يشرب الكثير من الماء." },
              ],
            },
            {
              heading: "2 · shouldn't — bad habits",
              formula: "subject + shouldn't + base verb",
              examples: [
                {
                  en: "You shouldn't spend a long time playing computer games.",
                  ar: "لا ينبغي أن تقضي وقتاً طويلاً في ألعاب الكمبيوتر.",
                },
                { en: "You shouldn't eat many sweets.", ar: "لا ينبغي أن تأكل الكثير من الحلويات." },
              ],
            },
            {
              heading: "3 · Why don't you …? — a suggestion",
              formula: "Why don't you + base verb …?",
              examples: [
                {
                  en: "Why don't you walk for an hour every day?",
                  ar: "لماذا لا تمشي ساعة كل يوم؟",
                },
                {
                  en: "Why don't you get some fresh air?",
                  ar: "لماذا لا تحصل على بعض الهواء النقي؟",
                },
              ],
            },
          ],
          note:
            "Careful! After should, shouldn't and Why don't you, the verb is always in the base form: “You should get …”, not “You should gets …”.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Fill in the spaces with should / shouldn't / Why don't you",
          intro:
            "Pupil's Book page 23, exercise 6. Complete each sentence with the right phrase from the book's box.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "Everyone …………… drink lots of water every day.",
              answer: "should",
            },
            {
              label: "2",
              prompt: "……………… get some fresh air?",
              answer: "Why don't you",
            },
            {
              label: "3",
              prompt: "You …………… be active during the day.",
              answer: "should",
            },
            {
              label: "4",
              prompt: "You …………… eat many sweets.",
              answer: "shouldn't",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write advice to your friend on how to live a healthy life",
          intro:
            "Pupil's Book page 23, exercise 7. Write advice to a friend using the three frames from the book: You should …… / You shouldn't …… / Why don't you ……?",
          bank: [
            "get enough sleep",
            "eat healthy food",
            "be active",
            "drink lots of water",
            "eat fruit and vegetables",
            "walk for an hour",
            "play computer games",
            "eat many sweets",
            "go to bed late",
          ],
          modelTitle: "The frames from the book",
          model: [
            "You should ………………………………………………………………",
            "You shouldn't …………………………………………………………",
            "Why don't you …………………………………………………………?",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Dear friend, I want to give you some advice about how to live a healthy life. You should get enough sleep every night, because sleep gives you energy for school. You should eat healthy food: a lot of fruit and vegetables, grains, dairy, fish and meat. You shouldn't eat many sweets or spend a long time playing computer games, because they are bad for your eyes and your body. Why don't you walk for an hour every day with your family? You should also drink lots of water and get some fresh air. Why don't you start today?",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Hello, my friend! Let me tell you how to stay healthy and strong. First, you should be active during the day: run, jump and play sports with your friends. You should eat breakfast every morning — fruit, eggs and bread give you energy to work and play. You shouldn't go to bed late or watch too much TV, because a tired body gets sick easily. Why don't you ride your bicycle to school instead of taking the bus? You should drink lots of water and eat different kinds of foods. Why don't you ask your family to cook a healthy meal together this week?",
              ],
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · The meals of the day",
          intro:
            "Pupil's Book page 23, exercise 8. Use the book's table to write what you eat at each meal. Here is one example to start from — then write your own meals under the table in your notebook.",
          columns: [
            {
              heading: "Breakfast",
              formula: "the first meal of the day",
              examples: [
                { en: "I eat bread, cheese and eggs, and I drink milk.", ar: "أتناول الخبز والجبن والبيض وأشرب الحليب." },
              ],
            },
            {
              heading: "Lunch",
              formula: "the biggest meal of the day",
              examples: [
                { en: "I eat rice, chicken and a salad with my family.", ar: "أتناول الأرز والدجاج وسلطة مع عائلتي." },
              ],
            },
            {
              heading: "Dinner",
              formula: "the last meal of the day",
              examples: [
                { en: "I eat soup and a sandwich, and I drink water.", ar: "أتناول الحساء وشطيرة وأشرب الماء." },
              ],
            },
          ],
          note:
            "Now write YOUR three meals: Breakfast: … Lunch: … Dinner: … Compare with your partner — who eats more fruit and vegetables?",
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
          src: platePics,
          alt: "Three line drawings in a row with empty labels under them: a plate of food with a spoon and fork, a boy stretching his arm up to be active, and a person sleeping in bed.",
          caption: "Look and fill in the three healthy habits",
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Look and fill in the spaces",
          intro:
            "Workbook page 22, exercise 1. Look at the three pictures and write the right phrase from the book's blue box under each one.",
          bank: ["get enough sleep", "eat healthy food", "be active"],
          items: [
            {
              label: "1",
              prompt: "Picture 1 (the plate of food):",
              answer: "eat healthy food",
            },
            {
              label: "2",
              prompt: "Picture 2 (the boy stretching):",
              answer: "be active",
            },
            {
              label: "3",
              prompt: "Picture 3 (the person in bed):",
              answer: "get enough sleep",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Let's play — choose a question and ask your partner",
          intro:
            "Workbook page 22, exercise 2. Choose any of the fifteen questions from the book's cards and ask your partner. Answer in full sentences.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "When do you see the doctor?",
              answerLabel: "Suggested answer",
              answer: "I see the doctor when I am sick, or once a year for a check-up.",
            },
            {
              label: "2",
              prompt: "How are you today?",
              answerLabel: "Suggested answer",
              answer: "I'm fine / great / a little tired today.",
            },
            {
              label: "3",
              prompt: "How much do you walk every day?",
              answerLabel: "Suggested answer",
              answer: "I walk about two kilometres every day. (answers vary)",
            },
            {
              label: "4",
              prompt: "Do you eat fruit and vegetables?",
              answerLabel: "Suggested answer",
              answer: "Yes, I do. I eat fruit and vegetables every day.",
            },
            {
              label: "5",
              prompt: "What kinds of exercise do you enjoy?",
              answerLabel: "Suggested answer",
              answer: "I enjoy swimming and riding my bicycle.",
            },
            {
              label: "6",
              prompt: "How many times a week do you exercise?",
              answerLabel: "Suggested answer",
              answer: "I exercise three times a week. (answers vary)",
            },
            {
              label: "7",
              prompt: "Do you eat unhealthy foods?",
              answerLabel: "Suggested answer",
              answer: "Sometimes I eat sweets, but not every day.",
            },
            {
              label: "8",
              prompt: "How many hours do you sleep at night?",
              answerLabel: "Suggested answer",
              answer: "I sleep about eight hours at night.",
            },
            {
              label: "9",
              prompt: "How many glasses of water do you drink every day?",
              answerLabel: "Suggested answer",
              answer: "I drink six glasses of water every day. (answers vary)",
            },
            {
              label: "10",
              prompt: "What are your favorite foods?",
              answerLabel: "Suggested answer",
              answer: "My favorite foods are apples, rice and grilled chicken.",
            },
            {
              label: "11",
              prompt: "How do you feel (nervous, scared, happy)?",
              answerLabel: "Suggested answer",
              answer: "I feel happy when I play with my friends.",
            },
            {
              label: "12",
              prompt: "How often do you eat fast food?",
              answerLabel: "Suggested answer",
              answer: "I eat fast food once a month. (answers vary)",
            },
            {
              label: "13",
              prompt: "How many hours a day do you watch television?",
              answerLabel: "Suggested answer",
              answer: "I watch television for one hour a day.",
            },
            {
              label: "14",
              prompt: "How often do you have a bath?",
              answerLabel: "Suggested answer",
              answer: "I have a bath every day.",
            },
            {
              label: "15",
              prompt: "Do you drink milk at breakfast?",
              answerLabel: "Suggested answer",
              answer: "Yes, I do. Milk makes my bones strong.",
            },
          ],
        },
        {
          kind: "image",
          src: goodBad,
          alt: "Four small pictures in a row: a girl brushing her teeth, a boy doing exercises with one arm raised, an armchair in front of a television, and a big bowl of fruit and vegetables.",
          caption: "Good for you or bad for you?",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look at the pictures and say (Good for you) or (Bad for you)",
          intro:
            "Workbook page 23, exercise 3. Say whether each picture is good for you or bad for you, and explain why.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 (the girl brushing her teeth):",
              answerLabel: "Suggested answer",
              answer: "Good for you — cleaning your teeth keeps them strong and healthy.",
            },
            {
              label: "2",
              prompt: "Picture 2 (the boy doing exercises):",
              answerLabel: "Suggested answer",
              answer: "Good for you — exercise makes your body strong and active.",
            },
            {
              label: "3",
              prompt: "Picture 3 (the armchair and the television):",
              answerLabel: "Suggested answer",
              answer: "Bad for you — sitting in front of the TV for a long time is bad for your health.",
            },
            {
              label: "4",
              prompt: "Picture 4 (the bowl of fruit and vegetables):",
              answerLabel: "Suggested answer",
              answer: "Good for you — fruit and vegetables are full of vitamins.",
            },
          ],
        },
        {
          kind: "image",
          src: whosWho,
          alt: "Four pictures with empty name lines under them: a boy eating a plate of salad with a fork and knife, a girl jumping with a skipping rope, a boy washing his hands at the sink, and a grandmother opening the door to a man with a bag.",
          caption: "Listen and write Who's who?",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and write Who's who?",
          intro:
            "Workbook page 23, exercise 4. Listen to the platform's script and write the right name under each picture.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 (the boy eating salad):",
              answerLabel: "Answer",
              answer: "Karim — “Karim always eats a healthy salad for lunch.”",
            },
            {
              label: "2",
              prompt: "Picture 2 (the girl with the skipping rope):",
              answerLabel: "Answer",
              answer: "Lina — “Lina skips rope every morning to be active.”",
            },
            {
              label: "3",
              prompt: "Picture 3 (the boy washing his hands):",
              answerLabel: "Answer",
              answer: "Sami — “Sami washes his hands before he eats.”",
            },
            {
              label: "4",
              prompt: "Picture 4 (the grandmother opening the door):",
              answerLabel: "Answer",
              answer: "Grandma Amina — “Grandma Amina is opening the door to the doctor.”",
            },
          ],
          note:
            "Script: “This is Karim. Karim always eats a healthy salad for lunch. This is Lina. Lina skips rope every morning to be active. This is Sami. Sami washes his hands before he eats. And this is Grandma Amina. Grandma Amina is opening the door to the doctor.”",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read and choose — Taim and the doctor",
          intro:
            "Workbook page 23, exercise 5. Read the conversation between Taim and the doctor and choose the correct words in brackets. Exercise 6 asks you to listen to the conversation and check your answers — the full script is printed under the task.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Taim: Doctor, can you tell me how to stay (problem / healthy)?",
              options: ["problem", "healthy"],
              answer: "healthy",
            },
            {
              label: "2",
              prompt: "Doctor: Well. First of all you should (eat the right food / watch too much TV).",
              options: ["eat the right food", "watch too much TV"],
              answer: "eat the right food",
            },
            {
              label: "3",
              prompt: "Doctor: You (should / shouldn't) eat a lot of fresh fruit and vegetables, along with grains and fish.",
              options: ["should", "shouldn't"],
              answer: "should",
            },
            {
              label: "4",
              prompt: "Doctor: You should (be active / sleep late).",
              options: ["be active", "sleep late"],
              answer: "be active",
            },
            {
              label: "5",
              prompt: "Doctor: You should do (sports / computer) with your friends.",
              options: ["sports", "computer"],
              answer: "sports",
            },
          ],
          note:
            "Script (exercises 5 and 6): Taim: Doctor, can you tell me how to stay healthy? Doctor: Well. First of all you should eat the right food. Taim: What are the best foods for me? Doctor: You should eat a lot of fresh fruit and vegetables, along with grains and fish. Taim: What else is important? Doctor: You should be active. You should do sports with your friends. Taim: Thank you, doctor.",
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · Read and write",
          intro:
            "Workbook page 23, exercise 7. Complete each sentence with should, shouldn't or Why don't you from the book's blue box.",
          bank: ["shouldn't", "Why don't you", "should"],
          items: [
            {
              label: "1",
              prompt: "You …………… turn off the computer and get active.",
              answer: "should",
            },
            {
              label: "2",
              prompt: "You …………… go to bed too late.",
              answer: "shouldn't",
            },
            {
              label: "3",
              prompt: "……………… go for a walk in the morning?",
              answer: "Why don't you",
            },
            {
              label: "4",
              prompt: "You …………… eat different kinds of foods.",
              answer: "should",
            },
          ],
        },
        {
          kind: "image",
          src: thomasFamily,
          alt: "A family drawing: the mother holding baby Grace, Alice a girl with a school bag, the father Mr Thomas in a sweater, and Tony a boy in a striped shirt.",
          caption: "The Thomas family — a healthy family",
        },
        {
          kind: "readingPassage",
          title: "Reading · A Healthy Lifestyle",
          intro:
            "Workbook page 24, exercise 8. Read about the Thomas family and do the tasks below.",
          paragraphs: [
            "The Thomas family live a healthy life. They have three children, Alice, Tony and baby Grace. They have three meals together: breakfast, lunch and dinner. Mr. and Mrs. Thomas walk to work every morning. Alice and Tony go to school by bicycle. Every day, the family wakes up early. They do exercises in the fresh air. The Thomas family always cooks at home. They eat a lot of fruit and vegetables and drink lots of water. They do everything they need to have a good life. They are very excited about it.",
          ],
          keyWords: ["meals", "together", "fresh air", "healthy"],
          tasks: [
            {
              label: "b · 1",
              prompt: "True (T) or false (F): The family eat together.",
              answer: "True — “They have three meals together.”",
            },
            {
              label: "b · 2",
              prompt: "True (T) or false (F): They always go to restaurants.",
              answer: "False — “The Thomas family always cooks at home.”",
            },
            {
              label: "b · 3",
              prompt: "True (T) or false (F): They do activities in the fresh air.",
              answer: "True — “They do exercises in the fresh air.”",
            },
          ],
          taskVariant: "tf",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Choose a, b or c",
          intro: "Workbook page 24, exercise 8a. Answer from the text “A Healthy Lifestyle”.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "How do Mr. and Mrs. Thomas go to work?",
              options: ["a. By bus", "b. On foot", "c. By bicycle"],
              answer: "b. On foot",
            },
            {
              label: "2",
              prompt: "How many members are there in the family?",
              options: ["a. Three", "b. Four", "c. Five"],
              answer: "c. Five",
            },
            {
              label: "3",
              prompt: "How do they feel about living healthy?",
              options: ["a. Nervous", "b. Excited", "c. Sad"],
              answer: "b. Excited",
            },
          ],
          note:
            "The five members: Mr Thomas, Mrs Thomas, Alice, Tony and baby Grace. Walking to work is going on foot.",
        },
        {
          kind: "writingTask",
          title: "Writing · Write about what you do to keep healthy",
          intro:
            "Workbook page 24, exercise 9. Write a short paragraph about the things you do every day or every week to keep your body healthy and strong.",
          bank: [
            "get enough sleep",
            "eat healthy food",
            "be active",
            "drink lots of water",
            "wash my hands",
            "clean my teeth",
            "exercise",
            "fruit and vegetables",
          ],
          modelTitle: "Planning checklist (not a model answer)",
          model: [
            "What do you eat and drink every day?",
            "How many hours do you sleep?",
            "What exercise do you do, and how often?",
            "What advice would you give a friend?",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "I do many things every day to keep healthy. I get enough sleep — I go to bed at nine o'clock and wake up early, so I have a lot of energy for school. I eat healthy food: fruit and vegetables with every meal, and fish or meat twice a week. I never eat too many sweets. I drink lots of water and milk, and I wash my hands before I eat and clean my teeth every morning and night. I am active every day: I ride my bicycle to school and play football with my friends after school.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "To keep healthy, I follow a simple plan. Every morning I eat a good breakfast with bread, eggs and fruit, because breakfast gives me energy to work and play. I am active during the day: I walk to school and I exercise with my family in the fresh air on Fridays. I should drink more water, so I carry a bottle with me every day. I shouldn't watch too much TV, and I always sleep eight hours at night. My friend wants to be healthy too, so I give him advice: be active, eat well and sleep enough!",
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
        { en: "healthy", ar: "صحي" },
        { en: "lifestyle", ar: "نمط حياة" },
        { en: "to exercise", ar: "يتمرّن / تمارين رياضية" },
        { en: "sleep", ar: "نوم / ينام" },
        { en: "energy", ar: "طاقة" },
        { en: "diet", ar: "نظام غذائي" },
        { en: "food", ar: "طعام" },
        { en: "fruit", ar: "فاكهة" },
        { en: "vegetables", ar: "خضروات" },
        { en: "grains", ar: "حبوب" },
        { en: "dairy", ar: "ألبان" },
        { en: "meat", ar: "لحم" },
        { en: "fish", ar: "سمك" },
        { en: "vitamins", ar: "فيتامينات" },
        { en: "fat", ar: "دهون" },
        { en: "sweets", ar: "حلويات" },
        { en: "water", ar: "ماء" },
        { en: "breakfast", ar: "فطور" },
        { en: "lunch", ar: "غداء" },
        { en: "dinner", ar: "عشاء" },
        { en: "meal", ar: "وجبة" },
        { en: "fast food", ar: "طعام سريع (غير صحي)" },
        { en: "to improve", ar: "يحسّن" },
        { en: "to stay active", ar: "يبقى نشيطاً" },
        { en: "strong", ar: "قوي" },
        { en: "bones", ar: "عظام" },
        { en: "teeth", ar: "أسنان" },
        { en: "heart", ar: "قلب" },
        { en: "fresh air", ar: "هواء نقي" },
        { en: "advice", ar: "نصيحة" },
        { en: "should", ar: "ينبغي / يجب" },
        { en: "shouldn't", ar: "لا ينبغي" },
        { en: "Why don't you", ar: "لماذا لا ...؟ (اقتراح)" },
        { en: "get enough sleep", ar: "ينال نوماً كافياً" },
        { en: "be active", ar: "يكون نشيطاً" },
        { en: "to walk", ar: "يمشي" },
        { en: "bicycle", ar: "دراجة" },
        { en: "together", ar: "معاً" },
        { en: "to relax", ar: "يسترخي" },
      ],
      grammar: [
        {
          title: "should and shouldn't — giving advice",
          explanation:
            "We use should to say that something is a good idea, and shouldn't to say that something is a bad idea. Both are followed by the BASE FORM of the verb (no -s, no -ing, no to).\\n\\nForm: subject + should / shouldn't + base verb. “You should get enough sleep.” · “You shouldn't eat many sweets.” · “Everyone should drink lots of water.”\\n\\nThe negative of should is should not = shouldn't. We can also ask for advice: “What should I eat?” — “You should eat fruit and vegetables.”",
          examples: [
            { en: "You should get enough sleep.", ar: "ينبغي أن تحصل على نوم كافٍ." },
            { en: "You shouldn't eat many sweets.", ar: "لا ينبغي أن تأكل الكثير من الحلويات." },
            { en: "Everyone should drink lots of water.", ar: "على الجميع أن يشرب الكثير من الماء." },
            { en: "What should I do? — You should be active.", ar: "ماذا أفعل؟ — ينبغي أن تكون نشيطاً." },
          ],
        },
        {
          title: "Why don't you …? — making suggestions",
          explanation:
            "Why don't you + base verb …? is a friendly way to suggest an idea. It means the same as “Let's …” or “You could …”. The word order is: Why + don't + you + base verb.\\n\\n“Why don't you walk for an hour every day?” · “Why don't you get some fresh air?” · “Why don't you go for a walk in the morning?”\\n\\nNotice: we say “Why don't you …?” even when we speak to one person — you is the same for one and many. With other subjects we can say “Why doesn't he …?” (he / she / it + doesn't).",
          examples: [
            { en: "Why don't you walk for an hour every day?", ar: "لماذا لا تمشي ساعة كل يوم؟" },
            { en: "Why don't you get some fresh air?", ar: "لماذا لا تحصل على بعض الهواء النقي؟" },
            { en: "Why don't you go for a walk in the morning?", ar: "لماذا لا تذهب للتنزه في الصباح؟" },
          ],
        },
        {
          title: "How many and How much · a lot of / lots of",
          explanation:
            "Use How many + plural countable nouns (hours, glasses, times, meals): “How many hours do you sleep?” · “How many glasses of water do you drink?”\\n\\nUse How much + uncountable nouns (water, food, money, time): “How much water do you drink?” · “How much do you walk every day?”\\n\\nA lot of / lots of work with both: “They eat a lot of fruit and vegetables.” · “They drink lots of water.” · “We have three meals a day.”",
          examples: [
            { en: "How many hours do you sleep every night?", ar: "كم ساعة تنام كل ليلة؟" },
            { en: "How much water do you drink every day?", ar: "كم ماء تشرب كل يوم؟" },
            { en: "They eat a lot of fruit and vegetables.", ar: "هم يأكلون الكثير من الفاكهة والخضروات." },
          ],
        },
        {
          title: "Present simple for habits · adverbs of frequency",
          explanation:
            "We use the present simple for habits and routines — things we do every day, often or never. The adverbs of frequency are: always (100%), usually, often, sometimes, rarely, never (0%). They come BEFORE the main verb, but AFTER the verb to be.\\n\\n“The Thomas family always cooks at home.” · “I usually sleep about 8 hours.” · “She never eats chocolate.” · “He is always happy.”\\n\\nWith he / she / it, the main verb takes -s: “Lily always helps her mother.” Questions use do / does: “Does Omar drink milk in the morning?”",
          examples: [
            { en: "The Thomas family always cooks at home.", ar: "عائلة توماس دائماً تطبخ في المنزل." },
            { en: "I usually sleep about 8 hours.", ar: "عادةً أنام حوالي ثماني ساعات." },
            { en: "She never eats chocolate.", ar: "هي لا تأكل الشوكولا أبداً." },
          ],
        },
        {
          title: "Pronunciation · /əʊ/ and /ɔː/",
          explanation:
            "Two different long sounds in English: /əʊ/ — the o says its name, with lips first relaxed then rounded: so /səʊ/, know /nəʊ/, no /nəʊ/, go. /ɔː/ — the mouth is open and round all through the sound: saw /sɔː/, more /mɔːr/, for /fɔːr/, all.",
          examples: [
            { en: "so · know · no (/əʊ/)", ar: "إذن · يعرف · لا (صوت o مدوّر طويل)" },
            { en: "saw · more · for (/ɔː/)", ar: "رأى · أكثر · لأجل (صوت o مفتوح)" },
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
          title: "Lesson Test · Unit 6 · Healthy Lifestyle",
          intro:
            "Ten questions from Unit 6 — healthy habits, the food groups, the readings, should / shouldn't and pronunciation. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Which food group makes your teeth and bones strong?",
              options: ["grains", "dairy", "fruit and vegetables", "fish and meat"],
              answer: "dairy",
              explanation: "The text says: “Dairy makes your teeth and bones strong.”",
            },
            {
              prompt: "How many main groups of food do we need every day?",
              options: ["two", "three", "four", "five"],
              answer: "four",
              explanation:
                "The four groups: dairy, fish and meat, grains, and fruit and vegetables.",
            },
            {
              prompt: "“You …………… eat many sweets.” Choose the correct word.",
              options: ["should", "shouldn't", "shouldn't to", "are"],
              answer: "shouldn't",
              explanation: "Eating many sweets is a bad habit, so we give negative advice.",
            },
            {
              prompt: "Complete the suggestion: “……………… walk for an hour every day?”",
              options: ["Why don't you", "Why do you", "How many you", "What you"],
              answer: "Why don't you",
              explanation: "Why don't you + base verb is used to make a friendly suggestion.",
            },
            {
              prompt: "Which sentence is correct?",
              options: [
                "You should gets enough sleep.",
                "You should getting enough sleep.",
                "You should get enough sleep.",
                "You should to get enough sleep.",
              ],
              answer: "You should get enough sleep.",
              explanation: "After should, we use the base form of the verb: get.",
            },
            {
              prompt: "Wheat, cereal and rice belong to which food group?",
              options: ["dairy", "grains", "fruit", "fat"],
              answer: "grains",
              explanation: "“Grains should be in every meal — wheat, cereal or rice.”",
            },
            {
              prompt: "How do Alice and Tony go to school?",
              options: ["By bus.", "On foot.", "By bicycle.", "By car."],
              answer: "By bicycle.",
              explanation: "The text says: “Alice and Tony go to school by bicycle.”",
            },
            {
              prompt: "Which adverb of frequency goes with “I …………… sleep about 8 hours”?",
              options: ["never", "always", "usually", "ever"],
              answer: "usually",
              explanation: "The book's model: “I usually sleep about 8 hours.”",
            },
            {
              prompt: "Which word has the /ɔː/ sound?",
              options: ["no", "so", "know", "more"],
              answer: "more",
              explanation: "More has the /ɔː/ sound; no, so and know have /əʊ/.",
            },
            {
              prompt: "“How …………… glasses of water do you drink every day?”",
              options: ["much", "many", "long", "often"],
              answer: "many",
              explanation:
                "Glasses is a plural countable noun, so we ask “How many glasses …?”",
            },
          ],
        },
      ],
    },
  ],
};
