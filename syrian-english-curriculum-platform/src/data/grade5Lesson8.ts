import type { Lesson } from "./curriculum";
import fiveInventions from "../assets/g5-l8-p1-five-inventions.jpg";
import kidsScene from "../assets/g5-l8-p2-kids-scene.jpg";
import laptopKids from "../assets/g5-l8-p3-laptop-kids.jpg";
import fivePics from "../assets/g5-l8-w1-five-pics.jpg";
import convKids from "../assets/g5-l8-w3-conv-kids.jpg";
import tickPics from "../assets/g5-l8-w4-tick-pics.jpg";
import wordsearch from "../assets/g5-l8-w5-wordsearch.jpg";
import threeInventions from "../assets/g5-l8-w6-three-inventions.jpg";

/* =========================================================================
   GRADE 5 · LESSON 8 — UNIT 8 · INVENTIONS
   Pupil's Book pp. 27–29 · Workbook pp. 28–30
   -------------------------------------------------------------------------
   Built in the platform's own design, like Grade 8 Lesson 1:
   an opening board, listening tasks with printed scripts, speaking tasks
   with the book's illustrations, a pronunciation sound board (/uː/), the
   readings “The History of Umbrellas” and “Important Inventions” with their
   own tasks, the past simple as a reference board and grammar exercises,
   writing about your invention with two 85+ word model answers each, and a
   ten-question interactive Lesson Test. All illustrations are taken from
   the book pages.
   ========================================================================= */

export const GRADE_5_LESSON_8: Lesson = {
  id: "g5-l8",
  number: 8,
  title: "Unit 8 · Inventions",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Inventions",
          subtitle: "Pupil's Book · Unit 8 opening",
          quotes: [
            {
              text: "Genius is one percent inspiration and ninety-nine percent perspiration.",
              author: "Thomas Edison",
            },
            {
              text: "Nothing in life is to be feared, it is only to be understood.",
              author: "Marie Curie",
            },
            {
              text: "We cannot solve problems with the kind of thinking we employed when we created them.",
              author: "Albert Einstein",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about the inventors and their inventions.",
            "Listening: numbering the pictures and matching each inventor to his invention.",
            "Vocabulary: invention, inventor, to invent, discovery, and the names of famous inventions.",
            "Reading: “The History of Umbrellas” and “Important Inventions”.",
            "Grammar: the past simple — regular and irregular verbs, negative and questions.",
            "Pronunciation: the long /uː/ sound in school, blue, cool, who, tool.",
            "Writing: you are an inventor — write about your own invention.",
          ],
        },
        {
          kind: "image",
          src: fiveInventions,
          alt: "Five circles with empty number bubbles: an electric light bulb, an X-ray picture of a hand, a vaccination syringe and bottle, a hand holding the Wi-Fi symbol, and an old television.",
          caption: "Listen and number the five pictures 1–5",
        },
        {
          kind: "matchingExercise",
          title: "Listening · Listen and number",
          intro:
            "Pupil's Book page 27, exercise 1a. Listen to the platform's script (your teacher reads it) and match each sentence with its picture, then write the numbers 1–5 in the circles.",
          rightPool: [
            "Picture 1 — the electric light bulb",
            "Picture 2 — the X-ray of the hand",
            "Picture 3 — the vaccination syringe",
            "Picture 4 — the Wi-Fi symbol",
            "Picture 5 — the old television",
          ],
          pairs: [
            {
              left: "1. “Thomas Edison invented the electric light.”",
              answer: "Picture 1 — the electric light bulb",
            },
            {
              left: "2. “Marie Curie discovered radium, and doctors use X-rays to see inside the body.”",
              answer: "Picture 2 — the X-ray of the hand",
            },
            {
              left: "3. “Edward Jenner invented vaccination.”",
              answer: "Picture 3 — the vaccination syringe",
            },
            {
              left: "4. “Hedy Lamarr developed a technology that led to Wi-Fi.”",
              answer: "Picture 4 — the Wi-Fi symbol",
            },
            {
              left: "5. “John Baird invented the television.”",
              answer: "Picture 5 — the old television",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Listening · Listen again and match the inventor to the invention or discovery",
          intro:
            "Pupil's Book page 27, exercise 1b. Listen to the script again and match each inventor on the left with his or her invention or discovery on the right. All five items of the right-hand list are used — one for each inventor.",
          rightPool: [
            "a vaccination",
            "b television",
            "c Wi-Fi",
            "d radium",
            "e electric light",
          ],
          pairs: [
            { left: "1 Thomas Edison", answer: "e electric light" },
            { left: "2 Edward Jenner", answer: "a vaccination" },
            { left: "3 Marie Curie", answer: "d radium" },
            { left: "4 John Baird", answer: "b television" },
            { left: "5 Hedy Lamarr", answer: "c Wi-Fi" },
          ],
        },
        {
          kind: "image",
          src: kidsScene,
          alt: "Two children with school bags talking: one asks who invented the light bulb, the other answers Thomas Edison and asks who discovered radium.",
          caption: "Ask and answer about the inventors",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro:
            "Pupil's Book page 27, exercise 2. Practise the dialogue in the picture with your partner, then ask two more questions of your own.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Do you know who invented the light bulb?",
              answerLabel: "Book model",
              answer: "It's Thomas Edison.",
            },
            {
              label: "2",
              prompt: "But who discovered the radium?",
              answerLabel: "Book model",
              answer: "It's Marie Curie.",
            },
            {
              label: "3",
              prompt: "Your turn: Who invented the television?",
              answerLabel: "Suggested answer",
              answer: "John Logie Baird invented the television.",
            },
            {
              label: "4",
              prompt: "Your turn: Who invented vaccination?",
              answerLabel: "Suggested answer",
              answer: "Edward Jenner invented vaccination.",
            },
          ],
          note: "Ask with: Do you know who invented / discovered …? — It's … .",
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /uː/",
          intro:
            "Pupil's Book page 27, pronunciation box. The long sound /uː/ is made with rounded lips and a long “oo”: school, blue, cool, who, tool. The letters oo, ue, who and tool all make the same sound.",
          groups: [
            {
              label: "/uː/",
              hint: "school · blue · cool · who · tool — long, round oo",
              words: ["school", "blue", "cool", "who", "tool"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Which of these words have the /uː/ sound: moon · sun · spoon · map · fool · cup?",
              answer: "moon, spoon and fool have /uː/; sun, map and cup have the short /ʌ/.",
            },
            {
              label: "Notice",
              prompt: "Which word has the same sound as shoe — who or blue?",
              answer: "who — shoe and who both have the /uː/ sound. (blue has it too!)",
            },
          ],
        },
        {
          kind: "image",
          src: laptopKids,
          alt: "A man and a girl in front of a laptop computer, asking and answering: what is the most important invention, and why do we need it.",
          caption: "Talk about the most important invention",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro:
            "Pupil's Book page 28, exercise 3. Practise the dialogue in the picture, then give your own answer about the most important invention.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "What is the most important invention?",
              answerLabel: "Book model",
              answer: "It is the Internet.",
            },
            {
              label: "2",
              prompt: "Why do we need it?",
              answerLabel: "Book model",
              answer: "Because we need to find new information.",
            },
            {
              label: "3",
              prompt: "Your turn: What is the most useful invention for you?",
              answerLabel: "Suggested answer",
              answer: "For me it is the telephone, because I can talk to my family. (answers vary)",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Before you read, fill in the spaces",
          intro:
            "Pupil's Book page 28, exercise 4. Complete the three sentences with the words from the book's red box: invent — invention — inventor.",
          bank: ["invent", "invention", "inventor"],
          items: [
            { label: "a", prompt: "An …………… is the first person who makes something new.", answer: "inventor" },
            { label: "b", prompt: "An …………… is a new thing that someone made.", answer: "invention" },
            { label: "c", prompt: "To …………… means to make, design or think of something new.", answer: "invent" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · The History of Umbrellas",
          intro: "Pupil's Book page 28, exercise 5. Read the text and do the tasks below.",
          paragraphs: [
            "In the past, the first umbrellas were used to provide shade from the sun, not the rain. No one knows who invented them. The Chinese probably made this invention over 4,000 years ago. People also saw umbrellas in the arts of ancient Egypt and Greece. At that time, they were for kings and rich people. In Europe, men didn't use umbrellas at first. Only women carried them. People used tree leaves or animal skins to make umbrellas. Now they use cloth to make them. In the eighteenth century, people started to use the umbrella on rainy days. Today they are popular and most people have an umbrella.",
          ],
          keyWords: ["shade", "ancient", "kings", "cloth", "eighteenth century"],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read and choose",
          intro: "Pupil's Book page 28, exercise 5a. Answer from the text “The History of Umbrellas”.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "The first umbrellas were ………",
              options: ["a for rain", "b for the sun", "c a part of clothes"],
              answer: "b for the sun",
            },
            {
              label: "2",
              prompt: "The Chinese used umbrellas ………",
              options: ["a in the year 4000", "b 4000 years ago", "c 4000 times"],
              answer: "b 4000 years ago",
            },
            {
              label: "3",
              prompt: "People started using umbrellas against rain in the ……… century.",
              options: ["a 8th", "b 18th", "c 80th"],
              answer: "b 18th",
            },
          ],
          note: "“the first umbrellas were used to provide shade from the sun” · “over 4,000 years ago” · “In the eighteenth century …”",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Write true (T) or false (F)",
          intro: "Pupil's Book page 28, exercise 5b. Write true (T) or false (F) for each sentence.",
          variant: "tf",
          items: [
            {
              label: "1",
              prompt: "Only kings and rich people used umbrellas in ancient Greece.",
              answer: "True — “At that time, they were for kings and rich people.”",
            },
            {
              label: "2",
              prompt: "At first men carried umbrellas in Europe.",
              answer: "False — “In Europe, men didn't use umbrellas at first. Only women carried them.”",
            },
            {
              label: "3",
              prompt: "In the past, they used tree leaves to make umbrellas.",
              answer: "True — “People used tree leaves or animal skins to make umbrellas.”",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · The past simple",
          intro:
            "Pupil's Book page 29. We use the past simple to talk about things that happened before now. Regular verbs add -ed (used, travelled); irregular verbs change their form (make → made, fly → flew, invent → invented).",
          columns: [
            {
              heading: "1 · Affirmative",
              formula: "subject + verb-ed / past form",
              examples: [
                { en: "People first used umbrellas as a shade from the sun.", ar: "استخدم الناس المظلات أولاً ك ظل من الشمس." },
                { en: "The Wright brothers designed a small machine.", ar: "صمم الأخوان رايت آلة صغيرة." },
              ],
            },
            {
              heading: "2 · Negative",
              formula: "subject + didn't + base verb",
              examples: [
                { en: "In Europe men didn't use umbrellas at first.", ar: "في أوروبا لم يستخدم الرجال المظلات في البداية." },
                { en: "They didn't fly the machine the first day.", ar: "لم يطيروا بالآلة في اليوم الأول." },
              ],
            },
            {
              heading: "3 · Questions",
              formula: "Did + subject + base verb …?",
              examples: [
                { en: "When did the Chinese invent the umbrellas?", ar: "متى اخترع الصينيون المظلات؟" },
                { en: "Did he design the machine? — Yes, he did.", ar: "هل صمم الآلة؟ — نعم." },
              ],
            },
          ],
          note:
            "Careful! After didn't and did, the verb is always in the base form: “men didn't use …”, “did the Chinese invent …” — never “didn't used” or “did invented”.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Read and underline the past simple verb",
          intro:
            "Pupil's Book page 29, exercise 6. Read the five sentences and find the past simple verb in each one. The answers below show the verb to underline.",
          variant: "open",
          items: [
            { label: "1", prompt: "Over 100 years ago, people only dreamt about flying.", answer: "dreamt" },
            { label: "2", prompt: "The Wright brothers designed a small machine.", answer: "designed" },
            { label: "3", prompt: "They tried to fly the machine, but it crashed.", answer: "tried, crashed" },
            { label: "4", prompt: "They fixed it and flew it for the first time in 1903.", answer: "fixed, flew" },
            { label: "5", prompt: "It travelled a distance of 120 feet.", answer: "travelled" },
          ],
          note: "dreamt, flew and crashed are irregular; designed, tried, fixed and travelled are regular (-ed).",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write three sentences in the past simple",
          intro:
            "Pupil's Book page 29, exercise 7. Write three sentences in the past simple: one with a tick ✓ (affirmative), one with a cross ✗ (negative) and one with a question mark ? (question). Examples to start from:",
          variant: "open",
          items: [
            {
              label: "1 ✓",
              prompt: "An affirmative sentence (something happened):",
              answerLabel: "Example",
              answer: "Thomas Edison invented the electric light in 1879.",
            },
            {
              label: "2 ✗",
              prompt: "A negative sentence (something did not happen):",
              answerLabel: "Example",
              answer: "Men didn't use umbrellas in Europe at first.",
            },
            {
              label: "3 ?",
              prompt: "A question about the past:",
              answerLabel: "Example",
              answer: "Who invented the television? — John Baird did.",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · You are an inventor. Write about your invention",
          intro:
            "Pupil's Book page 29, exercise 8. Answer the three questions in the green box: What is its name? What does it do? How will it change the world?",
          bank: [
            "My invention is called …",
            "It can …",
            "It will help people to …",
            "because",
            "in the future",
          ],
          modelTitle: "The questions from the book",
          model: [
            "• What is its name?",
            "• What does it do?",
            "• How will it change the world?",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My invention is called the Smart Water Bottle. It is a small bottle with a tiny computer inside. What does it do? It tells you how much water you drank today, and it reminds you to drink more when you forget. It can also clean the water by itself, so you can fill it from any tap and drink safely. How will it change the world? Children in villages without clean water will be healthy, and people will not buy plastic bottles any more. The Earth will be cleaner. I will make it cheap, so every family can have one. I am sure my bottle will help millions of people.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My invention is called the Flying School Bag. It is a school bag with small propellers and a little map inside. What does it do? It follows you to school every morning, so you never carry heavy books on your back. It can also call your parents if you are late, and it opens itself when the teacher asks for your homework. How will it change the world? Children with tired backs will be happy, and nobody will lose a bag again. In the future, bags will fly quietly behind every student like a loyal friend. I will build the first model this summer from old toys.",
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
          src: fivePics,
          alt: "Five pictures with empty number circles and a box listing: 1 Vaccination, 2 Television, 3 Wi-Fi, 4 Radium, 5 Electric light — a light bulb, an old television, a Wi-Fi hand, a syringe, and an X-ray of a hand.",
          caption: "Write the number next to each picture",
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Write the number next to the picture",
          intro:
            "Workbook page 28, exercise 1. Read the list in the box (1 Vaccination, 2 Television, 3 Wi-Fi, 4 Radium, 5 Electric light) and write the right number in the circle beside each picture.",
          bank: ["1 Vaccination", "2 Television", "3 Wi-Fi", "4 Radium", "5 Electric light"],
          items: [
            { label: "Picture 1", prompt: "The light bulb:", answer: "5 — Electric light" },
            { label: "Picture 2", prompt: "The old television:", answer: "2 — Television" },
            { label: "Picture 3", prompt: "The hand with the Wi-Fi symbol:", answer: "3 — Wi-Fi" },
            { label: "Picture 4", prompt: "The syringe and bottle:", answer: "1 — Vaccination" },
            { label: "Picture 5", prompt: "The X-ray of the hand:", answer: "4 — Radium" },
          ],
          note: "Radium was discovered by Marie Curie, and X-ray pictures help doctors see inside the body.",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match the questions to the answers",
          intro:
            "Workbook page 28, exercise 2. Read the four questions on the left and match each one with the right answer from the list on the right. All four items of the answer list are used — one for each question.",
          rightPool: [
            "a The Wi-Fi",
            "b Thomas Edison did.",
            "c She discovered radium.",
            "d Edward Jenner invented vaccination.",
          ],
          pairs: [
            { left: "1. Who was the inventor of vaccination?", answer: "d Edward Jenner invented vaccination." },
            { left: "2. What did Marie Curie discover?", answer: "c She discovered radium." },
            { left: "3. Who invented the light bulb?", answer: "b Thomas Edison did." },
            { left: "4. Which invention helps us use the Internet?", answer: "a The Wi-Fi" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Talk about the inventions in exercise 1",
          intro:
            "Workbook page 28, exercise 3. Talk about any of the five inventions from exercise 1, like the book's model about the telephone.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "The telephone:",
              answerLabel: "Book model",
              answer: "The telephone is a great invention. We need it to talk to people.",
            },
            {
              label: "2",
              prompt: "The electric light:",
              answerLabel: "Suggested answer",
              answer: "The electric light is a great invention. We need it to see at night.",
            },
            {
              label: "3",
              prompt: "The television:",
              answerLabel: "Suggested answer",
              answer: "The television is a great invention. We watch the news and programmes on it.",
            },
            {
              label: "4",
              prompt: "Vaccination:",
              answerLabel: "Suggested answer",
              answer: "Vaccination is a great invention. It keeps children healthy.",
            },
          ],
        },
        {
          kind: "image",
          src: convKids,
          alt: "A girl and a boy sitting at a desk, asking who the most important inventor is and what he invented — John Logie Baird and the television.",
          caption: "Read and practise a similar conversation",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Read and practise a similar conversation",
          intro:
            "Workbook page 29, exercise 4. Practise the conversation in the picture with your partner, then make the same conversation with another inventor.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Who is the most important inventor?",
              answerLabel: "Book model",
              answer: "John Logie Baird.",
            },
            {
              label: "2",
              prompt: "What did he invent?",
              answerLabel: "Book model",
              answer: "He invented the television.",
            },
            {
              label: "3",
              prompt: "Now practise with another inventor: Who is the most important inventor?",
              answerLabel: "Suggested answer",
              answer: "Thomas Edison. — What did he invent? — He invented the electric light. (answers vary)",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Fill in the spaces",
          intro:
            "Workbook page 29, exercise 5. Complete the three spaces with the words from the book's blue line: invent — inventor — inventions.",
          bank: ["invent", "inventor", "inventions"],
          items: [
            { label: "(1)", prompt: "An …………… is the first person to make a new thing.", answer: "inventor" },
            { label: "(2)", prompt: "When they …………… new things, they change the world.", answer: "invent" },
            { label: "(3)", prompt: "…………… make our life easier.", answer: "Inventions" },
          ],
        },
        {
          kind: "image",
          src: tickPics,
          alt: "Two pictures in blue frames with empty tick circles: an old television and a vaccination syringe with a bottle.",
          caption: "Listen and tick the invention you hear",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick the invention",
          intro:
            "Workbook page 29, exercise 6. Listen to the platform's script and tick the picture of the invention you hear.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Which invention does the speaker talk about?",
              answerLabel: "Answer",
              answer: "The syringe — the speaker talks about vaccination and Edward Jenner.",
            },
            {
              label: "2",
              prompt: "Who invented it, and when?",
              answerLabel: "Answer",
              answer: "Edward Jenner invented vaccination over 200 years ago.",
            },
          ],
          note:
            "Script: “Hello, everyone! Today I want to talk about vaccination. More than 200 years ago, Edward Jenner invented vaccination. It protects us from dangerous diseases, and now every child in the world can have it. Vaccination is one of the greatest inventions in history.”",
        },
        {
          kind: "image",
          src: wordsearch,
          alt: "A word search grid with the past forms hidden in it, above a blue box with the words: make, see, are, carry, become, have, try, fly.",
          caption: "Find the past forms in the word search",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Find the past in the word search",
          intro:
            "Workbook page 29, exercise 7. Find the past form of each word from the blue box inside the word search grid. The first one is done for you.",
          variant: "fill",
          items: [
            { label: "make", prompt: "past of make:", answer: "made (shown in the grid)" },
            { label: "see", prompt: "past of see:", answer: "saw" },
            { label: "are", prompt: "past of are:", answer: "were" },
            { label: "carry", prompt: "past of carry:", answer: "carried" },
            { label: "become", prompt: "past of become:", answer: "became" },
            { label: "have", prompt: "past of have:", answer: "had" },
            { label: "try", prompt: "past of try:", answer: "tried" },
            { label: "fly", prompt: "past of fly:", answer: "flew" },
          ],
        },
        {
          kind: "image",
          src: threeInventions,
          alt: "Three pictures in a row: an old rotary telephone, a historical photo of Edmond Becquerel's solar experiment, and Hedy Lamarr with her invention.",
          caption: "Important Inventions — Bell, solar energy and Hedy Lamarr",
        },
        {
          kind: "readingPassage",
          title: "Reading · Important Inventions",
          intro: "Workbook page 30, exercise 8. Read about three important inventions and do the tasks below.",
          paragraphs: [
            "In the past, life was different from today. Here are some inventions that changed our world and improved our life:",
            "Alexander Graham Bell invented the telephone. He wanted to invent a way to talk to his friends and family without moving and he succeeded.",
            "The use of solar energy began with the work of the French Edmond Becquerel. He produced power from the sun. This is good for the Earth.",
            "Hedy Lamarr was an actress and an inventor. She developed a technology that led to the invention of the Wi-Fi, GPS, and Bluetooth.",
          ],
          keyWords: ["telephone", "solar energy", "actress", "technology"],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read and choose",
          intro: "Workbook page 30, exercise 8a. Answer from the text “Important Inventions”.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Hedy Lamarr was an inventor and ….",
              options: ["a a teacher.", "b an actress.", "c a doctor."],
              answer: "b an actress.",
            },
            {
              label: "2",
              prompt: "Alexander Graham Bell invented the ….",
              options: ["a Wi-Fi.", "b telephone.", "c solar energy."],
              answer: "b telephone.",
            },
            {
              label: "3",
              prompt: "Edmond Becquerel was the first to use ….",
              options: ["a the solar energy.", "b the telephone.", "c the plane."],
              answer: "a the solar energy.",
            },
          ],
          note: "“Hedy Lamarr was an actress and an inventor.” · “He produced power from the sun.”",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Write true (T) or false (F)",
          intro: "Workbook page 30, exercise 8b. Write true (T) or false (F) for each sentence.",
          variant: "tf",
          items: [
            {
              label: "1",
              prompt: "The inventions made life different.",
              answer: "True — “In the past, life was different from today … inventions changed our world.”",
            },
            {
              label: "2",
              prompt: "Using the solar power is bad for the environment.",
              answer: "False — “He produced power from the sun. This is good for the Earth.”",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write about your favourite invention",
          intro:
            "Workbook page 30, exercise 9. Complete the three frames with your favourite invention.",
          bank: [
            "My favourite invention is …",
            "The inventor who invented it is …",
            "I like it because …",
          ],
          modelTitle: "The frames from the book",
          model: [
            "My favourite invention is …………………………………………………",
            "The inventor who invented it is …………………………………………",
            "I like it because ……………………………………………………………",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My favourite invention is the telephone. The inventor who invented it is Alexander Graham Bell, in1876. I like it because it helps me to talk to my family and my friends when they are far away. With a telephone I can call my grandmother every evening and ask about her day, and when I am sick the doctor can speak with my mother without leaving the house. Before the telephone, people had to travel for days to give a message. Now we say hello in one second. I think the telephone taught the world that distance is not a problem when you want to hear a voice you love.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My favourite invention is the electric light. The inventor who invented it is Thomas Edison, and he worked very hard before he succeeded. I like it because light helps us to live safely after the sun goes down. In my house we read, cook and do our homework under electric light, and the streets are bright at night, so my mother is not afraid when she walks home. Before this invention, people used candles and oil lamps, which were dangerous and weak. Today, one small switch turns darkness into day. I am grateful to Edison every time I press that switch.",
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
        { en: "invention", ar: "اختراع" },
        { en: "inventor", ar: "مخترع" },
        { en: "to invent", ar: "يخترع" },
        { en: "to discover", ar: "يكتشف" },
        { en: "discovery", ar: "اكتشاف" },
        { en: "light bulb", ar: "مصباح كهربائي" },
        { en: "television", ar: "تلفاز" },
        { en: "vaccination", ar: "لقاح" },
        { en: "Wi-Fi", ar: "واي فاي" },
        { en: "radium", ar: "راديوم" },
        { en: "umbrella", ar: "مظلة / شمسية" },
        { en: "shade", ar: "ظل" },
        { en: "ancient", ar: "قديم (تاريخي)" },
        { en: "century", ar: "قرن" },
        { en: "to provide", ar: "يوفّر" },
        { en: "cloth", ar: "قماش" },
        { en: "to carry", ar: "يحمل" },
        { en: "telephone", ar: "هاتف" },
        { en: "solar energy", ar: "طاقة شمسية" },
        { en: "actress", ar: "ممثلة" },
        { en: "technology", ar: "تقنية" },
        { en: "important", ar: "مهم" },
        { en: "Internet", ar: "إنترنت" },
        { en: "information", ar: "معلومات" },
        { en: "to design", ar: "يصمم" },
        { en: "machine", ar: "آلة" },
        { en: "to succeed", ar: "ينجح" },
        { en: "in the past", ar: "في الماضي" },
        { en: "at first", ar: "في البداية" },
        { en: "king", ar: "ملك" },
        { en: "rich", ar: "غني" },
        { en: "to fear", ar: "يخاف" },
        { en: "to understand", ar: "يفهم" },
        { en: "to solve", ar: "يحل" },
        { en: "problem", ar: "مشكلة" },
      ],
      grammar: [
        {
          title: "The past simple — regular and irregular verbs",
          explanation:
            "We use the past simple to talk about finished actions and states in the past. Regular verbs add -ed to the base form: use → used, design → designed, travel → travelled, try → tried. Spelling: verbs ending in consonant + y change y to i and add -ed (carry → carried); short verbs ending in one vowel + one consonant double the consonant (stop → stopped, plan → planned).\n\nIrregular verbs do not take -ed — each one has its own past form that must be learned: make → made, see → saw, become → became, have → had, fly → flew, invent → invented (regular!), design → designed.\n\nUse the past simple with time words like yesterday, last week, in 1903, over 100 years ago and in the past. The verb does not change with he / she / it: “Bell invented the telephone.” — never “Bell inventeded” or “Bell invents” for a finished past action.",
          examples: [
            { en: "People first used umbrellas as a shade from the sun.", ar: "استخدم الناس المظلات أولاً ك ظل من الشمس." },
            { en: "The Wright brothers designed a small machine.", ar: "صمم الأخوان رايت آلة صغيرة." },
            { en: "It travelled a distance of 120 feet.", ar: "قطع مسافة 120 قدماً." },
            { en: "Marie Curie discovered radium.", ar: "اكتشفت ماري كوري الراديوم." },
          ],
        },
        {
          title: "Negative and questions in the past simple — didn't and did",
          explanation:
            "To make a negative sentence, use didn't (did not) + the BASE form of the verb — never the past form: “Men didn't use umbrellas at first.” · “The Chinese didn't make umbrellas from cloth.”\n\nTo ask a question, put did before the subject, and keep the verb in its base form: “When did the Chinese invent the umbrellas?” · “Did he design the machine? — Yes, he did. / No, he didn't.”\n\nThe short answers use did / didn't: “Did Bell invent the telephone? — Yes, he did.” Notice that the past meaning is carried by did, not by the verb: “I did not see it”, never “I didn't saw it”.",
          examples: [
            { en: "In Europe men didn't use umbrellas at first.", ar: "في أوروبا لم يستخدم الرجال المظلات في البداية." },
            { en: "When did the Chinese invent the umbrellas?", ar: "متى اخترع الصينيون المظلات؟" },
            { en: "Did he fly the machine? — Yes, he did.", ar: "هل طار بالآلة؟ — نعم." },
          ],
        },
        {
          title: "Who, What, Which and When questions in the past",
          explanation:
            "Questions about people and things in the past use the question word + did + subject + base verb. · “Who invented the light bulb?” (subject = the person, so no auxiliary after who) · “What did Marie Curie discover?” · “Which invention helps us use the Internet?” · “When did they start to use umbrellas on rainy days?”\n\nFor Who + verb, the answer names a person: “Thomas Edison did.” For What … discover, the answer names a thing: “She discovered radium.” Practice the difference: “Who invented the telephone?” asks for the inventor, while “What did he invent?” asks for the invention.",
          examples: [
            { en: "Who invented the light bulb? — Thomas Edison did.", ar: "من اخترع المصباح؟ — توماس إديسون." },
            { en: "What did Marie Curie discover? — She discovered radium.", ar: "ماذا اكتشفت ماري كوري؟ — اكتشفت الراديوم." },
            { en: "When did people start to use umbrellas on rainy days?", ar: "متى بدأ الناس استخدام المظلات في الأيام الممطرة؟" },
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
          title: "Lesson Test · Unit 8 · Inventions",
          intro:
            "Ten questions from Unit 8 — the inventors and their inventions, the two readings, the past simple, and pronunciation. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Who invented the electric light?",
              options: ["Edward Jenner", "Thomas Edison", "John Baird", "Marie Curie"],
              answer: "Thomas Edison",
              explanation: "The matching task: 1 Thomas Edison — electric light.",
            },
            {
              prompt: "What did Marie Curie discover?",
              options: ["The telephone", "Vaccination", "Radium", "Television"],
              answer: "Radium",
              explanation: "Marie Curie discovered radium (and X-rays help doctors see inside the body).",
            },
            {
              prompt: "The first umbrellas were used …",
              options: ["for the rain", "for the sun", "as clothes", "by children"],
              answer: "for the sun",
              explanation: "“The first umbrellas were used to provide shade from the sun, not the rain.”",
            },
            {
              prompt: "People started using umbrellas against rain in the … century.",
              options: ["8th", "18th", "80th", "20th"],
              answer: "18th",
              explanation: "“In the eighteenth century, people started to use the umbrella on rainy days.”",
            },
            {
              prompt: "Which sentence is correct?",
              options: [
                "Men didn't used umbrellas at first.",
                "Men didn't use umbrellas at first.",
                "Men don't used umbrellas at first.",
                "Men didn't not use umbrellas at first.",
              ],
              answer: "Men didn't use umbrellas at first.",
              explanation: "After didn't we use the base form: didn't use.",
            },
            {
              prompt: "“……………… did the Chinese invent the umbrellas?”",
              options: ["Do", "Does", "Did", "Were"],
              answer: "Did",
              explanation: "Past questions put did before the subject: Did + subject + base verb.",
            },
            {
              prompt: "Choose the correct past form: “The Wright brothers … a small machine.”",
              options: ["design", "designed", "designs", "designing"],
              answer: "designed",
              explanation: "Regular verbs add -ed in the past simple: design → designed.",
            },
            {
              prompt: "Which is the past of “fly”?",
              options: ["flyed", "flied", "flew", "flown"],
              answer: "flew",
              explanation: "fly is irregular: fly → flew (past), flown (past participle).",
            },
            {
              prompt: "Hedy Lamarr's technology led to the invention of …",
              options: ["the telephone", "Wi-Fi, GPS and Bluetooth", "vaccination", "solar energy"],
              answer: "Wi-Fi, GPS and Bluetooth",
              explanation: "“She developed a technology that led to the invention of the Wi-Fi, GPS, and Bluetooth.”",
            },
            {
              prompt: "Which word has the long /uː/ sound?",
              options: ["sun", "school", "cup", "bus"],
              answer: "school",
              explanation: "school has /uː/ (like blue, cool, who, tool); sun, cup and bus have /ʌ/.",
            },
          ],
        },
      ],
    },
  ],
};
