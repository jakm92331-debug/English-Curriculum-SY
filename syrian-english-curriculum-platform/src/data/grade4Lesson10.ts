import type { Lesson } from "./curriculum";
import computerParts from "../assets/g4/g4-l10-p1-computer.jpg";
import kidsDoing from "../assets/g4/g4-l10-p1-kids.jpg";
import describeScenes from "../assets/g4/g4-l10-p2-describe.jpg";
import pronunciationPics from "../assets/g4/g4-l10-p3-pronunciation.jpg";
import revisionLeft from "../assets/g4/g4-l10-revision-left.jpg";
import revisionRight from "../assets/g4/g4-l10-revision-right.jpg";
import revisionMap10 from "../assets/g4/g4-l10-p37-map.jpg";
import singGirls from "../assets/g4/g4-l10-sing-girls.jpg";
import workbookDevices from "../assets/g4/g4-l10-w1-devices.jpg";
import workbookKids from "../assets/g4/g4-l10-w1-kids.jpg";
import workbookPics from "../assets/g4/g4-l10-w3-pics.jpg";
import crosswordPics from "../assets/g4/g4-l10-wb-crossword-pics.jpg";
import choicePics from "../assets/g4/g4-l10-wb-choice-pics.jpg";

/* =========================================================================
   GRADE 4 · LESSON 10 — UNIT 10 · MY COMPUTER + REVISION 2 + LET'S SING
   Pupil's Book pp. 33–38 · Workbook pp. 34–38
   Built from the supplied pages: printed listening scripts and answer keys
   are included, and only cropped picture/map artwork is used in the lesson.
   ========================================================================= */

export const GRADE_4_LESSON_10: Lesson = {
  id: "g4-l10",
  number: 10,
  title: "Unit 10 · My Computer",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "My Computer",
          subtitle: "Pupil's Book · Unit 10 opening",
          quotes: [
            { text: "A computer is a window, a library and a friend in one box.", author: "Platform motto" },
            { text: "What we do now with care, we will remember with pride.", author: "Platform motto" },
            { text: "Every screen can open a new world of learning.", author: "Platform motto" },
          ],
          sideNotes: [
            "Listening: name the parts of a computer — screen, printer, case, mouse, keyboard.",
            "Speaking: say what people are doing now on a computer or at home.",
            "Reading: a family staying at home on a hot weekend, and Tom's new computer.",
            "Vocabulary: computer parts, online activities, silent-letter words and hobby words.",
            "Grammar: the present continuous — I am reading. She is going. Are you surfing?",
            "Revision 2 and Let's Sing bring Units 9–10 together in the Pupil's Book.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and number the computer parts",
          intro:
            "Look at the picture of the computer. Listen to the new platform script (your teacher can read it aloud) and number each part you hear. Script: “Number one: printer. Number two: screen. Number three: case. Number four: keyboard. Number five: mouse.”",
          image: {
            src: computerParts,
            alt: "A blue desktop computer with a printer on the left, a monitor screen in the middle, a tall case behind it, a keyboard below and a mouse on the right, with coloured circles around the parts.",
            caption: "Computer parts · listen and number 1–5",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Number 1 is the …", answer: "printer" },
            { label: "2", prompt: "Number 2 is the …", answer: "screen" },
            { label: "3", prompt: "Number 3 is the …", answer: "case" },
            { label: "4", prompt: "Number 4 is the …", answer: "keyboard" },
            { label: "5", prompt: "Number 5 is the …", answer: "mouse" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and repeat the computer words",
          intro:
            "Listen to the script and repeat each word. Script: “screen, printer, case, mouse, keyboard.” Then say what each part does.",
          variant: "open",
          items: [
            { label: "1", prompt: "Repeat: screen.", answer: "screen — the part where you see pictures and words" },
            { label: "2", prompt: "Repeat: printer.", answer: "printer — the part that puts words and pictures on paper" },
            { label: "3", prompt: "Repeat: case.", answer: "case — the box that holds the computer's parts" },
            { label: "4", prompt: "Repeat: mouse.", answer: "mouse — the small part that moves the arrow on the screen" },
            { label: "5", prompt: "Repeat: keyboard.", answer: "keyboard — the part with keys for typing words" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer: What are they doing?",
          intro: "Look at the three pictures. Ask and answer the question: What are they doing?",
          image: {
            src: kidsDoing,
            alt: "Three pictures: a girl sending an email at a desktop computer, hands typing on a laptop showing clothes, and a boy playing a block game on a computer.",
            caption: "What are they doing now?",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "What is Maha doing in the first picture?", answerLabel: "Book model", answer: "Maha is sending an email." },
            { label: "2", prompt: "What is Maha doing in the second picture?", answerLabel: "Suggested answer", answer: "Maha is shopping online." },
            { label: "3", prompt: "What is Mike doing?", answerLabel: "Suggested answer", answer: "Mike is playing a computer game." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look and describe",
          intro:
            "Use send an email, surf the Internet, play games and watch a film to describe the pictures. Ask: What are they doing?",
          image: {
            src: describeScenes,
            alt: "Two pictures: Rami and Hala sitting at a table with a laptop, and Hind sitting on a cushion watching a film on television.",
            caption: "What are they doing?",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "What are Rami and Hala doing?", answerLabel: "Suggested answer", answer: "Rami and Hala are sending an email." },
            { label: "2", prompt: "What is Hind doing?", answerLabel: "Suggested answer", answer: "Hind is watching a film." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Before you read",
          intro: "Before you read, answer this question about yourself.",
          variant: "open",
          items: [
            { prompt: "What are you doing now: studying, learning, talking or listening?", answer: "Personal answer: I am studying English now." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · At home this weekend",
          intro: "Read the passage and notice what each person in the family is doing now.",
          paragraphs: [
            "This weekend, we are staying at home. It's very hot. We can't go out. My mother is in the kitchen. She is cooking. My father is surfing the Net. My little brother is watching a film on the computer, and my little sister is playing with her doll. I like staying at home with my family.",
          ],
          keyWords: ["weekend", "staying at home", "cooking", "surfing the Net", "watching a film", "playing with her doll"],
          tasks: [
            { label: "a1", prompt: "Who is watching a film?", answer: "little brother" },
            { label: "a2", prompt: "Who is cooking?", answer: "mother" },
            { label: "a3", prompt: "Who is using a computer to surf the Net?", answer: "father" },
            { label: "a4", prompt: "Who is playing with a doll?", answer: "sister" },
            { label: "b1", prompt: "My mother is …", options: ["washing", "cooking", "reading"], answer: "cooking" },
            { label: "b2", prompt: "My little sister is playing with her …", options: ["mother", "friend", "doll"], answer: "doll" },
            { label: "b3", prompt: "We are staying …", options: ["in a hotel", "at home", "in a restaurant"], answer: "at home" },
          ],
          taskVariant: "qa",
        },
        {
          kind: "glossary",
          title: "Key words · At home and online",
          items: [
            { term: "surf the Net", meaning: "to visit websites on the Internet" },
            { term: "send an email", meaning: "to write and post a message with a computer" },
            { term: "watch a film", meaning: "to look at a film as it plays" },
            { term: "play games", meaning: "to play games on a computer" },
            { term: "kitchen", meaning: "the room where food is cooked" },
            { term: "doll", meaning: "a toy in the shape of a small person" },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: the present continuous",
          intro: "The book's chart shows how we talk about actions happening now.",
          columns: [
            {
              heading: "Questions",
              formula: "What/Where + is/are + subject + verb-ing?",
              lines: ["The question word comes first, then is or are, then the subject, then the verb with -ing."],
              examples: [
                { en: "What are you doing?", ar: "ماذا تفعل الآن؟" },
                { en: "Where is she going?", ar: "إلى أين هي ذاهبة؟" },
              ],
            },
            {
              heading: "Short answers",
              formula: "Yes, I am. / No, he isn't.",
              lines: ["Use am with I, is with he/she/it and a name, and are with you/we/they."],
              examples: [
                { en: "Are you surfing the Net? Yes, I am.", ar: "هل تتصفح الإنترنت؟ نعم." },
                { en: "Is he sending an email? No, he isn't.", ar: "هل يرسل بريداً؟ لا." },
              ],
            },
          ],
          note: "She's going to the library = She is going to the library. I'm reading a book = I am reading a book.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct word",
          intro: "Choose the correct word in each sentence. Think about the subject and the action happening now.",
          variant: "fill",
          items: [
            { label: "1", prompt: "What he is / is he doing?", answer: "is he" },
            { label: "2", prompt: "We are do / doing homework online.", answer: "doing" },
            { label: "3", prompt: "The teacher is surfing / surfs the Net now.", answer: "is surfing" },
            { label: "4", prompt: "I am not / is not playing computer games today.", answer: "am not" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Reorder",
          intro: "Put each group of words in the correct order.",
          variant: "fill",
          items: [
            { label: "1", prompt: "reading / Sami / a / is / book", answer: "Sami is reading a book." },
            { label: "2", prompt: "Are / the / surfing / they / Net?", answer: "Are they surfing the Net?" },
            { label: "3", prompt: "homework / We / doing / are / our", answer: "We are doing our homework." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete using these verbs",
          intro: "Use play, read and surf to complete each sentence. The first sentence needs the full form with is.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Bader … the Net.", answer: "is surfing the Net." },
            { label: "2", prompt: "Laila is … a story.", answer: "reading a story." },
            { label: "3", prompt: "We are … computer games.", answer: "playing computer games." },
          ],
        },
        {
          kind: "image",
          src: pronunciationPics,
          alt: "Four pictures in a row: a calendar showing Wednesday, two sandwiches, a girl cupping her ear to listen, and a butcher at his shop counter.",
          caption: "Silent letters · Wednesday, sandwich, listen, butcher",
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · Silent letters: d and t",
          intro: "In these words one letter is silent. Say each word and listen for the missing sound.",
          groups: [
            { label: "silent d", hint: "the d is not pronounced", words: ["Wednesday", "sandwich"] },
            { label: "silent t", hint: "the t is not pronounced", words: ["listen", "butcher"] },
          ],
          items: [
            { label: "1", prompt: "Wednesday and sandwich — which letter is silent?", answer: "d" },
            { label: "2", prompt: "listen and butcher — which letter is silent?", answer: "t" },
          ],
        },
        {
          kind: "image",
          src: revisionLeft,
          alt: "Two revision pictures stacked on the left: children swimming in the sea under palm trees, and a road with a book shop sign and a red arrow saying you are here.",
          caption: "Revision pictures · swimming at the beach and the book shop road",
        },
        {
          kind: "image",
          src: revisionRight,
          alt: "Three revision pictures stacked on the right: a boy reading a blue book, houses in green hills and fields, and a girl listening to music with headphones.",
          caption: "Revision pictures · reading, a village and listening to music",
        },
        {
          kind: "matchingExercise",
          title: "Revision · Read and match the sentences to the pictures",
          intro: "Match each sentence to its picture above. Read the five pictures from top to bottom: the swimming children, the book shop road, the reading boy, the hills village and the girl with headphones. Every picture is used once.",
          rightPool: ["children swimming at the beach", "a road with a book shop", "a boy reading a book", "houses in green hills", "a girl listening to music"],
          pairs: [
            { left: "1. She's listening to music.", answer: "a girl listening to music" },
            { left: "2. He loves reading books.", answer: "a boy reading a book" },
            { left: "3. Go straight on. It's on the left.", answer: "a road with a book shop" },
            { left: "4. My house is in a village.", answer: "houses in green hills" },
            { left: "5. They usually swim in summer.", answer: "children swimming at the beach" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Read and choose",
          intro: "Choose the correct word. Remember: he, she and one name take the -s form in the present simple, and actions happening now take verb-ing.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Jad live / lives in the country.", answer: "lives" },
            { label: "2", prompt: "My brother is play / playing a computer game.", answer: "playing" },
            { label: "3", prompt: "Maher loves read / reading adventure stories.", answer: "reading" },
            { label: "4", prompt: "Turn / Turns left. It is next to the supermarket.", answer: "Turn" },
            { label: "5", prompt: "They go / goes running four times a week.", answer: "go" },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Revision · Read and match the questions",
          intro: "Match each question to its correct answer. Every answer is used once.",
          rightPool: [
            "I am surfing the Net.",
            "I go to school to learn new things.",
            "I usually go to school on Sunday.",
            "I am in the museum.",
            "I live by the sea.",
          ],
          pairs: [
            { left: "1. What do you usually do on Sunday?", answer: "I usually go to school on Sunday." },
            { left: "2. What are you doing now?", answer: "I am surfing the Net." },
            { left: "3. Where do you live?", answer: "I live by the sea." },
            { left: "4. Why do you go to school?", answer: "I go to school to learn new things." },
            { left: "5. Where are you?", answer: "I am in the museum." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Fill in the spaces with these words",
          intro: "Use right, next to, straight, school and between once each. Start at the red arrow on the left of the map.",
          image: {
            src: revisionMap10,
            alt: "A street map with a red arrow on the left pointing right: a school at the top left, a museum and a cinema and a post office at the top right, a bakery and a library at the bottom left, and a park at the bottom right.",
            caption: "Street map · start at the red arrow",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "To get to the library. Go … on. It's on the … .", answer: "straight · right" },
            { label: "2", prompt: "The cinema is … the museum and the post office.", answer: "between" },
            { label: "3", prompt: "The library is … the bakery.", answer: "next to" },
            { label: "4", prompt: "The children are going to … .", answer: "school" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Reorder the sentences",
          intro: "Put each group of words in the correct order.",
          variant: "fill",
          items: [
            { label: "1", prompt: "house / garden / has / My / a", answer: "My house has a garden." },
            { label: "2", prompt: "living room / watch TV / in / They / the", answer: "They watch TV in the living room." },
            { label: "3", prompt: "surfing / My father / the Net / is", answer: "My father is surfing the Net." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Read and circle",
          intro: "Read the sentences about Syria and choose the correct word each time.",
          variant: "fill",
          items: [
            { label: "1", prompt: "I (live / lives) in Syria.", answer: "live" },
            { label: "2", prompt: "Syria is a country (next to / in) Asia.", answer: "in" },
            { label: "3", prompt: "The capital city Damascus is in the (north / south).", answer: "south" },
            { label: "4", prompt: "There (is / are) mountains in the west.", answer: "are" },
            { label: "5", prompt: "In the northeast is the Euphrates (River / Sea).", answer: "River" },
          ],
        },
        {
          kind: "image",
          src: singGirls,
          alt: "Two young girls singing into microphones, one in a purple dress and one in a pink dress.",
          caption: "Let's Sing · Music! Music!",
        },
        {
          kind: "readingPassage",
          title: "Reading · Let's Sing: Music! Music!",
          intro: "Read the song aloud together. Notice loves + verb-ing and the present simple verbs.",
          paragraphs: [
            "Music! Music! I love music. Music! Music! I play the piano. He loves the summer. He goes swimming. Library! Library! She goes to the library. Library! Library! She loves reading.",
          ],
          keyWords: ["music", "piano", "summer", "swimming", "library", "reading"],
          tasks: [
            { label: "1", prompt: "Who plays the piano in the song?", answer: "I (the singer) play the piano." },
            { label: "2", prompt: "Why does he go swimming?", answer: "He loves the summer." },
            { label: "3", prompt: "Where does she go, and what does she love?", answer: "She goes to the library, and she loves reading." },
          ],
          taskVariant: "open",
        },
        {
          kind: "writingTask",
          title: "Writing · What is your family doing now?",
          intro: "Write about your family at home this weekend. Say where each person is and what he or she is doing now, using the present continuous.",
          bank: ["This weekend, we are …", "My mother is …", "My father is …", "My brother/sister is …", "I am …"],
          models: [
            {
              title: "Model Answer 1 · A hot weekend at home",
              content: [
                "This weekend, we are staying at home because it is very hot. We cannot go out to play in the street. My mother is in the kitchen. She is cooking lunch for our family. My father is in the living room. He is surfing the Net and reading the news. My little brother is watching a film on the computer, and he is laughing happily. My little sister is playing with her doll in the garden. I am doing my homework and sending an email to my friend. I like staying at home with my family because we are together and we help each other.",
              ],
            },
            {
              title: "Model Answer 2 · My computer and I",
              content: [
                "I have got a new computer in my bedroom, and I love using it every day. Right now I am doing a project for my science lesson. My father is helping me search for information about wild animals. I am writing about tigers: where they live and what they eat. After my homework, I sometimes chat with my friends online or play games with them. At the weekend, we usually stay at home and my brother watches a film. My mother is reading a book in the living room, and my sister is playing the piano. We are happy together.",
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
          src: workbookDevices,
          alt: "Four black-and-white computer pictures in a column from top to bottom: a monitor screen, a keyboard, a mouse and a printer.",
          caption: "Computer pictures · screen, keyboard, mouse, printer from top to bottom",
        },
        {
          kind: "matchingExercise",
          title: "Listening · Listen and match the computer words",
          intro:
            "Listen to the new platform script (your teacher can read it aloud) and match each word to its picture. Script: “a. printer — the picture at the bottom. b. screen — the picture at the top. c. keyboard — the second picture. d. mouse — the third picture.” Every word is used once.",
          rightPool: ["the picture at the top (the monitor)", "the second picture (the keyboard)", "the third picture (the mouse)", "the picture at the bottom (the printer)"],
          pairs: [
            { left: "a. printer", answer: "the picture at the bottom (the printer)" },
            { left: "b. screen", answer: "the picture at the top (the monitor)" },
            { left: "c. Keyboard", answer: "the second picture (the keyboard)" },
            { left: "d. mouse", answer: "the third picture (the mouse)" },
          ],
        },
        {
          kind: "image",
          src: workbookKids,
          alt: "Three black-and-white pictures: a boy taking a shower in a bath, two boys sitting in the grass looking at a butterfly, and a girl reading a book in a chair under a lamp.",
          caption: "Three pictures · a shower, two boys in the garden and a reading girl",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro: "Ask and answer about each picture. Use short answers with is, isn't, are and aren't.",
          variant: "open",
          items: [
            { label: "1", prompt: "Is he listening to music?", answerLabel: "Book model", answer: "No, he isn't. He's taking a shower." },
            { label: "2", prompt: "Is she reading a book?", answerLabel: "Suggested answer", answer: "Yes, she is. She is reading a book." },
            { label: "3", prompt: "Are they playing football?", answerLabel: "Suggested answer", answer: "No, they aren't. They are sitting in the garden." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Tom and his new computer",
          intro: "Read Tom's text, then choose the correct answer for each question.",
          paragraphs: [
            "I am Tom. I'm very happy. I've got a new computer. It is in my bedroom. I'm doing a project now. My father is helping me. I enjoy using my computer. I like to use it, it's very interesting. I can surf the Net, chat online, search for information and even do my homework. The project which I am doing is for my science lesson. It is about wild animals. I am writing about tigers, where they live, what they eat and so on. I also play games in my free time. At the weekend, I always play games with my friends.",
          ],
          keyWords: ["computer", "bedroom", "project", "helping", "surf the Net", "homework", "tigers", "free time"],
          tasks: [
            { label: "1", prompt: "Tom's computer is in the …", options: ["bedroom", "living room", "kitchen"], answer: "bedroom" },
            { label: "2", prompt: "His … is helping him.", options: ["sister", "mother", "father"], answer: "father" },
            { label: "3", prompt: "Now he is …", options: ["playing a game", "doing a project", "sleeping"], answer: "doing a project" },
            { label: "4", prompt: "He uses the computer …", options: ["only to surf the net", "only to do homework", "to do many different things"], answer: "to do many different things" },
          ],
          taskVariant: "qa",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Read and choose",
          intro: "Choose the correct word to complete each sentence about what people are doing now.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Mike is (surfing - reading) the Net.", answer: "surfing the Net." },
            { label: "2", prompt: "My mother is (cooking - playing) in the kitchen.", answer: "cooking in the kitchen." },
            { label: "3", prompt: "My friend is (doing - washing) his homework.", answer: "doing his homework." },
          ],
        },
        {
          kind: "image",
          src: workbookPics,
          alt: "Three black-and-white pictures: a person among flowers, a girl with a dog, and a woman helping an old man cross a zebra crossing.",
          caption: "Three pictures · flowers, a dog walk and helping at a crossing",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match",
          intro: "Match each sentence to its picture above, from left to right: the person among flowers, the girl with a dog, and the woman at the zebra crossing. Every picture is used once.",
          rightPool: ["the person among the flowers", "the girl with a dog", "the woman helping at the crossing"],
          pairs: [
            { left: "1. She is picking flowers.", answer: "the person among the flowers" },
            { left: "2. He is taking his dog for a walk.", answer: "the girl with a dog" },
            { left: "3. She is helping an old man.", answer: "the woman helping at the crossing" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Add -ing",
          intro: "Add -ing to each verb. Watch out: swim doubles its last letter.",
          variant: "fill",
          items: [
            { label: "1", prompt: "stand → …", answer: "standing" },
            { label: "2", prompt: "sit → …", answer: "sitting" },
            { label: "3", prompt: "play → …", answer: "playing" },
            { label: "4", prompt: "swim → …", answer: "swimming" },
            { label: "5", prompt: "go → …", answer: "going" },
            { label: "6", prompt: "drink → …", answer: "drinking" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the sentences",
          intro: "Complete each sentence. The first one is done for you as a model: Sami is having lunch.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Sami is having lunch.", answer: "Sami is having lunch." },
            { label: "2", prompt: "We … … tennis.", answer: "are playing tennis." },
            { label: "3", prompt: "I … … my computer.", answer: "am using my computer." },
            { label: "4", prompt: "She … … TV.", answer: "is watching TV." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete from Tom's text",
          intro: "Complete the three sentences from Tom's text in the reading above.",
          variant: "fill",
          items: [
            { label: "1", prompt: "I've got a …", answer: "new computer." },
            { label: "2", prompt: "I also play … in my free time.", answer: "I also play games in my free time." },
          ],
        },
        {
          kind: "image",
          src: crosswordPics,
          alt: "Six numbered black-and-white pictures: a library building, a girl painting at an easel, a hospital building, a thick diagonal arrow crossing two lines, a printer, and a lake between hills.",
          caption: "Crossword pictures 1–6 · library, artist, hospital, cross, printer, sea",
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Complete the crossword",
          intro: "Use the six numbered pictures above to complete the crossword words. Picture 4 is the diagonal arrow sign.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Picture 1 (the building with books) → …", answer: "library" },
            { label: "2", prompt: "Picture 2 (the girl painting) → …", answer: "artist" },
            { label: "3", prompt: "Picture 3 (the building for sick people) → …", answer: "hospital" },
            { label: "4", prompt: "Picture 4 (the diagonal arrow) → …", answer: "cross" },
            { label: "5", prompt: "Picture 5 (the machine that prints) → …", answer: "printer" },
            { label: "6", prompt: "Picture 6 (water between hills) → …", answer: "sea" },
          ],
        },
        {
          kind: "image",
          src: choicePics,
          alt: "Four black-and-white pictures: a boy playing basketball, a bank building, a city skyline, and a swimmer in the water.",
          caption: "Four pictures · basketball, bank, city and swimming",
        },
        {
          kind: "choiceBoard",
          title: "Revision · Look, read and choose",
          intro: "Choose the correct sentence for each picture: 1 basketball, 2 bank, 3 city, 4 swimming.",
          items: [
            { label: "1", choices: [ { label: "a", text: "He loves playing basketball." }, { label: "b", text: "He loves reading books." } ], answer: "a. He loves playing basketball." },
            { label: "2", choices: [ { label: "a", text: "We go to the bank to cash a check." }, { label: "b", text: "We go to the museum to see old things." } ], answer: "a. We go to the bank to cash a check." },
            { label: "3", choices: [ { label: "a", text: "She lives in the village." }, { label: "b", text: "She lives in the city." } ], answer: "b. She lives in the city." },
            { label: "4", choices: [ { label: "a", text: "He usually play football." }, { label: "b", text: "He usually goes swimming." } ], answer: "b. He usually goes swimming." },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Revision · Read and match",
          intro: "Match each sentence half to its correct ending. Every ending is used once.",
          rightPool: ["in my bedroom.", "between the park and the museum.", "He's taking a shower.", "village by the sea.", "on a farm."],
          pairs: [
            { left: "1. He isn't watching TV.", answer: "He's taking a shower." },
            { left: "2. I've got a computer", answer: "in my bedroom." },
            { left: "3. My uncle works", answer: "on a farm." },
            { left: "4. Tina lives in a small", answer: "village by the sea." },
            { left: "5. The school is on the left", answer: "between the park and the museum." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Use these words to make sentences",
          intro: "Use the word cards — reading, watches, football, My father, It's, The, He, is washing, are playing, loves, The, today, warm and cloudy — to make four correct sentences.",
          variant: "open",
          items: [
            { label: "1", prompt: "Make a sentence with It's, warm and cloudy and today.", answer: "It's warm and cloudy today." },
            { label: "2", prompt: "Make a sentence with My father and loves.", answer: "My father loves football." },
            { label: "3", prompt: "Make a sentence with He, is washing and reading.", answer: "He is washing his hands." },
            { label: "4", prompt: "Make a sentence with The, are playing and football.", answer: "The boys are playing football." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Answer the questions about you",
          intro: "Answer the four questions about your favourite hobby: What is your favourite hobby? How often do you do this hobby? Where do you usually go at the weekend? Why do you go there?",
          bank: ["My favourite hobby is …", "I usually …", "At the weekend, I go …", "I go there because …"],
          models: [
            {
              title: "Model Answer 1 · Reading is my favourite hobby",
              content: [
                "My favourite hobby is reading adventure stories. I read every day after school, and I often read at the weekend too. At the weekend, I usually go to the library near my house. I go there to borrow new books and to read quietly in the park. I love reading because stories take me to exciting places and teach me new English words. My favourite stories are about animals and brave children. Sometimes my friend comes with me, and we choose books together. Reading is a calm and happy hobby, and I want to read all my life.",
              ],
            },
            {
              title: "Model Answer 2 · Swimming in summer",
              content: [
                "My favourite hobby is swimming. I usually go swimming two times a week in summer, when the weather is hot and sunny. At the weekend, I go to the sea with my family. I love swimming because it makes me strong and happy, and the water is cool and blue. My father teaches me new moves, and my little sister plays with a ball near the beach. After swimming, we sit together and eat lunch. I also like listening to music at home. Swimming and music make my summer holidays wonderful every year.",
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
        { en: "computer", ar: "حاسوب" },
        { en: "screen", ar: "شاشة" },
        { en: "printer", ar: "طابعة" },
        { en: "case", ar: "صندوق الحاسوب" },
        { en: "mouse", ar: "فأرة الحاسوب" },
        { en: "keyboard", ar: "لوحة المفاتيح" },
        { en: "email", ar: "بريد إلكتروني" },
        { en: "send an email", ar: "يرسل بريداً إلكترونياً" },
        { en: "surf the Internet", ar: "يتصفح الإنترنت" },
        { en: "play games", ar: "يلعب ألعاباً" },
        { en: "watch a film", ar: "يشاهد فيلماً" },
        { en: "homework", ar: "واجب منزلي" },
        { en: "online", ar: "عبر الإنترنت" },
        { en: "project", ar: "مشروع" },
        { en: "search", ar: "يبحث" },
        { en: "information", ar: "معلومات" },
        { en: "chat", ar: "يدردش / محادثة" },
        { en: "tiger", ar: "نمر" },
        { en: "reading", ar: "القراءة" },
        { en: "cooking", ar: "الطبخ" },
        { en: "weekend", ar: "عطلة نهاية الأسبوع" },
        { en: "usually", ar: "عادةً" },
        { en: "piano", ar: "بيانو" },
        { en: "swimming", ar: "السباحة" },
        { en: "song", ar: "أغنية" },
        { en: "music", ar: "موسيقى" },
        { en: "hobby", ar: "هواية" },
        { en: "often", ar: "غالباً / كثيراً ما" },
        { en: "Wednesday", ar: "الأربعاء" },
        { en: "sandwich", ar: "سندويش / شطيرة" },
        { en: "listen", ar: "يستمع" },
        { en: "butcher", ar: "جزار / لحام" },
        { en: "shower", ar: "دش / استحمام" },
        { en: "football", ar: "كرة قدم" },
      ],
      grammar: [
        {
          title: "The present continuous: am/is/are + verb-ing",
          explanation:
            "Use the present continuous for actions happening at the moment of speaking or around now: I am reading a book. She is cooking now. They are playing football today. The form is am, is or are + the verb with -ing: am with I, is with he, she, it and one name, are with you, we and they. To make a question, put the verb be before the subject: Is he sending an email? Are you surfing the Net? What are you doing? Where is she going? Short answers repeat only the subject and be: Yes, I am. No, he isn't. Yes, she is. No, they aren't. To make a negative sentence, put not after am/is/are: I am not playing today; he isn't watching TV. Never use verb-ing alone without am/is/are.",
          examples: [
            { en: "What are you doing? I am reading a book.", ar: "ماذا تفعل؟ أقرأ كتاباً." },
            { en: "Where is she going? She's going to the library.", ar: "إلى أين هي ذاهبة؟ هي ذاهبة إلى المكتبة." },
            { en: "Is he sending an email? No, he isn't. He is taking a shower.", ar: "هل يرسل بريداً؟ لا. إنه يستحم." },
          ],
        },
        {
          title: "Adding -ing to verbs: spelling rules",
          explanation:
            "Most verbs simply take -ing: read → reading, play → playing, cook → cooking, watch → watching. Three spelling changes matter. First, a verb ending in a silent -e drops the -e before -ing: surf is not affected, but make → making, write → writing, use → using. Second, verbs ending in a vowel + y keep the y: play → playing, study → studying. Third, a short verb with one vowel sound and a single final consonant doubles that consonant: swim → swimming, sit → sitting, run → running, get → getting. Longer verbs ending in a stressed syllable with one vowel and one consonant also double: begin → beginning. After -ing, you can add an object or place: She is playing with her doll; he is surfing the Net.",
          examples: [
            { en: "stand → standing, sit → sitting, swim → swimming", ar: "يقف → واقف، يجلس → جالس، يسبح → سابح" },
            { en: "I am writing about tigers.", ar: "أكتب عن النمور." },
            { en: "She is playing with her doll.", ar: "هي تلعب بدميتها." },
          ],
        },
        {
          title: "Present simple or present continuous? Habits with usually/often",
          explanation:
            "Choose the present simple for habits and things that are usually true, and the present continuous for actions happening now. Habits use the base verb, with -s for he, she and one name, and often an adverb such as usually, often, always or every day: They usually swim in summer. Jad lives in the country. Maher loves reading adventure stories. Actions now use am/is/are + verb-ing: My brother is playing a computer game now; the teacher is surfing the Net now. After love/like/enjoy, use verb-ing for the activity: He loves reading books; I enjoy using my computer. Imperatives for directions stay in the base form without -s: Turn left — never Turns left.",
          examples: [
            { en: "They usually swim in summer, but today they are playing in the garden.", ar: "عادة يسبحون في الصيف، لكن اليوم يلعبون في الحديقة." },
            { en: "Maher loves reading adventure stories.", ar: "يحب ماهر قراءة قصص المغامرات." },
            { en: "Turn left. It is next to the supermarket.", ar: "انعطف يساراً. إنه بجانب السوبرماركت." },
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
          title: "Lesson Test · Unit 10 · My Computer",
          intro: "Ten questions on computer parts, the reading passages, the present continuous, -ing spelling and Revision 2.",
          questions: [
            { prompt: "Which part of a computer prints words on paper?", options: ["screen", "printer", "mouse"], answer: "printer", explanation: "A printer puts words and pictures on paper." },
            { prompt: "What is Maha doing in the first picture in the book?", options: ["She is sending an email.", "She is playing a game.", "She is watching a film."], answer: "She is sending an email.", explanation: "The book model says: Maha is sending an email." },
            { prompt: "Choose the correct question.", options: ["What are you doing?", "What you are doing?", "What is you do?"], answer: "What are you doing?", explanation: "Question word + are + subject + verb-ing." },
            { prompt: "In the weekend passage, who is surfing the Net?", options: ["My mother", "My father", "My little sister"], answer: "My father", explanation: "My father is surfing the Net." },
            { prompt: "Correct: “She … in the kitchen now.”", options: ["is cooking", "cooksing", "are cooking"], answer: "is cooking", explanation: "Use is + verb-ing for she, now." },
            { prompt: "Add -ing correctly: swim → …", options: ["swiming", "swimming", "swimning"], answer: "swimming", explanation: "Double the m: swim → swimming." },
            { prompt: "Tom's computer is in his …", options: ["kitchen", "bedroom", "garden"], answer: "bedroom", explanation: "Tom says: It is in my bedroom." },
            { prompt: "Wednesday and sandwich have a silent …", options: ["letter d", "letter t", "letter h"], answer: "letter d", explanation: "The d is silent in Wednesday and sandwich." },
            { prompt: "Choose the correct sentence about a habit.", options: ["He usually go swimming.", "He usually goes swimming.", "He usually going swimming."], answer: "He usually goes swimming.", explanation: "With he, the present simple takes goes." },
            { prompt: "“Are they playing football?” — “No, …”", options: ["they aren't. They are sitting in the garden.", "they isn't. They is sitting.", "they don't. They sits."], answer: "they aren't. They are sitting in the garden.", explanation: "Use aren't/aren't + verb-ing for they." },
          ],
        },
      ],
    },
  ],
};
