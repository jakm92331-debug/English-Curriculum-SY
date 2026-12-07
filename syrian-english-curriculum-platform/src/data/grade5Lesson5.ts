import type { Lesson } from "./curriculum";
import namesKids from "../assets/g5-l5-p1-names-kids.jpg";
import clothesRow from "../assets/g5-l5-p2-clothes-row.jpg";
import wearingPair from "../assets/g5-l5-p3-wearing-pair.jpg";
import partnerKids from "../assets/g5-l5-p4-partner-kids.jpg";
import patterns from "../assets/g5-l5-p5-patterns.jpg";
import shopPics from "../assets/g5-l5-p6-shop-pics.jpg";
import numberKids from "../assets/g5-l5-p7-number-kids.jpg";
import winterScene from "../assets/g5-l5-p8-winter-scene.jpg";
import summerScene from "../assets/g5-l5-p9-summer-scene.jpg";
import revClues from "../assets/g5-l5-r3-clue-icons.jpg";
import clothesline from "../assets/g5-l5-w3-clothesline.jpg";
import describeKids from "../assets/g5-l5-w5-describe-kids.jpg";
import shirts from "../assets/g5-l5-w6-shirts.jpg";
import timIcons from "../assets/g5-l5-w2-tim-icons.jpg";
import suitcase from "../assets/g5-l5-w8-suitcase.jpg";
import wardrobe from "../assets/g5-l5-w9-wardrobe.jpg";
import familyPic from "../assets/g5-l5-w10-family.jpg";
import wordsearch from "../assets/g5-l5-r-wordsearch.jpg";

/* =========================================================================
   GRADE 5 · LESSON 5 — UNIT 5 · CLOTHES
   Pupil's Book pp. 15–19 (incl. Revision 1) · Workbook pp. 17–21
   -------------------------------------------------------------------------
   Built in the platform's own design, like Grade 8 Lesson 1:
   an opening board, listening tasks with printed scripts, speaking tasks
   with the book's illustrations, a pronunciation sound board (/ɪ/ and /aɪ/),
   the "Buying Clothes" reading with its tasks, the present continuous as
   reference and grammar boards, writing tasks with two 85+ word model
   answers each, Revision 1 practice from the book, and a ten-question
   interactive Lesson Test. All illustrations are taken from the book pages.
   ========================================================================= */

export const GRADE_5_LESSON_5: Lesson = {
  id: "g5-l5",
  number: 5,
  title: "Unit 5 · Clothes",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Clothes",
          subtitle: "Pupil's Book · Unit 5 opening",
          quotes: [
            {
              text: "Clothes make the man. Naked people have little or no influence on society.",
              author: "Mark Twain",
            },
            {
              text: "You can never be overdressed or overeducated.",
              author: "Oscar Wilde",
            },
            {
              text: "Wear the right clothes, and the world notices you before you say a word.",
              author: "Traditional proverb",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about what you and your friends are wearing today.",
            "Listening: matching children with their names from what they wear.",
            "Vocabulary: clothes words (pyjamas, gloves, sweater, coat, blouse, skirt …) and patterns (floral, striped, dotted, plain).",
            "Reading: the shopping dialogue “Buying Clothes” — size, colour and price.",
            "Grammar: the present continuous (I'm wearing …, She's putting on …, We're buying …).",
            "Pronunciation: /ɪ/ in pin and fin, and /aɪ/ in pine and fine.",
            "Writing: write what you wear in winter and in summer.",
          ],
        },
        {
          kind: "image",
          src: namesKids,
          alt: "Five children standing in a row and holding hands: a boy in a yellow T-shirt and blue jeans, a girl in a pink top and grey trousers, a boy in a red and white striped shirt and blue jeans, a girl in a blue dress with a grey skirt, and a child in a grey top and orange trousers.",
          caption: "Listen and match the five children with their names",
        },
        {
          kind: "matchingExercise",
          title: "Listening · Listen and match the children with their names",
          intro:
            "Pupil's Book page 15, exercise 1. Your teacher reads the platform's script below (or read it with a partner). Match each child's words with the right name. The five names are the labels printed around the picture.",
          rightPool: ["Laura", "Matt", "Robert", "Susan", "John"],
          pairs: [
            {
              left: "1. “Hello! My name is Matt. I'm wearing a yellow T-shirt and blue jeans.”",
              answer: "Matt",
            },
            {
              left: "2. “Hi! I'm Laura. I'm wearing a pink top and grey trousers.”",
              answer: "Laura",
            },
            {
              left: "3. “Hello! I'm John. I'm wearing a red and white striped shirt and blue jeans.”",
              answer: "John",
            },
            {
              left: "4. “Hi! I'm Susan. I'm wearing a blue dress with a grey skirt.”",
              answer: "Susan",
            },
            {
              left: "5. “Hello! I'm Robert. I'm wearing a grey top and orange trousers.”",
              answer: "Robert",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Listen and repeat the clothes words",
          intro:
            "Pupil's Book page 15, exercise 2. Look at the six pictures of clothes and say each word after your teacher. The word labels are printed under the pictures.",
          image: {
            src: clothesRow,
            alt: "Six items of clothing in a row with labels under them: purple pyjamas, red gloves, a blue sweater, an orange coat, a pink blouse and a red skirt.",
            caption: "pyjamas · gloves · sweater · coat · blouse · skirt",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 (purple clothes for sleeping):",
              answerLabel: "Word",
              answer: "pyjamas — the clothes we wear in bed.",
            },
            {
              label: "2",
              prompt: "Picture 2 (red things we wear on our hands):",
              answerLabel: "Word",
              answer: "gloves — we wear them in winter to keep our hands warm.",
            },
            {
              label: "3",
              prompt: "Picture 3 (blue warm top):",
              answerLabel: "Word",
              answer: "sweater — a warm woollen top.",
            },
            {
              label: "4",
              prompt: "Picture 4 (orange jacket for cold days):",
              answerLabel: "Word",
              answer: "coat — we wear it over other clothes when it is cold.",
            },
            {
              label: "5",
              prompt: "Picture 5 (pink shirt for girls and women):",
              answerLabel: "Word",
              answer: "blouse — a shirt for girls and women.",
            },
            {
              label: "6",
              prompt: "Picture 6 (red garment for the lower body):",
              answerLabel: "Word",
              answer: "skirt — girls and women wear it around the waist.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer — What are you wearing?",
          intro:
            "Pupil's Book page 15, exercise 3. Look at the two children and practise the dialogue with your partner, then ask and answer about your own clothes.",
          image: {
            src: wearingPair,
            alt: "Two children: a boy in a blue T-shirt, blue trousers and red and white trainers, and a girl in a pink floral dress, socks and red shoes.",
            caption: "“What are you wearing?” — ask your partner the same question",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Ask the girl: What are you wearing?",
              answerLabel: "Book model",
              answer:
                "I'm wearing a pink floral dress, socks and shoes. What are you wearing?",
            },
            {
              label: "2",
              prompt: "Answer like the boy:",
              answerLabel: "Book model",
              answer:
                "I'm wearing a blue T-shirt and trousers. I'm wearing red trainers, too.",
            },
            {
              label: "3",
              prompt: "Ask your partner: What are you wearing today?",
              answerLabel: "Suggested answer",
              answer:
                "I'm wearing a white shirt, grey trousers and black shoes. (answers vary)",
            },
            {
              label: "4",
              prompt: "Ask a friend in the class: What is he / she wearing?",
              answerLabel: "Suggested answer",
              answer: "He's wearing a green T-shirt and jeans. / She's wearing a dress.",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /ɪ/ and /aɪ/ in i and i_e",
          intro:
            "Pupil's Book page 15, pronunciation box. The letter i makes two different vowel sounds. In pin and fin it is the short /ɪ/ (like sit); when the word ends in a silent e — pine, fine — the i says its name: the long /aɪ/ sound (like my).",
          groups: [
            {
              label: "/ɪ/ — short i",
              hint: "pin, fin — short and quick, like in sit",
              words: ["pin", "fin"],
            },
            {
              label: "/aɪ/ — long i",
              hint: "pine, fine — the i says its name, like in my",
              words: ["pine", "fine"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Put each word into /ɪ/ or /aɪ/: fine · pin · pine · fin",
              answer: ["/ɪ/: pin, fin.", "/aɪ/: pine, fine."],
            },
            {
              label: "Notice",
              prompt:
                "What letter comes at the end of the two long words pine and fine?",
              answer:
                "A silent e — pin + e = pine, fin + e = fine. The e makes the i say /aɪ/.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Practise with a partner — What is she / he wearing?",
          intro:
            "Pupil's Book page 16, exercise 4. Look at the three children and complete the questions and answers with your partner: “What is she wearing? — She's wearing ………” and “What is he wearing? — He's wearing ………”.",
          image: {
            src: partnerKids,
            alt: "Three children standing together: a girl in a red dress carrying a blue bag, a boy in a yellow T-shirt and blue jeans, and a boy in a green T-shirt and orange shorts holding an orange ball.",
            caption: "What is she wearing? · What is he wearing?",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Ask about the girl in red: What is she wearing?",
              answerLabel: "Suggested answer",
              answer: "She's wearing a red dress and white shoes. She's carrying a blue bag.",
            },
            {
              label: "2",
              prompt: "Ask about the boy in yellow: What is he wearing?",
              answerLabel: "Suggested answer",
              answer: "He's wearing a yellow T-shirt and blue jeans.",
            },
            {
              label: "3",
              prompt: "Ask about the boy in green: What is he wearing?",
              answerLabel: "Suggested answer",
              answer: "He's wearing a green T-shirt and orange shorts. He's holding a ball.",
            },
          ],
        },
        {
          kind: "image",
          src: patterns,
          alt: "Four skirts with word labels under them: a coral skirt with fine lines, a yellow skirt with small dark dots, a plain blue skirt and a cream skirt with orange flowers. The labels read floral, striped, dotted and plain.",
          caption: "Match each skirt with its pattern: floral · striped · dotted · plain",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Before you read, match the patterns",
          intro:
            "Pupil's Book page 16, exercise 5. The four skirts have different patterns. Match each skirt in the picture with the right word from the blue labels (the labels are a word bank, not answers in order).",
          rightPool: ["floral", "striped", "dotted", "plain"],
          pairs: [
            {
              left: "Skirt 1 — coral with fine straight lines:",
              answer: "striped",
            },
            {
              left: "Skirt 2 — yellow with small dark spots:",
              answer: "dotted",
            },
            {
              left: "Skirt 3 — blue with no pattern at all:",
              answer: "plain",
            },
            {
              left: "Skirt 4 — cream with orange flowers:",
              answer: "floral",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Buying Clothes",
          intro:
            "Pupil's Book page 16, exercise 6. Read the dialogue between the salesman (S) and the customer (C) in the clothes shop, then do the tasks.",
          paragraphs: [
            "S = salesman · C = customer",
            "S: Good morning, madam. Can I help you?",
            "C: Yes, please. I'm looking for a sweater.",
            "S: What size, madam?",
            "C: Thirty-eight.",
            "S: What colour would you like?",
            "C: I would like a striped red sweater.",
            "S: Will you try this one, please? The fitting room is over there. How does it fit?",
            "C: It's perfect. I'll take it. How much is it?",
            "S: It's 3000 SP.",
            "C: Here you are. Thank you.",
          ],
          keyWords: ["salesman", "customer", "size", "fitting room", "try on", "price"],
          tasks: [
            {
              label: "b · 1",
              prompt: "True (T) or false (F): The woman is looking for a dress.",
              answer: "False — she is looking for a sweater.",
            },
            {
              label: "b · 2",
              prompt: "True (T) or false (F): She goes shopping in the morning.",
              answer: "True — the salesman says “Good morning, madam.”",
            },
            {
              label: "b · 3",
              prompt: "True (T) or false (F): There is only one fitting room.",
              answer:
                "False — the dialogue says “The fitting room is over there”, but it does not say there is only one.",
            },
            {
              label: "b · 4",
              prompt: "True (T) or false (F): The sweater costs 2000 SP.",
              answer: "False — the sweater costs 3000 SP.",
            },
          ],
          taskVariant: "tf",
        },
        {
          kind: "image",
          src: shopPics,
          alt: "Two photographs in a shop: a customer talking to a salesman beside a rack of dresses, and a customer in a red dress looking at clothes on a shelf.",
          caption: "In the clothes shop — the scene of the dialogue",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Order these sentences",
          intro:
            "Pupil's Book page 16, exercise 6a. The six sentences below are mixed up. Write them in the order they appear in the dialogue “Buying Clothes”.",
          variant: "fill",
          items: [
            {
              label: "a",
              prompt: "………… It's 3000 SP.",
              answer: "6 — it is the last sentence of the dialogue (S: It's 3000 SP.).",
            },
            {
              label: "b",
              prompt: "………… What size are you?",
              answer: "3 — the salesman asks about the size after the customer says what she wants.",
            },
            {
              label: "c",
              prompt: "………… How can I help you?",
              answer: "1 — the salesman opens the dialogue with this question.",
            },
            {
              label: "d",
              prompt: "………… I'd like a sweater.",
              answer: "2 — the customer answers what she is looking for.",
            },
            {
              label: "e",
              prompt: "………… Medium.",
              answer: "4 — the customer answers the size question (Thirty-eight in the dialogue).",
            },
            {
              label: "f",
              prompt: "………… How much is it?",
              answer: "5 — the customer asks the price before she buys the sweater.",
            },
          ],
          note:
            "The right order is: 1 How can I help you? · 2 I'd like a sweater. · 3 What size are you? · 4 Medium. · 5 How much is it? · 6 It's 3000 SP.",
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · The present continuous (be + verb-ing)",
          intro:
            "Pupil's Book page 17. We use the present continuous to talk about what somebody is doing or wearing NOW. The form is: subject + am / is / are + verb-ing.",
          columns: [
            {
              heading: "1 · I",
              formula: "I + am + verb-ing · I + am not + verb-ing",
              examples: [
                { en: "I'm wearing a skirt.", ar: "أرتدي تنورة." },
                { en: "I'm not wearing shorts.", ar: "لا أرتدي شورت." },
              ],
            },
            {
              heading: "2 · He / She / It",
              formula: "He / She / It + is + verb-ing · isn't + verb-ing",
              examples: [
                { en: "She's putting on a sweater.", ar: "هي تلبس سترة." },
                { en: "She isn't putting on a scarf.", ar: "هي لا تلبس وشاحاً." },
              ],
            },
            {
              heading: "3 · You / We / They",
              formula: "You / We / They + are + verb-ing · aren't + verb-ing",
              examples: [
                { en: "We're buying shoes.", ar: "نحن نشتري أحذية." },
                { en: "They aren't buying trousers.", ar: "هم لا يشترون بنطالاً." },
              ],
            },
          ],
          note:
            "The -ing spelling: wear → wearing · do → doing · study → studying · eat → eating · buy → buying · put → putting · have → having · take → taking · swim → swimming · go → going.",
        },
        {
          kind: "image",
          src: numberKids,
          alt: "Four children standing in a row: a girl in a blue jacket and blue skirt, a girl in a dotted pink dress, a boy in a green T-shirt and grey shorts, and a boy in a red sweater and grey trousers.",
          caption: "Read and number the four children",
        },
        {
          kind: "matchingExercise",
          title: "Grammar · Read and number the children",
          intro:
            "Pupil's Book page 17, exercise 7. Read the four descriptions and match each one with the right child in the picture (Rana = 1, Nadia = 2, Sami = 3, Rami = 4).",
          rightPool: ["Rana", "Nadia", "Sami", "Rami"],
          pairs: [
            {
              left: "1. She is wearing a dotted pink dress and blue shoes.",
              answer: "Rana",
            },
            {
              left: "2. She is wearing a blue jacket, a blue skirt, a white shirt and grey shoes.",
              answer: "Nadia",
            },
            {
              left: "3. He is wearing a green T-shirt, grey shorts, white socks and brown shoes.",
              answer: "Sami",
            },
            {
              left: "4. He is wearing a red sweater, grey trousers and red shoes.",
              answer: "Rami",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write the punctuation marks (. , ?)",
          intro:
            "Pupil's Book page 17, exercise 8. Add the full stop, the comma or the question mark to each sentence. Remember: a question ends with ? a list has commas between the words, and a statement ends with a full stop.",
          variant: "fill",
          items: [
            {
              label: "a",
              prompt: "She is swimming in the river ……………",
              answer: ". (full stop — it is a statement.)",
            },
            {
              label: "b",
              prompt: "Are they running fast ……………",
              answer: "? (question mark — it is a yes / no question.)",
            },
            {
              label: "c",
              prompt: "We're buying books ……… magazines and stories ……………",
              answer: ", … . (a comma after books, a full stop at the end.)",
            },
            {
              label: "d",
              prompt: "Is he watching TV ……………",
              answer: "? (question mark — it is a yes / no question.)",
            },
          ],
          note:
            "The book's two examples: “Are you buying new jeans?” and “She's putting on a shirt, a skirt and red shoes.”",
        },
        {
          kind: "image",
          src: winterScene,
          alt: "A winter scene: two children in warm clothes beside a snowman, with a bare tree, falling snow, a knitted hat, a scarf and gloves in the air.",
          caption: "In winter — what do you wear?",
        },
        {
          kind: "image",
          src: summerScene,
          alt: "A summer scene: a child at the beach under a bright sun, with the sea, a beach umbrella, sandals and summer clothes around.",
          caption: "In summer — what do you wear?",
        },
        {
          kind: "writingTask",
          title: "Writing · Complete the following — In winter / In summer",
          intro:
            "Pupil's Book page 17, exercise 9. Use the two pictures and the clothes words to complete the two paragraphs about what you wear in winter and in summer.",
          bank: [
            "coat",
            "sweater",
            "scarf",
            "gloves",
            "hat",
            "boots",
            "T-shirt",
            "shorts",
            "sandals",
            "dress",
            "trainers",
            "warm",
            "light",
          ],
          modelTitle: "The starters from the book",
          model: [
            "In winter, I wear …………, ………… and ………….",
            "In summer, …………, ………… and ………….",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "In winter, I wear warm clothes every day. I wear a thick coat over a wool sweater, and I always take a scarf and gloves with me, because the mornings are cold and rainy. I sometimes wear a hat and boots, too. In summer, I wear light clothes. I wear a T-shirt and shorts, and I often wear sandals. My favourite summer clothes are a floral dress and my red trainers, but I never wear a sweater in July. Every season has its own comfortable clothes, and I like choosing what to wear each morning.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "In winter, I wear a blue jacket, a striped sweater and grey trousers to school, and I put on a warm coat when it snows. My mother buys me new gloves and a scarf every winter because I always lose them. In summer, everything is different. I wear a plain white T-shirt, blue shorts and my trainers, and I take my sunglasses and hat to the beach. My sister wears dotted dresses and sandals in summer. We put our winter clothes in the wardrobe and wait for the cold weather to come back.",
              ],
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Revision · Match the questions with the answers",
          intro:
            "Revision 1 · Pupil's Book page 18, exercise 1. Match each question on the left with its answer on the right. This revision covers Units 1–5.",
          rightPool: [
            "a. It's 5000 SP.",
            "b. A blue blouse and a plain skirt.",
            "c. Yes, I do.",
            "d. It's by the sea.",
            "e. I go to bed at 10:00.",
          ],
          pairs: [
            { left: "1. What are you wearing?", answer: "b. A blue blouse and a plain skirt." },
            { left: "2. Where is Sandy's house?", answer: "d. It's by the sea." },
            { left: "3. What time do you go to bed?", answer: "e. I go to bed at 10:00." },
            { left: "4. Do you like listening to music?", answer: "c. Yes, I do." },
            { left: "5. How much is the dress?", answer: "a. It's 5000 SP." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Choose a, b or c",
          intro: "Revision 1 · Pupil's Book page 18, exercise 2. Choose the right word for each sentence.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "What …………… are you?",
              options: ["a. size", "b. colour", "c. cost"],
              answer: "a. size",
            },
            {
              label: "2",
              prompt: "The cake …………… sweet.",
              options: ["a. listens", "b. touches", "c. tastes"],
              answer: "c. tastes",
            },
            {
              label: "3",
              prompt: "I have breakfast at six o'clock ……………",
              options: ["a. in the evening", "b. in the morning", "c. at night"],
              answer: "b. in the morning",
            },
            {
              label: "4",
              prompt: "The flowers …………… lovely.",
              options: ["a. listen", "b. smell", "c. see"],
              answer: "b. smell",
            },
          ],
        },
        {
          kind: "image",
          src: revClues,
          alt: "Eight small pictures in two rows: a rain cloud, a pink coat, a scarf, a pair of gloves, a shining sun, a dotted dress, a floral dress and a pair of trousers. Each picture has a red number from 1 to 8.",
          caption: "Clue pictures 1–8 for the winter and summer paragraph",
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Read and complete — In winter / In summer",
          intro:
            "Revision 1 · Pupil's Book page 18, exercise 3. Complete the paragraph with the help of the eight numbered clue pictures.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "In winter it gets cold and ………… (clue 1).",
              answer: "rainy",
            },
            {
              label: "2",
              prompt: "I usually wear a ………… (clue 2).",
              answer: "coat",
            },
            {
              label: "3",
              prompt: "a ………… (clue 3)",
              answer: "scarf",
            },
            {
              label: "4",
              prompt: "and I sometimes wear ………… (clue 4).",
              answer: "gloves",
            },
            {
              label: "5",
              prompt: "In summer, it's always hot and ………… (clue 5).",
              answer: "sunny",
            },
            {
              label: "6",
              prompt: "My friend Lily wears dotted …………s (clue 6).",
              answer: "dress — dotted dresses",
            },
            {
              label: "7",
              prompt: "and ………… dresses (clue 7).",
              answer: "floral",
            },
            {
              label: "8",
              prompt: "She never wears ………… (clue 8).",
              answer: "trousers",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Choose the correct word",
          intro:
            "Revision 1 · Pupil's Book page 19, exercise 4. Choose the correct word in brackets — remember the present continuous for now and the present simple for habits.",
          variant: "mcq",
          items: [
            {
              label: "a",
              prompt: "He (swam, is swimming) now.",
              options: ["swam", "is swimming"],
              answer: "is swimming",
            },
            {
              label: "b",
              prompt: "She always (wears, is wearing) colourful clothes.",
              options: ["wears", "is wearing"],
              answer: "wears",
            },
            {
              label: "c",
              prompt: "Does he (plays, play) football?",
              options: ["plays", "play"],
              answer: "play",
            },
            {
              label: "d",
              prompt: "(Maha, Maha's) bag is red.",
              options: ["Maha", "Maha's"],
              answer: "Maha's",
            },
            {
              label: "e",
              prompt: "She (have to, has to) go to school.",
              options: ["have to", "has to"],
              answer: "has to",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Write sentences then draw",
          intro:
            "Revision 1 · Pupil's Book page 19, exercise 5. Write a sentence about each person, then draw your own picture for it. The adverb in brackets tells you where to put it in the sentence.",
          variant: "open",
          items: [
            {
              label: "a",
              prompt: "My father is taking photographs. (the printed example)",
              answerLabel: "Book example",
              answer: "My father is taking photographs.",
            },
            {
              label: "b",
              prompt: "My mother always ……………",
              answerLabel: "Suggested answer",
              answer: "My mother always wears a beautiful dress and a scarf. (draw her)",
            },
            {
              label: "c",
              prompt: "………………………… (sometimes)",
              answerLabel: "Suggested answer",
              answer: "Sometimes I wear my favourite floral blouse. (draw it)",
            },
            {
              label: "d",
              prompt: "………………………… (today)",
              answerLabel: "Suggested answer",
              answer: "Today my brother is wearing a striped T-shirt and jeans.",
            },
            {
              label: "e",
              prompt: "………………………… (never)",
              answerLabel: "Suggested answer",
              answer: "My sister never wears plain skirts — she loves dotted and floral ones.",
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
          title: "Reading · Share your Treasure",
          intro: "Workbook page 17, exercise 1. Read the notice, then do the tasks below.",
          paragraphs: [
            "Share your Treasure",
            "Join us this Saturday to share your treasure. Before buying new clothes, let's empty our wardrobes and help the poor at the same time. Our Charity Group is organizing a sale in our schoolyard this Saturday, and we need your help. Please donate the clothes that you do not need to the charity in order to be sold at cheap prices. We will help the poor families in our community. We look forward to seeing you there.",
          ],
          keyWords: ["charity", "donate", "community", "cheap prices", "wardrobe"],
          tasks: [
            {
              label: "a · 1",
              prompt: "True (T) or false (F): The group hopes to raise money for the poor.",
              answer: "True — the sale raises money to help the poor families in the community.",
            },
            {
              label: "a · 2",
              prompt: "True (T) or false (F): The charity doesn't want donations.",
              answer: "False — the notice says: “Please donate the clothes that you do not need.”",
            },
            {
              label: "a · 3",
              prompt: "True (T) or false (F): The charity wants to buy your clothes.",
              answer: "False — it asks you to donate (give) your clothes, not sell them to the charity.",
            },
            {
              label: "a · 4",
              prompt: "True (T) or false (F): The charity will help the poor.",
              answer: "True — “We will help the poor families in our community.”",
            },
          ],
          taskVariant: "tf",
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · What does the word “donate” mean?",
          intro: "Workbook page 17, exercise 1b. Choose the right meaning.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "donate =",
              options: [
                "1. to give something to help",
                "2. to get something",
                "3. to buy something",
              ],
              answer: "1. to give something to help",
            },
          ],
        },
        {
          kind: "image",
          src: timIcons,
          alt: "Ten small numbered pictures of clothes: jeans, a T-shirt, trainers, socks, a hat, shorts, a striped skirt, a floral blouse, a dress and high heeled boots.",
          caption: "Icons 1–10 for Tim and Alice's clothes",
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Read, look and write — Tim and Alice",
          intro:
            "Workbook page 17, exercise 2. Read the two paragraphs and write the name of each piece of clothing under the blanks. The ten numbered icons show you the words.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "Tim: “At the moment, I'm wearing my favourite ………… (icon 1).”",
              answer: "jeans",
            },
            {
              label: "2",
              prompt: "“a blue ………… (icon 2)”",
              answer: "T-shirt",
            },
            {
              label: "3",
              prompt: "“………… (icon 3)”",
              answer: "trainers (or shoes)",
            },
            {
              label: "4",
              prompt: "“a pair of ………… (icon 4)”",
              answer: "socks",
            },
            {
              label: "5",
              prompt: "“and a ………… (icon 5) of course!”",
              answer: "hat",
            },
            {
              label: "6",
              prompt: "“I also like wearing ………… (icon 6).”",
              answer: "shorts",
            },
            {
              label: "7",
              prompt: "Alice: “Today she is wearing a striped ………… (icon 7)”",
              answer: "skirt",
            },
            {
              label: "8",
              prompt: "“and a floral ………… (icon 8).”",
              answer: "blouse",
            },
            {
              label: "9",
              prompt: "“Sometimes she wears a ………… (icon 9)”",
              answer: "dress",
            },
            {
              label: "10",
              prompt: "“and high heeled ………… (icon 10).”",
              answer: "boots",
            },
          ],
        },
        {
          kind: "image",
          src: clothesline,
          alt: "A clothes line between two wooden posts with five clothes pegs on the line and grass at the bottom.",
          caption: "Draw the clothes on the clothes line",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and draw on the clothes line",
          intro:
            "Workbook page 18, exercise 3. Listen to the platform's script and draw the clothes on the clothes line, or read the script with your partner and draw.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "What should you draw on the line?",
              answerLabel: "Check your drawing",
              answer:
                "Two socks, a T-shirt and a skirt — one sock on each of the first two pegs, the T-shirt on the middle peg, and the skirt on the fifth peg. (Your teacher can call a different list.)",
            },
          ],
          note:
            "Script: “On the clothes line there are two socks, a T-shirt and a skirt. The socks are on pegs one and two. The T-shirt is on peg number three. The skirt is on the last peg.”",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match the sentences",
          intro: "Workbook page 18, exercise 4. Match each sentence on the left with its ending on the right.",
          rightPool: [
            "a. Take your umbrella!",
            "b. her blue dress today.",
            "c. my gloves?",
            "d. I put on my sunglasses.",
            "e. their hats.",
          ],
          pairs: [
            { left: "1. Jessy isn't wearing", answer: "b. her blue dress today." },
            { left: "2. It's raining", answer: "a. Take your umbrella!" },
            { left: "3. My parents are wearing", answer: "e. their hats." },
            { left: "4. I'm cold. Where are", answer: "c. my gloves?" },
            { left: "5. When it's sunny", answer: "d. I put on my sunglasses." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look and describe — What are they wearing?",
          intro:
            "Workbook page 18, exercise 5. Look at the four children and describe what each one is wearing, following the book's question “What are they wearing?”.",
          image: {
            src: describeKids,
            alt: "Four children with name labels: Mark in a jacket and shorts, Jane in a floral dress, Tony in a shirt and trousers, and Suzy in a dotted top and a striped skirt.",
            caption: "Mark · Jane · Tony · Suzy — describe each child's clothes",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Mark:",
              answerLabel: "Suggested answer",
              answer: "Mark is wearing a jacket, shorts, socks and shoes.",
            },
            {
              label: "2",
              prompt: "Jane:",
              answerLabel: "Suggested answer",
              answer: "Jane is wearing a floral dress and sandals.",
            },
            {
              label: "3",
              prompt: "Tony:",
              answerLabel: "Suggested answer",
              answer: "Tony is wearing a short-sleeved shirt and long trousers.",
            },
            {
              label: "4",
              prompt: "Suzy:",
              answerLabel: "Suggested answer",
              answer: "Suzy is wearing a dotted top and a striped skirt.",
            },
          ],
        },
        {
          kind: "image",
          src: shirts,
          alt: "Four shirt outlines in a row with labels under them: a floral shirt, a striped shirt, a dotted shirt and a blue plain shirt.",
          caption: "Read and draw the patterns on the four shirts",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read and draw",
          intro:
            "Workbook page 18, exercise 6. Read the labels and draw the right pattern on each shirt, then colour it.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Shirt 1 — A floral shirt:",
              answerLabel: "What to draw",
              answer: "Draw small flowers all over the first shirt and colour it.",
            },
            {
              label: "2",
              prompt: "Shirt 2 — A striped shirt:",
              answerLabel: "What to draw",
              answer: "Draw straight stripes across the second shirt and colour it.",
            },
            {
              label: "3",
              prompt: "Shirt 3 — A dotted shirt:",
              answerLabel: "What to draw",
              answer: "Draw small dots all over the third shirt and colour it.",
            },
            {
              label: "4",
              prompt: "Shirt 4 — A blue plain shirt:",
              answerLabel: "What to draw",
              answer: "No pattern — just colour the fourth shirt blue.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write the verbs in the correct form",
          intro:
            "Workbook page 19, exercise 7. Put the verb in brackets into the present continuous (am / is / are + verb-ing).",
          variant: "fill",
          items: [
            {
              label: "a",
              prompt: "He's …………… in the pool now. (swim)",
              answer: "swimming (swim → swimming: double the m)",
            },
            {
              label: "b",
              prompt: "They aren't …………… French this year. (study)",
              answer: "studying (study → studying: y stays)",
            },
            {
              label: "c",
              prompt: "I'm …………… a lot of photos for my project today. (take)",
              answer: "taking (take → taking: drop the final e)",
            },
            {
              label: "d",
              prompt: "We're …………… for the bus. (wait)",
              answer: "waiting (wait → waiting: just add -ing)",
            },
            {
              label: "e",
              prompt: "She's …………… the birthday cake. (cut)",
              answer: "cutting (cut → cutting: double the t)",
            },
          ],
        },
        {
          kind: "image",
          src: suitcase,
          alt: "An open empty suitcase on the left and a pile of clothes to choose from on the right: a coat, a scarf, socks, a jacket, a hat, a dress, boots, gloves, sandals, a belt, trousers, shorts and an umbrella.",
          caption: "Tick and colour the clothes Hani needs in his suitcase",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen, tick and colour the clothes that Hani needs",
          intro:
            "Workbook page 19, exercise 8. Listen to the script (printed below) and tick the clothes that Hani is putting in his suitcase, then colour them.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Which clothes does Hani need in his suitcase?",
              answerLabel: "Check your ticks",
              answer:
                "A coat, a scarf, two socks, a sweater, gloves, trousers and a hat — Hani is travelling to a cold place in winter.",
            },
          ],
          note:
            "Script: “Hello! I'm Hani. I'm travelling to Aleppo in winter. It's cold there, so I'm putting a coat, a sweater, a scarf and my gloves in my suitcase. I need two socks, my trousers and my warm hat, too. I'm not taking my sandals or my umbrella — it isn't very rainy.”",
        },
        {
          kind: "image",
          src: wardrobe,
          alt: "An open wardrobe: the top shelf has two hats and folded clothes, the rail has a jacket, two dresses, a shirt and a tie, and the bottom has two handbags and folded clothes on shelves.",
          caption: "Tell your partner about your wardrobe",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Tell your partner about your wardrobe",
          intro:
            "Workbook page 19, exercise 9. Look at the wardrobe and tell your partner what is in it, then talk about your own wardrobe.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "What is in the wardrobe in the picture?",
              answerLabel: "Suggested answer",
              answer:
                "There are two hats and some folded clothes on the top shelf. There is a jacket, two dresses, a shirt and a tie on the rail. There are two handbags and some folded clothes on the shelves below.",
            },
            {
              label: "2",
              prompt: "What is in YOUR wardrobe?",
              answerLabel: "Suggested answer",
              answer:
                "In my wardrobe there are three shirts, two pairs of trousers, a coat and my school uniform. (answers vary)",
            },
          ],
        },
        {
          kind: "image",
          src: familyPic,
          alt: "A family of seven: a grandfather in a sweater and trousers, a mother holding a baby, a father, a grandmother in a patterned dress, a boy in a T-shirt and shorts, and a girl in a floral dress.",
          caption: "Complete the sentences about the family",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete — This is my family",
          intro:
            "Workbook page 19, exercise 10. Look at the family picture and complete the paragraph about what each person is wearing.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "I am wearing a …………… dress.",
              answer: "floral (the girl is wearing a dress with a flower pattern)",
            },
            {
              label: "2",
              prompt: "My father is wearing a striped blue and white T-shirt and ……………",
              answer: "trousers (or jeans).",
            },
            {
              label: "3",
              prompt: "My mother is wearing a …………… and ……………",
              answer: "a blouse and a skirt (she is holding the baby).",
            },
            {
              label: "4",
              prompt: "My brother ……………",
              answer: "is wearing a T-shirt and shorts.",
            },
            {
              label: "5",
              prompt: "My grandfather ……………",
              answer: "is wearing a sweater and trousers.",
            },
            {
              label: "6",
              prompt: "My grandmother ……………",
              answer: "is wearing a long patterned dress.",
            },
          ],
          note:
            "The paragraph begins: “This is my family. I have a grandfather, a grandmother, a father, a mother and a baby sister.”",
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Choose the correct answer",
          intro:
            "Revision 1 · Workbook page 20, exercise 1. Choose the correct adverb of frequency for each sentence.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt:
                "Emma's favourite sport is football. She (usually / never) watches football.",
              options: ["usually", "never"],
              answer: "usually",
            },
            {
              label: "2",
              prompt: "I watch films twice a week. I (always / sometimes) watch films on TV.",
              options: ["always", "sometimes"],
              answer: "sometimes",
            },
            {
              label: "3",
              prompt:
                "Our teacher gives us homework every day. The teacher (always / never) gives them homework.",
              options: ["always", "never"],
              answer: "always",
            },
            {
              label: "4",
              prompt:
                "She doesn't like chocolate so she doesn't eat it. She (never / sometimes) eats chocolate.",
              options: ["never", "sometimes"],
              answer: "never",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Revision · Read and match",
          intro: "Revision 1 · Workbook page 20, exercise 2. Match each phrase on the left with its ending on the right.",
          rightPool: [
            "1. in the library.",
            "2. in a science lab.",
            "3. helps me to see.",
            "4. the classroom.",
            "5. in the playground.",
          ],
          pairs: [
            { left: "a. The sense of sight", answer: "3. helps me to see." },
            { left: "b. I study in", answer: "4. the classroom." },
            { left: "c. I play with my friends", answer: "5. in the playground." },
            { left: "d. My father works", answer: "2. in a science lab." },
            { left: "e. We have to keep quiet", answer: "1. in the library." },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Revision · Fill in the spaces with the words in the box",
          intro: "Revision 1 · Workbook page 20, exercise 3. Use each word once.",
          bank: ["uncle's", "does", "tastes", "see", "have to", "library"],
          items: [
            {
              label: "1",
              prompt: "I can …………… a blue car in the street.",
              answer: "see",
            },
            {
              label: "2",
              prompt: "I like chocolate. It …………… sweet.",
              answer: "tastes",
            },
            {
              label: "3",
              prompt: "My mum …………… not wake up late.",
              answer: "does",
            },
            {
              label: "4",
              prompt: "We …………… keep our classroom clean.",
              answer: "have to",
            },
            {
              label: "5",
              prompt: "She reads books in the ……………",
              answer: "library",
            },
            {
              label: "6",
              prompt: "Danny works on his …………… farm.",
              answer: "uncle's",
            },
          ],
        },
        {
          kind: "image",
          src: wordsearch,
          alt: "A word search grid of eleven rows and ten columns of letters, with the words playground and jeans marked in pencil going down the grid.",
          caption: "Find the hidden words in the grid",
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Find the words and write them down",
          intro:
            "Revision 1 · Workbook page 21, exercise 4. Find the words in the grid and write them under the right heading. The words go across, down, and even up! Two words are already marked in pencil as examples: playground and jeans.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "In the school playground (3 words):",
              answerLabel: "Answer",
              answer: "classroom · playground · library",
            },
            {
              label: "2",
              prompt: "Family (2 words):",
              answerLabel: "Answer",
              answer: "nephew · cousin",
            },
            {
              label: "3",
              prompt: "Senses (3 words):",
              answerLabel: "Answer",
              answer: "touch · smell · see",
            },
            {
              label: "4",
              prompt: "Clothes (3 words — jeans is one):",
              answerLabel: "Answer",
              answer: "jeans · scarf · gloves",
            },
          ],
          note:
            "Where they hide: library goes UP in the second column · nephew goes down the first column · touch goes down in the middle · smell goes down near the end · classroom goes across · playground goes down (marked) · jeans goes UP (marked) · scarf goes across · gloves goes down · cousin goes down the last column · see goes across.",
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Choose",
          intro: "Revision 1 · Workbook page 21, exercise 5. Choose the right answer for each question.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "What do you have to do in the classroom?",
              options: ["a. I have to sleep.", "b. I have to listen to my teacher."],
              answer: "b. I have to listen to my teacher.",
            },
            {
              label: "2",
              prompt: "Salwa's friend Tala has long hair.",
              options: ["a. Her hair is black.", "b. His hair is black."],
              answer: "a. Her hair is black.",
            },
            {
              label: "3",
              prompt: "Does Omar …………… milk in the morning?",
              options: ["a. drink", "b. drinks"],
              answer: "a. drink",
            },
            {
              label: "4",
              prompt: "Smell, hearing, sight, touch and taste are ……………",
              options: ["a. my five friends.", "b. the five senses."],
              answer: "b. the five senses.",
            },
            {
              label: "5",
              prompt: "What time do you go to school?",
              options: ["a. I go by bus.", "b. I go at half past seven."],
              answer: "b. I go at half past seven.",
            },
            {
              label: "6",
              prompt: "Lily always …………… her mother.",
              options: ["a. is helping", "b. helps"],
              answer: "b. helps",
            },
            {
              label: "7",
              prompt: "I …………… go to bed late.",
              options: ["a. doesn't", "b. don't"],
              answer: "b. don't",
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
        { en: "clothes", ar: "ملابس" },
        { en: "to wear", ar: "يرتدي" },
        { en: "to put on", ar: "يلبس / يضع على نفسه" },
        { en: "to take off", ar: "يخلع (الملابس)" },
        { en: "to try on", ar: "يقيس (الملابس)" },
        { en: "pyjamas", ar: "بيجاما (ملابس النوم)" },
        { en: "gloves", ar: "قفازات" },
        { en: "sweater", ar: "سترة صوفية" },
        { en: "coat", ar: "معطف" },
        { en: "blouse", ar: "بلوزة (قميص نسائي)" },
        { en: "skirt", ar: "تنورة" },
        { en: "dress", ar: "فستان" },
        { en: "socks", ar: "جوارب" },
        { en: "shoes", ar: "أحذية" },
        { en: "T-shirt", ar: "تي شيرت" },
        { en: "trousers", ar: "بنطال / سروال" },
        { en: "trainers", ar: "حذاء رياضي" },
        { en: "shorts", ar: "شورت" },
        { en: "scarf", ar: "وشاح" },
        { en: "jacket", ar: "سترة / جاكيت" },
        { en: "shirt", ar: "قميص" },
        { en: "jeans", ar: "جينز" },
        { en: "sandals", ar: "صندل" },
        { en: "hat", ar: "قبعة" },
        { en: "sunglasses", ar: "نظارات شمسية" },
        { en: "umbrella", ar: "مظلة" },
        { en: "floral", ar: "بنقشة الزهور / مزهر" },
        { en: "striped", ar: "مخطط" },
        { en: "dotted", ar: "منقّط" },
        { en: "plain", ar: "سادة (بلا نقشة)" },
        { en: "salesman", ar: "بائع" },
        { en: "customer", ar: "زبون" },
        { en: "size", ar: "مقاس" },
        { en: "fitting room", ar: "غرفة القياس" },
        { en: "cheap", ar: "رخيص" },
        { en: "expensive", ar: "غالٍ" },
        { en: "price", ar: "سعر" },
        { en: "wardrobe", ar: "خزانة ملابس" },
        { en: "to get dressed", ar: "يرتدي ملابسه" },
        { en: "colourful", ar: "ملوّن" },
        { en: "winter", ar: "شتاء" },
        { en: "summer", ar: "صيف" },
        { en: "warm", ar: "دافئ" },
      ],
      grammar: [
        {
          title: "The present continuous — what somebody is doing or wearing NOW",
          explanation:
            "We use the present continuous to talk about an action happening now, at this moment, or around now (today, this week). The form is: subject + am / is / are + verb-ing.\\n\\nI am (I'm) wearing a skirt. · He / She / It is (He's / She's / It's) putting on a sweater. · You / We / They are (We're / They're) buying shoes.\\n\\nFor negatives, put not after the verb to be: I'm not wearing shorts. · She isn't putting on a scarf. · They aren't buying trousers. In questions, the verb to be comes first: What are you wearing? · Is he watching TV?",
          examples: [
            { en: "I'm wearing a pink floral dress.", ar: "أرتدي فستاناً وردياً بنقشة الزهور." },
            { en: "She's putting on a sweater.", ar: "هي تلبس سترة." },
            { en: "We're buying shoes.", ar: "نحن نشتري أحذية." },
            { en: "They aren't buying trousers.", ar: "هم لا يشترون بنطالاً." },
          ],
        },
        {
          title: "Spelling of the -ing form",
          explanation:
            "Most verbs just add -ing: wear → wearing · do → doing · eat → eating · buy → buying · take → taking · go → going.\\n\\nVerbs that end in a single vowel + a single consonant double the last letter: put → putting · swim → swimming · run → running · get → getting.\\n\\nVerbs that end in -e drop the e: take → taking · make → making · dance → dancing.\\n\\nVerbs that end in a consonant + y keep the y: study → studying · carry → carrying.",
          examples: [
            { en: "wear → wearing · study → studying", ar: "يرتدي → يرتدي (مصغّر) · يدرس → يدرس" },
            { en: "put → putting · swim → swimming", ar: "يضع → يضع · يسبح → يسبح" },
            { en: "eat → eating · go → going", ar: "يأكل → يأكل · يذهب → يذهب" },
          ],
        },
        {
          title: "Shopping language — size, colour and price",
          explanation:
            "In a shop, the salesman asks: “Can I help you?” · “What size?” · “What colour would you like?” The customer answers: “I'm looking for a sweater.” · “I would like a striped red sweater.” · “Thirty-eight / Medium.” To ask about the price: “How much is it?” and to buy: “I'll take it.” After trying clothes on: “How does it fit?” — “It's perfect.”",
          examples: [
            { en: "Can I help you? — Yes, please. I'm looking for a sweater.", ar: "هل أساعدك؟ — نعم من فضلي، أبحث عن سترة." },
            { en: "What size are you? — Thirty-eight. / Medium.", ar: "ما مقاسك؟ — ثمانية وثلاثون. / متوسط." },
            { en: "How much is it? — It's 3000 SP.", ar: "بكم هو؟ — بثلاثة آلاف ليرة." },
          ],
        },
        {
          title: "Present simple or present continuous?",
          explanation:
            "Use the present simple for habits and things that are always true: “She always wears colourful clothes.” · “I go to school every day.” The adverbs always, usually, often, sometimes and never go with this tense, and they come before the main verb.\\n\\nUse the present continuous for what is happening NOW: “She is wearing a blue dress today.” · “He is swimming now.” Words like now, today and at the moment signal the present continuous.",
          examples: [
            { en: "She always wears colourful clothes.", ar: "هي دائماً ترتدي ملابس ملوّنة." },
            { en: "She is wearing a dotted pink dress now.", ar: "هي ترتدي الآن فستاناً وردياً منقّطاً." },
            { en: "Does he play football? (habit)", ar: "هل يلعب كرة القدم؟ (عادة)" },
          ],
        },
        {
          title: "Pronunciation · /ɪ/ and /aɪ/",
          explanation:
            "The letter i can make two vowel sounds. Short /ɪ/: pin, fin, sit, big. Long /aɪ/: when the word ends with a silent e, the i says its name — pine, fine, like, bike. Listen to the difference: pin /pɪn/ and pine /paɪn/; fin /fɪn/ and fine /faɪn/.",
          examples: [
            { en: "pin · fin (/ɪ/)", ar: "دبوس · زعنفة (صوت i قصير)" },
            { en: "pine · fine (/aɪ/)", ar: "صنوبر · جميل (صوت i طويل)" },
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
          title: "Lesson Test · Unit 5 · Clothes",
          intro:
            "Ten questions from Unit 5 — clothes words, patterns, the shopping dialogue, the present continuous and pronunciation. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Which word do we use for the clothes we wear in bed?",
              options: ["pyjamas", "trousers", "blouse", "sandals"],
              answer: "pyjamas",
              explanation: "Pyjamas are the clothes we sleep in.",
            },
            {
              prompt: "The skirt has small spots all over it. It is a ………… skirt.",
              options: ["floral", "plain", "dotted", "striped"],
              answer: "dotted",
              explanation: "A dotted pattern has small dots or spots.",
            },
            {
              prompt: "Choose the correct sentence:",
              options: [
                "She's putting on a sweater now.",
                "She putting on a sweater now.",
                "She's put on a sweater now.",
                "She puts on a sweater now.",
              ],
              answer: "She's putting on a sweater now.",
              explanation: "The present continuous is: subject + is / am / are + verb-ing.",
            },
            {
              prompt: "“They aren't buying trousers.” Which tense is this?",
              options: [
                "present simple",
                "present continuous",
                "past simple",
                "future",
              ],
              answer: "present continuous",
              explanation: "aren't + buying (verb-ing) is the present continuous.",
            },
            {
              prompt: "In the dialogue, what size is the customer?",
              options: ["Thirty-six.", "Thirty-eight.", "Medium.", "Large."],
              answer: "Thirty-eight.",
              explanation: "S: “What size, madam?” C: “Thirty-eight.”",
            },
            {
              prompt: "How much does the sweater cost in the dialogue?",
              options: ["2000 SP.", "3000 SP.", "5000 SP.", "300 SP."],
              answer: "3000 SP.",
              explanation: "S: “It's 3000 SP.”",
            },
            {
              prompt: "Choose the correct -ing form: “He's …………… in the pool now.”",
              options: ["swiming", "swimming", "swim", "swims"],
              answer: "swimming",
              explanation: "Swim doubles the final m: swim → swimming.",
            },
            {
              prompt: "Which word pair has the long /aɪ/ sound?",
              options: ["pin and fin", "pine and fine", "pin and pine", "fin and pin"],
              answer: "pine and fine",
              explanation: "The silent e makes the i say its name: /aɪ/.",
            },
            {
              prompt: "“……………… are you?” — “Thirty-eight.” What is the missing question?",
              options: ["What size", "What colour", "How much", "How many"],
              answer: "What size",
              explanation: "Thirty-eight is a size, so we ask “What size are you?”",
            },
            {
              prompt: "Which sentence is about a HABIT, not about now?",
              options: [
                "She is wearing a blue dress today.",
                "He is swimming now.",
                "She always wears colourful clothes.",
                "They are buying shoes at the moment.",
              ],
              answer: "She always wears colourful clothes.",
              explanation: "Always + the present simple tells us about a habit.",
            },
          ],
        },
      ],
    },
  ],
};
