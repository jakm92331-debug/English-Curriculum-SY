import type { Lesson } from "./curriculum";
import listenDesk from "../assets/g5-l7-p1-listen-desk.jpg";
import hobbyWords from "../assets/g5-l7-p2-hobby-words.jpg";
import fourHobbies from "../assets/g5-l7-p3-four-hobbies.jpg";
import lamaAdam from "../assets/g5-l7-p4-lama-adam.jpg";
import talaReading from "../assets/g5-l7-p5-tala-reading.jpg";
import cantPics from "../assets/g5-l7-p6-cant-pics.jpg";
import ranaCooking from "../assets/g5-l7-w1-rana-cooking.jpg";
import sixPics from "../assets/g5-l7-w2-six-pics.jpg";
import salmaRuba from "../assets/g5-l7-w3-salma-ruba.jpg";
import listenFour from "../assets/g5-l7-w4-listen-four.jpg";

/* =========================================================================
   GRADE 5 · LESSON 7 — UNIT 7 · HOBBIES
   Pupil's Book pp. 24–26 · Workbook pp. 25–27
   -------------------------------------------------------------------------
   Built in the platform's own design, like Grade 8 Lesson 1:
   an opening board, listening tasks with printed scripts, speaking tasks
   with the book's illustrations, a pronunciation sound board (/ʃ/ and /tʃ/),
   the readings “Tala's hobby” and “Rana's favourite hobby” with their own
   tasks, can / can't and like + -ing as grammar boards, writing with two
   85+ word model answers each, and a ten-question interactive Lesson Test.
   All illustrations are taken from the book pages.
   ========================================================================= */

export const GRADE_5_LESSON_7: Lesson = {
  id: "g5-l7",
  number: 7,
  title: "Unit 7 · Hobbies",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Hobbies",
          subtitle: "Pupil's Book · Unit 7 opening",
          quotes: [
            {
              text: "Hobbies are activities we do for fun in our free time.",
              author: "Unit 7",
            },
            {
              text: "The only way to do great work is to love what you do.",
              author: "Steve Jobs",
            },
            {
              text: "A man is never more finished than when he is making something from wood.",
              author: "Theodore Roosevelt",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about your favourite hobby and your free time.",
            "Listening: choosing the right answers and repeating the hobby words.",
            "Vocabulary: hobbies (painting, dancing, cooking, taking photographs …) and free time.",
            "Reading: “Tala's hobby” — a girl who loves reading, and “Rana's favourite hobby”.",
            "Grammar: can / can't for ability, and like + -ing for the things we enjoy.",
            "Pronunciation: /ʃ/ in wash, she, shy and /tʃ/ in chair, church, chicken.",
            "Writing: three sentences about your favourite hobby.",
          ],
        },
        {
          kind: "image",
          src: listenDesk,
          alt: "A girl with orange hair and glasses sitting at a desk, painting a picture with a brush, paints and pencils in a pot beside her.",
          caption: "Listen and choose the correct answer a, b or c",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and choose the correct answer a, b or c",
          intro:
            "Pupil's Book page 24, exercise 1. Your teacher reads the platform's script below (or read it with a partner). Choose the right answer for each question.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "What is the dialogue about?",
              options: ["a places", "b hobbies", "c schools"],
              answer: "b hobbies",
            },
            {
              label: "2",
              prompt: "What is Talal's favourite hobby?",
              options: ["a painting", "b reading", "c playing music"],
              answer: "a painting",
            },
            {
              label: "3",
              prompt: "Where does he love going to?",
              options: ["a libraries", "b school", "c the Syrian National Gallery"],
              answer: "c the Syrian National Gallery",
            },
            {
              label: "4",
              prompt: "When does he usually paint?",
              options: ["a in the evening", "b before school", "c after school"],
              answer: "c after school",
            },
          ],
          note:
            "Script: “Hi! My name is Talal, and I want to talk about my hobbies. My favourite hobby is painting — I love colours and brushes. I also like reading and playing music. Every week I love going to the Syrian National Gallery with my family. I usually paint after school, in the afternoon, and sometimes in the evening.”",
        },
        {
          kind: "image",
          src: hobbyWords,
          alt: "Seven coloured hexagon labels with the hobby words: taking photographs, playing football, cooking, dancing, drawing, playing chess and doing karate.",
          caption: "The hobby words — listen and repeat",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and repeat",
          intro:
            "Pupil's Book page 24, exercise 2. Listen to your teacher (or to the words below) and repeat each hobby after the speaker.",
          variant: "open",
          items: [
            { label: "1", prompt: "taking photographs", answerLabel: "Say it", answer: "taking photographs — I take photographs in my free time." },
            { label: "2", prompt: "playing football", answerLabel: "Say it", answer: "playing football — We play football after school." },
            { label: "3", prompt: "cooking", answerLabel: "Say it", answer: "cooking — My sister likes cooking." },
            { label: "4", prompt: "dancing", answerLabel: "Say it", answer: "dancing — The children love dancing." },
            { label: "5", prompt: "drawing", answerLabel: "Say it", answer: "drawing — I draw pictures at home." },
            { label: "6", prompt: "playing chess", answerLabel: "Say it", answer: "playing chess — My grandfather plays chess." },
            { label: "7", prompt: "doing karate", answerLabel: "Say it", answer: "doing karate — Tarek does karate on Fridays." },
          ],
          note:
            "Script: “One — taking photographs. Two — playing football. Three — cooking. Four — dancing. Five — drawing. Six — playing chess. Seven — doing karate.”",
        },
        {
          kind: "image",
          src: fourHobbies,
          alt: "Four pictures in a row: two children dancing, a boy painting at an easel, a girl reading a book, and a boy playing a trumpet — dancing, painting, reading, playing an instrument.",
          caption: "Talk about each picture: What do you do in your free time?",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look at the pictures and talk about each one",
          intro:
            "Pupil's Book page 24, exercise 3. Ask your partner “What do you do in your free time?” and talk about each of the four pictures.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 (the two children dancing):",
              answerLabel: "Book model",
              answer: "I dance in my free time. / I like dancing.",
            },
            {
              label: "2",
              prompt: "Picture 2 (the boy at the easel):",
              answerLabel: "Book model",
              answer: "I paint pictures. / I like painting.",
            },
            {
              label: "3",
              prompt: "Picture 3 (the girl with the book):",
              answerLabel: "Book model",
              answer: "I read stories. / I like reading.",
            },
            {
              label: "4",
              prompt: "Picture 4 (the boy with the trumpet):",
              answerLabel: "Book model",
              answer: "I play an instrument. / I like playing music.",
            },
          ],
          note: "Ask and answer: — What do you do in your free time? — I … in my free time.",
        },
        {
          kind: "image",
          src: lamaAdam,
          alt: "Two children, a boy and a girl, sitting on the floor and reading a red book together.",
          caption: "Lama and Adam talk about their favourite hobby",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro:
            "Pupil's Book page 25, exercise 4. Practise the dialogue between Lama and Adam with your partner, then answer with your own ideas.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Lama: What is your favourite hobby, Adam?",
              answerLabel: "Book model",
              answer: "Adam: I like reading.",
            },
            {
              label: "2",
              prompt: "Lama: Which kind of books do you like?",
              answerLabel: "Book model",
              answer: "Adam: I like adventure stories. (answers vary)",
            },
            {
              label: "3",
              prompt: "Lama: When do you usually read?",
              answerLabel: "Book model",
              answer: "Adam: I usually read in the evening, after my homework. (answers vary)",
            },
            {
              label: "4",
              prompt: "Now answer for yourself: What is your favourite hobby?",
              answerLabel: "Suggested answer",
              answer: "My favourite hobby is drawing. I draw animals and flowers. (answers vary)",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Before you read, answer the questions",
          intro: "Pupil's Book page 25, exercise 5. Answer the two questions before you read the text.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Do you like reading?",
              answerLabel: "Suggested answer",
              answer: "Yes, I do. / No, I don't — but I like listening to stories. (answers vary)",
            },
            {
              label: "2",
              prompt: "What kind of books do you read?",
              answerLabel: "Suggested answer",
              answer: "I read adventure stories and storybooks. (answers vary)",
            },
          ],
        },
        {
          kind: "image",
          src: talaReading,
          alt: "A girl with a red ponytail standing and holding an open book, next to the grey text box.",
          caption: "Tala and her favourite hobby — reading",
        },
        {
          kind: "readingPassage",
          title: "Reading · Tala's hobby",
          intro: "Pupil's Book page 25, exercise 6. Read about Tala's hobby and do the tasks below.",
          paragraphs: [
            "I am Tala. I'm ten years old. I'm in grade five. I can do different things, but my favourite hobby is reading. I can read in my free time. I started reading books when I was six. I can read different kinds of stories like adventure stories. But I can't read difficult books. I go to the library every week to borrow some books. Reading books is very interesting. But when I have a lot of homework, I can't read books.",
          ],
          keyWords: ["grade", "adventure stories", "library", "borrow", "difficult", "interesting"],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Choose the correct answer a, b or c",
          intro: "Pupil's Book page 25, exercise 6a. Answer from the text “Tala's hobby”.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "How old is Tala?",
              options: ["a ten", "b nine", "c five"],
              answer: "a ten",
            },
            {
              label: "2",
              prompt: "What is her favourite hobby?",
              options: ["a painting", "b reading", "c swimming"],
              answer: "b reading",
            },
            {
              label: "3",
              prompt: "How often does she go to the library?",
              options: ["a every day", "b every month", "c every week"],
              answer: "c every week",
            },
          ],
          note: "“I'm ten years old.” · “My favourite hobby is reading.” · “I go to the library every week.”",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Fill in the spaces with the suitable words",
          intro:
            "Pupil's Book page 25, exercise 6b. Complete the three sentences with the words from the book's box.",
          bank: ["adventure", "books", "grade"],
          items: [
            { label: "1", prompt: "Tala is in …………… five.", answer: "grade" },
            { label: "2", prompt: "She enjoys reading …………… stories.", answer: "adventure" },
            { label: "3", prompt: "Reading …………… is very interesting.", answer: "books" },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /ʃ/ and /tʃ/",
          intro:
            "Pupil's Book page 24, pronunciation box. The sound /ʃ/ is soft and long, like air leaving the mouth: wash, she, shy. The sound /tʃ/ begins with a /t/ and then a /ʃ/: chair, church, chicken. Say each word and listen to the first sound.",
          groups: [
            {
              label: "/ʃ/",
              hint: "wash · she · shy — a soft, long sh",
              words: ["wash", "she", "shy"],
            },
            {
              label: "/tʃ/",
              hint: "chair · church · chicken — starts with t, then sh",
              words: ["chair", "church", "chicken"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Put each word into /ʃ/ or /tʃ/: chicken · wash · chair · shy · church · she",
              answer: ["/ʃ/: wash, she, shy.", "/tʃ/: chicken, chair, church."],
            },
            {
              label: "Notice",
              prompt: "Which word begins with the same sound as cheese — she or chicken?",
              answer: "chicken — cheese and chicken both begin with /tʃ/.",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · can and can't",
          intro:
            "Pupil's Book page 26. We use can to say that we are able to do something, and can't (cannot) to say that we are not able to. Both are followed by the base form of the verb — no -s, no -ing, no to.",
          columns: [
            {
              heading: "1 · can — ability",
              formula: "subject + can + base verb",
              examples: [
                { en: "I can read in my free time.", ar: "أستطيع القراءة في وقت فراغي." },
                { en: "She can play the guitar.", ar: "هي تستطيع العزف على الجيتار." },
              ],
            },
            {
              heading: "2 · can't — no ability",
              formula: "subject + can't + base verb",
              examples: [
                { en: "I can't read difficult books.", ar: "لا أستطيع قراءة الكتب الصعبة." },
                { en: "He can't swim.", ar: "هو لا يستطيع السباحة." },
              ],
            },
            {
              heading: "3 · Can …? — asking and answering",
              formula: "Can + subject + base verb …?",
              examples: [
                { en: "Can you ride a bike? — Yes, I can. / No, I can't.", ar: "هل تستطيع ركوب الدراجة؟ — نعم / لا." },
                { en: "Can she cook? — Yes, she can.", ar: "هل تستطيع الطبخ؟ — نعم، تستطيع." },
              ],
            },
          ],
          note:
            "Careful! After can and can't the verb never changes: “She can play …”, not “She can plays …” and not “She can to play …”. The short answer keeps can: Yes, I can. / No, I can't.",
        },
        {
          kind: "image",
          src: cantPics,
          alt: "Nine pictures of what children can do: dancing, shopping, fishing, playing video games, climbing, taking photographs, gardening, reading and painting.",
          caption: "Write sentences about what you can or can't do",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Look at the pictures and write sentences about what you can or can't do",
          intro:
            "Pupil's Book page 26, exercise 7. Look at the nine pictures and write three sentences in your notebook. Three examples are given here — then write your own.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 (the two children dancing):",
              answerLabel: "Suggested answer",
              answer: "I can dance.",
            },
            {
              label: "2",
              prompt: "Picture 2 (the girl with the shopping cart):",
              answerLabel: "Suggested answer",
              answer: "I can go shopping with my mother.",
            },
            {
              label: "3",
              prompt: "Picture 3 (the boy fishing):",
              answerLabel: "Suggested answer",
              answer: "I can fish. / I can't fish — but I can swim.",
            },
          ],
          note:
            "More pictures: climbing — I can climb. · taking photographs — I can take photographs. · gardening — I can plant flowers. · reading — I can read. · painting — I can paint. · video games — I can play video games. (Answers vary.)",
        },
        {
          kind: "writingTask",
          title: "Writing · Write three sentences about your favourite hobby",
          intro:
            "Pupil's Book page 26, exercise 8. Use the book's three frames to write about your favourite hobby.",
          bank: [
            "My favourite hobby is …",
            "I like … in my free time",
            "I can …",
            "painting",
            "reading",
            "dancing",
            "cooking",
            "taking photographs",
            "playing football",
          ],
          modelTitle: "The frames from the book",
          model: [
            "My favourite hobby is ……………………………………………………",
            "I ……………………………………………………………………………………",
            "I ……………………………………………………………………………………",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My favourite hobby is reading. I like reading storybooks in my free time, because stories take me to strange and wonderful places. I can read different kinds of stories — adventure stories are my favourite, but I also like funny stories about animals. I go to the library every week with my mother and borrow two new books. I read in the evening, after I finish my homework. When the book is very difficult, I can't read it alone, so my sister reads with me. Reading is the best hobby in the world!",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My favourite hobby is drawing. I like drawing in my free time, and I always keep a pencil and a small notebook with me. I can draw animals, flowers and my family. Last month I drew a picture of my cat, and my father put it on the fridge. I usually draw after school, at the little table in my room. On Fridays I draw with my friend Rana, and we show our pictures to each other. I can't paint with colours yet, but I am learning. Drawing makes me calm and happy.",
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
          src: ranaCooking,
          alt: "A line drawing of a girl in an apron standing at a kitchen counter, preparing food with pots and pans around her.",
          caption: "Rana's favourite hobby — cooking",
        },
        {
          kind: "readingPassage",
          title: "Reading · Rana's favourite hobby",
          intro: "Workbook page 25, exercise 1. Read about Rana's favourite hobby and do the tasks below.",
          paragraphs: [
            "Rana is a clever girl. She lives in Aleppo. She usually helps her mother, but she prefers cooking. She cooks in her free time and at the weekends. Rana enjoys preparing food for her family. Her favourite food is rice and chicken and she can make pizza and sweets. Cooking is an interesting hobby for her.",
          ],
          keyWords: ["prefers", "free time", "prepares", "interesting"],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Choose the correct answer",
          intro: "Workbook page 25, exercise 1a. Answer from the text about Rana.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "What is Rana's hobby?",
              options: ["a Reading", "b Dancing", "c Cooking"],
              answer: "c Cooking",
            },
            {
              label: "2",
              prompt: "When does she cook?",
              options: ["a In her free time", "b On Sunday", "c After school"],
              answer: "a In her free time",
            },
            {
              label: "3",
              prompt: "What does she prefer doing?",
              options: ["a Preparing food", "b Watching TV", "c Reading"],
              answer: "a Preparing food",
            },
            {
              label: "4",
              prompt: "What can she make?",
              options: ["a Salad", "b Chicken", "c Pizza and sweets"],
              answer: "c Pizza and sweets",
            },
          ],
          note: "“She prefers cooking.” · “She cooks in her free time and at the weekends.” · “She can make pizza and sweets.”",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Read again and fill in the spaces",
          intro:
            "Workbook page 25, exercise 1b. Read the text again and complete the four sentences with the words in the box.",
          bank: ["favourite", "helps", "interesting", "pizza"],
          items: [
            { label: "1", prompt: "Rana usually …………… her mother.", answer: "helps" },
            { label: "2", prompt: "Her …………… food is rice and chicken.", answer: "favourite" },
            { label: "3", prompt: "Rana likes making …………… and sweets.", answer: "pizza" },
            { label: "4", prompt: "Cooking is an …………… hobby.", answer: "interesting" },
          ],
        },
        {
          kind: "image",
          src: sixPics,
          alt: "Six pictures in two rows: a girl listening to music, a girl painting at an easel, a boy gardening, a girl cooking, a girl reading, and a girl dancing.",
          caption: "Describe what each child can do in their free time",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look at the pictures and describe what they can do",
          intro:
            "Workbook page 26, exercise 2. Describe each picture with a can-sentence, like the book's example: “She can listen to music in her free time.”",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Picture 1 (the girl with the music):",
              answerLabel: "Book model",
              answer: "She can listen to music in her free time.",
            },
            {
              label: "2",
              prompt: "Picture 2 (the girl at the easel):",
              answerLabel: "Suggested answer",
              answer: "She can paint pictures in her free time.",
            },
            {
              label: "3",
              prompt: "Picture 3 (the boy in the garden):",
              answerLabel: "Suggested answer",
              answer: "He can plant flowers in his free time.",
            },
            {
              label: "4",
              prompt: "Picture 4 (the girl in the kitchen):",
              answerLabel: "Suggested answer",
              answer: "She can cook in her free time.",
            },
            {
              label: "5",
              prompt: "Picture 5 (the girl with the book):",
              answerLabel: "Suggested answer",
              answer: "She can read stories in her free time.",
            },
            {
              label: "6",
              prompt: "Picture 6 (the dancing girl):",
              answerLabel: "Suggested answer",
              answer: "She can dance in her free time.",
            },
          ],
        },
        {
          kind: "image",
          src: salmaRuba,
          alt: "Two girls sitting at a desk with an open book, talking to each other.",
          caption: "Salma and Ruba ask and answer about their hobbies",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer about yourselves",
          intro:
            "Workbook page 26, exercise 3. Practise the conversation between Salma and Ruba, then answer with your own hobby.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Salma: What do you do for fun, Ruba?",
              answerLabel: "Book model",
              answer: "Ruba: I paint in my free time.",
            },
            {
              label: "2",
              prompt: "Salma: Nice. What do you paint?",
              answerLabel: "Book model",
              answer: "Ruba: I paint flowers and birds. (answers vary)",
            },
            {
              label: "3",
              prompt: "Salma: Who is your favourite artist?",
              answerLabel: "Suggested answer",
              answer: "Ruba: My favourite artist is Picasso. (answers vary)",
            },
            {
              label: "4",
              prompt: "Now ask and answer about yourself: What do you do for fun?",
              answerLabel: "Suggested answer",
              answer: "I play football with my friends in my free time. (answers vary)",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and write true or false",
          intro:
            "Workbook page 26, exercise 4. Listen to the platform's script (your teacher reads it) and write true (T) or false (F) for each sentence.",
          variant: "tf",
          items: [
            {
              label: "1",
              prompt: "The speaker's name is Laila.",
              answer: "True — “Hello! My name is Laila.”",
            },
            {
              label: "2",
              prompt: "The girl's favourite hobby is reading.",
              answer: "False — her favourite hobby is playing football, not reading.",
            },
            {
              label: "3",
              prompt: "She plays every week.",
              answer: "True — “I play football every week.”",
            },
            {
              label: "4",
              prompt: "She plays with her friends.",
              answer: "False — she plays with her brother after school.",
            },
          ],
          note:
            "Script: “Hello! My name is Laila. My favourite hobby isn't reading — it's playing football! I play football every week. On Fridays I play with my friends at the school field, and after school I play with my brother in the garden. Football is the best hobby!”",
        },
        {
          kind: "image",
          src: listenFour,
          alt: "Four pictures with empty number circles: a girl reading a book, a boy swimming, a boy at a computer, and a girl listening to music.",
          caption: "Listen and number the four pictures 1–4",
        },
        {
          kind: "matchingExercise",
          title: "Listening · Listen and number the pictures",
          intro:
            "Workbook page 27, exercise 5. Listen to the platform's script and match each sentence with its picture, then write the numbers 1–4 in the circles.",
          rightPool: [
            "Picture 1 — the girl reading a book",
            "Picture 2 — the boy swimming",
            "Picture 3 — the boy at the computer",
            "Picture 4 — the girl listening to music",
          ],
          pairs: [
            {
              left: "1. “The girl reads an adventure story in her free time.”",
              answer: "Picture 1 — the girl reading a book",
            },
            {
              left: "2. “The boy swims in the pool every Friday.”",
              answer: "Picture 2 — the boy swimming",
            },
            {
              left: "3. “The boy plays on the computer after his homework.”",
              answer: "Picture 3 — the boy at the computer",
            },
            {
              left: "4. “The girl listens to music and dances.”",
              answer: "Picture 4 — the girl listening to music",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct answer",
          intro:
            "Workbook page 27, exercise 6. Choose the correct word in brackets to complete each sentence.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "She can (playing / play) the piano.",
              options: ["playing", "play"],
              answer: "play",
            },
            {
              label: "2",
              prompt: "It is raining. They (can / can't) go to the mountains.",
              options: ["can", "can't"],
              answer: "can't",
            },
            {
              label: "3",
              prompt: "My family (can / can't) live in the country because we don't have a house.",
              options: ["can", "can't"],
              answer: "can't",
            },
            {
              label: "4",
              prompt: "Sandy is clever. She (can / can't) pass her exams.",
              options: ["can", "can't"],
              answer: "can",
            },
            {
              label: "5",
              prompt: "He is too young. He (can't / can) drive a car.",
              options: ["can't", "can"],
              answer: "can't",
            },
          ],
          note: "After can and can't we use the base form of the verb: play, go, live, pass, drive.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Complete the dialogue",
          intro:
            "Workbook page 27, exercise 7. Complete the dialogue between Sara and Nada, then practise it with your partner.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Sara: What is your favourite hobby?",
              answerLabel: "Suggested answer",
              answer: "Nada: My favourite hobby is drawing.",
            },
            {
              label: "2",
              prompt: "Sara: …………………………………………………?",
              answerLabel: "Suggested answer",
              answer: "Nada: In my free time. (Sara: When do you draw?)",
            },
            {
              label: "3",
              prompt: "Sara: …………………………………?",
              answerLabel: "Suggested answer",
              answer: "Nada: I draw animals and flowers. (Sara: What do you draw?)",
            },
            {
              label: "4",
              prompt: "Sara: ………………………………….",
              answerLabel: "Suggested answer",
              answer: "Nada: That's great! (answers vary)",
            },
          ],
          note: "The book's answers: Nada: My favourite hobby is drawing. · Sara: When do you draw? · Nada: In my free time. · Sara: What do you draw? · Nada: I draw animals and flowers.",
        },
        {
          kind: "writingTask",
          title: "Writing · Write a paragraph about your friend's favourite hobby",
          intro:
            "Workbook page 27, exercise 8. Write a short paragraph about your friend's favourite hobby, using the frame “My friend …”.",
          bank: [
            "My friend …",
            "His / Her favourite hobby is …",
            "He / She likes … in his / her free time",
            "He / She can …",
            "usually",
            "every week",
          ],
          modelTitle: "Planning checklist (not a model answer)",
          model: [
            "What is your friend's name?",
            "What is his / her favourite hobby?",
            "What can he / she do? When does he / she do it?",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My friend is Omar, and his favourite hobby is playing football. He likes playing football in his free time, after school, with the children of our street. Omar can play very well — he can run fast and he can kick the ball hard. He usually plays every Friday at the school field, and on Wednesdays he practises with his team. Sometimes I play with him, but he is better than me! Omar wants to be a famous player one day. He says football is not only a game, it is a way to make friends.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My friend is Lina, and her favourite hobby is cooking. She likes cooking in her free time, especially at the weekends, when she helps her mother in the kitchen. Lina can make many things — she can make pizza, sandwiches and sweet cakes. She usually cooks on Saturday morning, and she brings a cake to school on Mondays for her friends. Lina says cooking is like magic: you mix simple things and something new appears. I love her hobby because after she cooks, we can eat the cake together!",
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
        { en: "hobby", ar: "هواية" },
        { en: "favourite", ar: "مفضل" },
        { en: "free time", ar: "وقت فراغ" },
        { en: "painting", ar: "رسم (لوحة)" },
        { en: "drawing", ar: "رسم بالقلم" },
        { en: "dancing", ar: "رقص" },
        { en: "cooking", ar: "طبخ" },
        { en: "to take photographs", ar: "يلتقط صوراً" },
        { en: "playing football", ar: "لعب كرة قدم" },
        { en: "playing chess", ar: "لعب الشطرنج" },
        { en: "doing karate", ar: "ممارسة الكاراتيه" },
        { en: "reading", ar: "قراءة" },
        { en: "instrument", ar: "آلة موسيقية" },
        { en: "guitar", ar: "جيتار" },
        { en: "library", ar: "مكتبة" },
        { en: "to borrow", ar: "يستعير" },
        { en: "adventure stories", ar: "قصص مغامرات" },
        { en: "difficult", ar: "صعب" },
        { en: "interesting", ar: "مثير للاهتمام" },
        { en: "grade", ar: "صف دراسي" },
        { en: "evening", ar: "مساء" },
        { en: "to prefer", ar: "يفضل" },
        { en: "to help", ar: "يساعد" },
        { en: "to prepare", ar: "يحضّر" },
        { en: "family", ar: "عائلة" },
        { en: "rice", ar: "أرز" },
        { en: "chicken", ar: "دجاج" },
        { en: "pizza", ar: "بيتزا" },
        { en: "sweets", ar: "حلويات" },
        { en: "can", ar: "يستطيع (قدرة)" },
        { en: "can't", ar: "لا يستطيع" },
        { en: "to ride a bike", ar: "يركب الدراجة" },
        { en: "to swim", ar: "يسبح" },
        { en: "to go shopping", ar: "يذهب للتسوق" },
        { en: "to climb", ar: "يتسلق" },
        { en: "clever", ar: "ذكي" },
        { en: "to enjoy", ar: "يستمتع" },
      ],
      grammar: [
        {
          title: "can and can't — talking about ability",
          explanation:
            "We use can to say that someone is able to do something, and can't (cannot) to say that someone is not able to do it. Both are followed by the BASE FORM of the verb: no -s, no -ing and no to. The verb never changes with he / she / it: “She can play”, not “She can plays”.\n\nForm: subject + can / can't + base verb. · “I can read in my free time.” · “I can't read difficult books.” · “Can you ride a bike? — Yes, I can. / No, I can't.”\n\nQuestions put can before the subject: Can + subject + base verb …? The short answers keep the same verb: Yes, I can. / No, I can't. To talk about the past we say could: “I could read when I was four.”",
          examples: [
            { en: "I can read in my free time.", ar: "أستطيع القراءة في وقت فراغي." },
            { en: "I can't read difficult books.", ar: "لا أستطيع قراءة الكتب الصعبة." },
            { en: "Can you ride a bike? — Yes, I can.", ar: "هل تستطيع ركوب الدراجة؟ — نعم، أستطيع." },
            { en: "She can make pizza and sweets.", ar: "هي تستطيع صنع البيتزا والحلويات." },
          ],
        },
        {
          title: "like, love, enjoy + -ing — talking about hobbies",
          explanation:
            "To say that a hobby is fun, we use like, love or enjoy followed by the -ing form of the verb (the gerund) — never the infinitive with to. · “I like reading.” · “Rana enjoys preparing food.” · “We love dancing.”\n\nThe same pattern works with interested in and good at: “I am interested in drawing.” · “She is good at cooking.” The preposition (in, at) comes before the -ing word.\n\nWith he / she / it the verb like / love / enjoy takes -s in the present simple: “He likes playing football.” · “She enjoys cooking.” To make it negative we use don't / doesn't: “I don't like cooking.” · “He doesn't like reading.”",
          examples: [
            { en: "I like reading in my free time.", ar: "أحب القراءة في وقت فراغي." },
            { en: "Rana enjoys preparing food for her family.", ar: "رنا تستمتع بتحضير الطعام لعائلتها." },
            { en: "She prefers cooking to cleaning.", ar: "هي تفضل الطبخ على التنظيف." },
            { en: "He likes playing chess with his grandfather.", ar: "يحب لعب الشطرنج مع جده." },
          ],
        },
        {
          title: "Present simple for hobbies · adverbs of frequency",
          explanation:
            "We use the present simple for the things we usually do: habits and routines. The adverbs of frequency (always, usually, often, sometimes, never) come BEFORE the main verb, but AFTER the verb to be. · “I usually paint after school.” · “She always helps her mother.” · “He never plays chess.”\n\nWith he / she / it the verb takes -s: “Rana cooks at the weekends.” Questions and negatives use do / doesn't with the base form: “Do you like reading?” · “She doesn't read difficult books.”",
          examples: [
            { en: "I usually paint after school.", ar: "عادةً أرسم بعد المدرسة." },
            { en: "She usually helps her mother.", ar: "هي عادةً تساعد أمها." },
            { en: "Do you like reading? — Yes, I do.", ar: "هل تحب القراءة؟ — نعم." },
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
          title: "Lesson Test · Unit 7 · Hobbies",
          intro:
            "Ten questions from Unit 7 — the hobby words, the two readings, can / can't, like + -ing and pronunciation. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "What was the dialogue on page 24 about?",
              options: ["Places", "Hobbies", "Schools", "Food"],
              answer: "Hobbies",
              explanation: "The dialogue talks about Talal's favourite hobbies — painting, reading and playing music.",
            },
            {
              prompt: "How old is Tala, and what is her favourite hobby?",
              options: [
                "Ten years old — reading",
                "Nine years old — painting",
                "Ten years old — swimming",
                "Five years old — reading",
              ],
              answer: "Ten years old — reading",
              explanation: "“I'm ten years old … my favourite hobby is reading.”",
            },
            {
              prompt: "How often does Tala go to the library?",
              options: ["Every day", "Every month", "Every week", "Every year"],
              answer: "Every week",
              explanation: "“I go to the library every week to borrow some books.”",
            },
            {
              prompt: "“She …………… cooking, but she also likes reading.” Choose the correct word.",
              options: ["prefer", "prefers", "preferring", "to prefers"],
              answer: "prefers",
              explanation: "With she, the present simple verb takes -s: she prefers.",
            },
            {
              prompt: "Which sentence is correct?",
              options: [
                "She can plays the piano.",
                "She can to play the piano.",
                "She can play the piano.",
                "She is can play the piano.",
              ],
              answer: "She can play the piano.",
              explanation: "After can we use the base form of the verb: play.",
            },
            {
              prompt: "“……………… you ride a bike? — Yes, I can.”",
              options: ["Do", "Are", "Can", "Does"],
              answer: "Can",
              explanation: "Can + subject + base verb makes the ability question.",
            },
            {
              prompt: "Which sentence uses the -ing form correctly?",
              options: [
                "I like read books.",
                "I like to reads books.",
                "I like reading books.",
                "I liking read books.",
              ],
              answer: "I like reading books.",
              explanation: "like is followed by the -ing form: like reading.",
            },
            {
              prompt: "Which word begins with the /tʃ/ sound?",
              options: ["she", "chicken", "wash", "shy"],
              answer: "chicken",
              explanation: "chicken begins with /tʃ/; she, wash and shy begin with /ʃ/.",
            },
            {
              prompt: "Where does Talal usually paint?",
              options: ["Before school", "After school", "At midnight", "In the morning"],
              answer: "After school",
              explanation: "The script says: “I usually paint after school.”",
            },
            {
              prompt: "Rana lives in …………… and she loves cooking.",
              options: ["Damascus", "Aleppo", "Homs", "Latakia"],
              answer: "Aleppo",
              explanation: "The Workbook text says: “Rana is a clever girl. She lives in Aleppo.”",
            },
          ],
        },
      ],
    },
  ],
};
