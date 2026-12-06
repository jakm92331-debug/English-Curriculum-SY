import type { Lesson } from "./curriculum";
import dialogue from "../assets/g3/g3-l3-p1-dialogue.jpg";
import stairs from "../assets/g3/g3-l3-p2-stairs.jpg";
import schoolMap from "../assets/g3/g3-l3-p3-school-map.jpg";
import matchCards from "../assets/g3/g3-l3-p4-match.jpg";
import songScene from "../assets/g3/g3-l3-p5-song.jpg";
import rooms from "../assets/g3/g3-l3-w1-rooms.jpg";
import gymClassroom from "../assets/g3/g3-l3-w2-gym-classroom.jpg";
import shops from "../assets/g3/g3-l3-w3-shops.jpg";

/* =========================================================================
   GRADE 3 · LESSON 3 — UNIT 3 · MY LOVELY SCHOOL
   Pupil's Book pp. 9–11 · Workbook pp. 9–11
   Built from the supplied pages: the printed tasks are recreated as answerable
   lesson blocks, listening scripts are printed in full, and only cropped task
   illustrations are used (never a scan of a book page).
   ========================================================================= */

export const GRADE_3_LESSON_3: Lesson = {
  id: "g3-l3",
  number: 3,
  title: "Unit 3 · My Lovely School",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "My Lovely School",
          subtitle: "Pupil's Book · Unit 3 opening",
          quotes: [
            { text: "A lovely school is full of friends, books and open doors.", author: "Platform motto" },
            { text: "Every room in school has something new to teach us.", author: "Platform motto" },
            { text: "Show someone your school, and you show them your world.", author: "Platform motto" },
          ],
          sideNotes: [
            "Speaking: ask where places are and describe your school.",
            "Listening: follow Steve and Joe's video call and sing the school song.",
            "Reading: read about Joe's new school and its rooms.",
            "Vocabulary: school rooms, places and the words for position.",
            "Grammar: there is and there are; where is with prepositions of place.",
            "Pronunciation: the sound ea in meat and eat.",
            "Writing: draw and write about your favourite room at school.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read: my lovely school",
          intro:
            "Your teacher reads the dialogue aloud; the full script is printed here so you can read along and check every answer at home. Steve and Joe are talking on a video call about Joe's new school.",
          paragraphs: [
            "Steve: Hello, Joe! How are you?",
            "Joe: Hello, Steve! I'm fine. What about you?",
            "Joe: I go to a new school. There are twenty classrooms and a playground.",
            "Joe: Let me show you around! This is the gym. We have Sports here. It's on the left of the music room.",
            "Steve: Where's your classroom, Joe?",
            "Joe: It's upstairs, on the right of the art room.",
            "Steve: Is there a laboratory?",
            "Joe: Yes. There are two laboratories downstairs.",
            "Steve: What's your favourite place, Joe?",
            "Joe: I prefer the library. I can read interesting books.",
          ],
          keyWords: ["classroom", "playground", "gym", "laboratory", "library", "prefer"],
          tasks: [
            {
              label: "1",
              prompt: "How many classrooms are there in Joe's new school?",
              options: ["Twelve", "Twenty", "Thirty"],
              answer: "Twenty",
            },
            {
              label: "2",
              prompt: "Where is the gym?",
              options: ["On the left of the music room", "On the right of the art room", "Downstairs"],
              answer: "On the left of the music room",
            },
            {
              label: "3",
              prompt: "How many laboratories are there?",
              options: ["One", "Two", "Three"],
              answer: "Two",
            },
            {
              label: "4",
              prompt: "What is Joe's favourite place?",
              options: ["The gym", "The library", "The classroom"],
              answer: "The library",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "image",
          src: dialogue,
          alt: "Four comic panels from a video call: a boy with headphones waving at his laptop; Joe showing his new school with its playground; the school gym; and the school library with tall bookshelves.",
          caption: "Steve and Joe's video call · a tour of Joe's new school",
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: Where is the laboratory?",
          intro:
            "The book's box answers with a floor: It's upstairs. / It's downstairs. Ask about any room with Where is…? and answer with the floor and the position.",
          image: {
            src: stairs,
            alt: "Two staircase scenes side by side: a blue arrow pointing up the stairs, and a blue arrow pointing down the stairs.",
            caption: "It's upstairs. · It's downstairs.",
          },
          columns: [
            {
              heading: "ASK",
              formula: "Where + is + the room?",
              lines: ["Use Where is…? for one room or one place."],
              examples: [
                { en: "Where is the laboratory?", ar: "أين المختبر؟" },
                { en: "Where's your classroom?", ar: "أين صفّك؟" },
              ],
            },
            {
              heading: "ANSWER · the floor",
              formula: "It's upstairs / downstairs",
              lines: ["Upstairs is on the higher floor; downstairs is on the lower floor."],
              examples: [
                { en: "It's upstairs, on the right of the art room.", ar: "إنه في الطابق العلوي، على يمين غرفة الرسم." },
                { en: "There are two laboratories downstairs.", ar: "هناك مختبران في الطابق السفلي." },
              ],
            },
            {
              heading: "ANSWER · the position",
              formula: "on the left of · on the right of · between · next to",
              lines: ["Say the position after the floor: on the left of, on the right of, between or next to."],
              examples: [
                { en: "The gym is on the left of the music room.", ar: "الصالة الرياضية على يسار غرفة الموسيقى." },
                { en: "Miss Emma is between Sarah and Tim.", ar: "الآنسة إيما بين سارة وتيم." },
              ],
            },
          ],
          note: "Answer with the big place first, then the small position: It's upstairs, on the right of the art room.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer: our school",
          intro:
            "Look at the picture of the school: the music room and the gym downstairs, the posters on the wall, and the stairs up to the art room and the classroom. Ask and answer with a partner — the answers come from Joe's tour in the dialogue above.",
          image: {
            src: schoolMap,
            alt: "A school interior: a music room door to the left of a gym with wall bars, colourful posters on the wall, and a staircase leading up to an art room and a classroom.",
            caption: "Joe's school · the gym, the music room and the posters",
          },
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "Where is the gym?",
              answer: "It's on the left of the music room.",
            },
            {
              label: "2",
              prompt: "Where is Joe's classroom?",
              answer: "It's upstairs, on the right of the art room.",
            },
            {
              label: "3",
              prompt: "How many laboratories are there?",
              answer: "There are two laboratories downstairs.",
            },
            {
              label: "4",
              prompt: "How many posters are there?",
              answer: "There are twenty posters.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look at the picture, read and match",
          intro:
            "Look at the picture with the three cards: a teacher standing between two pupils, the cafeteria, and a corridor with the gym and the music room. Read each sentence and say which card it describes.",
          image: {
            src: matchCards,
            alt: "Three picture cards: a female teacher standing between a girl and a boy at a blackboard; a school cafeteria with tables and a food counter; a corridor where the gym door stands to the right of the music room door.",
            caption: "Card 1 · Card 2 · Card 3 — which card does each sentence describe?",
          },
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "The gym is on the right of the music room.",
              answer: "Card 3 — the corridor with the gym and the music room",
            },
            {
              label: "2",
              prompt: "The cafeteria is downstairs.",
              answer: "Card 2 — the cafeteria with the tables and the food counter",
            },
            {
              label: "3",
              prompt: "Miss Emma is between Sarah and Tim.",
              answer: "Card 1 — the teacher standing between the two pupils",
            },
          ],
          note: "Say each sentence aloud after you match it: use between for a person in the middle of two people.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Sing: My school is fun",
          intro:
            "The full song is printed here — that is the script, so you can sing it at home. “My school is fun. We sing, we dance. We play with balls and blocks. My school is fun. We read, we count. We are going so smart. My school is fun. We play, we share. We make many friends.”",
          image: {
            src: songScene,
            alt: "Happy children at school: two singing with musical notes above, a boy in a wheelchair clapping, children playing with balls and blocks, and two children reading a book at a table.",
            caption: "My school is fun · we sing, we play, we share",
          },
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "What do the children do with balls and blocks?",
              answer: "They play with them.",
            },
            {
              label: "2",
              prompt: "What do the children do with books and numbers?",
              answer: "They read and they count.",
            },
            {
              label: "3",
              prompt: "What do the children make at school?",
              answer: "They make many friends.",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound ea",
          intro: "Listen, repeat and notice the long e sound spelled ea in each word.",
          groups: [
            { label: "ea", hint: "a long e sound, like in sea", words: ["meat", "eat"] },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Draw your favourite room and write about it",
          intro:
            "Draw your favourite room at school, then write six to eight sentences about it. Say which room it is, where it is, what is in it, and what you do there.",
          bank: ["My school has got … rooms.", "My favourite room is …", "It is … .", "There are … in it.", "I can … there."],
          modelTitle: "Plan first",
          model: ["The room: … · Where it is: …", "What is in it: … · What you do there: …"],
          models: [
            {
              title: "Model Answer 1 · My favourite room is the library",
              content: [
                "My school has got twenty-five rooms, and my favourite room is the library. The library is downstairs, next to the music room. It is a big, quiet room with many interesting books and long tables. I can read storybooks and science books there, and my teacher helps me choose a new book every week. In the library I sit with my friends and we read together in a low voice. I like the library because it is calm and bright, and every book takes me to a new place. At break time, I take a book and read by the window.",
              ],
            },
            {
              title: "Model Answer 2 · My favourite room is the gym",
              content: [
                "My favourite room is the gym. The gym is on the ground floor, on the left of the music room. It is a wide room with wall bars, mats and colourful balls. We have Sports in the gym, and we play fun games with our teacher. I like the gym because I can run, jump and play football with my friends. After the games, we sit on the mats and rest. The gym is always full of laughter and energy. When it rains, we play inside and have a wonderful time. I am always happy in the gym.",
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
          kind: "wordBankExercise",
          title: "Reading · Read and write the missing words",
          intro: "Use every word in the bank once. The sentences come from the lesson.",
          bank: ["draw", "library", "art room", "read", "laboratory"],
          items: [
            {
              label: "1",
              prompt: "I can …… books in the …… .",
              answer: ["read", "library"],
            },
            {
              label: "2",
              prompt: "We have Science in the …… .",
              answer: "laboratory",
            },
            {
              label: "3",
              prompt: "We …… pictures in the …… .",
              answer: ["draw", "art room"],
            },
          ],
          note: "Every word in the bank is used: read and library in sentence 1, laboratory in sentence 2, draw and art room in sentence 3.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and number the rooms",
          intro:
            "The picture shows a house with six rooms: a bedroom and a kitchen on the top floor; a living room, a hall with the stairs and a bathroom on the middle floor; and a playroom at the bottom. Your teacher reads this new platform script; the script is printed here so you can number the rooms at home. Script: “Number one: We cook our food in this room. It is the kitchen. Number two: I sleep in this room with my teddy bear. It is the bedroom. Number three: We sit on the sofa and watch television here. It is the living room. Number four: We run up and down here. This is the hall with the stairs. Number five: We wash our hands and face in this room. It is the bathroom. Number six: The children play with their toys and balls here. It is the playroom.” Write the number of each room.",
          image: {
            src: rooms,
            alt: "A line-art cutaway house with six rooms: a bedroom and a kitchen on the top floor; a living room, a hall with the stairs and a bathroom on the middle floor; and a playroom at the bottom. Each room has an empty blue circle for numbering.",
            caption: "Number the rooms 1–6",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "We cook our food in this room.", answer: "Number 1 — the kitchen" },
            { label: "2", prompt: "I sleep in this room with my teddy bear.", answer: "Number 2 — the bedroom" },
            { label: "3", prompt: "We sit on the sofa and watch television here.", answer: "Number 3 — the living room" },
            { label: "4", prompt: "We run up and down here.", answer: "Number 4 — the hall with the stairs" },
            { label: "5", prompt: "We wash our hands and face in this room.", answer: "Number 5 — the bathroom" },
            { label: "6", prompt: "The children play with their toys and balls here.", answer: "Number 6 — the playroom" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look, read and write",
          intro:
            "Sarah and Mary are talking about their school. Look at the picture: the gym door stands next to the art room door, and Mary's classroom has twelve desks. Complete the dialogue.",
          image: {
            src: gymClassroom,
            alt: "Two line-art scenes: two school doors standing side by side in a corridor, and a classroom with rows of desks where pupils sit and write.",
            caption: "The gym and the art room · Mary's classroom with twelve desks",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Sarah: Where is the (1) …… ?", answer: "gym" },
            {
              label: "2",
              prompt: "Mary: The gym is (2) …… the art room.",
              answer: "next to (on the left of)",
            },
            { label: "3", prompt: "Sarah: How many desks are there in your (3) …… ?", answer: "classroom" },
            { label: "4", prompt: "Mary: There are (4) …… desks.", answer: "twelve (12)" },
          ],
          note: "Say the dialogue aloud with a partner after you complete it.",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read, order then act",
          intro:
            "Look at the picture of the three shops: the restaurant, the toy shop and the market. Someone is asking the way to the toy shop. Number the lines in the order they are spoken: 1 is already given.",
          image: {
            src: shops,
            alt: "Three line-art shops side by side: a restaurant with outdoor tables and people eating, a toy shop with a rocking horse and teddies in the window, and a market stall with crates of fruit and a fish display.",
            caption: "The restaurant · the toy shop · the market",
          },
          variant: "fill",
          items: [
            { label: "a", prompt: "“Yes, of course.”", answer: "2" },
            { label: "b", prompt: "“Where is the toy shop, please?”", answer: "3" },
            { label: "c", prompt: "“Thank you very much!”", answer: "5" },
            { label: "d", prompt: "“It's between the restaurant and the market.”", answer: "4" },
            { label: "e", prompt: "“Hello! Can you help me?”", answer: "1 (given)" },
          ],
          note: "Act the dialogue with a partner: one asks the way, the other answers.",
        },
        {
          kind: "sortBoard",
          title: "Reading · Write the words in the correct box",
          intro: "Say each word, then put it in the school box or the house box.",
          columns: [
            { label: "school", hint: "rooms and places at school", tone: "teal" },
            { label: "house", hint: "rooms and places at home", tone: "ochre" },
          ],
          items: [
            { prompt: "classroom", answer: "school" },
            { prompt: "living room", answer: "house" },
            { prompt: "laboratory", answer: "school" },
            { prompt: "bedroom", answer: "house" },
            { prompt: "playground", answer: "school" },
            { prompt: "kitchen", answer: "house" },
          ],
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "classroom", ar: "صَفّ دراسي" },
        { en: "playground", ar: "مَلْعَب المَدْرَسة" },
        { en: "gym", ar: "الصّالَة الرّياضيّة" },
        { en: "music room", ar: "غُرفة المُوسيقى" },
        { en: "art room", ar: "غُرفة الرَّسْم" },
        { en: "laboratory", ar: "مُخْتَبَر" },
        { en: "library", ar: "مَكْتَبة" },
        { en: "upstairs", ar: "في الطّابق العُلوي" },
        { en: "downstairs", ar: "في الطّابق السُّفلي" },
        { en: "left", ar: "اليسار" },
        { en: "right", ar: "اليَمين" },
        { en: "next to", ar: "بِجانِب" },
        { en: "between", ar: "بَيْن" },
        { en: "prefer", ar: "يُفَضِّل" },
        { en: "interesting", ar: "مُمْتِع / شيّق" },
        { en: "cafeteria", ar: "المَقْصَف" },
        { en: "poster", ar: "مُلَصَّق" },
        { en: "desk", ar: "مِكْتَب التِّلْمِيذ" },
        { en: "meat", ar: "لَحْم" },
        { en: "eat", ar: "يَأْكُل" },
      ],
      grammar: [
        {
          title: "There is and there are: what a place has",
          explanation:
            "Use there is for one thing and there are for more than one: There is a playground. There are twenty classrooms. In questions, put is or are before there: Is there a laboratory? Are there any posters? Answer with short forms: Yes, there is. / No, there aren't. / Yes, there are. In fast speech, there is shortens to there's and there are to there're: There's a gym upstairs. Do not use have got in this pattern: say There are twenty classrooms, not There have got twenty classrooms.",
          examples: [
            { en: "There are twenty classrooms and a playground.", ar: "هناك عشرون صفّاً ومَلْعَب." },
            { en: "Is there a laboratory? — Yes, there are two.", ar: "هل هناك مختبر؟ — نعم، هناك اثنان." },
            { en: "There's a gym upstairs.", ar: "هناك صالة رياضية في الطابق العلوي." },
          ],
        },
        {
          title: "Where is…? Prepositions of place",
          explanation:
            "Use upstairs for a room on a higher floor and downstairs for a room on a lower floor. Use on the left of and on the right of for a position beside something: The gym is on the left of the music room. Use next to for 'beside': The library is next to the music room. Use between when something is in the middle of two things: Miss Emma is between Sarah and Tim. The word of comes after left and right: on the right of the art room. In the answer, put the big place first, then the small position: It's upstairs, on the right of the art room.",
          examples: [
            { en: "Where's your classroom? — It's upstairs.", ar: "أين صفّك؟ — إنه في الطابق العلوي." },
            { en: "The gym is on the left of the music room.", ar: "الصالة الرياضية على يسار غرفة الموسيقى." },
            { en: "Miss Emma is between Sarah and Tim.", ar: "الآنسة إيما بين سارة وتيم." },
          ],
        },
        {
          title: "How many…? Asking about numbers",
          explanation:
            "Use How many with a plural noun to ask about a number: How many posters are there? How many desks are there in your classroom? The answer uses there are with the number: There are twenty posters. There are twelve desks. How many is always followed by a plural noun, even when the answer is one: How many laboratories are there? — There is one laboratory. Use How much only for things you cannot count, such as water or rice; for rooms, desks, posters and laboratories, use How many.",
          examples: [
            { en: "How many posters are there?", ar: "كم عدد الملصقات؟" },
            { en: "There are twenty posters.", ar: "هناك عشرون ملصقاً." },
            { en: "How many desks are there? — There are twelve desks.", ar: "كم عدد المكاتب؟ — هناك اثنا عشر مكتباً." },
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
          title: "Lesson Test · Unit 3 · My Lovely School",
          intro:
            "Ten questions on the dialogue, school rooms and places, and the expanded Grammar section. Choose one answer for each question.",
          questions: [
            {
              prompt: "Complete: … twenty classrooms in Joe's new school.",
              options: ["There is", "There are", "They have got"],
              answer: "There are",
              explanation: "Twenty classrooms is plural, so use there are.",
            },
            {
              prompt: "Where is Joe's classroom?",
              options: [
                "Downstairs, on the left of the music room",
                "Upstairs, on the right of the art room",
                "Downstairs, next to the gym",
              ],
              answer: "Upstairs, on the right of the art room",
              explanation: "Joe says his classroom is upstairs, on the right of the art room.",
            },
            {
              prompt: "How many laboratories are there?",
              options: ["One", "Two", "Three"],
              answer: "Two",
              explanation: "There are two laboratories downstairs.",
            },
            {
              prompt: "What is Joe's favourite place?",
              options: ["The gym", "The library", "The cafeteria"],
              answer: "The library",
              explanation: "Joe prefers the library, where he can read interesting books.",
            },
            {
              prompt: "Complete: The cafeteria is … .",
              options: ["upstairs", "downstairs", "between"],
              answer: "downstairs",
              explanation: "The book sentence is “The cafeteria is downstairs.”",
            },
            {
              prompt: "Miss Emma is … Sarah and Tim.",
              options: ["between", "next to", "behind"],
              answer: "between",
              explanation: "She is in the middle of Sarah and Tim, so use between.",
            },
            {
              prompt: "Complete: How many posters … there?",
              options: ["is", "are", "have"],
              answer: "are",
              explanation: "Posters is plural: How many posters are there?",
            },
            {
              prompt: "Which words share the ea sound?",
              options: ["house and mouse", "meat and eat", "zoo and broom"],
              answer: "meat and eat",
              explanation: "The pronunciation work of the lesson is the sound ea.",
            },
            {
              prompt: "Complete: … a laboratory? — Yes, there are two.",
              options: ["Is there", "Are there", "Have we got"],
              answer: "Is there",
              explanation: "Ask about one thing with Is there…? and answer with there are for the two laboratories.",
            },
            {
              prompt: "What can Joe do in the library?",
              options: ["Play Sports", "Read interesting books", "Paint pictures"],
              answer: "Read interesting books",
              explanation: "Joe says he can read interesting books in the library.",
            },
          ],
        },
      ],
    },
  ],
};
