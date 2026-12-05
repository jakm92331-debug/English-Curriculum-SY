import type { Lesson } from "./curriculum";
import townPlaces from "../assets/g4/g4-l8-p1-town-places.jpg";
import townMap from "../assets/g4/g4-l8-p3-town-map.jpg";
import workbookPlacePictures from "../assets/g4/g4-l8-wb-place-pictures.jpg";
import workbookTownMap from "../assets/g4/g4-l8-wb-town-map.jpg";

/* =========================================================================
   GRADE 4 · LESSON 8 — UNIT 8 · PLACES IN MY TOWN
   Pupil's Book pp. 27–29 · Workbook pp. 28–30
   Built from the supplied pages: printed listening scripts and answer keys are
   included, and only cropped picture/map artwork is used in the lesson.
   ========================================================================= */

export const GRADE_4_LESSON_8: Lesson = {
  id: "g4-l8",
  number: 8,
  title: "Unit 8 · Places in My Town",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Places in My Town",
          subtitle: "Pupil's Book · Unit 8 opening",
          quotes: [
            { text: "A town is a map of places and the people who meet there.", author: "Platform motto" },
            { text: "Every street can lead to something new.", author: "Platform motto" },
            { text: "A friendly town makes room for everyone.", author: "Platform motto" },
          ],
          sideNotes: [
            "Speaking: say where you go and why you go there.",
            "Listening: recognize useful places in a town.",
            "Reading: follow Jenny around her town in the south of Britain.",
            "Vocabulary: public buildings, town services and compass directions.",
            "Grammar: place prepositions and the purpose pattern go to … to … .",
            "Writing: describe a favorite building and its location.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and tick the place",
          intro:
            "Look at the eight numbered place pictures. Listen to the new platform script (your teacher can read it aloud) and tick the place you hear in each pair. Script: “Number one: I need to cash a check at the bank. Number two: We are visiting someone in the hospital. Number three: Let's buy food at the supermarket. Number four: I want to buy bread at the bakery.”",
          image: {
            src: townPlaces,
            alt: "Eight colorful town-place picture cards: a bank, fire station, hospital, post office, supermarket, library, bakery and a blue public building.",
            caption: "Places in town · use the signs and the listening script",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Tick the first place: bank or fire station?", answer: "Bank" },
            { label: "2", prompt: "Tick the second place: hospital or post office?", answer: "Hospital" },
            { label: "3", prompt: "Tick the third place: supermarket or library?", answer: "Supermarket" },
            { label: "4", prompt: "Tick the fourth place: bakery or the blue public building?", answer: "Bakery" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen, point and repeat",
          intro:
            "Point to each place in the picture and repeat its name. Script: “Fire station. Bank. Supermarket. Bakery. Hospital. Library. Post office. Police station.”",
          variant: "open",
          items: [
            { label: "1", prompt: "Say the name of a place where firefighters work.", answer: "Fire station" },
            { label: "2", prompt: "Say the name of a place where people cash a check.", answer: "Bank" },
            { label: "3", prompt: "Say the name of a place where people buy food.", answer: "Supermarket" },
            { label: "4", prompt: "Say the name of a place where people buy bread.", answer: "Bakery" },
            { label: "5", prompt: "Say the name of a place where doctors care for patients.", answer: "Hospital" },
            { label: "6", prompt: "Say the name of a place where people borrow books.", answer: "Library" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Say why you go there",
          intro: "Ask and answer with a partner. Use the purpose phrase to give a reason for going to a place.",
          variant: "open",
          items: [
            { prompt: "Why do you go to school?", answerLabel: "Book model", answer: "I go to school to learn new things." },
            { prompt: "Why do you go to the bakery?", answerLabel: "Suggested answer", answer: "I go to the bakery to buy bread." },
            { prompt: "Why do you go to the library?", answerLabel: "Suggested answer", answer: "I go to the library to borrow books." },
            { prompt: "Why do you go to the museum?", answerLabel: "Suggested answer", answer: "I go to the museum to see old things." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Guess and practise",
          intro: "Read the short dialogue aloud with a partner. Change the final place or reason and act it out again.",
          variant: "open",
          items: [
            { label: "1", prompt: "Guess! Where am I?", answer: "You are at the museum." },
            { label: "2", prompt: "Why are you there?", answer: "I am here to see old things." },
            { label: "3", prompt: "Are you in the museum?", answer: "Yes, I am." },
            { label: "4", prompt: "Make a new riddle about a town place.", answer: "Example: I am at the bakery to buy bread. Where am I?" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Before you read",
          intro: "Think about places in your own town before reading Jenny's description.",
          variant: "open",
          items: [
            { label: "a", prompt: "Where do you go in your town?", answer: "Personal answer: I go to the park and the library." },
            { label: "b", prompt: "Why do you go there?", answer: "Personal answer: I go to the park to walk and to the library to read." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Jenny's town",
          intro: "Read Jenny's description and notice the compass words and town prepositions.",
          paragraphs: [
            "I live in a small town in the south of Britain. I go to a school next to my house. There are many places to go in the town. In the north, there is a museum where you can find old things. Between the museum and the post office there is a cinema where you can see new films. We usually go to the market in the east to buy food and presents. The town has a beautiful park where people can walk and relax. There is a library behind the park. I usually borrow a book and sit in the park to read. I like living here because it is very calm and the people are friendly.",
          ],
          keyWords: ["north", "south", "east", "between", "behind", "borrow", "friendly"],
          tasks: [
            { label: "1", prompt: "Jenny lives in a big city.", answer: "False ✗ — she lives in a small town." },
            { label: "2", prompt: "The museum is in the north of the town.", answer: "True ✓" },
            { label: "3", prompt: "The park is behind the library.", answer: "False ✗ — the library is behind the park." },
            { label: "4", prompt: "The people of the town are kind and friendly.", answer: "True ✓" },
            { label: "5", prompt: "To buy presents, people go to the …", options: ["museum", "park", "market"], answer: "market" },
            { label: "6", prompt: "The cinema is …", options: ["behind the park", "next to Jenny's house", "between the museum and the post office"], answer: "between the museum and the post office" },
          ],
          taskVariant: "tf",
        },
        {
          kind: "glossary",
          title: "Key words · Places and reasons",
          items: [
            { term: "museum", meaning: "a place where people see objects from the past" },
            { term: "post office", meaning: "a place that sends letters and parcels" },
            { term: "market", meaning: "a place where people buy and sell food and other things" },
            { term: "borrow", meaning: "to take something for a time and return it later" },
            { term: "calm", meaning: "quiet and peaceful" },
            { term: "friendly", meaning: "kind and pleasant to other people" },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: place prepositions",
          intro: "Use these phrases to describe exactly where one building is in relation to another.",
          head: ["Phrase", "Meaning", "Example"],
          rows: [
            { label: "in front of", cells: ["before something, toward the front", "The bakery is in front of the school."], tone: "ochre" },
            { label: "between", cells: ["in the space separating two things", "The cinema is between the museum and the post office."], tone: "teal" },
            { label: "behind", cells: ["at the back of something", "The library is behind the park."], tone: "ink" },
            { label: "opposite", cells: ["across from something", "The fire station is opposite the bank."], tone: "vermilion" },
            { label: "next to", cells: ["beside something", "The school is next to Jenny's house."], tone: "teal" },
          ],
          note: "Between is followed by two things: between A and B. Next to names a neighbor; opposite means across from it.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Describe the town map",
          intro:
            "Look at the cropped map and complete each sentence with in front of, between, behind, opposite or next to. Each sentence follows the positions shown in the map.",
          image: {
            src: townMap,
            alt: "A colorful town map arranged around four crossing roads. It shows a cinema, bakery, school, post office, hospital, police station, fire station, bank, park, restaurant and museum.",
            caption: "Town map · use the road and building positions as clues",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "The restaurant is … the park and the museum.", answer: "between" },
            { label: "2", prompt: "The school is … the cinema.", answer: "in front of" },
            { label: "3", prompt: "The police station is … the hospital.", answer: "behind" },
            { label: "4", prompt: "The museum is … the hospital.", answer: "opposite" },
            { label: "5", prompt: "The bank is … the fire station.", answer: "next to" },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Compass directions",
          intro: "A compass helps you say where a place is in a town. On a map, north is usually at the top.",
          columns: [
            {
              heading: "North and south",
              formula: "in the north / south of a town",
              lines: ["Use in the north of to describe the upper area of a map; use in the south of for the lower area."],
              examples: [
                { en: "The museum is in the north of the town.", ar: "المتحف في شمال البلدة." },
                { en: "The park is in the south of the town.", ar: "الحديقة في جنوب البلدة." },
              ],
            },
            {
              heading: "East and west",
              formula: "in the east / west of a town",
              lines: ["On a map with north at the top, east is on the right and west is on the left."],
              examples: [
                { en: "The market is in the east.", ar: "السوق في الشرق." },
                { en: "The school is in the west.", ar: "المدرسة في الغرب." },
              ],
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Complete a place sentence",
          intro: "Finish each sentence with a place or direction that is true for Jenny's town.",
          variant: "fill",
          items: [
            { label: "1", prompt: "The museum is in the … of the town.", answer: "north" },
            { label: "2", prompt: "The market is in the … .", answer: "east" },
            { label: "3", prompt: "The library is … the park.", answer: "behind" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Describe places in a town",
          intro: "Write a short paragraph about your town. Name your favorite building, say where it is, and explain why you go there.",
          bank: ["I live in …", "My favorite place is …", "It is next to …", "I go there to …", "In the north / south …"],
          models: [
            {
              title: "Model Answer 1 · My town library",
              content: [
                "I live in a small town with my family. There are many useful places near our home. My favorite building is the library because I love reading stories and learning new things. The library is next to the park, in the north of the town. I go there after school to borrow books. Sometimes I sit in the park and read before I walk home. There is a bakery opposite the school, and the market is in the east. The people in my town are friendly, so I often meet my neighbors when I go shopping. I like my town because it is calm and easy to walk around.",
              ],
            },
            {
              title: "Model Answer 2 · The town museum",
              content: [
                "I live in a busy town near the sea. My favorite place is the museum because I like seeing old things and learning about the past. It is in the north of the town, between the post office and the cinema. I go to the museum with my cousin on Saturday. After that, we sometimes watch a film or eat lunch at a restaurant. The park is behind the museum, and the market is in the east. My mother goes to the supermarket to buy food, while my father visits the bank. I like living here because there is always somewhere interesting to go, and everyone can find a place they enjoy.",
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
          src: workbookPlacePictures,
          alt: "Eleven black-and-white town-building sketches in four rows: restaurant, hospital, museum, school, police station, bank, bakery, library, fire station, post office and supermarket.",
          caption: "Read the gallery from left to right, then down",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Identify the town buildings",
          intro: "Match each picture number to its building. Number the gallery from left to right, then down; every building is used once.",
          rightPool: ["restaurant", "hospital", "museum", "school", "police station", "bank", "bakery", "library", "fire station", "post office", "supermarket"],
          pairs: [
            { left: "Picture 1", answer: "restaurant" },
            { left: "Picture 2", answer: "hospital" },
            { left: "Picture 3", answer: "museum" },
            { left: "Picture 4", answer: "school" },
            { left: "Picture 5", answer: "police station" },
            { left: "Picture 6", answer: "bank" },
            { left: "Picture 7", answer: "bakery" },
            { left: "Picture 8", answer: "library" },
            { left: "Picture 9", answer: "fire station" },
            { left: "Picture 10", answer: "post office" },
            { left: "Picture 11", answer: "supermarket" },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match a place and its purpose",
          intro: "Use every purpose once. Match each place to the reason people go there.",
          rightPool: ["to cash a check", "to have lunch", "to see films", "to buy some bread", "to see old things"],
          pairs: [
            { left: "We go to the bank …", answer: "to cash a check" },
            { left: "We go to the restaurant …", answer: "to have lunch" },
            { left: "We go to the cinema …", answer: "to see films" },
            { left: "We go to the bakery …", answer: "to buy some bread" },
            { left: "We visit the museum …", answer: "to see old things" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the purpose phrase",
          intro: "Use go to + a place + to + a base verb. More than one answer may be possible for the final prompt.",
          variant: "fill",
          items: [
            { label: "1", prompt: "We go to the library to … .", answer: "borrow books / read" },
            { label: "2", prompt: "We go to the museum to … .", answer: "see old things" },
            { label: "3", prompt: "We go to the bakery to … .", answer: "buy some bread" },
            { label: "4", prompt: "We go to the cinema to … .", answer: "see films" },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Vocabulary · Compass directions",
          intro: "Complete the four spaces on a compass. When north is at the top, south is at the bottom.",
          head: ["Direction", "Position on the map", "Example"],
          rows: [
            { label: "North", cells: ["top", "The museum is in the north."], tone: "teal" },
            { label: "South", cells: ["bottom", "The park is in the south."], tone: "ochre" },
            { label: "East", cells: ["right", "The market is in the east."], tone: "vermilion" },
            { label: "West", cells: ["left", "The school is in the west."], tone: "ink" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Jenny's town: check your understanding",
          intro: "Read the passage, then choose the correct answer and mark each statement true or false.",
          paragraphs: [
            "Jenny lives in a small town by the sea, in the south of Britain. Her school is next to her house. The town is usually very crowded in the evening, but she likes walking around the city every morning and seeing its old buildings. Her favorite building is the museum in the north; she goes there to see old things from the past. The cinema is between the museum and the post office. The market is in the east, where people buy food and presents. There is a park where people walk and relax, and the library is behind the park. Jenny goes to the library to read about the history of the city. She likes her calm town and its friendly people.",
          ],
          tasks: [
            { label: "1", prompt: "Jenny is from …", options: ["Syria", "Britain", "Lebanon"], answer: "Britain" },
            { label: "2", prompt: "In the morning, Jenny …", options: ["walks around the city", "goes swimming", "cleans the house"], answer: "walks around the city" },
            { label: "3", prompt: "She goes to the museum to …", options: ["read books", "see old things from the past", "take the bus"], answer: "see old things from the past" },
            { label: "4", prompt: "Jenny lives by the sea.", answer: "True ✓" },
            { label: "5", prompt: "The park is usually crowded in the afternoon.", answer: "False ✗ — the text says the town is usually crowded in the evening." },
            { label: "6", prompt: "She goes to the library to read about the town's history.", answer: "True ✓" },
          ],
          taskVariant: "qa",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Write the place number",
          intro:
            "Look at the road map and write the number you hear beside the matching place. Script: “Number one: post office. Number two: hospital. Number three: library. Number four: cinema.”",
          image: {
            src: workbookTownMap,
            alt: "A black-and-white town map with roads and drawings of a supermarket, school, park, museum, restaurant, bakery, bank, library and fire station.",
            caption: "Town map · number four named places as you listen",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Post office", answer: "Number 1" },
            { label: "2", prompt: "Hospital", answer: "Number 2" },
            { label: "3", prompt: "Library", answer: "Number 3" },
            { label: "4", prompt: "Cinema", answer: "Number 4" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask about a place on the map",
          intro: "Ask and answer according to the map. Then replace the fire station and bank with two other places.",
          image: {
            src: workbookTownMap,
            alt: "The same town map showing the fire station across the road from the bank, with other public buildings nearby.",
            caption: "Use opposite, next to, in front of, behind or between",
          },
          variant: "open",
          items: [
            { prompt: "Where's the fire station?", answerLabel: "Book model", answer: "It's opposite the bank." },
            { prompt: "Ask your partner where another place is.", answerLabel: "Model question", answer: "Where's the bank? — It's opposite the fire station." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Draw and describe your town",
          intro: "Draw a small map of your town, then write five or more sentences. Name your favorite building, describe where it is, and explain why you go there.",
          bank: ["I live in …", "My favorite building is …", "It is opposite / next to …", "I go there to …", "In the north / south …"],
          models: [
            {
              title: "Model Answer 1 · A library near my home",
              content: [
                "I live in a small town with my family. There is a school next to our house, and the park is behind the library. My favorite building is the library because I like reading and borrowing adventure books. It is in the north of the town, opposite a small bakery. I go there after school to read or choose a book to take home. The market is in the east, and my mother goes there to buy fruit. At the weekend, my brother and I walk in the park. Our town is not very big, but it has the places we need. The people are friendly, and I feel safe here.",
              ],
            },
            {
              title: "Model Answer 2 · A lively town center",
              content: [
                "I live in a lively town near the sea. My favorite place is the museum because it has old pictures and objects from the past. It is between the cinema and the post office, in the north of the town. I go there with my father to learn about local history. There is a restaurant next to the park, and we sometimes have lunch there. The supermarket is in the east, so we go there to buy food. My school is in the south, near our home. I like my town because I can walk to many places, meet my friends and find something interesting to do every day.",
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
        { en: "town", ar: "بلدة" },
        { en: "city", ar: "مدينة" },
        { en: "school", ar: "مدرسة" },
        { en: "bank", ar: "مصرف / بنك" },
        { en: "fire station", ar: "مركز الإطفاء" },
        { en: "hospital", ar: "مستشفى" },
        { en: "post office", ar: "مكتب البريد" },
        { en: "supermarket", ar: "سوبرماركت" },
        { en: "library", ar: "مكتبة" },
        { en: "bakery", ar: "مخبز" },
        { en: "police station", ar: "مركز الشرطة" },
        { en: "museum", ar: "متحف" },
        { en: "cinema", ar: "سينما" },
        { en: "park", ar: "حديقة" },
        { en: "restaurant", ar: "مطعم" },
        { en: "market", ar: "سوق" },
        { en: "north", ar: "الشمال" },
        { en: "south", ar: "الجنوب" },
        { en: "east", ar: "الشرق" },
        { en: "west", ar: "الغرب" },
        { en: "in front of", ar: "أمام" },
        { en: "between", ar: "بين" },
        { en: "behind", ar: "خلف" },
        { en: "opposite", ar: "مقابل" },
        { en: "next to", ar: "بجانب" },
        { en: "borrow", ar: "يستعير" },
        { en: "cash a check", ar: "يصرف شيكاً" },
        { en: "old things", ar: "أشياء قديمة" },
        { en: "calm", ar: "هادئ" },
        { en: "friendly", ar: "ودود" },
      ],
      grammar: [
        {
          title: "Place prepositions: in front of, between, behind, opposite, next to",
          explanation:
            "These prepositions describe where one place is compared with another. In front of means before something, toward its front; behind means at its back. Between is used for something in the space separating two places, and it normally names both sides: between the museum and the post office. Opposite means across from a place, often on the other side of a road. Next to means beside or very near. The preposition phrase usually follows the verb be: The library is behind the park. Use the whole phrase as one unit; do not leave out of in in front of or to in next to.",
          examples: [
            { en: "The cinema is between the museum and the post office.", ar: "السينما بين المتحف ومكتب البريد." },
            { en: "The fire station is opposite the bank.", ar: "مركز الإطفاء مقابل المصرف." },
            { en: "The library is behind the park.", ar: "المكتبة خلف الحديقة." },
          ],
        },
        {
          title: "Go to a place to do something",
          explanation:
            "Use go to + a place when you say where someone travels: We go to the library. Add to + the base form of a verb to explain the purpose: We go to the library to borrow books. The second to does not name another place; it means in order to. The verb after it stays in its base form: to see, to buy, to learn, not to sees or to buying. With he, she or one name, the present-simple form of go changes to goes: She goes to the museum to see old things. You can add an object after the action: to buy bread, to cash a check.",
          examples: [
            { en: "I go to school to learn new things.", ar: "أذهب إلى المدرسة لأتعلم أشياء جديدة." },
            { en: "We go to the bakery to buy bread.", ar: "نذهب إلى المخبز لنشتري الخبز." },
            { en: "She goes to the museum to see old things.", ar: "تذهب إلى المتحف لترى أشياء قديمة." },
          ],
        },
        {
          title: "Compass directions with in the … of",
          explanation:
            "Use in the north, in the south, in the east and in the west to locate a place inside a town or region. Add of + the place when you name the area: in the north of the town, in the east of Britain. On a map with north at the top, south is at the bottom, east is on the right, and west is on the left. The compass word normally comes after be or at the end of a clause. Do not use on for these town directions; say in the north of the town.",
          examples: [
            { en: "The museum is in the north of the town.", ar: "المتحف في شمال البلدة." },
            { en: "The market is in the east.", ar: "السوق في الشرق." },
            { en: "Jenny lives in the south of Britain.", ar: "تعيش جيني في جنوب بريطانيا." },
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
          title: "Lesson Test · Unit 8 · Places in My Town",
          intro: "Ten questions on buildings, directions, the reading, purpose phrases and the expanded Grammar section.",
          questions: [
            { prompt: "Where do you go to see old things?", options: ["Museum", "Bakery", "Bank"], answer: "Museum", explanation: "A museum displays objects and information from the past." },
            { prompt: "Where do you go to buy bread?", options: ["Bakery", "Library", "Post office"], answer: "Bakery", explanation: "A bakery sells bread." },
            { prompt: "Choose the correct sentence.", options: ["The library is behind the park.", "The library behind is the park.", "The library is between the park."], answer: "The library is behind the park.", explanation: "Use be + the place preposition phrase." },
            { prompt: "The cinema is … the museum and the post office.", options: ["between", "opposite", "behind"], answer: "between", explanation: "Between names the two places on either side." },
            { prompt: "Where is the market in Jenny's town?", options: ["In the east", "In the north", "In the west"], answer: "In the east", explanation: "Jenny says the market is in the east." },
            { prompt: "Why does Jenny go to the museum?", options: ["To see old things", "To buy bread", "To borrow a book"], answer: "To see old things", explanation: "The museum is where visitors find old things." },
            { prompt: "Complete: We go to the library … borrow books.", options: ["to", "for", "by"], answer: "to", explanation: "Use to + a base verb to state a purpose." },
            { prompt: "Which direction is on the right of a map when north is at the top?", options: ["East", "West", "South"], answer: "East", explanation: "East is on the right when north is at the top." },
            { prompt: "The fire station is … the bank in the workbook map.", options: ["opposite", "between", "behind"], answer: "opposite", explanation: "The map dialogue says it is opposite the bank." },
            { prompt: "Choose the correct sentence.", options: ["She goes to the museum to see old things.", "She go to the museum to sees old things.", "She goes to the museum for see old things."], answer: "She goes to the museum to see old things.", explanation: "Use goes with she and to + the base verb see." },
          ],
        },
      ],
    },
  ],
};
