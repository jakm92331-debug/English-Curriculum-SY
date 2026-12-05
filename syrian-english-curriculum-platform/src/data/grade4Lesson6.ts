import type { Lesson } from "./curriculum";
import homeScenes from "../assets/g4/g4-l6-p1-home-scenes.jpg";
import placeScenes from "../assets/g4/g4-l6-p2-place-scenes.jpg";
import workbookLocations from "../assets/g4/g4-l6-wb-location-scenes.jpg";

/* =========================================================================
   GRADE 4 · LESSON 6 — UNIT 6 · WHERE I LIVE
   Pupil's Book pp. 21–23 · Workbook pp. 22–24
   Built from the supplied pages: the printed tasks are recreated as answerable
   lesson blocks, listening scripts are printed in full, and only cropped task
   illustrations are used (never a scan of a book page).
   ========================================================================= */

export const GRADE_4_LESSON_6: Lesson = {
  id: "g4-l6",
  number: 6,
  title: "Unit 6 · Where I Live",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Where I Live",
          subtitle: "Pupil's Book · Unit 6 opening",
          quotes: [
            { text: "Home is a place where our stories begin.", author: "Platform motto" },
            { text: "Every place has something special to show us.", author: "Platform motto" },
            { text: "A good neighbor makes a place feel like home.", author: "Platform motto" },
          ],
          sideNotes: [
            "Speaking: say where you live and ask about someone's home.",
            "Listening: identify a village, the country, a city and the seaside.",
            "Reading: meet children who live on a hill, by a river and on a farm.",
            "Vocabulary: homes, towns, landscapes and directions to a place.",
            "Grammar: the place prepositions in, on and by; present-simple questions.",
            "Pronunciation: silent letters in half, talk, island and aisle.",
            "Writing: describe your home and a place where you would like to live.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Number the homes",
          intro:
            "Look at the four picture cards from left to right, then down. Listen to this new platform script (your teacher can read it aloud) and match each description to a picture. Script: “Picture one: I live in a village. Picture two: My grandparents live in the country beside a river. Picture three: My aunt lives in a busy city. Picture four: We live by the sea.”",
          image: {
            src: homeScenes,
            alt: "Four watercolor picture cards: a village home, countryside houses beside a river, a city street with cars, and houses beside the sea.",
            caption: "Village · country · city · sea",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "A home in a village", answer: "Picture 1" },
            { label: "2", prompt: "A home in the country beside a river", answer: "Picture 2" },
            { label: "3", prompt: "A home in a city", answer: "Picture 3" },
            { label: "4", prompt: "A home by the sea", answer: "Picture 4" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Where do you live?",
          intro:
            "Ask a partner each question. Use the model answers first, then answer with true information about yourself.",
          variant: "open",
          items: [
            { prompt: "Where do you live?", answerLabel: "Model", answer: "I live in the country. / I live in a city." },
            { prompt: "Do you like your house?", answerLabel: "Model", answer: "Yes, I do. / No, I don't." },
            { prompt: "Is your house big or small?", answerLabel: "Model", answer: "It is small, but it is comfortable." },
            { prompt: "What can you see near your home?", answerLabel: "Personal answer", answer: "I can see a park and a small river near my home." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Where is the house?",
          intro:
            "Study the four location pictures. Ask “Where is the house?” and answer with in, on or by. The first answer follows the book's model.",
          image: {
            src: placeScenes,
            alt: "Four small location pictures: a farmhouse, a view of Damascus, houses beside a river, and a home among trees in the countryside.",
            caption: "Use a place word to describe each home",
          },
          variant: "qa",
          items: [
            { label: "1", prompt: "Where is the farmhouse?", answer: "It is on a farm." },
            { label: "2", prompt: "Where is the city home?", answer: "It is in Damascus." },
            { label: "3", prompt: "Where is the house beside the water?", answer: "It is by the river." },
            { label: "4", prompt: "Where is the home among the trees?", answer: "It is in the country." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Four children, four homes",
          intro: "Read what each child says, then choose the correct answer. The transcript is the reading text, so you can check every answer at home.",
          paragraphs: [
            "Sami: My house is in the country. It is on a hill.",
            "Louma: Hi, I'm Louma. My house is in Damascus. It's small.",
            "Samer and Reem: We live in a village. Our house is by the river.",
            "Jad: Hello, I am Jad. I live on a farm.",
          ],
          keyWords: ["country", "hill", "village", "river", "farm"],
          tasks: [
            { label: "1", prompt: "Sami lives in the …", options: ["city", "country", "town"], answer: "country" },
            { label: "2", prompt: "Louma's house is in …", options: ["Tartous", "Damascus", "Aleppo"], answer: "Damascus" },
            { label: "3", prompt: "Samer and Reem's house is by the …", options: ["river", "sea", "lake"], answer: "river" },
            { label: "4", prompt: "Jad lives … a farm.", options: ["in", "on", "by"], answer: "on" },
          ],
          taskVariant: "qa",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Complete the descriptions",
          intro: "Use every word once. The answers come from the four children's descriptions above.",
          bank: ["farm", "village", "hill", "house"],
          items: [
            { label: "1", prompt: "Sami's house is on a … .", answer: "hill" },
            { label: "2", prompt: "Louma lives in a small … .", answer: "house" },
            { label: "3", prompt: "Samer and Reem live in a … .", answer: "village" },
            { label: "4", prompt: "Jad lives on a … .", answer: "farm" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · My sweet home",
          intro: "Read the description of a home in Damascus. Notice the words for floors, rooms and the garden.",
          paragraphs: [
            "My house is in Damascus, Syria. Syria is a country in the Middle East. My house is very big. It has two storeys. The house has a flat roof and is surrounded by a beautiful garden. It has three bedrooms, and the living room is on the first floor. I love the kitchen because I like food, but my father's favorite room is the dining room because he loves eating there. I love my sweet home.",
          ],
          keyWords: ["storey", "flat roof", "surrounded by", "first floor", "dining room"],
          tasks: [
            { label: "1", prompt: "Damascus is a country.", answer: "False ✗ — Syria is the country; Damascus is a city." },
            { label: "2", prompt: "The house does not have a garden.", answer: "False ✗ — it has a beautiful garden." },
            { label: "3", prompt: "There are three bathrooms.", answer: "False ✗ — there are three bedrooms." },
            { label: "4", prompt: "Where is the speaker's house?", options: ["In Damascus", "In Aleppo", "In Homs"], answer: "In Damascus" },
            { label: "5", prompt: "How many floors does it have?", options: ["Two", "Three", "Four"], answer: "Two" },
            { label: "6", prompt: "Which room does the speaker love?", options: ["The bedroom", "The living room", "The kitchen"], answer: "The kitchen" },
          ],
          taskVariant: "tf",
        },
        {
          kind: "glossary",
          title: "Key words · Home and location",
          items: [
            { term: "storey", meaning: "one level of a building" },
            { term: "flat roof", meaning: "a roof that is level, not pointed" },
            { term: "surrounded by", meaning: "with something all around it" },
            { term: "on a hill", meaning: "at the top or side of raised land" },
            { term: "by the river", meaning: "near the river" },
            { term: "in the country", meaning: "in a rural area, away from a large city" },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: in, on and by",
          intro: "The book groups these three prepositions with places. Choose the one that tells the reader whether a home is inside an area, on a particular kind of place, or near something.",
          columns: [
            {
              heading: "IN · inside an area",
              formula: "in + city / country / village / house",
              lines: ["Use in for a city, a region, a neighborhood, a village or the inside of a building."],
              examples: [
                { en: "I live in Damascus.", ar: "أعيش في دمشق." },
                { en: "Our house is in a village.", ar: "منزلنا في قرية." },
              ],
            },
            {
              heading: "ON · a farm or raised place",
              formula: "on + a farm / a hill",
              lines: ["Use on in the set phrases on a farm and on a hill. A farm or hill is treated like a surface or site."],
              examples: [
                { en: "Jad lives on a farm.", ar: "جاد يعيش في مزرعة." },
                { en: "Sami's house is on a hill.", ar: "منزل سامي على تل." },
              ],
            },
            {
              heading: "BY · near or beside",
              formula: "by + the river / the sea",
              lines: ["Use by when a home or person is close to a landmark. Here it means near; it does not mean inside the water."],
              examples: [
                { en: "Their house is by the river.", ar: "منزلهم قرب النهر." },
                { en: "We live by the sea.", ar: "نعيش قرب البحر." },
              ],
            },
          ],
          note: "Compare: in the river means inside the water; by the river means on land near it.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Put the words in order",
          intro: "Put the words in the correct order. Remember the place preposition and the -s ending after he, she or a singular name.",
          variant: "fill",
          items: [
            { label: "1", prompt: "lives / on / uncle / a / My / farm", answer: "My uncle lives on a farm." },
            { label: "2", prompt: "house / in / is / Our / country / the", answer: "Our house is in the country." },
            { label: "3", prompt: "Samer / by / the / lives / river", answer: "Samer lives by the river." },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · Silent letters L and S",
          intro: "The spelling keeps these letters, but we do not pronounce them. Listen, repeat, and notice the bold pattern in each word.",
          groups: [
            { label: "Silent L", hint: "The L is not heard.", words: ["half", "talk"] },
            { label: "Silent S", hint: "The S is not heard.", words: ["island", "aisle"] },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Describe your home",
          intro: "Write six to eight sentences. Say where you live, what your home is like, what is near it, and which room you like best. Use in, on or by where it fits.",
          bank: ["I live in …", "My house is …", "There is …", "There are …", "It is by …", "My favorite room is …"],
          modelTitle: "Plan first",
          model: ["Place: … · Home: … · Nearby place: …", "Rooms: … · Favorite room: … · Why: …"],
          models: [
            {
              title: "Model Answer 1 · A village home",
              content: [
                "I live in a small village in the country. Our house is on a low hill, and a little river is by the village. My home is not very big, but it is bright and comfortable. There are three bedrooms, a kitchen, a bathroom and a living room. My favorite room is the living room because my family sits there together after dinner. We have a small garden behind the house. I can see trees and fields from my bedroom window. I like living here because the air is fresh and my neighbors are kind. At the weekend, I walk by the river with my sister.",
              ],
            },
            {
              title: "Model Answer 2 · A city home",
              content: [
                "I live in a city with my parents and my brother. Our apartment is in a tall building, and it is near a park and a bus stop. There are two bedrooms, a kitchen, a bathroom and a living room in our home. My bedroom is small, but it has a desk and a big window. My favorite place is the kitchen because I like helping my mother prepare dinner. We do not have a garden, so we sometimes walk in the park after school. I enjoy city life because there are shops, a library and many interesting places to visit. I feel happy when my family is at home together.",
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
          kind: "readingPassage",
          title: "Reading · A house in Damascus",
          intro: "Read the description again, then choose the answer or mark the sentence true or false.",
          paragraphs: [
            "My house is in Damascus, Syria. Syria is a country in the Middle East. My house is very big. It has two storeys and a flat roof. A beautiful garden surrounds it. It has three bedrooms, and the living room is on the first floor. I love the kitchen because I like food. My father's favorite room is the dining room because he loves eating there. I love my sweet home.",
          ],
          tasks: [
            { label: "1", prompt: "The house is in …", options: ["Damascus", "Aleppo", "Homs"], answer: "Damascus" },
            { label: "2", prompt: "The house has … storeys.", options: ["one", "two", "three"], answer: "two" },
            { label: "3", prompt: "The living room is on the … floor.", options: ["first", "second", "third"], answer: "first" },
            { label: "4", prompt: "The speaker loves the kitchen.", answer: "True ✓" },
            { label: "5", prompt: "There are three bathrooms.", answer: "False ✗ — there are three bedrooms." },
          ],
          taskVariant: "qa",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Fill in the place word",
          intro: "Choose in, on or by. Use in twice in this set.",
          variant: "fill",
          items: [
            { label: "1", prompt: "My friend's house is … Aleppo.", answer: "in" },
            { label: "2", prompt: "We live in a big house … the country.", answer: "in" },
            { label: "3", prompt: "My uncle lives … a farm.", answer: "on" },
            { label: "4", prompt: "Sam and Tala live in a small village … the sea.", answer: "by" },
            { label: "5", prompt: "I'd like to live … a big city.", answer: "in" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and write the place word",
          intro:
            "Listen to this new platform script and complete each sentence with town, country, city or village. Script: “I live in a village. My brother lives in a town. My aunt lives in a city. My grandparents live in the country.”",
          variant: "fill",
          items: [
            { label: "1", prompt: "I live in a … .", answer: "village" },
            { label: "2", prompt: "My brother lives in a … .", answer: "town" },
            { label: "3", prompt: "My aunt lives in a … .", answer: "city" },
            { label: "4", prompt: "My grandparents live in the … .", answer: "country" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Number the places",
          intro:
            "Use the four sketches from top to bottom. Listen to the new platform script, then write the picture number. Script: “One: We live in a big city. Two: They live in a village. Three: She lives in a town. Four: I live in the country.”",
          image: {
            src: workbookLocations,
            alt: "Four black-and-white place sketches arranged from top to bottom: a city skyline, a village cottage, a town street, and a country house.",
            caption: "City · village · town · country",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "A big city", answer: "Picture 1" },
            { label: "2", prompt: "A village", answer: "Picture 2" },
            { label: "3", prompt: "A town", answer: "Picture 3" },
            { label: "4", prompt: "The country", answer: "Picture 4" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Describe a place",
          intro: "Use the four picture descriptions above. Say a complete sentence for each one.",
          variant: "open",
          items: [
            { label: "1", prompt: "Where do the people in Picture 1 live?", answer: "They live in a city." },
            { label: "2", prompt: "Where do the people in Picture 2 live?", answer: "They live in a village." },
            { label: "3", prompt: "Where does the person in Picture 3 live?", answer: "She lives in a town." },
            { label: "4", prompt: "Where does the person in Picture 4 live?", answer: "I live in the country." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Where would you like to live?",
          intro: "Write about a place where you would like to live. Use at least five details: town, country, city or village; a nearby landmark; your home; and one reason.",
          bank: ["I like to live in …", "I would like to live …", "My house is …", "There is …", "I like this place because …"],
          models: [
            {
              title: "Model Answer 1 · By the sea",
              content: [
                "I would like to live in a small town by the sea. My house would be on a quiet street, near a park and a little bakery. I would like to have two bedrooms, a bright kitchen and a balcony. In the morning, I could walk by the water and watch the boats. I would go to the library to read and to the market to buy fruit. My family could visit the beach at the weekend. I like this place because it would be peaceful, but there would still be shops and friendly neighbors nearby. I would feel relaxed and happy in my home by the sea.",
              ],
            },
            {
              title: "Model Answer 2 · In the country",
              content: [
                "I would like to live in the country, in a house on a green hill. There would be a garden with flowers and a small path by a river. My house would have a comfortable living room, a kitchen and three bedrooms. I would help my family grow vegetables and look after a few animals. I would walk outside every afternoon and enjoy the fresh air. The town would be near enough for school and shopping, but our home would be quiet. I like the country because I can see trees, fields and birds. It would be a lovely place for my family to live.",
              ],
            },
          ],
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "village", ar: "قرية" },
        { en: "sea", ar: "بحر" },
        { en: "country", ar: "الريف" },
        { en: "city", ar: "مدينة" },
        { en: "town", ar: "بلدة" },
        { en: "farm", ar: "مزرعة" },
        { en: "hill", ar: "تل" },
        { en: "river", ar: "نهر" },
        { en: "house", ar: "منزل" },
        { en: "mountains", ar: "جبال" },
        { en: "live", ar: "يسكن / يعيش" },
        { en: "Damascus", ar: "دمشق" },
        { en: "Syria", ar: "سوريا" },
        { en: "Middle East", ar: "الشرق الأوسط" },
        { en: "storey", ar: "طابق" },
        { en: "flat roof", ar: "سطح مستوٍ" },
        { en: "garden", ar: "حديقة" },
        { en: "first floor", ar: "الطابق الأول" },
        { en: "dining room", ar: "غرفة الطعام" },
        { en: "half", ar: "نصف" },
        { en: "talk", ar: "يتحدث" },
        { en: "island", ar: "جزيرة" },
        { en: "aisle", ar: "ممر" },
      ],
      grammar: [
        {
          title: "Place prepositions: in, on and by",
          explanation:
            "These short words show how a home is related to a place. Use in for an area or an enclosed place: in Damascus, in the country, in a village, or in a house. Use on in the common expressions on a farm and on a hill; think of the farm or hill as the site where the home stands. Use by to mean near or beside a landmark, such as by the river or by the sea. Do not translate every Arabic في as in: English uses on a farm and by the sea. The noun after the preposition completes the place phrase, and a proper name such as Damascus begins with a capital letter.",
          examples: [
            { en: "Louma lives in Damascus.", ar: "لوما تعيش في دمشق." },
            { en: "Jad lives on a farm.", ar: "جاد يعيش في مزرعة." },
            { en: "Our house is by the river.", ar: "منزلنا قرب النهر." },
          ],
        },
        {
          title: "Present simple: live and lives",
          explanation:
            "Use the present simple for a fact or a regular situation, such as where a person lives. With I, you, we and they, use the base verb: I live; they live. With he, she or one person's name, add -s: Sami lives; Louma lives. Many verbs add -s, while verbs ending in a consonant plus y change y to -ies (carry → carries). Keep the verb in its base form after does or doesn't: Does Sami live on a hill? He doesn't live in a city. Do not add a second -s after does, because does already carries the present-tense ending.",
          examples: [
            { en: "I live in a village. / We live by the sea.", ar: "أعيش في قرية. / نعيش قرب البحر." },
            { en: "Sami lives on a hill. / Louma lives in Damascus.", ar: "سامي يعيش على تل. / لوما تعيش في دمشق." },
            { en: "Does Jad live on a farm? Yes, he does.", ar: "هل يعيش جاد في مزرعة؟ نعم." },
          ],
        },
        {
          title: "Ask about a home with do, does and be",
          explanation:
            "Use do or does to ask about an action or a fact with a main verb: Where do you live? Do you like your house? Does it have a garden? Put do before I, you, we and they; put does before he, she, it or one name. After do or does, use the base verb (live, like, have). For a short answer, repeat the helper: Yes, I do; No, I don't; Yes, it does; No, it doesn't. For a question with an adjective, use be instead: Is your house big? — Yes, it is. Do not use do and is together in the same question.",
          examples: [
            { en: "Where do you live? — I live in a city.", ar: "أين تعيش؟ — أعيش في مدينة." },
            { en: "Does your house have a garden? — No, it doesn't.", ar: "هل في منزلك حديقة؟ — لا." },
            { en: "Is your house big? — Yes, it is.", ar: "هل منزلك كبير؟ — نعم." },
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
          title: "Lesson Test · Unit 6 · Where I Live",
          intro: "Ten questions on homes, locations, reading and the expanded Grammar section. Choose one answer for each question.",
          questions: [
            { prompt: "Which word names a small place in the country?", options: ["village", "island", "aisle"], answer: "village", explanation: "A village is a small community or settlement." },
            { prompt: "Complete: Jad lives … a farm.", options: ["in", "on", "by"], answer: "on", explanation: "Use the phrase on a farm." },
            { prompt: "A house by the river is … the river.", options: ["inside", "near", "above"], answer: "near", explanation: "By means near or beside in this place phrase." },
            { prompt: "Choose the correct sentence.", options: ["Sami live on a hill.", "Sami lives on a hill.", "Sami living on a hill."], answer: "Sami lives on a hill.", explanation: "Sami is one person, so the present-simple verb takes -s." },
            { prompt: "Where does Louma live?", options: ["In Damascus", "In Aleppo", "On a farm"], answer: "In Damascus", explanation: "Louma says her house is in Damascus." },
            { prompt: "Samer and Reem's house is by the …", options: ["river", "mountain", "city"], answer: "river", explanation: "Their house is by the river." },
            { prompt: "Which word means a level roof?", options: ["flat roof", "first floor", "storey"], answer: "flat roof", explanation: "A flat roof is level rather than sloping or pointed." },
            { prompt: "Choose the correct question.", options: ["Does your house have a garden?", "Do your house has a garden?", "Does your house has a garden?"], answer: "Does your house have a garden?", explanation: "After does, use the base form have." },
            { prompt: "Choose the correct short answer: Do you like your house?", options: ["Yes, I do.", "Yes, I am.", "Yes, I does."], answer: "Yes, I do.", explanation: "Repeat do in the short answer to a do-question." },
            { prompt: "Which pair has a silent L?", options: ["half, talk", "island, aisle", "river, village"], answer: "half, talk", explanation: "The letter L is silent in half and talk." },
          ],
        },
      ],
    },
  ],
};
