import type { Lesson } from "./curriculum";
import hobbyScenes from "../assets/g4/g4-l7-p1-hobby-scenes.jpg";
import listeningScenes from "../assets/g4/g4-l7-wb-listening-scenes.jpg";
import activityGrid from "../assets/g4/g4-l7-wb-hobby-scenes.jpg";

/* =========================================================================
   GRADE 4 · LESSON 7 — UNIT 7 · HOBBIES AND INTERESTS
   Pupil's Book pp. 24–26 · Workbook pp. 25–27
   Built from the supplied pages: listening scripts are printed, all tasks can
   be checked at home, and the app uses cropped activity illustrations instead
   of publishing textbook page scans.
   ========================================================================= */

export const GRADE_4_LESSON_7: Lesson = {
  id: "g4-l7",
  number: 7,
  title: "Unit 7 · Hobbies and Interests",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Hobbies and Interests",
          subtitle: "Pupil's Book · Unit 7 opening",
          quotes: [
            { text: "A hobby is a small adventure you choose for yourself.", author: "Platform motto" },
            { text: "Practice turns curiosity into a skill.", author: "Platform motto" },
            { text: "Free time is even better when we share it.", author: "Platform motto" },
          ],
          sideNotes: [
            "Speaking: name a hobby, say when you do it and say how often.",
            "Listening: recognize dancing, music, football, chess and painting.",
            "Reading: learn about Maher's running and Sally's reading.",
            "Vocabulary: hobbies, activities, free time and useful descriptions.",
            "Grammar: like / love + -ing, present simple and frequency adverbs.",
            "Pronunciation: silent H in rh words and silent T in castle / whistle.",
            "Writing: describe a hobby and your weekly routine.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Tick or cross",
          intro:
            "Use the six picture scenes. Listen to the new platform script (your teacher can read it aloud) and mark each printed sentence true or false. Script: “One: She loves dancing. Two: She practices the piano twice a week, not every day. Three: He plays football with his brothers. Four: She likes playing chess. Five: She does not like farming. Six: She is very good at painting.”",
          image: {
            src: hobbyScenes,
            alt: "Six colorful hobby pictures: a girl painting, a boy playing football, a girl dancing, a child farming, a child playing chess and a girl at a piano.",
            caption: "Look for the hobby in each picture",
          },
          variant: "tf",
          items: [
            { label: "a", prompt: "She loves dancing.", answer: "True ✓" },
            { label: "b", prompt: "She practices the piano every day.", answer: "False ✗ — she practices twice a week." },
            { label: "c", prompt: "He plays football with his brothers.", answer: "True ✓" },
            { label: "d", prompt: "She likes playing chess.", answer: "True ✓" },
            { label: "e", prompt: "She likes farming.", answer: "False ✗ — she does not like farming." },
            { label: "f", prompt: "She is not good at painting.", answer: "False ✗ — she is very good at painting." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and repeat the hobbies",
          intro:
            "Repeat each phrase. Script: “Listen to music. Play the piano. Read books. Play football. Watch TV. Go swimming.” Then say which two activities you enjoy.",
          variant: "open",
          items: [
            { label: "1", prompt: "Listen to music.", answer: "Repeat the phrase, then add: I like listening to music." },
            { label: "2", prompt: "Play the piano.", answer: "Repeat the phrase, then add: I like playing the piano." },
            { label: "3", prompt: "Read books.", answer: "Repeat the phrase, then add: I like reading books." },
            { label: "4", prompt: "Play football.", answer: "Repeat the phrase, then add: I like playing football." },
            { label: "5", prompt: "Watch TV.", answer: "Repeat the phrase, then add: I like watching TV." },
            { label: "6", prompt: "Go swimming.", answer: "Repeat the phrase, then add: I like going swimming." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask about hobbies",
          intro:
            "Practise the conversation with a partner. Change the hobby and the frequency to make the dialogue your own.",
          variant: "open",
          items: [
            { label: "A", prompt: "What is your favorite hobby?", answer: "My favorite hobby is swimming." },
            { label: "B", prompt: "How often do you swim?", answer: "I swim once a week." },
            { label: "A", prompt: "Do you do something else?", answer: "Yes, I sometimes play football." },
            { label: "B", prompt: "Ask your partner when they do their hobby.", answer: "When do you do it? — I do it at the weekend." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Before you read",
          intro: "Talk about your own interests before reading. There is no single correct personal answer; use the examples to begin.",
          variant: "open",
          items: [
            { label: "a", prompt: "Do you enjoy running?", answer: "Personal answer: Yes, I do. / No, I don't." },
            { label: "b", prompt: "Do you like reading?", answer: "Personal answer: Yes, I like reading adventure books." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Maher and Sally's free time",
          intro: "Read both paragraphs. Then choose the answer that matches the text.",
          paragraphs: [
            "Maher loves running. He usually runs in the morning. He runs about 2 kilometers every day. Running makes him strong and fit.",
            "Sally likes reading. She always reads in the evening. She reads in her free time. She often reads adventure books.",
          ],
          keyWords: ["usually", "strong", "fit", "free time", "adventure books"],
          tasks: [
            { label: "1", prompt: "Maher loves …", options: ["reading", "painting", "running"], answer: "running" },
            { label: "2", prompt: "He usually runs in the …", options: ["morning", "evening", "afternoon"], answer: "morning" },
            { label: "3", prompt: "Sally reads in …", options: ["her free time", "the morning", "the afternoon"], answer: "her free time" },
            { label: "4", prompt: "Sally likes reading … books.", options: ["history", "adventure", "science"], answer: "adventure" },
          ],
          taskVariant: "qa",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Match the details",
          intro: "Match each sentence beginning with its ending. Use the facts in the reading; the number in the text is two kilometers, not five.",
          rightPool: ["strong and fit", "in the evening", "about 2 kilometers every day"],
          pairs: [
            { left: "Running makes Maher …", answer: "strong and fit" },
            { left: "Sally always reads …", answer: "in the evening" },
            { left: "Maher runs …", answer: "about 2 kilometers every day" },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: how often?",
          intro: "Frequency words tell us how regularly an activity happens. Put them in the right place in a present-simple sentence.",
          columns: [
            {
              heading: "Frequency adverbs",
              formula: "subject + adverb + main verb",
              lines: ["Always means every time; usually means most of the time; often means many times; sometimes means on some occasions; never means not at any time."],
              examples: [
                { en: "She always reads in the evening.", ar: "هي تقرأ دائماً في المساء." },
                { en: "We sometimes go swimming.", ar: "نذهب أحياناً للسباحة." },
              ],
            },
            {
              heading: "Frequency expressions",
              formula: "at the end: every day / once a week",
              lines: ["A time expression often goes at the end of the sentence. Once a week means one time in each week; every day means each day."],
              examples: [
                { en: "I swim once a week.", ar: "أسبح مرة في الأسبوع." },
                { en: "Maher runs every day.", ar: "ماهر يركض كل يوم." },
              ],
            },
            {
              heading: "After be",
              formula: "subject + be + adverb + adjective",
              lines: ["When the main verb is be, put the frequency adverb after am, is or are, not before it."],
              examples: [
                { en: "He is usually fit.", ar: "هو عادةً بصحة جيدة." },
                { en: "They are sometimes busy.", ar: "هم مشغولون أحياناً." },
              ],
            },
          ],
          note: "A frequency adverb describes how often the action happens; a time phrase names the schedule.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Reorder the sentences",
          intro: "Put each word group in order. Place the frequency adverb before the main verb.",
          variant: "fill",
          items: [
            { label: "1", prompt: "often / tennis / I / time / play / free / in / my", answer: "I often play tennis in my free time." },
            { label: "2", prompt: "evening / usually / Rana / the / paints / in", answer: "Rana usually paints in the evening." },
            { label: "3", prompt: "swimming / at / We / sometimes / weekend / go / the", answer: "We sometimes go swimming at the weekend." },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · Silent letters H and T",
          intro: "Some written letters are not pronounced. Listen, repeat, and say which letter is silent in each group.",
          groups: [
            { label: "Silent H", hint: "The H is not heard at the start.", words: ["rhino", "rhombus"] },
            { label: "Silent T", hint: "The T is not heard.", words: ["castle", "whistle"] },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write about a hobby",
          intro: "Write a paragraph about a hobby you enjoy. Say what it is, when and how often you do it, who you do it with, and why you like it.",
          bank: ["My favorite hobby is …", "I usually …", "I do it …", "I sometimes …", "It makes me feel …"],
          modelTitle: "Writing frame",
          model: ["My favorite hobby is … . I usually … .", "I do it … . I like it because … ."],
          models: [
            {
              title: "Model Answer 1 · Running",
              content: [
                "My favorite hobby is running. I usually run in the morning before school, but sometimes I run in the park with my cousin. I run three times a week and I try to get a little faster each month. Running does not need special equipment, only comfortable shoes and a safe place. It makes me feel strong and fit, and it helps me have more energy during the day. After I run, I drink water and eat breakfast. I also like reading adventure books, but running is the hobby I do most often. I enjoy it because I can set a goal and see my progress.",
              ],
            },
            {
              title: "Model Answer 2 · Reading",
              content: [
                "My favorite hobby is reading. I often read in the evening after I finish my homework. I like adventure books because the characters visit new places and solve interesting problems. I usually borrow books from the library, and sometimes my sister and I read together at home. I do not read every day, but I always read when I have free time on the weekend. Reading helps me learn new words and use my imagination. I also enjoy listening to music, but a good book can make a quiet afternoon exciting. One day, I would like to write a short adventure story for my friends.",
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
          title: "Reading · Rami's favorite hobby",
          intro: "Read Rami's paragraph, then complete the true/false task and the word-bank exercise.",
          paragraphs: [
            "I am Rami. I like many things, but I prefer taking photos. It is my favorite hobby. I have a new camera. I always go to different places to take photos of wonderful things. I like taking photos of nature. I often go with my parents. It is amazing to take photos of small things like butterflies. I really like to do it in my free time.",
          ],
          keyWords: ["prefer", "camera", "nature", "amazing", "free time"],
          tasks: [
            { label: "1", prompt: "Rami prefers reading.", answer: "False ✗ — he prefers taking photos." },
            { label: "2", prompt: "He has a new camera.", answer: "True ✓" },
            { label: "3", prompt: "He never goes to different places.", answer: "False ✗ — he always goes to different places." },
            { label: "4", prompt: "He likes taking photos of butterflies.", answer: "True ✓" },
          ],
          taskVariant: "tf",
        },
        {
          kind: "wordBankExercise",
          title: "Reading · Complete Rami's sentences",
          intro: "Use each word once: goes, favorite, amazing or parents.",
          bank: ["goes", "favorite", "amazing", "parents"],
          items: [
            { label: "1", prompt: "Rami's … hobby is taking photos.", answer: "favorite" },
            { label: "2", prompt: "He always … to different places.", answer: "goes" },
            { label: "3", prompt: "He often goes with his … .", answer: "parents" },
            { label: "4", prompt: "It is … to take photos of small things.", answer: "amazing" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct form",
          intro: "Choose the form that agrees with the subject or completes the hobby phrase.",
          variant: "mcq",
          items: [
            { label: "a", prompt: "I usually (watch / watches) TV in the evening.", options: ["watch", "watches"], answer: "watch" },
            { label: "b", prompt: "Sami likes (read / reading) stories.", options: ["read", "reading"], answer: "reading" },
            { label: "c", prompt: "My father sometimes (help / helps) me with homework.", options: ["help", "helps"], answer: "helps" },
            { label: "d", prompt: "Ruba often (listens / listen) to music in her bedroom.", options: ["listens", "listen"], answer: "listens" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and match",
          intro:
            "Use the five picture scenes. Listen to the new platform script and match each clue to the phrase it describes. Script: “I read books in the library. I do this at the weekends. I paint with brushes. I make pictures for my parents. I play music in the music class.”",
          image: {
            src: listeningScenes,
            alt: "Five black-and-white hobby scenes: friends sharing an activity, a girl painting at an easel, someone watching a screen, a girl with a guitar, and a pupil reading at a desk.",
            caption: "Listen for the place, time or tool that completes each clue",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Where do I read books?", answer: "In the library" },
            { label: "2", prompt: "When do I visit the library?", answer: "At the weekends" },
            { label: "3", prompt: "What do I paint with?", answer: "With brushes" },
            { label: "4", prompt: "Who do I make pictures for?", answer: "For my parents" },
            { label: "5", prompt: "Where do I play music?", answer: "In the music class" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen again and tick or cross",
          intro:
            "Use the same five hobby scenes and the printed transcript. Script: “I like playing music in the music class. I like reading books in the library. I love drawing with brushes. I make pictures for my parents. I sometimes cook with my friends.”",
          variant: "tf",
          items: [
            { label: "a", prompt: "He likes playing music in the music class.", answer: "True ✓" },
            { label: "b", prompt: "He likes reading books in the library.", answer: "True ✓" },
            { label: "c", prompt: "He loves drawing with pencils.", answer: "False ✗ — he draws with brushes." },
            { label: "d", prompt: "He loves cooking for his friends.", answer: "False ✗ — he sometimes cooks with his friends." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro: "Use the model conversation, then fill in the last two answers with true details about your hobby.",
          variant: "open",
          items: [
            { label: "A", prompt: "What do you like doing?", answer: "I like playing football." },
            { label: "A", prompt: "When do you play it?", answer: "I play it at the weekend." },
            { label: "A", prompt: "How often do you play football?", answer: "I play football twice a week." },
            { label: "A", prompt: "Who do you play it with?", answer: "I play it with my friends." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · What does each person like doing?",
          intro: "Look at the six picture panels, then answer using He likes … or She likes … . Use the -ing form after likes.",
          image: {
            src: activityGrid,
            alt: "Six black-and-white activity panels: playing basketball, singing, fishing, playing the piano, running and playing chess.",
            caption: "Activities · read the panels from left to right, then down",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "What does the boy in picture 1 like doing?", answer: "He likes playing basketball." },
            { label: "2", prompt: "What does the girl in picture 2 like doing?", answer: "She likes singing." },
            { label: "3", prompt: "What does the person in picture 3 like doing?", answer: "He likes fishing." },
            { label: "4", prompt: "What does the girl in picture 4 like doing?", answer: "She likes playing the piano." },
            { label: "5", prompt: "What does the boy in picture 5 like doing?", answer: "He likes running." },
            { label: "6", prompt: "What does the boy in picture 6 like doing?", answer: "He likes playing chess." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write a sentence with the adverb",
          intro: "Put the adverb before the main verb. These are suggested answers; your own true routine is also acceptable.",
          variant: "fill",
          items: [
            { label: "1", prompt: "(always / cook)", answer: "I always cook dinner." },
            { label: "2", prompt: "(often / visit)", answer: "I often visit my grandparents." },
            { label: "3", prompt: "(sometimes / drink)", answer: "I sometimes drink milk." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the sentences",
          intro: "Use a present-simple verb and the frequency word shown. Remember to add -s after he.",
          variant: "fill",
          items: [
            { label: "1", prompt: "My father usually … .", answer: "My father usually reads the newspaper." },
            { label: "2", prompt: "He always … .", answer: "He always drinks tea in the morning." },
            { label: "3", prompt: "He sometimes … .", answer: "He sometimes cooks dinner." },
          ],
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "hobby", ar: "هواية" },
        { en: "favorite hobby", ar: "الهواية المفضلة" },
        { en: "dance", ar: "يرقص" },
        { en: "dancing", ar: "الرقص" },
        { en: "practice", ar: "يتدرب" },
        { en: "play the piano", ar: "يعزف البيانو" },
        { en: "play football", ar: "يلعب كرة القدم" },
        { en: "play chess", ar: "يلعب الشطرنج" },
        { en: "farming", ar: "الزراعة" },
        { en: "painting", ar: "الرسم بالألوان" },
        { en: "drawing", ar: "الرسم" },
        { en: "listen to music", ar: "يستمع إلى الموسيقى" },
        { en: "read books", ar: "يقرأ الكتب" },
        { en: "watch TV", ar: "يشاهد التلفاز" },
        { en: "go swimming", ar: "يذهب للسباحة" },
        { en: "running", ar: "الجري" },
        { en: "strong", ar: "قوي" },
        { en: "fit", ar: "بصحة جيدة" },
        { en: "free time", ar: "وقت الفراغ" },
        { en: "adventure book", ar: "كتاب مغامرات" },
        { en: "take photos", ar: "يلتقط الصور" },
        { en: "camera", ar: "كاميرا" },
        { en: "parents", ar: "الوالدان" },
        { en: "at the weekend", ar: "في عطلة نهاية الأسبوع" },
        { en: "fishing", ar: "صيد السمك" },
        { en: "singing", ar: "الغناء" },
        { en: "rhino", ar: "وحيد القرن" },
        { en: "rhombus", ar: "مُعين" },
        { en: "castle", ar: "قلعة" },
        { en: "whistle", ar: "صفارة" },
      ],
      grammar: [
        {
          title: "Like / love + an -ing hobby",
          explanation:
            "After like, love and enjoy, use an activity ending in -ing when you name a hobby: I like reading; she loves dancing. The -ing word acts like the name of an activity. Add -ing to most verbs (read → reading, listen → listening); drop a final silent e (dance → dancing); double a final consonant in some short stressed verbs (run → running). Do not put to directly before the activity in this pattern: say I like reading, not I like to reading. The verb in front still agrees with its subject: I like, but he likes and Sally loves.",
          examples: [
            { en: "I like reading adventure books.", ar: "أحب قراءة كتب المغامرات." },
            { en: "She loves dancing.", ar: "هي تحب الرقص." },
            { en: "He enjoys running in the morning.", ar: "هو يستمتع بالركض صباحاً." },
          ],
        },
        {
          title: "Present simple for hobbies and habits",
          explanation:
            "Use the present simple for hobbies, routines and things that happen regularly. Use the base verb with I, you, we and they: I play football; they read books. Add -s or -es with he, she, it or one name: he runs, she watches, Ruba listens. If a consonant comes before final y, change y to -ies (study → studies). In a negative sentence, use don't or doesn't plus the base verb: I don't play chess; he doesn't watch TV. In a question, put do or does first: Do you swim? Does she read? Never add -s to the main verb after does.",
          examples: [
            { en: "I often listen to music.", ar: "أستمع غالباً إلى الموسيقى." },
            { en: "Sally always reads in the evening.", ar: "تقرأ سالي دائماً في المساء." },
            { en: "Does Maher run every day? Yes, he does.", ar: "هل يركض ماهر كل يوم؟ نعم." },
          ],
        },
        {
          title: "Frequency adverbs: position and meaning",
          explanation:
            "Always, usually, often, sometimes and never tell how often something happens. Their usual order from most frequent to least frequent is always, usually, often, sometimes, never. Put the adverb before a main action verb: She usually runs; they sometimes watch TV. Put it after a form of be: He is usually fit. A time phrase such as every day, in the evening or once a week often comes at the end. Do not confuse the present-simple verb ending with the adverb: in He often runs, often tells when and runs agrees with he. Never already makes a sentence negative, so do not add don't after it in this meaning.",
          examples: [
            { en: "We often run every day.", ar: "نركض كثيراً كل يوم." },
            { en: "I never play the piano at night.", ar: "لا أعزف البيانو أبداً في الليل." },
            { en: "She is sometimes busy in the evening.", ar: "تكون مشغولة أحياناً في المساء." },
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
          title: "Lesson Test · Unit 7 · Hobbies and Interests",
          intro: "Ten questions on hobbies, reading, frequency words, present simple and pronunciation. Choose one answer each time.",
          questions: [
            { prompt: "Complete: My favorite hobby is … .", options: ["swim", "swimming", "swims"], answer: "swimming", explanation: "Use an -ing activity after is my favorite hobby." },
            { prompt: "Choose the correct sentence.", options: ["Sally usually reads in the evening.", "Sally usually read in the evening.", "Sally usually reading in the evening."], answer: "Sally usually reads in the evening.", explanation: "Sally is one person, so the present-simple verb takes -s." },
            { prompt: "Where does Maher usually run?", options: ["In the morning", "At night", "In the afternoon"], answer: "In the morning", explanation: "The passage says he usually runs in the morning." },
            { prompt: "How far does Maher run every day?", options: ["About 2 kilometers", "About 5 kilometers", "About 10 kilometers"], answer: "About 2 kilometers", explanation: "The passage says about two kilometers every day." },
            { prompt: "Sally often reads … books.", options: ["adventure", "science", "history"], answer: "adventure", explanation: "Sally often reads adventure books." },
            { prompt: "Choose the correct order.", options: ["He often plays chess.", "Often he plays chess always.", "He plays often chess."], answer: "He often plays chess.", explanation: "A frequency adverb normally comes before the main verb." },
            { prompt: "Choose the correct question.", options: ["Does she like reading?", "Does she likes reading?", "Do she like reading?"], answer: "Does she like reading?", explanation: "Use does with she and the base verb like." },
            { prompt: "What does Rami like taking photos of?", options: ["Nature and small things", "Cars and buses", "Food in restaurants"], answer: "Nature and small things", explanation: "Rami likes photos of nature and small things such as butterflies." },
            { prompt: "Which word has a silent T?", options: ["castle", "river", "running"], answer: "castle", explanation: "The T is silent in castle." },
            { prompt: "Choose the correct short phrase after like.", options: ["I like reading.", "I like read.", "I like to reading."], answer: "I like reading.", explanation: "Use the -ing form after like in this hobby pattern." },
          ],
        },
      ],
    },
  ],
};
