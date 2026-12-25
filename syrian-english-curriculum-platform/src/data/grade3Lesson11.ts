import type { Lesson } from "./curriculum";
import neighbours from "../assets/g3/g3-l11-p1-neighbours.jpg";
import askPictures from "../assets/g3/g3-l11-p2-ask.jpg";
import tickPictures from "../assets/g3/g3-l11-p2-tick.jpg";
import playPictures from "../assets/g3/g3-l11-p3-play.jpg";
import ngPictures from "../assets/g3/g3-l11-p3-ng.jpg";
import workbookPictures from "../assets/g3/g3-l11-w1-pictures.jpg";
import guessPictures from "../assets/g3/g3-l11-w2-guess.jpg";
import workbookWritePictures from "../assets/g3/g3-l11-w3-pictures.jpg";

/* =========================================================================
   GRADE 3 · LESSON 11 — UNIT 11 · FRIENDLY NEIGHBOURS
   The present continuous for actions happening now, questions with is/are,
   short answers, and the sound ng. Printed tasks are rebuilt as lesson blocks
   and the supplied pictures are used only as cropped task illustrations.
   ========================================================================= */

export const GRADE_3_LESSON_11: Lesson = {
  id: "g3-l11",
  number: 11,
  title: "Unit 11 · Friendly Neighbours",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Friendly Neighbours",
          subtitle: "Pupil's Book · Unit 11 opening",
          quotes: [
            { text: "What are you doing? We are helping our neighbours.", author: "A pupil" },
            { text: "They are moving to their new house now.", author: "A neighbour" },
            { text: "They are cleaning his garden.", author: "The children" },
            { text: "Yes, he is. Look! He is washing their car.", author: "Mark's friend" },
          ],
          sideNotes: [
            "Listening and reading: understand what people are doing now.",
            "Speaking: ask What are you doing? and answer with I am …ing.",
            "Grammar: am, is and are + verb-ing; questions and short answers.",
            "Vocabulary: helping, visiting, cleaning, washing and friendly actions.",
            "Pronunciation: listen to the sound ng in sing and king.",
            "Writing: describe a neighbour you help and what you are doing now.",
          ],
        },
        {
          kind: "image",
          src: neighbours,
          alt: "A colourful comic about neighbours: children moving boxes into a new house, a boy helping a neighbour who uses a wheelchair, a girl visiting a sick neighbour, children cleaning a garden and Mark washing a car.",
          caption: "Moving house and helping neighbours",
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read: Friendly Neighbours",
          intro:
            "Read the dialogue with your teacher. Notice that each action is happening now, so we use am, is or are + verb-ing. The full script is printed here for reading and checking.",
          paragraphs: [
            "What are you doing? We are helping our neighbours.",
            "They are moving to their new house now.",
            "I am helping my neighbour. He is going to school.",
            "What is your mother doing? She is visiting her sick neighbour.",
            "What are they doing, Mum? They are cleaning his garden.",
            "Is Mark helping our neighbours? Yes, he is. Look! He is washing their car.",
          ],
          keyWords: ["helping", "moving", "visiting", "cleaning", "washing", "neighbour"],
          tasks: [
            { label: "1", prompt: "What are the children doing in the new house?", options: ["Moving boxes", "Washing a car", "Reading a book"], answer: "Moving boxes" },
            { label: "2", prompt: "Who is visiting her sick neighbour?", options: ["The mother", "Mark", "The pupil"], answer: "The mother" },
            { label: "3", prompt: "What are they doing in the garden?", options: ["Playing football", "Cleaning the garden", "Drinking milk"], answer: "Cleaning the garden" },
            { label: "4", prompt: "What is Mark doing?", options: ["He is washing their car.", "He is making a cake.", "He is reading a story."], answer: "He is washing their car." },
          ],
          taskVariant: "qa",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: actions happening now",
          intro:
            "Use the present continuous to describe an action at this moment. Read the patterns and the short answers from the Let's learn box.",
          columns: [
            {
              heading: "QUESTIONS",
              formula: "What + am/is/are + subject + verb-ing?",
              lines: ["What are you doing? What is she doing? What are they doing?"],
              examples: [
                { en: "What are you doing?", ar: "ماذا تفعل الآن؟" },
                { en: "What is your mother doing?", ar: "ماذا تفعل والدتك الآن؟" },
              ],
            },
            {
              heading: "ANSWERS",
              formula: "I am / he is / they are + verb-ing",
              lines: ["I am helping my neighbour. He is washing his car. They are cleaning the garden."],
              examples: [
                { en: "I am helping my neighbour.", ar: "أنا أساعد جاري." },
                { en: "They are cleaning his garden.", ar: "هم ينظفون حديقته." },
              ],
            },
            {
              heading: "SHORT ANSWERS",
              formula: "Yes, he is. / No, he isn't.",
              lines: ["Use is with he, she and a name; use are with you, we and they."],
              examples: [
                { en: "Is he washing his car? Yes, he is.", ar: "هل هو يغسل سيارته؟ نعم." },
                { en: "Are they cleaning the garden? No, they aren't.", ar: "هل هم ينظفون الحديقة؟ لا." },
              ],
            },
          ],
          note: "I'm = I am · he's = he is · they're = they are. The verb after am, is or are ends in -ing.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer: What are you doing?",
          intro:
            "Look at the four activities. Ask and answer with a partner. Use What are you doing? and give a full answer with am, is or are + verb-ing.",
          image: {
            src: askPictures,
            alt: "Four activity pictures: a boy playing football, a girl listening to music, a woman reading a book and two children watching television.",
            caption: "What are you doing now?",
          },
          variant: "qa",
          items: [
            { label: "1", prompt: "What is he doing?", answer: "He is playing football.", answerLabel: "Model" },
            { label: "2", prompt: "What is she doing?", answer: "She is listening to music.", answerLabel: "Model" },
            { label: "3", prompt: "What is the woman doing?", answer: "She is reading a book.", answerLabel: "Model" },
            { label: "4", prompt: "What are they doing?", answer: "They are watching TV.", answerLabel: "Model" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Look and tick",
          intro:
            "Look at the four pictures and listen to the questions. Tick Yes or No. Script: “Number one: Is he playing football? Yes, he is. Number two: Are they cleaning the garden? Yes, they are. Number three: Is she washing her face? Yes, she is. Number four: Is she playing the piano? Yes, she is.”",
          image: {
            src: tickPictures,
            alt: "Four pictures in a column: a boy playing football, children cleaning a garden, a girl washing her face and a girl playing the piano.",
            caption: "Listen and tick the correct short answer",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Is he playing football?", options: ["Yes, he is.", "No, he isn't."], answer: "Yes, he is." },
            { label: "2", prompt: "Are they cleaning the garden?", options: ["Yes, they are.", "No, they aren't."], answer: "Yes, they are." },
            { label: "3", prompt: "Is she washing her face?", options: ["Yes, she is.", "No, she isn't."], answer: "Yes, she is." },
            { label: "4", prompt: "Is she playing the piano?", options: ["Yes, she is.", "No, she isn't."], answer: "Yes, she is." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Let's play: Choose, read and act",
          intro:
            "Throw the dice and choose an activity from the desk. Read the sentence and act it out. The activities are: I'm listening to music, I'm reading a book, I'm writing a story, I'm washing my face, I'm setting the table, I'm jumping, I'm swimming in the sea, I'm drinking milk and I'm running.",
          image: {
            src: playPictures,
            alt: "A boy sitting behind a desk with nine activity cards: listening to music, reading a book, writing a story, washing his face, setting the table, jumping, swimming in the sea, drinking milk and running.",
            caption: "Choose a card, read it and act it out",
          },
          variant: "qa",
          items: [
            { label: "1", prompt: "You choose I'm reading a book. What are you doing?", answer: "I am reading a book.", answerLabel: "Model" },
            { label: "2", prompt: "You choose I'm washing my face. What are you doing?", answer: "I am washing my face.", answerLabel: "Model" },
            { label: "3", prompt: "You choose I'm swimming in the sea. What are you doing?", answer: "I am swimming in the sea.", answerLabel: "Model" },
          ],
        },
        {
          kind: "image",
          src: ngPictures,
          alt: "The sound ng with two pictures and words: a boy singing into a microphone and a king wearing a crown.",
          caption: "sing · king",
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound ng",
          intro: "Listen to the following sounds and words, then repeat them. Notice the ng sound at the end of each word.",
          groups: [{ label: "ng", hint: "sing and king", words: ["sing", "king"] }],
        },
        {
          kind: "writingTask",
          title: "Writing · A neighbour I help",
          intro:
            "Write about a neighbour you help. Say what you are doing now, what you usually do and how you feel. Use the present continuous and write six to eight sentences.",
          bank: ["I am helping my neighbour …", "She is visiting …", "We are cleaning …", "I like helping because …"],
          models: [
            {
              title: "Model Answer 1 · Helping in the garden",
              content: [
                "My neighbour is an old man who lives next to my house. Right now I am helping him clean his garden. I am picking up the dry leaves while he is watering the flowers. We are working together because the garden is messy after the wind. Last week I helped him carry his bags of soil to the flower bed. He often visits me and we drink tea together. I like helping him because he is kind and patient. I feel happy when I see his garden clean and beautiful.",
              ],
            },
            {
              title: "Model Answer 2 · Visiting a sick neighbour",
              content: [
                "My friend Sara is my neighbour and she is feeling sick today. I am visiting her with some fruit and a small gift. She is resting in bed, but she is happy to see me. I am reading her a story and I am helping her with her homework. We are also talking about our favourite books and games. Tomorrow I will visit her again and I will bring some soup for lunch. I think helping a sick neighbour is important because it shows friendship and care.",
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
          src: workbookPictures,
          alt: "Four line-art pictures in a column: a woman making a cake, children washing a car, children cleaning a garden and a boy visiting a sick neighbour in bed.",
          caption: "Match each sentence with its picture",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Look, read and match",
          intro:
            "Match each sentence with the correct picture above. Every picture is used once. Read from top to bottom: cake, car, garden and sick neighbour.",
          rightPool: [
            "a. The woman making a cake",
            "b. Children washing a car",
            "c. Children cleaning the garden",
            "d. A boy visiting his sick neighbour",
          ],
          pairs: [
            { left: "1. He's helping his sick neighbour.", answer: "d. A boy visiting his sick neighbour" },
            { left: "2. She's making a cake.", answer: "a. The woman making a cake" },
            { left: "3. I'm washing the car.", answer: "b. Children washing a car" },
            { left: "4. We're cleaning the garden.", answer: "c. Children cleaning the garden" },
          ],
        },
        {
          kind: "choiceBoard",
          title: "Listening · Listen and tick",
          intro:
            "Listen to the platform script and choose a or b. Script: “Number one: He is doing his homework. Number two: Mary is playing the piano. Number three: Dad is washing the car.”",
          items: [
            {
              label: "1",
              choices: [
                { label: "a", text: "He's reading a book." },
                { label: "b", text: "He's doing his homework." },
              ],
              answer: "b. He's doing his homework.",
            },
            {
              label: "2",
              choices: [
                { label: "a", text: "Mary's playing computer games." },
                { label: "b", text: "Mary's playing the piano." },
              ],
              answer: "b. Mary's playing the piano.",
            },
            {
              label: "3",
              choices: [
                { label: "a", text: "Dad's washing the car." },
                { label: "b", text: "Dad's cleaning the garden." },
              ],
              answer: "a. Dad's washing the car.",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · Read and fill in the gaps",
          intro: "Use am, is or are once in each gap. Look at the subject before you choose.",
          bank: ["am", "is", "are"],
          items: [
            { label: "1", prompt: "She ……… cleaning her house now.", answer: "is" },
            { label: "2", prompt: "What ……… you doing?", answer: "are" },
            { label: "3", prompt: "……… he washing the car?", answer: "Is" },
            { label: "4", prompt: "I ……… playing the piano.", answer: "am" },
            { label: "5", prompt: "The pupils ……… listening to the teacher.", answer: "are" },
          ],
          note: "Use is with she, he and one name; use are with you and the pupils; use am with I.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Let's play: Guess the activity",
          intro:
            "Look at the picture and ask and answer with a partner. One pupil guesses the activity and the other answers yes or no.",
          image: {
            src: guessPictures,
            alt: "Two boys looking at a picture of a boy swimming. One asks Is he reading a story? and Is he swimming?",
            caption: "Is he reading a story? Is he swimming?",
          },
          variant: "qa",
          items: [
            { label: "1", prompt: "Is he reading a story?", answer: "No, he isn't. He is swimming.", answerLabel: "Model" },
            { label: "2", prompt: "Is he swimming?", answer: "Yes, he is.", answerLabel: "Model" },
            { label: "3", prompt: "What is he doing now?", answer: "He is swimming now.", answerLabel: "Model" },
          ],
        },
        {
          kind: "image",
          src: workbookWritePictures,
          alt: "A column of line-art pictures: a boy doing his homework, a girl reading a book, a boy washing his face, two boys playing basketball, a boy drinking milk and a boy watching television.",
          caption: "Look at the pictures and write a sentence for each activity",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look, read and write",
          intro:
            "The example is He is doing his homework. Look at the pictures and write a full present continuous sentence for each activity.",
          variant: "fill",
          items: [
            { label: "1", prompt: "The girl reading a book:", answer: "She is reading a book." },
            { label: "2", prompt: "The boy washing his face:", answer: "He is washing his face." },
            { label: "3", prompt: "The two boys playing basketball:", answer: "They are playing basketball." },
            { label: "4", prompt: "The boy drinking milk:", answer: "He is drinking milk." },
            { label: "5", prompt: "The boy watching television:", answer: "He is watching TV." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Write about your neighbour",
          intro:
            "Write three sentences about a neighbour you help. Use one action happening now and one action you usually do.",
          variant: "qa",
          items: [
            { label: "1", prompt: "What are you doing now?", answer: "I am helping my neighbour clean the garden.", answerLabel: "Model" },
            { label: "2", prompt: "What do you usually do?", answer: "I usually visit him and help him with his shopping.", answerLabel: "Model" },
            { label: "3", prompt: "How do you feel?", answer: "I feel happy because I am helping a friend.", answerLabel: "Model" },
          ],
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "neighbour", ar: "جار / جارة" },
        { en: "help", ar: "يساعد" },
        { en: "visit", ar: "يزور" },
        { en: "clean", ar: "ينظف" },
        { en: "house", ar: "منزل" },
        { en: "garden", ar: "حديقة" },
        { en: "school", ar: "مدرسة" },
        { en: "cake", ar: "كعكة" },
        { en: "swimming", ar: "سباحة" },
        { en: "playing football", ar: "لعب كرة القدم" },
        { en: "reading", ar: "قراءة" },
        { en: "play games", ar: "يلعب ألعابًا" },
        { en: "homework", ar: "واجب منزلي" },
        { en: "piano", ar: "بيانو" },
        { en: "sing", ar: "يغني" },
        { en: "king", ar: "ملك" },
      ],
      grammar: [
        {
          title: "Present continuous: am, is or are + verb-ing",
          explanation:
            "Use the present continuous for an action happening at the moment of speaking or around now: I am helping my neighbour. She is visiting her sick neighbour. They are cleaning his garden. Use am with I, is with he, she, it and one name, and are with you, we and they. Add -ing to the main verb: help → helping, wash → washing, clean → cleaning, play → playing. Do not use the base verb alone after am, is or are.",
          examples: [
            { en: "I am helping my neighbour. He is washing their car.", ar: "أنا أساعد جاري. هو يغسل سيارتهم." },
            { en: "They are cleaning the garden now.", ar: "هم ينظفون الحديقة الآن." },
          ],
        },
        {
          title: "Questions and short answers with is and are",
          explanation:
            "To ask about an action now, put am, is or are before the subject: Are you helping your neighbour? Is he washing his car? What are they doing? Use What + am/is/are + subject + verb-ing for What are you doing? Short answers repeat only the subject and the verb be: Yes, he is. No, he isn't. Yes, they are. No, they aren't. Do not repeat the -ing verb in a short answer.",
          examples: [
            { en: "Is Mark helping our neighbours? Yes, he is.", ar: "هل يساعد مارك جيراننا؟ نعم." },
            { en: "Are they cleaning the garden? No, they aren't.", ar: "هل هم ينظفون الحديقة؟ لا." },
          ],
        },
        {
          title: "Present simple or present continuous?",
          explanation:
            "Use the present simple for a habit or a usual action: I help my neighbour every week. She visits her sick neighbour on Sundays. Use the present continuous for what is happening now: I am helping my neighbour today. She is visiting him now. Time words such as now, today and at the moment usually point to the present continuous. Words such as every day, usually and often point to the present simple.",
          examples: [
            { en: "I help my neighbour every week, but today I am cleaning his garden.", ar: "أساعد جاري كل أسبوع، لكن اليوم أنظف حديقته." },
            { en: "She visits him on Sundays, and she is visiting him now.", ar: "هي تزوره أيام الأحد، وهي تزوره الآن." },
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
          title: "Lesson Test · Unit 11 · Friendly Neighbours",
          intro: "Ten questions on helping neighbours, the present continuous, short answers and the sound ng. Choose one answer for each question.",
          questions: [
            { prompt: "I … helping my neighbour.", options: ["am", "is", "are"], answer: "am", explanation: "Use am with I." },
            { prompt: "She … visiting her sick neighbour.", options: ["am", "is", "are"], answer: "is", explanation: "Use is with she." },
            { prompt: "They … cleaning the garden.", options: ["am", "is", "are"], answer: "are", explanation: "Use are with they." },
            { prompt: "What … you doing now?", options: ["am", "is", "are"], answer: "are", explanation: "Use are with you in a question." },
            { prompt: "Is he washing his car? — Yes, …", options: ["he is.", "he aren't.", "they are."], answer: "he is.", explanation: "The short answer repeats he and is." },
            { prompt: "Are they cleaning the garden? — No, …", options: ["they aren't.", "they isn't.", "he isn't."], answer: "they aren't.", explanation: "Use they and aren't for a negative short answer." },
            { prompt: "Choose the correct present continuous sentence.", options: ["He is wash the car.", "He is washing the car.", "He are washing the car."], answer: "He is washing the car.", explanation: "Use is + washing with he." },
            { prompt: "Which word ends with the sound ng?", options: ["sing", "swim", "clean"], answer: "sing", explanation: "Sing ends with the sound ng, as does king." },
            { prompt: "What are the children doing in the garden?", options: ["They are cleaning it.", "They are washing a car.", "They are reading books."], answer: "They are cleaning it.", explanation: "The dialogue says They are cleaning his garden." },
            { prompt: "Choose the correct question.", options: ["What is you doing?", "What are you doing?", "What do you are doing?"], answer: "What are you doing?", explanation: "Use What + are + you + verb-ing." },
          ],
        },
      ],
    },
  ],
};
