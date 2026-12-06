import type { Lesson } from "./curriculum";
import g3L8Dialogue from "../assets/g3/g3-l8-p1-dialogue.jpg";
import g3L8Ask from "../assets/g3/g3-l8-p3-ask.jpg";
import g3L8Tick from "../assets/g3/g3-l8-p4-tick.jpg";
import g3L8Song from "../assets/g3/g3-l8-p5-song.jpg";
import g3L8Sound from "../assets/g3/g3-l8-p6-sound.jpg";
import g3L8W1Pics from "../assets/g3/g3-l8-w1-pics.jpg";
import g3L8W2Pics from "../assets/g3/g3-l8-w2-pics.jpg";
import g3L8W4Pics from "../assets/g3/g3-l8-w4-pics.jpg";

/* =========================================================================
   GRADE 3 · LESSON 8 — UNIT 8 · LET'S HAVE FUN
   Pupil's Book pp. 24–26 · Workbook pp. 24–26
   Built from the supplied pages: the printed tasks are recreated as
   answerable lesson blocks, listening scripts are printed in full, and only
   cropped task illustrations from the book are used (never a full page scan).
   ========================================================================= */

export const GRADE_3_LESSON_8: Lesson = {
  id: "g3-l8",
  number: 8,
  title: "Unit 8 · Let's Have Fun",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Let's Have Fun",
          subtitle: "Pupil's Book · Unit 8 opening",
          quotes: [
            { text: "What do you like doing? — I like collecting shells.", author: "Ali and Sam" },
            { text: "I like water skiing.", author: "Omar" },
            { text: "Do you like playing the guitar? — Yes, I do. I don't like playing the piano.", author: "Nour and Tamer" },
            { text: "We like playing chess.", author: "Sami" },
            { text: "I like listening to music.", author: "Sara" },
          ],
          sideNotes: [
            "Speaking: ask and answer about what you like doing.",
            "Listening: tick the right pictures and sing the hobbies song.",
            "Reading: read the dialogue at the beach and in the music room.",
            "Vocabulary: hobbies with like + -ing and the sound cr.",
            "Grammar: like + verb-ing; Do you like …ing?; he/she likes …ing.",
            "Pronunciation: the sound cr in crayon and crow.",
            "Writing: write about the things you like doing.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read: what do you like doing?",
          intro:
            "Your teacher reads the dialogue aloud; the full script is printed here so you can read along and check every answer at home. The children are talking about their favourite hobbies.",
          paragraphs: [
            "Ali: What do you like doing?",
            "Sam: I like collecting shells.",
            "Omar: I like water skiing.",
            "Nour: Do you like playing the guitar?",
            "Tamer: Yes, I do. I don't like playing the piano.",
            "Dad: What do you like doing?",
            "Sami: We like playing chess.",
            "Sara: I like listening to music.",
          ],
          keyWords: ["collecting shells", "water skiing", "guitar", "piano", "chess"],
          tasks: [
            {
              label: "1",
              prompt: "What does Sam like doing?",
              options: ["Collecting shells", "Water skiing", "Playing chess"],
              answer: "Collecting shells",
            },
            {
              label: "2",
              prompt: "Does Tamer like playing the piano?",
              options: ["Yes, he does", "No, he doesn't", "He likes the guitar"],
              answer: "No, he doesn't",
            },
            {
              label: "3",
              prompt: "What do Sami and his friend like doing?",
              options: ["Playing chess", "Listening to music", "Collecting shells"],
              answer: "Playing chess",
            },
            {
              label: "4",
              prompt: "What does Sara like doing?",
              options: ["Playing the guitar", "Listening to music", "Water skiing"],
              answer: "Listening to music",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "image",
          src: g3L8Dialogue,
          alt: "Three story panels: children at the beach talking about collecting shells and water skiing, a boy playing the guitar while a girl answers about the piano, and a family playing chess and listening to music.",
          caption: "Hobbies at the beach, in the music room and at home",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: like + verb-ing",
          intro:
            "We ask about hobbies with like doing. Read the table with the patterns from the Let's learn box.",
          columns: [
            {
              heading: "ASK",
              formula: "What do you like doing?",
              examples: [{ en: "What do you like doing?", ar: "ماذا يُحِبّ أن يَفْعَل؟" }],
            },
            {
              heading: "ANSWER",
              formula: "I like + verb-ing",
              examples: [{ en: "I like collecting stamps.", ar: "أُحِبّ جَمْع الطَّوابِع." }],
            },
            {
              heading: "YES / NO QUESTION",
              formula: "Do you like + verb-ing?",
              examples: [{ en: "Do you like playing the piano? — Yes, I do. / No, I don't.", ar: "هَل تُحِبّ العَزْف عَلى البِيانو؟ — نَعَم. / لا." }],
            },
          ],
          note: "After like and love, use the verb with -ing: like collecting, like playing, like listening.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer: What do you like doing?",
          intro:
            "Ask and answer with a partner in the playground. Use the hobbies from the unit and answer with true information about yourself.",
          image: {
            src: g3L8Ask,
            alt: "Two children in a sports hall asking what the other likes doing; one likes playing basketball and doesn't like playing tennis.",
            caption: "What do you like doing?",
          },
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "What do you like doing?",
              answer: "I like playing basketball.",
              answerLabel: "Model",
            },
            {
              label: "2",
              prompt: "Do you like playing tennis?",
              answer: "No, I don't.",
              answerLabel: "Model",
            },
            {
              label: "3",
              prompt: "Does your friend like playing the guitar?",
              answer: "Yes, he does. He likes playing the guitar.",
              answerLabel: "Model",
            },
            {
              label: "4",
              prompt: "What does your sister like doing?",
              answer: "She likes listening to music.",
              answerLabel: "Model",
            },
            {
              label: "5",
              prompt: "Do you like swimming in the sea?",
              answer: "Yes, I do. I like swimming in the sea.",
              answerLabel: "Model",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick",
          intro:
            "Listen to the two sentences and tick the right picture in each row. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: He likes water skiing. Tick the first picture. — Number two: She likes collecting shells. Tick the second picture.”",
          image: {
            src: g3L8Tick,
            alt: "Two rows of pictures: a boy water skiing and a boy playing chess; a girl painting at a table and a girl collecting shells on the sand.",
            caption: "Tick the picture you hear",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Row 1: he likes … .",
              options: ["water skiing", "playing chess"],
              answer: "water skiing",
            },
            {
              label: "2",
              prompt: "Row 2: she likes … .",
              options: ["painting at the table", "collecting shells"],
              answer: "collecting shells",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Sing: What do you like doing?",
          intro:
            "Sing the song with your class and answer the questions. Script: “What do you like doing? / What do you like doing? / Playing chess, playing chess. / Swimming in the sea, swimming in the sea. / Collecting things, collecting things. / What do you like doing? / What do you like doing?”",
          image: {
            src: g3L8Song,
            alt: "A song cloud surrounded by pictures: a chessboard, a girl swimming in the sea, a boy playing chess at a table, and a girl collecting things in a bucket.",
            caption: "The hobbies song",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "What is the first hobby in the song?",
              options: ["Playing chess", "Swimming in the sea"],
              answer: "Playing chess",
            },
            {
              label: "2",
              prompt: "Where does the song swim?",
              options: ["In the sea", "In the swimming pool"],
              answer: "In the sea",
            },
            {
              label: "3",
              prompt: "What does the song collect?",
              options: ["Things", "Stamps"],
              answer: "Things",
            },
            {
              label: "4",
              prompt: "What does the song ask?",
              options: ["What do you like doing?", "Where do you go?"],
              answer: "What do you like doing?",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound cr",
          intro: "Listen, repeat and notice the cr sound at the beginning of each word.",
          groups: [
            { label: "cr", hint: "two sounds together, like in crayon", words: ["crayon", "crow"] },
          ],
        },
        {
          kind: "image",
          src: g3L8Sound,
          alt: "The sound cr with two pictures: a green crayon and a black crow.",
          caption: "crayon · crow",
        },
        {
          kind: "writingTask",
          title: "Writing · What I like doing",
          intro:
            "Write about the things you like and don't like doing in six to eight sentences. Use like + -ing and don't like + -ing. Use the frame to plan, then write in your own words.",
          bank: ["I like …ing …", "I don't like …ing …", "My friend / brother / sister likes …", "On the weekend, we …", "… is my favourite hobby."],
          modelTitle: "Plan first",
          model: ["Three hobbies I like: … · One hobby I don't like: …", "What my family likes doing: … · My favourite hobby: …"],
          models: [
            {
              title: "Model Answer 1 · My hobbies",
              content: [
                "I like doing many things in my free time. I like playing chess with my father because it is interesting and it helps me think. I don't like watching TV all day, but I like watching cartoons on Friday. I love listening to music in my room, and I like singing with my sister. In the summer, I like swimming in the sea and collecting shells on the beach. My brother likes collecting stamps, and he has got a big book of stamps from many countries. On Sunday, we like riding our bikes in the park. Doing things with my family is my favourite fun.",
              ],
            },
            {
              title: "Model Answer 2 · The guitar and the sea",
              content: [
                "My favourite hobby is playing the guitar. I play the guitar every afternoon, and I like learning new songs. My friend likes playing the piano, and sometimes we play music together. I don't like playing tennis because I am not fast, but I like playing basketball in the gym. My sister likes reading books, and she doesn't like watching TV. On the weekend, we like going to the sea. I like water skiing with my cousins, and they like swimming. In the evening, we sing and listen to music with our grandparents. Hobbies make every day happy and fun.",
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
          src: g3L8W1Pics,
          alt: "Four line-art pictures: a girl playing basketball in the sports hall, a girl playing the piano, a child standing at the edge of the sea, and a boy watching TV in front of the television.",
          caption: "Look at the four pictures",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match the pictures",
          intro:
            "Match each sentence with the right picture. Every picture is used once. The letters a to d belong to the four pictures above.",
          rightPool: [
            "a. Picture 1 · the girl in the sports hall",
            "b. Picture 2 · the girl at the piano",
            "c. Picture 3 · the child at the sea",
            "d. Picture 4 · the boy in front of the television",
          ],
          pairs: [
            { left: "1. I like playing the piano.", answer: "b. Picture 2 · the girl at the piano" },
            { left: "2. I don't like watching TV.", answer: "d. Picture 4 · the boy in front of the television" },
            { left: "3. She doesn't like playing tennis.", answer: "a. Picture 1 · the girl in the sports hall" },
            { left: "4. I like swimming in the sea.", answer: "c. Picture 3 · the child at the sea" },
          ],
        },
        {
          kind: "image",
          src: g3L8W2Pics,
          alt: "Four line-art pictures: children listening to music with headphones, a boy watching TV, children collecting shells on the beach, and a boy playing the guitar.",
          caption: "The four hobbies",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Read and write",
          intro:
            "Use the word bank to complete the sentences about the four pictures. Each word is used once.",
          bank: ["playing", "listening", "watching", "collecting"],
          items: [
            { label: "1", prompt: "We like …… to music.", answer: "listening" },
            { label: "2", prompt: "He likes …… TV.", answer: "watching" },
            { label: "3", prompt: "They like …… shells.", answer: "collecting" },
            { label: "4", prompt: "Mike likes …… the guitar.", answer: "playing" },
          ],
          note: "After like, use the verb with -ing: listening, watching, collecting, playing.",
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Read and write about yourself",
          intro:
            "Read the four activities and write about yourself. Use the smiley for the activities you like and the sad face for the activities you don't like. The example on the page is: I like listening to music.",
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "listening to music (the example)",
              answer: "I like listening to music.",
              answerLabel: "Model",
            },
            {
              label: "2",
              prompt: "playing chess",
              answer: "I like playing chess.",
              answerLabel: "Personal answer",
            },
            {
              label: "3",
              prompt: "collecting stamps",
              answer: "I don't like collecting stamps.",
              answerLabel: "Personal answer",
            },
            {
              label: "4",
              prompt: "reading books",
              answer: "I like reading books.",
              answerLabel: "Personal answer",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and write the number",
          intro:
            "Listen and write the number under each picture. Your teacher reads this platform script; it is printed here so the task can be checked at home. Script: “Number one: The boy is playing chess. — Number two: The girl is playing the piano. — Number three: The boy is collecting shells. — Number four: The boy is watching TV.”",
          image: {
            src: g3L8W4Pics,
            alt: "Four line-art pictures with empty circles: a boy playing chess, a boy watching TV, a girl playing the piano, and a boy collecting shells on the beach.",
            caption: "Write the number under each picture",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "The boy playing chess: number …", answer: "1" },
            { label: "2", prompt: "The boy watching TV: number …", answer: "4" },
            { label: "3", prompt: "The girl playing the piano: number …", answer: "2" },
            { label: "4", prompt: "The boy collecting shells: number …", answer: "3" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Reorder",
          intro: "Put the words in the right order and write a full sentence.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "Like / TV. / He / watching / doesn't",
              answer: "He doesn't like watching TV.",
            },
            {
              label: "2",
              prompt: "the / Do / piano? / playing / you / like",
              answer: "Do you like playing the piano?",
            },
            {
              label: "3",
              prompt: "like / sea. / swimming / the / in / They",
              answer: "They like swimming in the sea.",
            },
          ],
          note: "A negative sentence: He doesn't like + -ing. A question: Do you like + -ing?",
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "water skiing", ar: "التَّزَلُّج عَلى الماء" },
        { en: "collecting shells", ar: "جَمْع الأَصْداف" },
        { en: "playing the guitar", ar: "العَزْف عَلى الغيتار" },
        { en: "playing the piano", ar: "العَزْف عَلى البِيانو" },
        { en: "playing chess", ar: "لَعْب الشَّطْرَنْج" },
        { en: "listening to music", ar: "الاسْتِماع إلى المُوسيقى" },
        { en: "swimming in the sea", ar: "السِّباحة في البَحْر" },
        { en: "playing basketball", ar: "لَعْب كُرة السَّلّة" },
        { en: "playing tennis", ar: "لَعْب التِّنِس" },
        { en: "watching TV", ar: "مُشاهَدة التِّلِفاز" },
        { en: "reading books", ar: "قِراءة الكُتُب" },
        { en: "collecting stamps", ar: "جَمْع الطَّوابِع" },
        { en: "painting", ar: "الرَّسْم والتَّلْوين" },
        { en: "crayon", ar: "قَلَم شَمْعي" },
        { en: "crow", ar: "غُراب" },
      ],
      grammar: [
        {
          title: "Hobbies with like and love + verb-ing",
          explanation:
            "When we talk about hobbies, we use like and love with a verb that ends in -ing: I like collecting shells. She loves reading books. The -ing form comes directly after like or love, and we do not use to between them: say I like playing chess, not I like to playing. To name the hobby as a thing, we can also use a noun: I like music. I like football.",
          examples: [
            { en: "I like collecting shells.", ar: "أُحِبّ جَمْع الأَصْداف." },
            { en: "We like playing chess.", ar: "نُحِبّ لَعْب الشَّطْرَنْج." },
            { en: "She loves reading books.", ar: "تُحِبّ قِراءة الكُتُب." },
          ],
        },
        {
          title: "Do you like …ing? Yes, I do. / No, I don't.",
          explanation:
            "To ask about a hobby, put Do before you and use like + -ing: Do you like playing the piano? The short answers repeat the helper do: Yes, I do. or No, I don't. Do not repeat the hobby in the short answer. With he or she, use does: Does he like playing the guitar? — Yes, he does. After does, use the base verb like, never likes.",
          examples: [
            { en: "Do you like playing the piano? — Yes, I do.", ar: "هَل تُحِبّ العَزْف عَلى البِيانو؟ — نَعَم." },
            { en: "Do you like playing tennis? — No, I don't.", ar: "هَل تُحِبّ لَعْب التِّنِس؟ — لا." },
            { en: "Does he like playing the guitar? — Yes, he does.", ar: "هَل يُحِبّ العَزْف عَلى الغيتار؟ — نَعَم." },
          ],
        },
        {
          title: "He and she: likes and doesn't like",
          explanation:
            "With he, she or one name, the verb takes -s: he likes, she likes, Mike likes. For negatives, use doesn't and keep the base verb like: she doesn't like playing tennis. The -ing verb after like does not change: he likes playing football. Remember the pattern: I like / you like / we like / they like, but he likes / she likes.",
          examples: [
            { en: "He likes watching TV.", ar: "يُحِبّ مُشاهَدة التِّلِفاز." },
            { en: "She doesn't like playing tennis.", ar: "لا تُحِبّ لَعْب التِّنِس." },
            { en: "Mike likes playing the guitar.", ar: "يُحِبّ مايك العَزْف عَلى الغيتار." },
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
          title: "Lesson Test · Unit 8 · Let's Have Fun",
          intro:
            "Ten questions on the hobbies and the new grammar. Choose one answer for each question.",
          questions: [
            {
              prompt: "I like … chess with my father.",
              options: ["play", "playing", "plays"],
              answer: "playing",
              explanation: "After like, use the verb with -ing: like playing.",
            },
            {
              prompt: "… you like playing the piano?",
              options: ["Do", "Does", "Are"],
              answer: "Do",
              explanation: "With you, the question starts with Do.",
            },
            {
              prompt: "Do you like playing tennis? — Yes, I … .",
              options: ["like", "do", "am"],
              answer: "do",
              explanation: "The short answer repeats the helper: Yes, I do.",
            },
            {
              prompt: "He … watching TV.",
              options: ["like", "likes", "liking"],
              answer: "likes",
              explanation: "With he, the verb takes -s: he likes.",
            },
            {
              prompt: "She doesn't like … tennis.",
              options: ["play", "plays", "playing"],
              answer: "playing",
              explanation: "After doesn't like, use the -ing form: doesn't like playing.",
            },
            {
              prompt: "They like … shells on the beach.",
              options: ["collect", "collecting", "collects"],
              answer: "collecting",
              explanation: "After like, use the verb with -ing: like collecting.",
            },
            {
              prompt: "We like … to music in the evening.",
              options: ["listen", "listening", "listens"],
              answer: "listening",
              explanation: "After like, use the verb with -ing: like listening.",
            },
            {
              prompt: "What do you like … ?",
              options: ["do", "doing", "does"],
              answer: "doing",
              explanation: "The question is: What do you like doing?",
            },
            {
              prompt: "Which sound do you hear at the beginning of crayon and crow?",
              options: ["cr", "sl", "br"],
              answer: "cr",
              explanation: "Crayon and crow both start with the cr sound.",
            },
            {
              prompt: "Mike … the guitar every afternoon.",
              options: ["like playing", "likes playing", "likes play"],
              answer: "likes playing",
              explanation: "With Mike, use likes + -ing: Mike likes playing the guitar.",
            },
          ],
        },
      ],
    },
  ],
};
