import type { Lesson } from "./curriculum";
import directionSigns from "../assets/g4/g4-l9-p1-signs.jpg";
import directionArrows from "../assets/g4/g4-l9-p1-arrows.jpg";
import townMap from "../assets/g4/g4-l9-p1-map.jpg";
import helpMap from "../assets/g4/g4-l9-p2-map.jpg";
import girlsTalking from "../assets/g4/g4-l9-p2-girls.jpg";
import cinemaMap from "../assets/g4/g4-l9-p3-cinema-map.jpg";
import workbookArrows from "../assets/g4/g4-l9-w1-arrows.jpg";
import workbookMap from "../assets/g4/g4-l9-w1-map.jpg";
import workbookStreetMap from "../assets/g4/g4-l9-w2-map.jpg";
import lostMan from "../assets/g4/g4-l9-w2-man.jpg";

/* =========================================================================
   GRADE 4 · LESSON 9 — UNIT 9 · GIVING DIRECTIONS
   Pupil's Book pp. 30–32 · Workbook pp. 31–33
   Built from the supplied pages: printed listening scripts and answer keys
   are included, and only cropped picture/map artwork is used in the lesson.
   ========================================================================= */

export const GRADE_4_LESSON_9: Lesson = {
  id: "g4-l9",
  number: 9,
  title: "Unit 9 · Giving Directions",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Giving Directions",
          subtitle: "Pupil's Book · Unit 9 opening",
          quotes: [
            { text: "A kind direction can turn a lost traveller into a happy guest.", author: "Platform motto" },
            { text: "Every road in a town leads to a story.", author: "Platform motto" },
            { text: "Polite words open doors on every street.", author: "Platform motto" },
          ],
          sideNotes: [
            "Listening: recognize direction signs and repeated direction phrases.",
            "Speaking: ask how to get to a place and give clear directions.",
            "Reading: follow Sama's birthday invitation to her house.",
            "Vocabulary: turn left/right, go straight on, go past, cross, street and place words.",
            "Grammar: imperatives — Go straight on. Turn left. Be careful.",
            "Writing: write directions to a place in your town.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick the direction",
          intro:
            "Look at the four red direction signs. Listen to the new platform script (your teacher can read it aloud) and tick the sign you hear in each pair. Script: “Number one: turn left. Number two: go straight on.”",
          image: {
            src: directionSigns,
            alt: "Four red round direction signs in a row, labelled turn left, turn right, Go straight on and Go past, each with an empty white circle above it.",
            caption: "Direction signs · tick the sign you hear",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Tick the first direction: turn left or turn right?", answer: "turn left" },
            { label: "2", prompt: "Tick the second direction: go straight on or go past?", answer: "go straight on" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen, point and repeat",
          intro:
            "Point to each blue arrow sign and repeat its direction phrase. Script: “Go straight on. Turn left. Turn right. Go past. Cross.”",
          image: {
            src: directionArrows,
            alt: "Five blue round arrow signs in a row, labelled Go straight on, turn left, turn right, Go past and Cross.",
            caption: "Direction arrows · point and repeat",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "Repeat the phrase for the arrow that goes up.", answer: "Go straight on" },
            { label: "2", prompt: "Repeat the phrase for the arrow that turns to the left.", answer: "turn left" },
            { label: "3", prompt: "Repeat the phrase for the arrow that turns to the right.", answer: "turn right" },
            { label: "4", prompt: "Repeat the phrase for the long arrow that goes past a place.", answer: "Go past" },
            { label: "5", prompt: "Repeat the phrase for the arrow that crosses the lines.", answer: "Cross" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro:
            "Ask and answer with a partner. Start with Excuse me and end with Thank you. Use the town map to give your directions.",
          image: {
            src: townMap,
            alt: "A colourful town map with a zoo, hospital, school, hotel, museum, gallery, cinema and shop around crossing roads, and a red arrow at the bottom pointing up the street.",
            caption: "Town map · How can I get to the hospital?",
          },
          variant: "open",
          items: [
            { prompt: "Excuse me! How can I get to the hospital?", answerLabel: "Book model", answer: "Go straight on. Turn left. It is on the right." },
            { prompt: "How can I get to the museum?", answerLabel: "Suggested answer", answer: "Go straight on. Turn left. It is on the left, opposite the hotel." },
            { prompt: "How can I get to the cinema?", answerLabel: "Suggested answer", answer: "Go straight on. It is on the right, next to the shop." },
            { prompt: "How can I get to the school?", answerLabel: "Suggested answer", answer: "Go straight on. Turn right at the crossing. It is on the right." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Help your friend find the way",
          intro:
            "Your friend is lost. Read the two speech bubbles aloud, then help him find the way using the small map.",
          image: {
            src: helpMap,
            alt: "A small street map with a cinema, a hospital, a house and a park around a crossing, with a red arrow at the bottom pointing up the street.",
            caption: "Help! I am lost. How can I get to …?",
          },
          variant: "open",
          items: [
            { prompt: "Help! I am lost. How can I get to the cinema?", answerLabel: "Suggested answer", answer: "Go straight on. Cross the street. Turn left. It is on the left." },
            { prompt: "How can I get to the hospital?", answerLabel: "Suggested answer", answer: "Go straight on. Turn right. It is on the right." },
            { prompt: "How can I get to the park?", answerLabel: "Suggested answer", answer: "Go straight on. Turn left. Go past the house. It is on the right." },
          ],
        },
        {
          kind: "image",
          src: girlsTalking,
          alt: "Two girls talking on the street, one holding a map while the other gives directions.",
          caption: "Ola asks Shaza for directions to the museum",
        },
        {
          kind: "wordBankExercise",
          title: "Speaking · Before you read, fill in the polite words",
          intro:
            "Use please, Thank you, Could and Excuse me once each to complete the dialogue between Ola and Shaza.",
          bank: ["please", "Thank you", "Could", "Excuse me"],
          items: [
            { label: "1", prompt: "Ola: (1) … Where is the museum?", answer: "Excuse me" },
            { label: "2", prompt: "Ola: (2) … you tell me how to get there, (3) …?", answer: "Could you tell me how to get there, please?" },
            { label: "3", prompt: "Ola: (4) …", answer: "Thank you" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Sama's birthday invitation",
          intro: "Read Sama's letter to Ola and notice the direction phrases she uses.",
          paragraphs: [
            "Dear Ola, Next Tuesday I am having a party for my birthday at my house. Would you like to come? I am inviting family and friends. Mum is preparing the food. Dad will buy a big cake. It will be fun. My house is in the east of the city, next to the post office. When you get to our school, turn right. Don't turn left. Go straight on. Go past the park. It is the green house on the left. Hope you can come. Sama",
          ],
          keyWords: ["birthday", "inviting", "preparing", "east", "next to", "turn right", "go past", "green house"],
          tasks: [
            { label: "a1", prompt: "Sama is having a party because …", options: ["she passed her exams", "it is her birthday"], answer: "it is her birthday" },
            { label: "a2", prompt: "Her mum will …", options: ["prepare the food", "make a big cake"], answer: "prepare the food" },
            { label: "a3", prompt: "Sama lives …", options: ["behind the post office", "in the east of the city"], answer: "in the east of the city" },
            { label: "b1", prompt: "Sama is having the party at her school.", answer: "False ✗ — the party is at her house." },
            { label: "b2", prompt: "Her friends and family are coming on Tuesday.", answer: "True ✓" },
            { label: "b3", prompt: "The house is opposite the park.", answer: "False ✗ — go past the park; the green house is on the left." },
          ],
          taskVariant: "qa",
        },
        {
          kind: "glossary",
          title: "Key words · Directions and the party",
          items: [
            { term: "straight on", meaning: "continuing in the same direction without turning" },
            { term: "go past", meaning: "to pass by a place without stopping" },
            { term: "cross", meaning: "to go from one side of a road or street to the other" },
            { term: "east", meaning: "the direction where the sun rises; on the right side of a map" },
            { term: "inviting", meaning: "asking someone to come to a place or event" },
            { term: "opposite", meaning: "across from something, on the other side" },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: imperatives",
          intro: "The book's chart shows the short commands we use when we give directions.",
          head: ["Imperative", "Meaning", "Example"],
          rows: [
            { label: "Go straight on", cells: ["continue in the same direction", "Go straight on. Turn left."], tone: "teal" },
            { label: "Turn left / right", cells: ["change direction at a crossing", "Turn left at the school."], tone: "ochre" },
            { label: "Cross the street", cells: ["go to the other side of the road", "Cross the street carefully."], tone: "ink" },
            { label: "Go past the …", cells: ["pass a place and keep going", "Go past the park."], tone: "vermilion" },
            { label: "Be careful", cells: ["take care; be safe", "Be careful when you cross the road."], tone: "teal" },
          ],
          note: "Every imperative begins with the base verb. There is no subject before it.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Fill in with these verbs",
          intro: "Use Go, Be, Go past and Turn once each. The first letter of each verb is given for you.",
          variant: "fill",
          items: [
            { label: "a", prompt: "…… straight on.", answer: "Go straight on." },
            { label: "b", prompt: "…… left.", answer: "Turn left." },
            { label: "c", prompt: "…… careful when you cross the road.", answer: "Be careful when you cross the road." },
            { label: "d", prompt: "…… the supermarket.", answer: "Go past the supermarket." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the dialogue",
          intro: "Complete the dialogue between the man and the police officer with polite words and direction phrases.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Man: (1) …! How can I get to the hospital, (2) …?", answer: "Excuse me! How can I get to the hospital, please?" },
            { label: "2", prompt: "Police Officer: Turn left. Go (3) … on. When you get to the park, turn right. It's on the left.", answer: "straight" },
            { label: "3", prompt: "Man: (4) …", answer: "Thank you." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · How to get to the cinema",
          intro:
            "Look at the picture and write about how to get to the cinema. Start at the red arrow and describe each step in order.",
          image: {
            src: cinemaMap,
            alt: "A colourful street map: starting from the red arrow on the left, a road passes a school and a hotel, a curving road leads up past a hospital to a cinema at the top right, with a shop at the top left.",
            caption: "Start at the red arrow · How can I get to the cinema?",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "Write the first direction from the red arrow.", answerLabel: "Model step", answer: "Go straight on past the school." },
            { label: "2", prompt: "Write the direction at the middle road.", answerLabel: "Model step", answer: "Turn left up the curving road." },
            { label: "3", prompt: "Write where the cinema is at the end.", answerLabel: "Model step", answer: "Go straight on past the hospital. The cinema is on the right." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Directions to a place in your town",
          intro: "Write directions from your school to a place you like. Begin at a known place, give each step in order, and finish by saying where the place is.",
          bank: ["Start at …", "Go straight on", "Turn left / right", "Go past …", "It is on the left / right", "next to / opposite …"],
          models: [
            {
              title: "Model Answer 1 · From school to the museum",
              content: [
                "My school is in the centre of the town, next to a small park. The museum is not far from school, and many children visit it on Saturday. To get to the museum, go straight on past the park. Cross the street carefully at the crossing, then turn right. Go past the bakery and the post office. The museum is on the left, opposite the cinema. It is a big building with old pictures and objects inside. I go there with my family to learn about the past. Please be careful when you cross the road, because the street is busy in the morning.",
              ],
            },
            {
              title: "Model Answer 2 · To my friend's birthday party",
              content: [
                "Sama lives in the east of the city, in a green house next to the post office. Her birthday party is on Tuesday, and she is inviting family and friends to her house. To get there from our school, turn right at the corner. Do not turn left. Go straight on, then go past the park. Her house is on the left, after the park. Mum is preparing the food for the party, and Dad will buy a big cake. I am taking a present for Sama. I hope the weather is sunny on Tuesday, so we can play in the garden after lunch and have a wonderful time together.",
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
          src: workbookArrows,
          alt: "Five black arrow signs: an arrow with horizontal lines, a right-turn arrow, an upward arrow, a left-turn arrow and a long rightward arrow below.",
          caption: "Five direction arrows · match each arrow to its phrase",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match the arrows to the phrases",
          intro: "Look at the arrows from top to bottom, left to right, and match each arrow picture to its direction phrase. Every phrase is used once.",
          rightPool: ["turn right", "turn left", "cross", "go straight on", "go past"],
          pairs: [
            { left: "Picture 1 · the arrow with lines through it", answer: "cross" },
            { left: "Picture 2 · the arrow that bends to the right", answer: "turn right" },
            { left: "Picture 3 · the arrow that points up", answer: "go straight on" },
            { left: "Picture 4 · the arrow that bends back to the left", answer: "turn left" },
            { left: "Picture 5 · the long arrow that points to the right", answer: "go past" },
          ],
        },
        {
          kind: "image",
          src: workbookMap,
          alt: "A black-and-white street map: a school and a museum building at the top left, a park at the top right, a library and a bakery at the bottom left, and a cinema at the bottom right, divided by crossing roads.",
          caption: "Street map · read the map, then match the questions",
        },
        {
          kind: "matchingExercise",
          title: "Speaking · Read and match the questions",
          intro: "Match each question to the directions that answer it, using the map above. Every answer is used once.",
          rightPool: [
            "Of course. Go straight on. Cross the street. Go past the park. It's on the right.",
            "Go straight on. Turn left. It is on the right, next to the museum.",
            "Go straight on. Turn right. It is on the left, opposite the cinema.",
          ],
          pairs: [
            { left: "1. Excuse me! How can I get to school?", answer: "Go straight on. Turn left. It is on the right, next to the museum." },
            { left: "2. Good morning. Where is the park?", answer: "Of course. Go straight on. Cross the street. Go past the park. It's on the right." },
            { left: "3. Excuse me! Could you tell me how to get to the bank, please?", answer: "Go straight on. Turn right. It is on the left, opposite the cinema." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Practise, ask and answer",
          intro: "Now practise with a partner. Ask about the cinema and the bakery on the map, and answer with full directions.",
          variant: "open",
          items: [
            { prompt: "Ask your partner how to get to the cinema.", answerLabel: "Model question", answer: "Excuse me! How can I get to the cinema, please?" },
            { prompt: "Answer your partner.", answerLabel: "Model answer", answer: "Go straight on. Turn right. It is on the left." },
            { prompt: "Ask your partner where the bakery is.", answerLabel: "Model question", answer: "Where is the bakery? — It is next to the library." },
          ],
        },
        {
          kind: "image",
          src: lostMan,
          alt: "A worried man scratching his head between two signposts with arrows pointing left, right and down-left.",
          caption: "A lost traveller · put his dialogue in the correct order",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Reorder the dialogue",
          intro: "Put the six lines of the dialogue in the correct order. Write the number of each line.",
          variant: "fill",
          items: [
            { label: "1", prompt: "“Yes, it is on Al Hamra Street.”", answer: "2" },
            { label: "2", prompt: "“Thank you.”", answer: "6" },
            { label: "3", prompt: "“Good morning. Is there a bank near here?”", answer: "1" },
            { label: "4", prompt: "“How can I get there, please?”", answer: "3" },
            { label: "5", prompt: "“Go straight on. Cross Top Street and turn right.”", answer: "4" },
            { label: "6", prompt: "“It's on the left.”", answer: "5" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Mark the new restaurant",
          intro:
            "Look at the street map. Listen to the new platform script (your teacher can read it aloud) and mark the blank building where the new restaurant is. Script: “The new restaurant is in the blank building between Red Street and the police station, on the south side of Main Street.”",
          image: {
            src: workbookStreetMap,
            alt: "A black-and-white street map: Main Street runs across the middle, Red Street and West Street cross it, and the buildings are a library, a school, a cinema, a post office, a police station and a park, with some blank buildings.",
            caption: "Street map · Where is the new restaurant?",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Where is the new restaurant?", answer: "In the blank building between Red Street and the police station." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write the names of the buildings",
          intro: "Read each set of directions and write the name of the building you reach. The buildings are the blank ones on the map above.",
          variant: "fill",
          items: [
            { label: "1", prompt: "To get to the museum, go straight on. Turn left then turn right. It is on the right behind the library.", answer: "museum" },
            { label: "2", prompt: "To get to the hospital, go straight on. Turn left. Cross Red Street. It is on the right, opposite the post office.", answer: "hospital" },
            { label: "3", prompt: "To get to the fire station, go straight on. Turn left. It's on the left, next to the police station.", answer: "fire station" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Reorder the sentences",
          intro: "Put each group of words in the correct order to make a sentence.",
          variant: "fill",
          items: [
            { label: "1", prompt: "me! / Excuse / the bank / can / get / I / How / to?", answer: "Excuse me! How can I get to the bank?" },
            { label: "2", prompt: "straight / Go / on.", answer: "Go straight on." },
            { label: "3", prompt: "Maanlo / Street / past / Go", answer: "Go past Maanlo Street." },
            { label: "4", prompt: "right / Turn.", answer: "Turn right." },
            { label: "5", prompt: "on / left / the / It's.", answer: "It's on the left." },
            { label: "6", prompt: "you / Thank.", answer: "Thank you." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Directions to your house",
          intro: "Write three directions to get to your house from your school, then draw a simple map from your school to your house in your notebook. Read the model answers to check your steps.",
          bank: ["Start at my school", "Go straight on", "Turn left / right", "Go past …", "My house is …"],
          models: [
            {
              title: "Model Answer 1 · From school to my house",
              content: [
                "My school is near the centre of the town, and my house is not far away. To get to my house, start at the school gate and go straight on. Go past the bakery on the left. At the crossing, turn right. Then go straight on past the park. My house is the blue house on the right, next to the library. It is opposite a small shop. I walk home every day with my brother. The way is easy, but we are careful when we cross the busy street near the market. My house has a garden, and I am happy to live near my school.",
              ],
            },
            {
              title: "Model Answer 2 · A visitor's way to my house",
              content: [
                "If you come to my school, you can walk to my house easily. First, go straight on along Main Street. Go past the post office on your right and the museum on your left. Then turn left at the traffic lights and cross Red Street carefully. Go straight on for two minutes. My house is on the left, behind the park. It is a white house with a green door, opposite the police station. My family and I like living here because the street is quiet and the neighbours are friendly. Please come on Tuesday evening, and we can drink juice in the garden together after school.",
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
        { en: "directions", ar: "اتجاهات / إرشادات طريق" },
        { en: "turn left", ar: "انعطف يساراً" },
        { en: "turn right", ar: "انعطف يميناً" },
        { en: "go straight on", ar: "سر إلى الأمام مباشرة" },
        { en: "go past", ar: "مرّ بـ / تجاوز" },
        { en: "cross", ar: "يعبر" },
        { en: "street", ar: "شارع" },
        { en: "lost", ar: "ضائع / تائه" },
        { en: "place", ar: "مكان" },
        { en: "please", ar: "من فضلك" },
        { en: "excuse me", ar: "عذراً / لو سمحت" },
        { en: "hospital", ar: "مستشفى" },
        { en: "museum", ar: "متحف" },
        { en: "cinema", ar: "سينما" },
        { en: "park", ar: "حديقة" },
        { en: "post office", ar: "مكتب البريد" },
        { en: "police station", ar: "مركز الشرطة" },
        { en: "school", ar: "مدرسة" },
        { en: "shop", ar: "محل / دكان" },
        { en: "careful", ar: "حذر / منتبه" },
        { en: "party", ar: "حفلة" },
        { en: "prepare", ar: "يُعدّ / يحضّر" },
        { en: "house", ar: "منزل" },
        { en: "east", ar: "الشرق" },
        { en: "opposite", ar: "مقابل" },
        { en: "next to", ar: "بجانب" },
        { en: "behind", ar: "خلف" },
        { en: "between", ar: "بين" },
        { en: "left", ar: "يسار" },
        { en: "right", ar: "يمين" },
      ],
      grammar: [
        {
          title: "Imperatives for giving directions",
          explanation:
            "An imperative is a command or instruction, and it is the natural form for directions: Go straight on. Turn left. Cross the street. The subject you is understood but never written at the front, and the verb always appears in its base form with no -s and no to before it. We use imperatives in a step-by-step chain to guide a traveller from a starting point to a destination, usually after a polite opening such as Excuse me or Could you tell me how to get there, please? Add a place phrase to make the instruction exact: Go past the park, Turn right at the school, Be careful when you cross the road. To say what not to do, put Don't before the base verb: Don't turn left.",
          examples: [
            { en: "Go straight on. Turn left. It is on the right.", ar: "سر إلى الأمام مباشرة. انعطف يساراً. إنه على اليمين." },
            { en: "Don't turn left. Go past the park.", ar: "لا تنعطف يساراً. مرّ بالحديقة." },
            { en: "Be careful when you cross the street.", ar: "كن حذراً عندما تعبر الشارع." },
          ],
        },
        {
          title: "Asking the way politely: How can I get to …? and Could you tell me …?",
          explanation:
            "To ask for directions, begin with a polite opener when you speak to a stranger: Excuse me! Then use How can I get to + a place + ? — How can I get to the hospital? Adding please makes the question softer: How can I get to the bank, please? A second polite pattern uses Could you tell me how to get there, please? Notice that get stays in its base form after can and could, and the place follows the word to: get to the museum, get to school (for school, home and similar words we often drop to). Answer with imperatives and finish the route with a place phrase: It is on the left, next to the museum. Close politely with Thank you.",
          examples: [
            { en: "Excuse me! How can I get to the hospital, please?", ar: "عذراً! كيف أصل إلى المستشفى، من فضلك؟" },
            { en: "Could you tell me how to get there, please?", ar: "هل يمكنك أن تخبرني كيف أصل إلى هناك، من فضلك؟" },
            { en: "Go straight on. Turn right. It is on the left, opposite the cinema.", ar: "سر إلى الأمام مباشرة. انعطف يميناً. إنه على اليسار، مقابل السينما." },
          ],
        },
        {
          title: "Describing where a place is: on the left/right, next to, opposite, past",
          explanation:
            "The last step of every set of directions says exactly where the place is. Use on the left and on the right for the side of the street, after be: the museum is on the right. Use next to for a place immediately beside another, opposite for a place across the street, between A and B for a place with one building on each side, and behind for a place at the back of another. Go past + a place tells the traveller to pass that place and continue: Go past the park, then turn left. With compass words, use in the east/west/north/south of, as in Sama's house is in the east of the city. These phrases all come after the verb be or after an imperative verb.",
          examples: [
            { en: "The green house is on the left, next to the post office.", ar: "المنزل الأخضر على اليسار، بجانب مكتب البريد." },
            { en: "The school is on the right, next to the museum.", ar: "المدرسة على اليمين، بجانب المتحف." },
            { en: "Go past the park. It is the green house on the left.", ar: "مرّ بالحديقة. إنه المنزل الأخضر على اليسار." },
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
          title: "Lesson Test · Unit 9 · Giving Directions",
          intro: "Ten questions on direction phrases, polite questions, Sama's letter, imperatives and place phrases.",
          questions: [
            { prompt: "Which phrase means “continue in the same direction”?", options: ["Go straight on", "Turn left", "Go past"], answer: "Go straight on", explanation: "Go straight on tells the traveller not to turn." },
            { prompt: "Choose the correct imperative.", options: ["Turns right at the school.", "Turn right at the school.", "Turning right at the school."], answer: "Turn right at the school.", explanation: "An imperative uses the base verb: Turn." },
            { prompt: "Why is Sama having a party?", options: ["She passed her exams", "It is her birthday", "She moved house"], answer: "It is her birthday", explanation: "Sama writes: I am having a party for my birthday." },
            { prompt: "Where is Sama's house?", options: ["Opposite the park", "In the east of the city", "Behind the school"], answer: "In the east of the city", explanation: "Her house is in the east of the city, next to the post office." },
            { prompt: "Complete politely: “…… me! How can I get to the hospital?”", options: ["Excuse", "Cross", "Turn"], answer: "Excuse", explanation: "Excuse me is the polite opener before asking the way." },
            { prompt: "Who is preparing the food for Sama's party?", options: ["Her dad", "Her mum", "Ola"], answer: "Her mum", explanation: "Sama writes that Mum is preparing the food." },
            { prompt: "Choose the negative imperative.", options: ["Don't turn left.", "No turn left.", "Not turning left."], answer: "Don't turn left.", explanation: "Use Don't + the base verb for negative instructions." },
            { prompt: "“Go past the park” means …", options: ["stop in the park", "pass the park and keep going", "turn into the park"], answer: "pass the park and keep going", explanation: "Go past tells you to pass a place without stopping." },
            { prompt: "The school in the workbook map is …", options: ["next to the museum", "opposite the cinema", "behind the park"], answer: "next to the museum", explanation: "The directions say: It is on the right, next to the museum." },
            { prompt: "Choose the correct sentence.", options: ["Could you tell me how get there, please?", "Could you tell me how to get there, please?", "Could you tells me how to get there, please?"], answer: "Could you tell me how to get there, please?", explanation: "After could, use the base verb tell, then how to get there." },
          ],
        },
      ],
    },
  ],
};
