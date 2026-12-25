import type { Lesson } from "./curriculum";
import gadgets from "../assets/g5-l10-p1-gadgets.jpg";
import cdSteps from "../assets/g5-l10-p2-cd-steps.jpg";
import askKids from "../assets/g5-l10-p3-ask-kids.jpg";
import girlLaptop from "../assets/g5-l10-p4-girl-laptop.jpg";
import emailIcons from "../assets/g5-l10-p5-email-icons.jpg";
import tia from "../assets/g5-l10-p6-tia.jpg";
import tomMum1 from "../assets/g5-l10-p7-tom-mum-1.jpg";
import tomMum2 from "../assets/g5-l10-p8-tom-mum-2.jpg";
import crossword from "../assets/g5-l10-p9-crossword.jpg";
import hobbiesRow from "../assets/g5-l10-p10-hobbies.jpg";
import singGirls from "../assets/g5-l10-p11-sing-girls.jpg";
import wbGadgets from "../assets/g5-l10-w1-gadgets-bw.jpg";
import wbWebsitesKids from "../assets/g5-l10-w2-websites-kids.jpg";
import wbSafetyGirl from "../assets/g5-l10-w3-safety-girl.jpg";

/* =========================================================================
   GRADE 5 · LESSON 10 — UNIT 10 · TECHNOLOGY
   Pupil's Book pp. 33–38 (incl. Revision 2 & Let's Sing)
   Workbook pp. 34–38 (incl. Revision 2)
   -------------------------------------------------------------------------
   Built in the platform's own design, like Grade 8 Lesson 1:
   an opening board, listening tasks with printed scripts, speaking tasks
   with the book's illustrations, a pronunciation sound board (/ŋ/ and /ŋk/),
   the reading “Computers” with its own tasks, imperatives as a grammar board,
   email icons matching, Revision 2 (Tom & Mum dialogue, inventions crossword,
   hobbies writing), the “Let's Sing” song, the Workbook readings (computer
   lab rules, Internet safety), Workbook Revision 2 practice, writing tasks
   with two 85+ word model answers each, and a ten-question interactive Test.
   All illustrations are cropped from the book pages.
   ========================================================================= */

export const GRADE_5_LESSON_10: Lesson = {
  id: "g5-l10",
  number: 10,
  title: "Unit 10 · Technology",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Technology",
          subtitle: "Pupil's Book · Unit 10 opening",
          quotes: [
            {
              text: "Technology is best when it brings people together.",
              author: "Matt Mullenweg",
            },
            {
              text: "It has become appallingly obvious that our technology has exceeded our humanity.",
              author: "Albert Einstein",
            },
            {
              text: "The advance of technology is based on making it fit in so that you don't really even notice it.",
              author: "Bill Gates",
            },
          ],
          sideNotes: [
            "Vocabulary: desktop, VR, smart phone, webcam, smart watch, router, tablet, E-book.",
            "Listening: matching gadgets, ordering the steps to send an email, and identifying speakers.",
            "Speaking: how to download a game using a CD, how often you use a computer, and favourite websites.",
            "Pronunciation: the sounds /ŋ/ in king, ring, swing and /ŋk/ in bank, pink, sink.",
            "Reading: “Computers” — early computers vs. modern computers and smart phones.",
            "Grammar: imperatives for instructions and rules — Turn on … / Click on … / Don't write …",
            "Revision 2 & Let's Sing: buying tickets online, inventions crossword, hobbies, and song.",
          ],
        },
        {
          kind: "image",
          src: gadgets,
          alt: "Eight technology gadgets with their names in two rows: desktop, VR, smart phone, webcam, smart watch, router, tablet, and E-book.",
          caption: "Modern gadgets — desktop, VR, smart phone, webcam, smart watch, router, tablet and E-book",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and write the letter",
          intro:
            "Pupil's Book page 33, exercise 1. Listen to the platform's script (your teacher reads it) and match each letter (a–h) with the right gadget in the picture.",
          variant: "open",
          items: [
            { label: "a", prompt: "desktop", answerLabel: "Check", answer: "a — desktop (a computer you keep on a desk with a screen, keyboard and mouse)." },
            { label: "b", prompt: "VR", answerLabel: "Check", answer: "b — VR (virtual reality headset for playing games like in real life)." },
            { label: "c", prompt: "smart phone", answerLabel: "Check", answer: "c — smart phone (a mobile phone you use to surf the net, email and play games)." },
            { label: "d", prompt: "webcam", answerLabel: "Check", answer: "d — webcam (a small camera for making video calls on your computer)." },
            { label: "e", prompt: "smart watch", answerLabel: "Check", answer: "e — smart watch (a watch you wear on your wrist that connects to the Internet)." },
            { label: "f", prompt: "router", answerLabel: "Check", answer: "f — router (the box that connects your home to the Internet)." },
            { label: "g", prompt: "tablet", answerLabel: "Check", answer: "g — tablet (a flat screen computer you can carry around)." },
            { label: "h", prompt: "E-book", answerLabel: "Check", answer: "h — E-book (an electronic book you read on a screen)." },
          ],
          note:
            "Script: “a — desktop. You keep this computer on a desk. b — VR. You wear it to play games like in real life. c — smart phone. You can call, email and surf the Internet on it. d — webcam. It helps you make video calls. e — smart watch. You wear it on your wrist. f — router. You use it to connect to the Internet. g — tablet. You can carry it and play games. h — E-book. It is an electronic book.”",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and order (How to send an email)",
          intro:
            "Pupil's Book page 33, exercise 2. Listen to the steps in the script and number the seven sentences from 1 to 7 in the right order.",
          variant: "open",
          items: [
            { label: "5", prompt: "After that, type your email message.", answerLabel: "Order", answer: "5 — After that, type your email message." },
            { label: "4", prompt: "Then, click on subject and write what the email is about.", answerLabel: "Order", answer: "4 — Then, click on subject and write what the email is about." },
            { label: "2", prompt: "Second, open the webpage.", answerLabel: "Order", answer: "2 — Second, open the webpage." },
            { label: "1", prompt: "First, turn on the computer.", answerLabel: "Order", answer: "1 — First, turn on the computer." },
            { label: "7", prompt: "Finally, click on send.", answerLabel: "Order", answer: "7 — Finally, click on send." },
            { label: "6", prompt: "Now, check your spelling.", answerLabel: "Order", answer: "6 — Now, check your spelling." },
            { label: "3", prompt: "Next, type your friend's email address in the space.", answerLabel: "Order", answer: "3 — Next, type your friend's email address in the space." },
          ],
          note:
            "Script: “How to send an email: 1 First, turn on the computer. 2 Second, open the webpage. 3 Next, type your friend's email address in the space. 4 Then, click on subject and write what the email is about. 5 After that, type your email message. 6 Now, check your spelling. 7 Finally, click on send.”",
        },
        {
          kind: "image",
          src: cdSteps,
          alt: "Five drawings showing how to download a game using a CD: turning on a laptop, putting a CD into the drive, clicking the DOWNLOAD button on the screen, taking the CD out, and a red PLAY button.",
          caption: "Look and say — how to download a game using a CD",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Look and say (How to download a game using a CD)",
          intro:
            "Pupil's Book page 33, exercise 3. Look at the five pictures and tell your partner how to download a game using a CD. Use sequence words: first, second, next, then, finally.",
          variant: "open",
          items: [
            { label: "1", prompt: "Picture 1 (hand on laptop power button):", answerLabel: "Say it", answer: "First, turn on the computer." },
            { label: "2", prompt: "Picture 2 (putting the CD into the drive):", answerLabel: "Say it", answer: "Second, put the CD into the computer." },
            { label: "3", prompt: "Picture 3 (clicking DOWNLOAD on screen):", answerLabel: "Say it", answer: "Next, click on download." },
            { label: "4", prompt: "Picture 4 (taking the CD out):", answerLabel: "Say it", answer: "Then, take out the CD." },
            { label: "5", prompt: "Picture 5 (the red PLAY button):", answerLabel: "Say it", answer: "Finally, click on play and enjoy your game!" },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /ŋ/ and /ŋk/",
          intro:
            "Pupil's Book page 33, pronunciation box. Both sounds come from the back of the throat and through the nose. /ŋ/ has no /k/ sound at the end: king, ring, swing. /ŋk/ adds a crisp /k/ sound right after /ŋ/: bank, pink, sink.",
          groups: [
            {
              label: "/ŋ/",
              hint: "king · ring · swing — nasal ending, no /k/",
              words: ["king", "ring", "swing"],
            },
            {
              label: "/ŋk/",
              hint: "bank · pink · sink — nasal /ŋ/ plus crisp /k/",
              words: ["bank", "pink", "sink"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Put each word into /ŋ/ or /ŋk/: sink · ring · bank · king · pink · swing",
              answer: ["/ŋ/: ring, king, swing.", "/ŋk/: sink, bank, pink."],
            },
            {
              label: "Say it",
              prompt: "Read the sentence aloud: “The king sat on the pink swing near the bank.”",
              answer: "/ŋ/: king, swing. /ŋk/: pink, bank.",
            },
          ],
        },
        {
          kind: "image",
          src: askKids,
          alt: "A girl and a boy sitting at a desk with a laptop. Speech bubbles read: How often do you use your computer? I use it two hours a day. What do you use it for? I play games and I sometimes do my homework.",
          caption: "Ask and answer about using a computer",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro:
            "Pupil's Book page 34, exercise 4. Practise the dialogue with a partner, then give your own true answers.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "How often do you use your computer?",
              answerLabel: "Book model",
              answer: "I use it two hours a day. (Your answer may vary: every day / once a week / an hour a day.)",
            },
            {
              label: "2",
              prompt: "What do you use it for?",
              answerLabel: "Book model",
              answer: "I play games and I sometimes do my homework. (answers vary)",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Before you read, answer the questions",
          intro: "Pupil's Book page 34, exercise 5. Talk about these two questions before you read the text.",
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Which gadget have you got?",
              answerLabel: "Suggested answer",
              answer: "I have got a smart phone / a tablet / a desktop computer. (answers vary)",
            },
            {
              label: "2",
              prompt: "What do you use it for?",
              answerLabel: "Suggested answer",
              answer: "I use it to do my homework, read E-books and talk to my friends. (answers vary)",
            },
          ],
        },
        {
          kind: "image",
          src: girlLaptop,
          alt: "A smiling girl with red hair holding a black laptop computer.",
          caption: "Computers then and now",
        },
        {
          kind: "readingPassage",
          title: "Reading · Computers",
          intro: "Pupil's Book page 34, exercise 6. Read the text and do tasks a and b below.",
          paragraphs: [
            "Computers can do calculations, store information or play music. You can use a computer to write or play games. The first computers were very big. They were the size of a room! They were so big that people didn't have them at home. Early computers could also be used as a calculator. Today computers are smaller and cheaper. People all over the world can look for and share information on websites. Today, people can use smart phones to play games, email and surf the Internet.",
          ],
          keyWords: ["calculations", "store", "information", "calculator", "cheaper", "websites", "smart phones", "surf the Internet"],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Choose a, b or c",
          intro: "Pupil's Book page 34, exercise 6a. Answer from the text.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "Computers can do …………… .",
              options: ["a only one thing", "b many things", "c maths only"],
              answer: "b many things",
            },
            {
              label: "2",
              prompt: "In the past, people …………… computers at home.",
              options: ["a had", "b didn't have", "c played"],
              answer: "b didn't have",
            },
            {
              label: "3",
              prompt: "Today, computers are …………… they were in the past.",
              options: ["a the same as", "b bigger than", "c smaller than"],
              answer: "c smaller than",
            },
          ],
          note: "“Computers can do calculations, store information or play music.” · “people didn't have them at home.” · “Today computers are smaller and cheaper.”",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Write true (T) or false (F)",
          intro: "Pupil's Book page 34, exercise 6b. Read each sentence and decide if it is true or false.",
          variant: "tf",
          items: [
            {
              label: "1",
              prompt: "Early computers were small.",
              answer: "F — “The first computers were very big. They were the size of a room!”",
            },
            {
              label: "2",
              prompt: "People couldn't have computers at home because they were very big.",
              answer: "T — “They were so big that people didn't have them at home.”",
            },
            {
              label: "3",
              prompt: "We use the Internet to share information.",
              answer: "T — “People all over the world can look for and share information on websites.”",
            },
            {
              label: "4",
              prompt: "Computers are not the only way to surf the Net.",
              answer: "T — “Today, people can use smart phones to play games, email and surf the Internet.”",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · Imperatives (giving instructions and rules)",
          intro:
            "Pupil's Book page 35. We use the imperative to tell someone what to do or what not to do — for computer instructions, lab rules and Internet safety.",
          columns: [
            {
              heading: "1 · Affirmative (Do it)",
              formula: "base verb + rest of sentence",
              examples: [
                { en: "Turn on the computer.", ar: "شغّل الحاسوب." },
                { en: "Click on the icon.", ar: "انقر على الأيقونة." },
                { en: "Send the email.", ar: "أرسل البريد الإلكتروني." },
              ],
            },
            {
              heading: "2 · Negative (Don't do it)",
              formula: "Don't + base verb + rest of sentence",
              examples: [
                { en: "Don't write quickly.", ar: "لا تكتب بسرعة." },
                { en: "Don't share your password.", ar: "لا تشارك كلمة المرور." },
              ],
            },
          ],
          note:
            "Careful! Imperatives have no subject — we do NOT write “You turn on the computer” for a simple instruction. Use the base form of the verb (no -s, no -ing, no -ed): “Click”, never “Clicks” or “Clicking”.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct verb",
          intro: "Pupil's Book page 35, exercise 7. Choose the correct word in brackets to complete each instruction.",
          variant: "mcq",
          items: [
            { label: "1", prompt: "(Turn, Print) the computer on.", options: ["Turn", "Print"], answer: "Turn" },
            { label: "2", prompt: "Don't (play, email) games for a long time.", options: ["play", "email"], answer: "play" },
            { label: "3", prompt: "(Listen, Download) the files you need.", options: ["Listen", "Download"], answer: "Download" },
            { label: "4", prompt: "(Connect, Click) to the Internet.", options: ["Connect", "Click"], answer: "Connect" },
            { label: "5", prompt: "(Send, Surf) the email.", options: ["Send", "Surf"], answer: "Send" },
          ],
        },
        {
          kind: "image",
          src: emailIcons,
          alt: "Five email icons labeled a to e: a is a blue Send button with formatting icons, b is an abc spell-check icon with a tick, c is a New Message window pointing to the To line, d is a New Message window pointing to the Subject line, and e is a picture/insert icon.",
          caption: "Email icons a–e for the matching task",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match",
          intro:
            "Pupil's Book page 35, exercise 8. Look at the five email icons above and match each sentence with the right letter (a–e). All five pictures are used.",
          rightPool: [
            "a — Send button",
            "b — abc ✓ spell-check icon",
            "c — “To” address line",
            "d — “Subject” line",
            "e — Add picture icon",
          ],
          pairs: [
            { left: "1 Type your friend's email address here.", answer: "c — “To” address line" },
            { left: "2 Write what the email is about here.", answer: "d — “Subject” line" },
            { left: "3 Click it to send the email.", answer: "a — Send button" },
            { left: "4 Click here to correct the spelling.", answer: "b — abc ✓ spell-check icon" },
            { left: "5 Add pictures with this.", answer: "e — Add picture icon" },
          ],
        },
        {
          kind: "image",
          src: tia,
          alt: "A girl named Tia thinking with red and blue question marks beside her head.",
          caption: "Help Tia solve her computer problems",
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · Write what Tia should do",
          intro:
            "Pupil's Book page 35, exercise 9. Read Tia's four problems and give her helpful instructions using the verbs in the box. (Not all verbs are needed — use the best ones for each problem.)",
          bank: ["use", "connect", "save", "install", "click", "write", "print", "leave", "put"],
          items: [
            {
              label: "1",
              prompt: "I can't send the email!",
              answer: "Connect to the Internet. / Click on send after you check the address.",
            },
            {
              label: "2",
              prompt: "I want to keep the file on my computer.",
              answer: "Save the file on your computer.",
            },
            {
              label: "3",
              prompt: "The words are close to each other.",
              answer: "Leave a space between the words.",
            },
            {
              label: "4",
              prompt: "The spelling is incorrect.",
              answer: "Click on the spell-check icon (abc) to correct the spelling. / Use the spell-checker.",
            },
          ],
        },
        /* ────────────────────── REVISION 2 (PB pp. 36–37) ────────────────────── */
        {
          kind: "image",
          src: tomMum1,
          alt: "Tom sitting at a desktop computer while his mother stands behind him looking at the search page on the screen.",
          caption: "Revision 2 — Tom tells his mum about the concert",
        },
        {
          kind: "image",
          src: tomMum2,
          alt: "Tom showing his mother a theatre website with two comedy and tragedy masks on the computer screen.",
          caption: "Revision 2 — Tom shows his mum how to buy tickets online",
        },
        {
          kind: "readingPassage",
          title: "Reading · Revision 2 · Buying concert tickets online",
          intro: "Revision 2 · Pupil's Book page 36, exercise 1. Read the conversation between Tom and his mum, then do tasks a and b.",
          paragraphs: [
            "Tom: Oh, look mum! There is a concert at the 'Smile Theatre' tomorrow and my friend Peter is one of the musicians.",
            "Mum: Nice. Which instrument is he going to play?",
            "Tom: He is going to play the piano. Can we go there, please?",
            "Mum: Okay, we can go, dear. I like classical music.",
            "Tom: Let's buy the tickets online.",
            "Mum: Can you show me how, please?",
            "Tom: First, connect to the Internet. Then, write the website address of the theatre. After that, click on the concert you want and follow the instructions. Finally, enter your account number.",
          ],
          keyWords: ["concert", "musicians", "instrument", "classical music", "tickets online", "website address", "account number"],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Write true (T) or false (F)",
          intro: "Revision 2 · Pupil's Book page 36, exercise 1a. Read the dialogue carefully and write T or F.",
          variant: "tf",
          items: [
            { label: "1", prompt: "Tom says there is a concert today.", answer: "F — He says there is a concert tomorrow." },
            { label: "2", prompt: "Peter plays the piano.", answer: "T — “He is going to play the piano.”" },
            { label: "3", prompt: "Tom's mum knows how to buy online tickets.", answer: "F — She asks: “Can you show me how, please?”" },
            { label: "4", prompt: "You should enter your account number first.", answer: "F — “Finally, enter your account number.”" },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Revision · Fill in the spaces with words from the box",
          intro: "Revision 2 · Pupil's Book page 36, exercise 1b. Use each word once.",
          bank: ["concert", "ticket", "musician", "instrument"],
          items: [
            { label: "1", prompt: "The …………… is at 'Smile Theatre'.", answer: "concert" },
            { label: "2", prompt: "Tom is going to buy …………… online.", answer: "tickets (ticket)" },
            { label: "3", prompt: "The piano is a classical …………… .", answer: "instrument" },
            { label: "4", prompt: "Peter is a …………… .", answer: "musician" },
          ],
        },
        {
          kind: "image",
          src: crossword,
          alt: "A crossword puzzle with five pictures: a television (starts with t, vertical 10 letters), a light bulb (starts with b, across 4 letters), a flute (starts with f, vertical 5 letters), a piano (starts with p, across 5 letters), and a telephone (starts with t, across 9 letters).",
          caption: "Revision 2 — inventions crossword",
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Write the names of the inventions",
          intro: "Revision 2 · Pupil's Book page 37, exercise 2. Use the pictures and starting letters to solve the crossword.",
          variant: "fill",
          items: [
            { label: "Down 1", prompt: "Picture of a TV (starts with t, 10 letters):", answer: "television" },
            { label: "Across 1", prompt: "Picture of a light bulb (starts with b, 4 letters):", answer: "bulb" },
            { label: "Down 2", prompt: "Picture of a flute (starts with f, 5 letters):", answer: "flute" },
            { label: "Across 2", prompt: "Picture of a piano (starts with p, 5 letters):", answer: "piano" },
            { label: "Across 3", prompt: "Picture of a telephone (starts with t, 9 letters):", answer: "telephone" },
          ],
        },
        {
          kind: "image",
          src: hobbiesRow,
          alt: "Three hobby pictures: a boy swimming in a pool, a boy and a girl playing chess, and a boy fishing by the water. (The page also shows painting and singing.)",
          caption: "Revision 2 — hobby prompts: swimming, playing chess, fishing (plus painting and singing)",
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Write about your hobbies",
          intro: "Revision 2 · Pupil's Book page 37, exercise 3. Complete the four sentences with your own hobbies (for example: painting, singing, swimming, playing chess, fishing).",
          variant: "open",
          items: [
            { label: "1", prompt: "I like ……………………………………", answerLabel: "Model", answer: "I like painting and swimming. (answers vary)" },
            { label: "2", prompt: "I prefer ……………………………………", answerLabel: "Model", answer: "I prefer playing chess to watching TV. (answers vary)" },
            { label: "3", prompt: "I'm good at ……………………………………", answerLabel: "Model", answer: "I'm good at singing. (answers vary)" },
            { label: "4", prompt: "I'm interested in ……………………………………", answerLabel: "Model", answer: "I'm interested in fishing and photography. (answers vary)" },
          ],
        },
        /* ─────────────────────── LET'S SING (PB p. 38) ───────────────────────── */
        {
          kind: "image",
          src: singGirls,
          alt: "Two happy girls singing with purple microphones.",
          caption: "Let's Sing — What do you like to do?",
        },
        {
          kind: "readingPassage",
          title: "Reading · Let's Sing — What do you like to do?",
          intro: "Pupil's Book page 38. Read and sing the song together.",
          paragraphs: [
            "What do you like to do? / What do you like to do? / I like swimming / I like drawing / But I prefer to cook.",
            "What do you like to do? / What do you like to do? / I like running / I like fishing / But I prefer to sing.",
            "What do you like to do? / What do you like to do? / I like reading / I like sewing / But I prefer to play.",
          ],
          keyWords: ["swimming", "drawing", "cook", "running", "fishing", "sing", "reading", "sewing", "play"],
        },
        {
          kind: "writingTask",
          title: "Writing · My favourite gadget and how I use it",
          intro:
            "Write a short paragraph about a gadget you use every day (a desktop computer, tablet, smart phone or E-book). Say how often you use it, what you use it for, and give one rule for using it safely.",
          bank: [
            "desktop / tablet / smart phone / E-book",
            "I use it … a day",
            "connect to the Internet",
            "search for information",
            "do my homework",
            "Don't share your password",
          ],
          modelTitle: "Planning frame",
          model: [
            "My favourite gadget is my … I use it … every day. I use it to … Always remember to … Don't …",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My favourite gadget is my family's desktop computer. I use it for about one hour a day after I finish my school lessons. First, I turn on the computer and connect to the Internet with our router. I use it to search for information for my homework, read E-books and sometimes send emails to my cousin in another city. On the weekend, I also play educational games and watch science videos. I always save my work before I turn off the computer. My parents remind me to follow Internet safety rules: never talk to strangers online and never share my password with anyone.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I have got a small blue tablet, and it is my favourite piece of technology. I can carry it easily to my desk or into the living room. I use it every evening for forty-five minutes. I love using my tablet to read interesting E-books, practise English words and draw colourful pictures. Sometimes my mother lets me make a video call to my grandparents using the camera on the tablet. I never bring food or drinks near my screen because I want to keep it clean and safe. I also put it away before bedtime so I can sleep well every night.",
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
          src: wbGadgets,
          alt: "Six black-and-white gadget drawings: a VR headset, an E-book reader, a tablet, a webcam, a smart watch, and a Wi-Fi router.",
          caption: "Workbook gadget pictures for the matching task",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match",
          intro:
            "Workbook page 34, exercise 1. Match each description on the left with the correct gadget from the picture above. All six gadgets are used.",
          rightPool: ["VR", "E-book", "tablet", "webcam", "smart watch", "router"],
          pairs: [
            { left: "1 You use it to surf the net and play games. You can carry it.", answer: "tablet" },
            { left: "2 You wear it on your hand and use it to surf the net.", answer: "smart watch" },
            { left: "3 You use it to connect to the Internet.", answer: "router" },
            { left: "4 Electronic book.", answer: "E-book" },
            { left: "5 You play games like in real life.", answer: "VR" },
            { left: "6 It helps you to make video calls on your computer.", answer: "webcam" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Computer lab rules",
          intro: "Workbook page 34, exercise 2. Hello everybody! Before you go into the computer lab, there are things you need to know.",
          paragraphs: [
            "Read these rules carefully before using the school computer lab:",
          ],
          bullets: [
            "Clean your hands.",
            "Come into the lab quietly.",
            "Open your file only.",
            "Put your chair back in place.",
            "Don't bring food or drinks to the lab.",
            "Listen to the directions and follow them.",
            "Save your work.",
            "Treat computers with care.",
          ],
          keyWords: ["clean", "quietly", "file", "directions", "save", "care"],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Write true (T) or false (F)",
          intro: "Workbook page 34, exercise 2a. Answer from the computer lab rules.",
          variant: "tf",
          items: [
            { label: "1", prompt: "You can speak loudly in the lab.", answer: "F — “Come into the lab quietly.”" },
            { label: "2", prompt: "You can open others files.", answer: "F — “Open your file only.”" },
            { label: "3", prompt: "Eat and drink outside the computer lab.", answer: "T — “Don't bring food or drinks to the lab.”" },
            { label: "4", prompt: "Listen to what your teacher says.", answer: "T — “Listen to the directions and follow them.”" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Add two rules for the computer lab",
          intro: "Workbook page 34, exercise 2b. Write two more useful rules using imperatives.",
          variant: "open",
          items: [
            { label: "1", prompt: "Rule 1:", answerLabel: "Suggested rule", answer: "Turn off the computer before you leave. (answers vary)" },
            { label: "2", prompt: "Rule 2:", answerLabel: "Suggested rule", answer: "Don't run inside the computer lab. / Ask the teacher for help if there is a problem. (answers vary)" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and choose the speaker",
          intro:
            "Workbook page 35, exercise 3a. Listen to the platform's script (your teacher reads it) and choose the right speaker — Lily, Dan or Rita.",
          variant: "mcq",
          items: [
            { label: "1", prompt: "“I play games.”", options: ["a Lily", "b Dan", "c Rita"], answer: "b Dan" },
            { label: "2", prompt: "“I have a smart phone.”", options: ["a Dan", "b Lily", "c Rita"], answer: "b Lily" },
            { label: "3", prompt: "“I write messages very well.”", options: ["a Rita", "b Dan", "c Lily"], answer: "a Rita" },
            { label: "4", prompt: "“I like sharing my photos.”", options: ["a Rita", "b Lily", "c Dan"], answer: "b Lily" },
          ],
          note:
            "Script: “Dan: I have a computer at home, and I play games on it at the weekend — not every day. Rita: I don't have a smart phone yet, I use my tablet to write messages. I write messages very well! Lily: I have a smart phone. I love taking photos with my mobile and sharing them with my family and close friends only — not everybody.”",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Write true (T) or false (F)",
          intro: "Workbook page 35, exercise 3b. Answer from the listening script above.",
          variant: "tf",
          items: [
            { label: "1", prompt: "Rita has a smart phone.", answer: "F — She uses her tablet; Lily has the smart phone." },
            { label: "2", prompt: "Dan can play on his computer every day.", answer: "F — He plays on it at the weekend, not every day." },
            { label: "3", prompt: "Lily likes taking photos with her mobile.", answer: "T — “I love taking photos with my mobile.”" },
            { label: "4", prompt: "Everybody can see the photos that Lily shares.", answer: "F — She shares them with her family and close friends only." },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match the verbs with the phrases",
          intro:
            "Workbook page 35, exercise 4. Match each verb on the left with the correct ending on the right. Every phrase is used once.",
          rightPool: [
            "the email address",
            "the Internet",
            "the music",
            "online",
            "to the Internet",
            "your work",
            "the computer",
          ],
          pairs: [
            { left: "turn off", answer: "the computer" },
            { left: "download", answer: "the music" },
            { left: "search", answer: "the Internet" },
            { left: "save", answer: "your work" },
            { left: "study", answer: "online" },
            { left: "connect", answer: "to the Internet" },
            { left: "type", answer: "the email address" },
          ],
        },
        {
          kind: "image",
          src: wbWebsitesKids,
          alt: "Line drawing of a girl asking a boy at a laptop: What kind of websites do you like best? The boy answers: Websites with information about science are my favourite.",
          caption: "Ask and answer about your favourite websites",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro: "Workbook page 35, exercise 5. Practise the dialogue with a partner and give your own answer.",
          variant: "open",
          items: [
            { label: "1", prompt: "What kind of websites do you like best?", answerLabel: "Book model", answer: "Websites with information about science are my favourite. (answers vary)" },
            { label: "2", prompt: "Your turn: What about your friend?", answerLabel: "Suggested answer", answer: "He / She likes websites about animals and history. (answers vary)" },
          ],
        },
        {
          kind: "image",
          src: wbSafetyGirl,
          alt: "Line drawing of a smiling girl wearing headphones and typing on a laptop with a book and a CD beside her.",
          caption: "Internet safety — good ideas and bad ideas",
        },
        {
          kind: "sortBoard",
          title: "Reading · Internet safety — Good idea or Bad idea",
          intro:
            "Workbook page 36, exercise 6. Sort all eight online habits into the right column: Good idea ✓ or Bad idea ✗.",
          bank: [
            "Think before you type.",
            "Don't share your personal information.",
            "Tell your password to your friends.",
            "Talk to strangers.",
            "Share nice things.",
            "Tell your parents when you see things you don't like.",
            "Trust all the information.",
            "Write bad words.",
          ],
          columns: [
            { label: "Good idea ✓", hint: "Safe and kind online habits", tone: "teal" },
            { label: "Bad idea ✗", hint: "Unsafe or unkind habits", tone: "vermilion" },
          ],
          items: [
            { prompt: "Think before you type.", answer: "Good idea ✓" },
            { prompt: "Don't share your personal information.", answer: "Good idea ✓" },
            { prompt: "Tell your password to your friends.", answer: "Bad idea ✗" },
            { prompt: "Talk to strangers.", answer: "Bad idea ✗" },
            { prompt: "Share nice things.", answer: "Good idea ✓" },
            { prompt: "Tell your parents when you see things you don't like.", answer: "Good idea ✓" },
            { prompt: "Trust all the information.", answer: "Bad idea ✗" },
            { prompt: "Write bad words.", answer: "Bad idea ✗" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct option",
          intro: "Workbook page 36, exercise 7. Choose the right word in brackets for each safety rule or instruction.",
          variant: "mcq",
          items: [
            { label: "1", prompt: "(Share / Don't share) your house address online.", options: ["Share", "Don't share"], answer: "Don't share" },
            { label: "2", prompt: "(Listen / Don't listen) to what the teacher says.", options: ["Listen", "Don't listen"], answer: "Listen" },
            { label: "3", prompt: "(Spend / Don't spend) hours playing games.", options: ["Spend", "Don't spend"], answer: "Don't spend" },
            { label: "4", prompt: "(Click / Press) on the icon to download the file.", options: ["Click", "Press"], answer: "Click" },
            { label: "5", prompt: "Don't turn (on / off) the computer before you save your work.", options: ["on", "off"], answer: "off" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Help Lily email her homework to her teacher",
          intro:
            "Workbook page 36, exercise 8. Lily wants to send her homework to her teacher's email, but she doesn't know how. Tell her what to do step by step using sequence words and imperatives.",
          bank: [
            "First, turn on …",
            "Second, connect to …",
            "Next, type …",
            "Then, click on subject …",
            "After that, add / attach …",
            "Finally, check your spelling and click send",
          ],
          modelTitle: "The start from the book",
          model: ["First …………………………………………………………………………………………"],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "First, turn on your computer and wait until it is ready. Second, connect to the Internet using the router and open your email webpage. Next, click on New Message and type your teacher's email address carefully in the To box. Then, click on Subject and write what the email is about, for example: English Homework from Lily. After that, type a polite short message to your teacher and click the paperclip icon to add your homework file from the computer. Now, check your spelling and make sure you attached the right file. Finally, click on Send and wait to see that the message is sent.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "First, save your homework file clearly on your desktop with your name so you can find it quickly. Second, turn on your Wi-Fi connection and open the email website. Next, write your teacher's email address in the space next to To. Then, move to the Subject line and type Science Homework for Sunday. After that, write a friendly note like Hello teacher, here is my homework, thank you. Attach your saved document and check your spelling with the abc button so there are no mistakes. Do not forget to check the address twice. Finally, click Send and turn off the computer when you finish.",
              ],
            },
          ],
        },
        /* ────────────────────── REVISION 2 (WB pp. 37–38) ────────────────────── */
        {
          kind: "sortBoard",
          title: "Revision · Classify the words",
          intro:
            "Revision 2 · Workbook page 37, exercise 1. Put each of the twelve words into the right column: Hobbies, Inventions, Music, or Technology. Each column takes three words.",
          bank: [
            "vaccination",
            "website",
            "printer",
            "tambourine",
            "Wi-Fi",
            "painting",
            "cooking",
            "radium",
            "drums",
            "flute",
            "singing",
            "touchpad",
          ],
          columns: [
            { label: "Hobbies", hint: "Free-time activities", tone: "ochre" },
            { label: "Inventions", hint: "From Unit 8", tone: "ink" },
            { label: "Music", hint: "Instruments from Unit 9", tone: "vermilion" },
            { label: "Technology", hint: "From Unit 10", tone: "teal" },
          ],
          items: [
            { prompt: "painting", answer: "Hobbies" },
            { prompt: "cooking", answer: "Hobbies" },
            { prompt: "singing", answer: "Hobbies" },
            { prompt: "vaccination", answer: "Inventions" },
            { prompt: "radium", answer: "Inventions" },
            { prompt: "Wi-Fi", answer: "Inventions" },
            { prompt: "tambourine", answer: "Music" },
            { prompt: "drums", answer: "Music" },
            { prompt: "flute", answer: "Music" },
            { prompt: "website", answer: "Technology" },
            { prompt: "printer", answer: "Technology" },
            { prompt: "touchpad", answer: "Technology" },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Revision · Read and match",
          intro: "Revision 2 · Workbook page 37, exercise 2. Match each question on the left with its answer on the right.",
          rightPool: [
            "a. Yes, I can.",
            "b. I like the violin.",
            "c. Exercise is good for me.",
            "d. I usually use Google.",
            "e. Thomas Edison did.",
          ],
          pairs: [
            { left: "1. What is good for your health?", answer: "c. Exercise is good for me." },
            { left: "2. Can you ride a bike?", answer: "a. Yes, I can." },
            { left: "3. Who invented the light bulb?", answer: "e. Thomas Edison did." },
            { left: "4. Which instrument do you prefer?", answer: "b. I like the violin." },
            { left: "5. How do you search online?", answer: "d. I usually use Google." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Choose the correct preposition",
          intro: "Revision 2 · Workbook page 37, exercise 3. Choose the right word in brackets.",
          variant: "mcq",
          items: [
            { label: "1", prompt: "She is good (in / at) playing the oud.", options: ["in", "at"], answer: "at" },
            { label: "2", prompt: "Turn (on / off) the computer and log on.", options: ["on", "off"], answer: "on" },
            { label: "3", prompt: "Graham Bell is the inventor (of / by) the telephone.", options: ["of", "by"], answer: "of" },
            { label: "4", prompt: "Eating too many sweets is bad (for / on) you.", options: ["for", "on"], answer: "for" },
            { label: "5", prompt: "He is interested (about / in) cooking.", options: ["about", "in"], answer: "in" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Choose a, b, or c",
          intro: "Revision 2 · Workbook page 38, exercise 4. Choose the correct answer to complete each sentence.",
          variant: "mcq",
          items: [
            { label: "1", prompt: "Lana can ……………… a bike.", options: ["a. ride", "b. rides", "c. riding"], answer: "a. ride" },
            { label: "2", prompt: "……………… get enough sleep?", options: ["a. Why don't you", "b. should", "c. shouldn't"], answer: "a. Why don't you" },
            { label: "3", prompt: "They are going to go to the theatre ……………… .", options: ["a. yesterday", "b. always", "c. next week"], answer: "c. next week" },
            { label: "4", prompt: "……………… turn on the computer. It's time to go to bed.", options: ["a. Don't", "b. Doesn't", "c. Didn't"], answer: "a. Don't" },
            { label: "5", prompt: "He didn't ……………… to Tartous last holiday.", options: ["a. travel", "b. travelled", "c. travelling"], answer: "a. travel" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Revision · Read and draw your favourite",
          intro: "Revision 2 · Workbook page 38, exercise 5. In your notebook, draw one favourite food for each group below, then compare with the suggested examples.",
          variant: "open",
          items: [
            { label: "1", prompt: "grain", answerLabel: "Example", answer: "bread, rice or pasta (answers vary)" },
            { label: "2", prompt: "fruit", answerLabel: "Example", answer: "apple, orange or banana (answers vary)" },
            { label: "3", prompt: "dairy products", answerLabel: "Example", answer: "milk, cheese or yoghurt (answers vary)" },
            { label: "4", prompt: "vegetable", answerLabel: "Example", answer: "tomato, carrot or cucumber (answers vary)" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Revision 2 — What is your favourite hobby? Why?",
          intro:
            "Revision 2 · Workbook page 38, exercise 6. Write about your favourite hobby and explain why you like it.",
          bank: [
            "My favourite hobby is …",
            "I like … because …",
            "I usually …",
            "I am good at …",
            "in my free time",
          ],
          modelTitle: "Question from the book",
          model: ["What is your favourite hobby? Why?"],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My favourite hobby is reading adventure stories and E-books. I usually read for half an hour every evening before I go to bed, and I spend more time reading on the weekend. I like reading because it teaches me new English words and takes me to exciting places around the world. I am good at remembering the characters and telling the story to my younger brother afterwards. Sometimes I borrow books from the school library, and sometimes I read on my family's tablet. It is a quiet, healthy hobby that helps me learn more every single day.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My favourite hobby is painting and drawing pictures of nature. In my free time on Saturday afternoon, I sit near the window with my notebook, pencils and watercolours. I love painting because it makes me feel calm, happy and creative after a busy week at school. I am interested in drawing trees, flowers, birds and colourful sunsets. Last month I painted a big picture of our town park, and my art teacher put it on the classroom wall. I am also good at mixing colours, and I hope to become a great artist when I grow up.",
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
        { en: "technology", ar: "تكنولوجيا" },
        { en: "computer", ar: "حاسوب" },
        { en: "desktop", ar: "حاسوب مكتبي" },
        { en: "VR", ar: "الواقع الافتراضي" },
        { en: "smart phone", ar: "هاتف ذكي" },
        { en: "webcam", ar: "كاميرا ويب" },
        { en: "smart watch", ar: "ساعة ذكية" },
        { en: "router", ar: "راوتر / موجّه الإنترنت" },
        { en: "tablet", ar: "جهاز لوحي (تابلت)" },
        { en: "E-book", ar: "كتاب إلكتروني" },
        { en: "Internet", ar: "الإنترنت" },
        { en: "Wi-Fi", ar: "واي فاي" },
        { en: "information", ar: "معلومات" },
        { en: "email", ar: "بريد إلكتروني" },
        { en: "webpage", ar: "صفحة ويب" },
        { en: "website", ar: "موقع إلكتروني" },
        { en: "message", ar: "رسالة" },
        { en: "subject", ar: "موضوع (البريد)" },
        { en: "address", ar: "عنوان" },
        { en: "icon", ar: "أيقونة" },
        { en: "file", ar: "ملف" },
        { en: "gadget", ar: "جهاز / أداة إلكترونية" },
        { en: "calculator", ar: "آلة حاسبة" },
        { en: "computer lab", ar: "مختبر الحاسوب" },
        { en: "password", ar: "كلمة المرور" },
        { en: "account", ar: "حساب" },
        { en: "spelling", ar: "إملاء" },
        { en: "to turn on", ar: "يشغّل" },
        { en: "to turn off", ar: "يطفئ" },
        { en: "to click on", ar: "ينقر على" },
        { en: "to type", ar: "يكتب على لوحة المفاتيح" },
        { en: "to send", ar: "يرسل" },
        { en: "to download", ar: "يحمّل / ينزّل" },
        { en: "to connect", ar: "يتصل" },
        { en: "to save", ar: "يحفظ" },
        { en: "to print", ar: "يطبَع" },
        { en: "to search", ar: "يبحث" },
        { en: "to share", ar: "يشارك" },
        { en: "to surf the Internet", ar: "يتصفح الإنترنت" },
        { en: "king", ar: "ملك" },
        { en: "bank", ar: "مصرف / بنك" },
        { en: "sink", ar: "مغسلة / حوض" },
      ],
      grammar: [
        {
          title: "Imperatives — affirmative and negative instructions",
          explanation:
            "We use the imperative to give clear instructions, rules and safety advice — for example, how to use a computer, how to behave in the computer lab, and how to stay safe online. The affirmative imperative starts directly with the base form of the verb (no subject, no -s, no -ing): “Turn on the computer.” · “Click on the icon.” · “Save your work.”\n\nThe negative imperative puts Don't directly before the base verb: “Don't write quickly.” · “Don't bring food or drinks to the lab.” · “Don't share your house address online.” Notice that we always use the base form after Don't as well — never “Don't writes” or “Don't playing”. For polite advice inside the class, we can add please at the beginning or end: “Listen to the directions, please.”",
          examples: [
            { en: "Turn on the computer and connect to the Internet.", ar: "شغّل الحاسوب واتصل بالإنترنت." },
            { en: "Click on the icon to download the file.", ar: "انقر على الأيقونة لتحميل الملف." },
            { en: "Don't turn off the computer before you save your work.", ar: "لا تطفئ الحاسوب قبل أن تحفظ عملك." },
            { en: "Don't share your personal information online.", ar: "لا تشارك معلوماتك الشخصية عبر الإنترنت." },
          ],
        },
        {
          title: "Sequence words — giving step-by-step instructions",
          explanation:
            "When we explain how to do something with several steps (like sending an email, downloading a game, or buying tickets online), we put a sequence word at the start of each imperative sentence so the listener knows the exact order. The most common sequence words in Unit 10 are: First, Second, Next, Then, After that, Now, and Finally.\n\nPut a comma right after each sequence word, followed by the imperative verb: “First, turn on the computer.” · “Finally, click on send.” Always start with First, use Next / Then / After that in the middle (they can change places with each other), and close the instructions with Finally.",
          examples: [
            { en: "First, turn on the computer. Second, open the webpage.", ar: "أولاً، شغّل الحاسوب. ثانياً، افتح صفحة الويب." },
            { en: "Next, type your friend's email address in the space.", ar: "بعد ذلك، اكتب عنوان البريد الإلكتروني لصديقك في الفراغ." },
            { en: "Then, click on subject and write what the email is about.", ar: "ثم انقر على الموضوع واكتب عن ماذا يدور البريد." },
            { en: "Finally, click on send.", ar: "أخيراً، انقر على إرسال." },
          ],
        },
        {
          title: "Asking about frequency and purpose (How often / What … for?)",
          explanation:
            "To ask how frequently someone uses a gadget, we use How often + do / does + subject + base verb: “How often do you use your computer?” Answer with a time expression such as two hours a day, every evening, or once a week.\n\nTo ask about the purpose of a gadget, we use What + do / does + subject + use it for? Answer with the verb that shows the action: “I play games and I sometimes do my homework.” Or with to + base verb: “I use it to send emails and search the Internet.” Remember to switch do to does for he / she / it: “How often does Lily use her tablet?”",
          examples: [
            { en: "How often do you use your computer? — I use it two hours a day.", ar: "كم مرة تستخدم حاسوبك؟ — أستخدمه ساعتين في اليوم." },
            { en: "What do you use it for? — I play games and do my homework.", ar: "لماذا تستخدمه؟ — ألعب الألعاب وأؤدي واجبي المنزلي." },
            { en: "People can use smart phones to email and surf the Internet.", ar: "يمكن للناس استخدام الهواتف الذكية للمراسلة وتصفح الإنترنت." },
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
          title: "Lesson Test · Unit 10 · Technology",
          intro:
            "Ten questions from Unit 10 and Revision 2 — gadgets, sending an email, imperatives, Internet safety, the reading “Computers”, and pronunciation. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Which gadget helps you to make video calls on your computer?",
              options: ["Router", "Webcam", "E-book", "Calculator"],
              answer: "Webcam",
              explanation: "Workbook Ex 1: A webcam helps you to make video calls on your computer.",
            },
            {
              prompt: "Which gadget do you use to connect to the Internet?",
              options: ["Router", "Desktop", "E-book", "Smart watch"],
              answer: "Router",
              explanation: "Workbook Ex 1: You use a router to connect to the Internet.",
            },
            {
              prompt: "What is the FIRST step when you send an email?",
              options: [
                "Click on send",
                "Check your spelling",
                "Turn on the computer",
                "Type your email message",
              ],
              answer: "Turn on the computer",
              explanation: "PB Ex 2: “1. First, turn on the computer.”",
            },
            {
              prompt: "According to the reading, how big were the first computers?",
              options: [
                "The size of a book",
                "The size of a room",
                "The size of a smart phone",
                "The size of a watch",
              ],
              answer: "The size of a room",
              explanation: "“The first computers were very big. They were the size of a room!”",
            },
            {
              prompt: "Today, computers are …………… they were in the past.",
              options: ["bigger than", "the same as", "smaller than", "more expensive than"],
              answer: "smaller than",
              explanation: "“Today computers are smaller and cheaper.”",
            },
            {
              prompt: "Choose the correct instruction:",
              options: [
                "Don't sharing your password.",
                "Don't share your password.",
                "Don't shares your password.",
                "Not share your password.",
              ],
              answer: "Don't share your password.",
              explanation: "Negative imperatives use Don't + base verb: Don't share.",
            },
            {
              prompt: "Which rule is a GOOD idea for Internet safety?",
              options: [
                "Talk to strangers online",
                "Tell your password to your friends",
                "Write bad words",
                "Think before you type",
              ],
              answer: "Think before you type",
              explanation: "Workbook Ex 6: “Think before you type” is a good idea; the others are bad ideas.",
            },
            {
              prompt: "Don't turn …………… the computer before you save your work.",
              options: ["on", "off", "in", "at"],
              answer: "off",
              explanation: "Workbook Ex 7: Don't turn off the computer before you save your work.",
            },
            {
              prompt: "In Revision 2, which instrument is Peter going to play at Smile Theatre?",
              options: ["The violin", "The flute", "The piano", "The drums"],
              answer: "The piano",
              explanation: "Tom says: “He is going to play the piano.”",
            },
            {
              prompt: "Which word ends with the /ŋk/ sound (like bank and pink)?",
              options: ["king", "ring", "swing", "sink"],
              answer: "sink",
              explanation: "sink ends with /ŋk/ (like bank and pink); king, ring and swing end with /ŋ/.",
            },
          ],
        },
      ],
    },
  ],
};
