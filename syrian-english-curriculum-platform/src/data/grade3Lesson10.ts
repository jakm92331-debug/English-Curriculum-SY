import type { Lesson } from "./curriculum";
import clocks from "../assets/g3/g3-l10-p1-clocks.jpg";
import soundPictures from "../assets/g3/g3-l10-p2-sounds.jpg";
import postcard from "../assets/g3/g3-l10-p3-postcard.jpg";
import workbookClocks from "../assets/g3/g3-l10-w1-clocks.jpg";
import workbookPictures from "../assets/g3/g3-l10-w2-pictures.jpg";
import soundJars from "../assets/g3/g3-l10-w3-jars.jpg";

/* =========================================================================
   GRADE 3 · LESSON 10 — REVISION 2
   Daily routines, likes and preferences, telling the time, and the sounds
   gr / sl / cr / br. The printed tasks are rebuilt as answerable blocks;
   only task illustrations are cropped from the supplied pages.
   ========================================================================= */

export const GRADE_3_LESSON_10: Lesson = {
  id: "g3-l10",
  number: 10,
  title: "Revision 2 · Daily Routines and Preferences",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Revision 2",
          subtitle: "Pupil's Book · Daily routines and preferences",
          quotes: [
            { text: "What does Sally do every day? She brushes her teeth.", author: "Sally" },
            { text: "Do you prefer reading or watching TV? I prefer reading.", author: "A pupil" },
            { text: "Where would you like to go? I'd like to go to the beach.", author: "Omar" },
          ],
          sideNotes: [
            "Reading: match each question with its correct answer.",
            "Listening: choose the clock that shows the time you hear.",
            "Grammar: capital letters, full stops, like + verb-ing, would like and prefer.",
            "Speaking: talk about your daily routine and the places you like.",
            "Pronunciation: sort words beginning with gr, sl, cr and br.",
            "Writing: write a postcard to your friend about your holiday.",
          ],
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read then match",
          intro:
            "Match each question with the correct answer. Every answer is used once. Read the answers carefully: some begin with No, and some begin with I.",
          rightPool: [
            "a. No, he doesn't.",
            "b. I'd like to go to the beach.",
            "c. She brushes her teeth.",
            "d. I prefer reading.",
          ],
          pairs: [
            { left: "1. What does Sally do every day?", answer: "c. She brushes her teeth." },
            { left: "2. Does Tom like playing tennis?", answer: "a. No, he doesn't." },
            { left: "3. Do you prefer reading or watching TV?", answer: "d. I prefer reading." },
            { left: "4. Where would you like to go?", answer: "b. I'd like to go to the beach." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick",
          intro:
            "Look at the four pairs of clocks. Listen to your teacher and tick the clock that shows the time. This platform script is printed so you can check your answers at home. Script: “Number one: nine fifteen. Number two: half past two. Number three: quarter to two. Number four: half past four.”",
          image: {
            src: clocks,
            alt: "Four numbered pairs of colourful clocks. Each pair offers a left clock and a right clock with different hands.",
            caption: "Choose the left or the right clock for each time",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Nine fifteen: which clock?", options: ["Left clock", "Right clock"], answer: "Left clock" },
            { label: "2", prompt: "Half past two: which clock?", options: ["Left clock", "Right clock"], answer: "Left clock" },
            { label: "3", prompt: "Quarter to two: which clock?", options: ["Left clock", "Right clock"], answer: "Left clock" },
            { label: "4", prompt: "Half past four: which clock?", options: ["Left clock", "Right clock"], answer: "Right clock" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Read and choose",
          intro:
            "Choose the correct word or punctuation mark in each sentence. Remember that names and the first word of a sentence begin with a capital letter.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Judi often plays tennis on (Sunday, sunday).", answer: "Sunday" },
            { label: "2", prompt: "(he, He) sometimes rides his bike.", answer: "He" },
            { label: "3", prompt: "(Do, do) you like waterskiing?", answer: "Do" },
            { label: "4", prompt: "I always play football with my friend (mike, Mike).", answer: "Mike" },
            { label: "5", prompt: "Where would you like to go (?, .)", answer: "?" },
          ],
          note: "A question ends with a question mark. A statement ends with a full stop.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer about your routine",
          intro:
            "Ask and answer with a partner. Use what does she do every day? for Sally, and what do you do every day? for yourself. Then ask where you would like to go.",
          variant: "qa",
          items: [
            { label: "1", prompt: "What do you do every day?", answer: "I brush my teeth, ride my bike and read a story.", answerLabel: "Model" },
            { label: "2", prompt: "Do you like playing tennis?", answer: "Yes, I do. I like playing tennis.", answerLabel: "Model" },
            { label: "3", prompt: "Where would you like to go?", answer: "I'd like to go to the beach.", answerLabel: "Model" },
            { label: "4", prompt: "Do you prefer reading or watching TV?", answer: "I prefer reading.", answerLabel: "Model" },
          ],
        },
        {
          kind: "image",
          src: soundPictures,
          alt: "A sound-picture grid with the sounds gr, sl, cr and br and pictures of grass, a girl, a boy, a slide, cream, a crow, pancakes and a bird.",
          caption: "Listen and tick the picture with the sound you hear",
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sounds gr, sl, cr and br",
          intro:
            "Listen to each word and repeat it. Notice the two letters at the beginning. Then sort the words into the four sound groups: brain, sleep, grapes, crayon, brother, green, slide and cream.",
          groups: [
            { label: "gr", hint: "grapes and green", words: ["grapes", "green"] },
            { label: "sl", hint: "sleep and slide", words: ["sleep", "slide"] },
            { label: "cr", hint: "crayon and cream", words: ["crayon", "cream"] },
            { label: "br", hint: "brain and brother", words: ["brain", "brother"] },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Listening · Listen and tick: Where do they like to go?",
          intro:
            "Listen to the platform script and complete the table with ✓ or —. Script: “Alex would like to go to the restaurant and the swimming pool, but not the amusement park. Judi would like to go to the amusement park and the swimming pool. Max would like to go to the restaurant and the amusement park.”",
          head: ["Place", "Alex", "Judi", "Max"],
          rows: [
            { label: "restaurant", cells: ["✓", "—", "✓"] },
            { label: "swimming pool", cells: ["✓", "✓", "—"] },
            { label: "amusement park", cells: ["—", "✓", "✓"] },
          ],
          note: "A tick means that the person would like to go there. A dash means that they would not like to go there in this script.",
        },
        {
          kind: "image",
          src: postcard,
          alt: "A boy holding a postcard with a colourful amusement park picture. The postcard asks a friend what they do on holiday.",
          caption: "A postcard about a holiday at the amusement park",
        },
        {
          kind: "writingTask",
          title: "Writing · Project: Write a postcard to your friend",
          intro:
            "Write a postcard to your friend about your holiday. Say where you go, what you like doing there and what you do not like. Use six to eight sentences, then add a greeting and a closing question.",
          bank: ["Hello, …", "I often go to … on holiday.", "I like … but I don't like …", "What do you do on holiday?"],
          models: [
            {
              title: "Model Answer 1 · At the amusement park",
              content: [
                "Hello, Mike. I hope you are well. I often go to the amusement park with my family on holiday. We like bumper cars because they are fast and exciting, but I don't like Ferris wheels because they make me dizzy. Last weekend we went to the amusement park and I rode the bumper cars with my brother. We also ate ice cream at the restaurant near the gate. I would like to go there again soon. Write back and tell me what you do on holiday.",
              ],
            },
            {
              title: "Model Answer 2 · At the beach",
              content: [
                "Dear Sara, I am writing to you from the beach. I go there with my parents every summer. I like swimming in the sea and building sandcastles with my little sister. My father likes walking along the shore, but I do not like walking for a long time. Today we are eating sandwiches under a small umbrella and listening to music. I wish you were here with us. What do you like to do on your holidays? I hope to see you soon and spend a wonderful day together by the sea.",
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
          src: workbookClocks,
          alt: "Four black-and-white clocks arranged around the page: the top clock shows five o'clock, the second shows half past ten, the third shows quarter past nine and the bottom shows quarter to eight.",
          caption: "Match each clock with the correct time",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read then match the clocks",
          intro:
            "Look at the four clocks above. Match the top, second, third and bottom clocks with the correct time. Every time is used once.",
          rightPool: [
            "a. It's half past ten.",
            "b. It's quarter to eight.",
            "c. It's five o'clock.",
            "d. It's quarter past nine.",
          ],
          pairs: [
            { left: "Top clock", answer: "c. It's five o'clock." },
            { left: "Second clock", answer: "a. It's half past ten." },
            { left: "Third clock", answer: "d. It's quarter past nine." },
            { left: "Bottom clock", answer: "b. It's quarter to eight." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct word",
          intro: "Choose the correct word in each sentence. Think about like, don't like, he and the time expression at.",
          variant: "fill",
          items: [
            { label: "1", prompt: "I like (watch, watching) TV.", answer: "watching" },
            { label: "2", prompt: "I don't like (listening, listen) to music.", answer: "listening" },
            { label: "3", prompt: "He always (brush, brushes) his teeth.", answer: "brushes" },
            { label: "4", prompt: "We watch cartoons (at, in) half past six.", answer: "at" },
            { label: "5", prompt: "Do you like (playing, play) the guitar?", answer: "playing" },
          ],
        },
        {
          kind: "image",
          src: workbookPictures,
          alt: "Four line-art pictures: a boy brushing his teeth, children visiting a museum, a girl watching cartoons on television and three children listening to music.",
          caption: "Look at the four pictures and write a sentence for each one",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Look, read and write",
          intro:
            "Use the phrases listen to music, watch cartoons, brush his teeth and visit the museum. The first sentence is an example: He brushes his teeth. Write a full sentence for each picture.",
          variant: "fill",
          items: [
            { label: "1", prompt: "The boy brushing his teeth (the example):", answer: "He brushes his teeth." },
            { label: "2", prompt: "The children visiting the museum:", answer: "They visit the museum." },
            { label: "3", prompt: "The girl watching cartoons:", answer: "She watches cartoons." },
            { label: "4", prompt: "The children listening to music:", answer: "They listen to music." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Rewrite with a capital letter and a full stop",
          intro: "Rewrite each sentence with a capital letter at the beginning and a full stop at the end.",
          variant: "fill",
          items: [
            { label: "1", prompt: "he always goes to school", answer: "He always goes to school." },
            { label: "2", prompt: "they play football on saturday", answer: "They play football on Saturday." },
            { label: "3", prompt: "sally gets up at six o'clock", answer: "Sally gets up at six o'clock." },
          ],
          note: "Saturday is a name of a day, so it begins with a capital S.",
        },
        {
          kind: "writingTask",
          title: "Writing · Write about yourself",
          intro:
            "Answer the three questions about yourself in complete sentences. Then write a short paragraph of six to eight sentences about your routine and your favourite activity.",
          bank: ["I get up at …", "Every day I …", "Yes, I do. I like playing the piano.", "No, I don't. I prefer …"],
          items: [
            { label: "1", prompt: "What time do you get up?", answer: "I get up at seven o'clock.", answerLabel: "Model" },
            { label: "2", prompt: "What do you do every day?", answer: "I brush my teeth, ride my bike and do my homework.", answerLabel: "Model" },
            { label: "3", prompt: "Do you like playing the piano?", answer: "Yes, I do. I like playing the piano.", answerLabel: "Model" },
          ],
          models: [
            {
              title: "Model Answer 1 · My daily routine",
              content: [
                "I get up at seven o'clock every morning. After breakfast, I brush my teeth and ride my bike to school. I do my homework after school, and I often read a story before bed. I like playing the piano, but I prefer reading books because stories help me imagine new places. At the weekend, I visit my friends and I sometimes go to the park. I try to keep my room tidy and I wash my face before I go to bed. This routine helps me feel happy and ready for a new day.",
              ],
            },
            {
              title: "Model Answer 2 · My favourite activities",
              content: [
                "I usually get up at six thirty and I wash my face straight away. Every day I brush my teeth, eat breakfast and go to school with my brother. After school I do my homework and I like listening to music while I rest. I do not like playing tennis, but I like playing basketball with my friends. I would like to go to the museum at the weekend because I enjoy learning about history. I also like watching cartoons with my family. I go to bed at nine o'clock and I always read a story before sleep.",
              ],
            },
          ],
        },
        {
          kind: "image",
          src: soundJars,
          alt: "Four jars labelled gr, sl, cr and br, with dotted lines inside for writing the words that begin with each sound.",
          caption: "Sort the words into the four sound jars",
        },
        {
          kind: "sortBoard",
          title: "Pronunciation · Listen and sort the words",
          intro:
            "Listen to your teacher say each word, then write it in the jar with the same beginning sound. Script: “brain, sleep, grapes, crayon, brother, green, slide, cream.” Every word belongs to one jar.",
          bank: ["brain", "sleep", "grapes", "crayon", "brother", "green", "slide", "cream"],
          columns: [
            { label: "gr", hint: "grapes · green", tone: "ochre" },
            { label: "sl", hint: "sleep · slide", tone: "teal" },
            { label: "cr", hint: "crayon · cream", tone: "vermilion" },
            { label: "br", hint: "brain · brother", tone: "ink" },
          ],
          items: [
            { label: "brain", prompt: "brain → which jar?", answer: "br" },
            { label: "sleep", prompt: "sleep → which jar?", answer: "sl" },
            { label: "grapes", prompt: "grapes → which jar?", answer: "gr" },
            { label: "crayon", prompt: "crayon → which jar?", answer: "cr" },
            { label: "brother", prompt: "brother → which jar?", answer: "br" },
            { label: "green", prompt: "green → which jar?", answer: "gr" },
            { label: "slide", prompt: "slide → which jar?", answer: "sl" },
            { label: "cream", prompt: "cream → which jar?", answer: "cr" },
          ],
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "brush my teeth", ar: "يَنظَّف أسنانه" },
        { en: "wash my face", ar: "يَغسِل وجهه" },
        { en: "ride my bike", ar: "يَركب دراجته" },
        { en: "read a story", ar: "يَقرأ قصة" },
        { en: "do homework", ar: "يؤدي الواجب المنزلي" },
        { en: "playing tennis", ar: "لعب التنس" },
        { en: "watching TV", ar: "متابعة التلفاز" },
        { en: "reading books", ar: "قراءة الكتب" },
        { en: "would like", ar: "يُريد / يَوَدّ" },
        { en: "prefer", ar: "يُفضّل" },
        { en: "beach", ar: "شاطئ" },
        { en: "museum", ar: "متحف" },
        { en: "restaurant", ar: "مطعم" },
        { en: "swimming pool", ar: "مسبح" },
        { en: "amusement park", ar: "مدينة الملاهي" },
        { en: "o'clock", ar: "الساعة … تمامًا" },
        { en: "quarter past", ar: "والربع" },
        { en: "half past", ar: "والنصف" },
        { en: "quarter to", ar: "إلا ربعًا" },
        { en: "brain", ar: "دماغ" },
        { en: "sleep", ar: "نوم" },
        { en: "grapes", ar: "عنب" },
        { en: "crayon", ar: "قلم شمعي" },
        { en: "brother", ar: "أخ" },
        { en: "green", ar: "أخضر" },
        { en: "slide", ar: "زحليقة" },
        { en: "cream", ar: "كريمة" },
        { en: "crow", ar: "غراب" },
        { en: "grass", ar: "عشب" },
      ],
      grammar: [
        {
          title: "Like and don't like + verb-ing",
          explanation:
            "Use like or love with the -ing form when you talk about an activity or a hobby: I like watching TV. She loves reading books. Use don't like or doesn't like for a negative activity: I don't like listening to music. He doesn't like playing tennis. After like, do not use to + verb: say I like playing football, not I like to playing football. You can also name a thing directly: I like music and I like football.",
          examples: [
            { en: "I like watching TV, but I don't like listening to music.", ar: "أُحب مشاهدة التلفاز، لكنني لا أُحب الاستماع إلى الموسيقى." },
            { en: "She loves reading books and he doesn't like playing tennis.", ar: "هي تحب قراءة الكتب، وهو لا يحب لعب التنس." },
          ],
        },
        {
          title: "Would like and prefer",
          explanation:
            "Use would like to + base verb to say what you want: I'd like to go to the beach. Use Where would you like to go? to ask about a place. Use prefer to choose between two activities or places: Do you prefer reading or watching TV? Answer with I prefer reading. With he or she, use prefers: She prefers the museum. After would like, use the base verb go, not going.",
          examples: [
            { en: "Where would you like to go? I'd like to go to the beach.", ar: "إلى أين تريد أن تذهب؟ أريد أن أذهب إلى الشاطئ." },
            { en: "Do you prefer reading or watching TV? I prefer reading.", ar: "هل تفضل القراءة أم مشاهدة التلفاز؟ أفضّل القراءة." },
          ],
        },
        {
          title: "Telling the time and writing complete sentences",
          explanation:
            "Use o'clock for an exact hour: five o'clock. Use half past for thirty minutes past the hour: half past ten is 10:30. Use quarter past for fifteen minutes past: quarter past nine is 9:15. Use quarter to for fifteen minutes before the next hour: quarter to eight is 7:45. Always begin a sentence with a capital letter and finish a statement with a full stop. Names of days and proper names also begin with capitals: Sally, Saturday.",
          examples: [
            { en: "It's half past ten. It's quarter to eight.", ar: "الساعة العاشرة والنصف. الساعة السابعة إلا ربعًا." },
            { en: "Sally gets up at six o'clock. They play football on Saturday.", ar: "تستيقظ سالي في الساعة السادسة. يلعبون كرة القدم يوم السبت." },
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
          title: "Lesson Test · Revision 2",
          intro: "Ten questions on daily routines, preferences, time and the sounds gr, sl, cr and br. Choose one answer for each question.",
          questions: [
            { prompt: "I like … TV.", options: ["watch", "watching", "watches"], answer: "watching", explanation: "After like, use the verb with -ing." },
            { prompt: "He always … his teeth.", options: ["brush", "brushes", "brushing"], answer: "brushes", explanation: "With he, the present simple takes -s: he brushes." },
            { prompt: "Do you like … the guitar?", options: ["play", "playing", "plays"], answer: "playing", explanation: "Do you like + verb-ing?" },
            { prompt: "Where … you like to go?", options: ["do", "would", "does"], answer: "would", explanation: "The question pattern is Where would you like to go?" },
            { prompt: "I'd like to go to the … . I like swimming there.", options: ["beach", "library", "classroom"], answer: "beach", explanation: "You can swim in the sea at the beach." },
            { prompt: "Half past ten is …", options: ["10:30", "10:15", "9:45"], answer: "10:30", explanation: "Half past means thirty minutes past the hour." },
            { prompt: "Quarter to eight is …", options: ["7:45", "8:15", "7:30"], answer: "7:45", explanation: "Quarter to eight is fifteen minutes before eight." },
            { prompt: "Which sound begins grapes and green?", options: ["gr", "sl", "cr"], answer: "gr", explanation: "Both words begin with the sound gr." },
            { prompt: "Which sound begins crayon and cream?", options: ["br", "sl", "cr"], answer: "cr", explanation: "Both words begin with the sound cr." },
            { prompt: "Choose the correctly written sentence.", options: ["sally gets up at six o'clock", "Sally gets up at six o'clock.", "Sally gets up at six o'clock?"], answer: "Sally gets up at six o'clock.", explanation: "A statement needs a capital first letter and a full stop." },
          ],
        },
      ],
    },
  ],
};
