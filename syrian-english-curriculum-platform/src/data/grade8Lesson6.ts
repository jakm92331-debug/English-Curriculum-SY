import type { Lesson } from "./curriculum";
import dreamsPhotos from "../assets/g8-l6-p1-dreams-photos.jpg";
import bezosPhoto from "../assets/g8-l6-p1-bezos.jpg";
import socialBanner from "../assets/g8-l6-p4-social-banner.jpg";
import socialPoster from "../assets/g8-l6-p4-social-poster.jpg";
import brainHead from "../assets/g8-l6-p5-brain-head.jpg";
import brainDark from "../assets/g8-l6-p5-brain-dark.jpg";
import brainPink from "../assets/g8-l6-p5-brain-pink.jpg";
import decodeCritters from "../assets/g8-l6-p5-decode-critters.jpg";
import lochPhoto from "../assets/g8-l6-r1-loch.jpg";
import phonesArt from "../assets/g8-l6-w1-phones.jpg";
import chatsArt from "../assets/g8-l6-w1-chats.jpg";
import wordGrid from "../assets/g8-l6-w2-word-grid.jpg";
import tomCar from "../assets/g8-l6-w4-tom-car.jpg";
import celebrationPhotos from "../assets/g8-l6-w5-celebration-photos.jpg";
import holiHands from "../assets/g8-l6-w5-holi-hands.jpg";

/* =========================================================================
   GRADE 8 · LESSON 6 — UNIT 6 · DREAM AND REALITY
   Student's Book pp. 40–44 + Review 1 pp. 46–48 · Workbook pp. 22–29
   (Workbook pp. 26–29 are Progress test 1)
   ========================================================================= */

export const GRADE_8_LESSON_6: Lesson = {
  id: "g8-l6",
  number: 6,
  title: "Unit 6 · Dream and Reality",
  sections: [
    /* ─────────────────────────── STUDENT'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Student's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Dream and Reality",
          subtitle: "Student's Book · Unit 6 opening",
          quotes: [
            {
              text: "The future belongs to those who believe in the beauty of their dreams.",
              author: "Eleanor Roosevelt",
            },
            {
              text: "All our dreams can come true, if we have the courage to pursue them.",
              author: "Walt Disney",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer some questions about a famous person.",
            "Reading: dreams can come true.",
            "Vocabulary: related to journeys (as printed in the book — the vocabulary tasks in this unit are about adjectives and adverbs, and about social media).",
            "Grammar: question words.",
            "Listening: a dialogue about using social media.",
            "Writing: using linking words.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · A famous person",
          intro: "Work with a partner to answer the following questions.",
          variant: "open",
          items: [
            {
              prompt: "1- Name a famous person you know or have read about.",
              answer:
                "Answers will vary. Example: I know Jeff Bezos, the founder of Amazon.",
            },
            {
              prompt: "2- What did he do?",
              answer:
                "He started an online shopping company that changed the way people buy things all over the world.",
            },
            {
              prompt: "3- What was he/she doing before he/she became so famous?",
              answer:
                "He was working with computers and selling books from the backyard of his parents' house before he became famous.",
            },
            {
              prompt: "4- Tell your classmates about this person.",
              answer:
                "Answers will vary. Example: Jeff Bezos was a computer nerd who followed his dream, took many risks and became a world-changing industrialist.",
            },
          ],
        },
        {
          kind: "image",
          src: dreamsPhotos,
          alt: "Two photographs side by side: a modern domed garden building among glass towers, and the glass office building of Amazon with its logo.",
          caption: "Online shopping giants: a futuristic business centre and the Amazon offices",
        },
        {
          kind: "readingPassage",
          title: "Reading · Dreams can come true",
          intro: "Read the text and do the tasks below.",
          paragraphs: [
            "Amazon's business made online shopping so easy and convenient that customers won't think twice to use it. “Buy now with one click”.",
            "Why has Amazon been so successful? Much of it has to do with Jeff Bezos, the founder of this company, whose unique combination of character, personality and business strategy has driven Amazon to the top of the online trade world. Bezos rose from a computer nerd to a world-changing industrialist.",
            "Jeff Bezos is one of the richest men in the world, he is certainly an expert in business and a brilliant industry founder. He followed his dream to establish the largest marketing site in the world. With a humble help from his parents he started his project from their garage. From a young boy selling books at the backyard of his parent's house, Bezos took many risks to make his own dream come true. Many people wrote books containing advice from Bezos himself about how to start up a business, and turning your dreams into realities.",
          ],
          keyWords: [
            "convenient",
            "unique",
            "trade",
            "humble",
            "industrialist",
            "garage",
            "risks",
            "advice",
          ],
        },
        {
          kind: "image",
          src: bezosPhoto,
          alt: "A photograph of Jeff Bezos in a dark suit and tie, standing in front of a whiteboard covered with writing.",
          caption: "Jeff Bezos, the founder of Amazon",
        },
        {
          kind: "glossary",
          title: "Key Words",
          items: [
            { term: "convenient", meaning: "suitable" },
            { term: "unique", meaning: "very special or unusual" },
            { term: "trade", meaning: "the activity of selling and buying goods" },
            { term: "humble", meaning: "simple but useful" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading task 1 · Answer the following questions",
          variant: "qa",
          items: [
            {
              prompt: "1- In what way did Amazon change the trade?",
              answer:
                "Amazon's business made online shopping so easy and convenient that customers won't think twice to use it — “Buy now with one click”.",
            },
            {
              prompt: "2- What was Jeff Bezos' first job?",
              answer:
                "He was a young boy selling books at the backyard of his parent's house.",
            },
            {
              prompt: "3- How did his parents help him?",
              answer:
                "They gave him a humble help: he started his project from their garage.",
            },
            {
              prompt: "4- Was it easy for Bezos to fund his business? Explain.",
              answer:
                "No, it was not easy. He started small from his parents' garage and took many risks to make his own dream come true.",
            },
            {
              prompt: "5- What lesson can people learn from Jeff Bezos' life?",
              answer:
                "If you follow your dream, work hard and take risks, your dreams can come true — Bezos rose from a computer nerd to a world-changing industrialist.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title:
            "Reading task 2 · Rewrite the following sentences to correct the wrong information",
          intro:
            "Rewrite the following sentences to correct the wrong information.",
          variant: "fill",
          items: [
            {
              prompt:
                "1- Amazon's business made online ticket-booking so easy and convenient for passengers.",
              answer:
                "Amazon's business made online shopping so easy and convenient that customers won't think twice to use it.",
            },
            {
              prompt:
                "2- Jeff Bezos is a professional musician and a brilliant fashion designer.",
              answer:
                "Jeff Bezos is the founder of Amazon, an expert in business and a brilliant industry founder.",
            },
            {
              prompt: "3- Jeff Bezos didn't get any support from his family.",
              answer:
                "Jeff Bezos got a humble help from his parents, and he started his project from their garage.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary A · Complete the table",
          intro:
            "Complete the table. The first one is done for you. (Adjective → Adverb)",
          variant: "fill",
          items: [
            {
              label: "1- convenient (done)",
              prompt: "convenient → ?",
              answerLabel: "Answer",
              answer: ["conveniently"],
            },
            { label: "2- brilliant", prompt: "brilliant → ?", answer: "brilliantly" },
            { label: "3- certain", prompt: "certain → ?", answer: "certainly" },
            { label: "4- humble", prompt: "humble → ?", answer: "humbly" },
            {
              label: "5- successful",
              prompt: "successful → ?",
              answer: "successfully",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary B · Select the right word in brackets",
          variant: "mcq",
          items: [
            {
              prompt: "1- The goalkeeper played (brilliant - brilliantly).",
              options: ["brilliant", "brilliantly"],
              answer: "brilliantly",
            },
            {
              prompt: "2- Fruit is a (convenient - conveniently) source of vitamins.",
              options: ["convenient", "conveniently"],
              answer: "convenient",
            },
            {
              prompt: "3- He is a modest and (humbly - humble) man.",
              options: ["humbly", "humble"],
              answer: "humble",
            },
            {
              prompt:
                "4- Ahmad (successful - successfully) completed a master's degree.",
              options: ["successful", "successfully"],
              answer: "successfully",
            },
            {
              prompt:
                "5- I (certainly - certain) never expect to become a writer.",
              options: ["certainly", "certain"],
              answer: "certainly",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Grammar A · Match the questions in A with the correct answers in B",
          intro: "Match the questions in A with the correct answers in B.",
          rightPool: [
            "a- All our friends.",
            "b- Two kilograms.",
            "c- Maths.",
            "d- Underground.",
            "e- In Damascus.",
          ],
          pairs: [
            { left: "1- What are you studying at school?", answer: "c- Maths." },
            {
              left: "2- Which is the quickest way to the university?",
              answer: "d- Underground.",
            },
            {
              left: "3- Who did you meet at the party?",
              answer: "a- All our friends.",
            },
            { left: "4- Where do you live?", answer: "e- In Damascus." },
            {
              left: "5- How much rice did you buy?",
              answer: "b- Two kilograms.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar B · Choose the correct question word",
          intro:
            "Choose the correct question word to complete the sentences: How many · What · Why · Who · When",
          variant: "mcq",
          items: [
            {
              prompt: "1- .................. are you doing today? I'm visiting my friends.",
              options: ["How many", "What", "Why", "Who", "When"],
              answer: "What",
            },
            {
              prompt: "2- .................. won the golden prize? Sami did.",
              options: ["How many", "What", "Why", "Who", "When"],
              answer: "Who",
            },
            {
              prompt:
                "3- .................. players are there in the hotel? There are 30 players.",
              options: ["How many", "What", "Why", "Who", "When"],
              answer: "How many",
            },
            {
              prompt:
                "4- .................. do they plant trees? To make their garden more beautiful.",
              options: ["How many", "What", "Why", "Who", "When"],
              answer: "Why",
            },
            {
              prompt: "5- .................. can I see the doctor? At seven today.",
              options: ["How many", "What", "Why", "Who", "When"],
              answer: "When",
            },
          ],
          note: "Every question word in the box is used once.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · A · Choose the correct answer",
          intro:
            "Listen to the dialogue between Julie and Jude and do the tasks. The recording is not part of this page yet, so the dialogue is printed below as a transcript: read it, then answer.",
          image: {
            src: socialBanner,
            alt: "An illustration of young people dancing and raising their hands beside a sign that reads “Negative effects of social media on teenagers and youth”.",
            caption: "Negative effects of social media on teenagers and youth",
          },
          variant: "mcq",
          items: [
            {
              prompt: "1- Julie thinks that using social media is.................. .",
              options: ["a- unacceptable", "b- horrible", "c- lovely"],
              answer: "b- horrible",
            },
            {
              prompt: "2- Jude .................. with Julie.",
              options: ["a- disagrees", "b- agrees", "c- fights"],
              answer: "b- agrees",
            },
            {
              prompt:
                "3- Jude always asks her parents to allow her to.................. .",
              options: [
                "a- post a photo",
                "b- invite her friends",
                "c- make a phone call",
              ],
              answer: "a- post a photo",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title:
            "Listening · B · Decide if the following sentences are True /T/ or False /F/",
          variant: "tf",
          items: [
            {
              prompt: "1- The girls were talking about Snapchat.",
              answer:
                "False — they were talking about the negative effects of social media in general (Facebook, Instagram, WhatsApp and other apps).",
            },
            {
              prompt:
                "2- Jude thinks we shouldn't post kids' photos on our online profile.",
              answer: "True",
            },
            {
              prompt: "3- We should be careful when taking personal photos.",
              answer: "True",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening transcript · Julie and Jude",
          intro:
            "This transcript stands in for the recording until the audio is supplied. All the answers above come from it.",
          paragraphs: [
            "Julie: Hi Jude. What are you reading?",
            "Jude: Hi Julie. It's a report about the negative effects of social media on teenagers and youth.",
            "Julie: I think using social media is horrible for us. We spend hours on our phones every day, and we forget our homework and our real friends.",
            "Jude: I agree with you. And there is another problem: people share everything online. I always ask my parents to allow me to post a photo before I put it on my online profile.",
            "Julie: That's very sensible.",
            "Jude: I think we shouldn't post kids' photos on our online profile at all. We should be careful when we take personal photos, and we should never share our friends' photos without asking them.",
            "Julie: You're right. Let's make a school poster about the negative effects of social media on teenagers and youth.",
          ],
        },
        {
          kind: "image",
          src: socialPoster,
          alt: "A poster showing a girl's face behind the logos of Facebook, Snapchat, Twitter and Instagram, with the title “Negative Effects of Social Media on Teenagers”.",
          caption: "A school poster about the negative effects of social media",
        },
        {
          kind: "writingTask",
          title: "Writing · A biography of Mark Zuckerberg",
          intro:
            "C - Link the following information about Mark Zuckerberg to form a biography. Use linking words (first, then, later, after that, finally, however, so).",
          modelTitle: "The information from the Student's Book",
          model: [
            "Surname: Mark Eliot Zuckerberg",
            "Born: May 14th, 1984",
            "Known for: co-founding Facebook",
            "Home town: Dobbs Ferry, New York, US",
            "Family: brothers 2 / sisters 2 (as printed in the book)",
            "Achievements: launched Facebook from his dormitory room on February 4th, 2004; since 2010, Time magazine has named Zuckerberg among the 100 wealthiest people in the world.",
          ],
          bank: [
            "First, …",
            "Then, …",
            "Later, …",
            "After that, …",
            "Finally, …",
            "however",
            "so",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Mark Elliot Zuckerberg is one of the most famous names in the technology world today. He was born on May 14th, 1984, in Dobbs Ferry, New York, in the United States, and he grew up in a family of two brothers and two sisters. First, he was a clever student who loved computers and designed small programs for fun. Then, at Harvard University, he had a great idea. Later, on February 4th, 2004, he launched Facebook from his dormitory room. After that, the website grew very quickly, and Zuckerberg became known for co-founding the biggest social media site in the world. Finally, since 2010, Time magazine has named him among the 100 wealthiest people in the world.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Have you ever used Facebook? If your answer is yes, you should know Mark Eliot Zuckerberg. He was born on May 14th, 1984, in Dobbs Ferry, New York, US, and he has two brothers and two sisters. First, he was a university student who loved computers. Then, on February 4th, 2004, he launched Facebook from his dormitory room, and he is known today for co-founding it. His idea changed the way people communicate worldwide. However, his road was not easy, because he worked day and night to improve his website. So, his dream came true: since 2010, Time magazine has named him among the 100 wealthiest people in the world.",
              ],
            },
          ],
        },
        {
          kind: "image",
          src: brainDark,
          alt: "A dark photograph of a human head in profile with a glowing, colourful brain inside it.",
          caption: "The human brain: the control centre of memory",
        },
        {
          kind: "exerciseGroup",
          title: "Focus on Biology · Discuss with a partner",
          intro: "With a partner discuss the following questions.",
          image: {
            src: brainHead,
            alt: "A colourful illustration of a human head in profile with a glowing brain, beside a dark photograph of a brain with coloured regions.",
            caption: "Biology: how does the brain remember?",
          },
          variant: "open",
          items: [
            {
              prompt: "1- Do you usually forget things? Why?",
              answer:
                "Answers will vary. Example: Yes, I sometimes forget small things, because I don't write them down and I go to bed late.",
            },
            {
              prompt: "2- How can you improve your memory?",
              answer:
                "Answers will vary. Example: I can improve my memory by sleeping enough, eating healthy food, reading every day and practising what I learn.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Memory",
          intro: "Read the following text and do the task below.",
          paragraphs: [
            "Your brain is like a muscle - use it or lose it!",
            "The human brain is very small and light (only two percent of our total weight) but it needs about 20% of the oxygen that our body takes in. We can't think well if our brain isn't getting enough oxygen, so always make sure there is enough oxygen in the air when you need to learn or remember something! No one can remember everything, but everyone can learn how to improve their memory.",
          ],
          keyWords: ["brain", "muscle", "oxygen", "weight", "memory"],
        },
        {
          kind: "image",
          src: brainPink,
          alt: "A close-up photograph of a pink human brain on a pale pink background.",
          caption: "The brain is like a muscle — use it or lose it",
        },
        {
          kind: "exerciseGroup",
          title: "Refresh your memory · Decode the giraffe's message",
          intro:
            "The giraffe is trying to ask you something. Decode her message: change the (J) into (m), the (e) into (a), the (p) into (y), the (f) into (I), the (v) into (n), the (x) into (d), the (s) into (c), the (b) into (o), the (n) into (e) and the (q) into (t).",
          image: {
            src: decodeCritters,
            alt: "A giraffe and a brown bear standing next to a picture of two children by a house, under the coded message “JEP F EVX JPJB SBJN QB QNE?”.",
            caption: "The giraffe's coded message: JEP F EVX JPJB SBJN QB QNE?",
          },
          variant: "open",
          items: [
            {
              prompt:
                "1- Apply the ten changes to decode the message: JEP F EVX JPJB SBJN QB QNE?",
              answerLabel: "Answer",
              answer: [
                "JEP → May (J→m, e→a, p→y)",
                "F → I",
                "EVX → and (e→a, v→n, x→d)",
                "JPJB → mymo (J→m, p→y, b→o)",
                "SBJN → come (s→c, b→o, n→e)",
                "QB → to (q→t, b→o)",
                "QNE → tea (q→t, n→e, e→a)",
                "The decoded message: “May I and mymo come to tea?”",
              ],
            },
            {
              prompt: "2- What is the giraffe asking?",
              answer:
                "She is asking if she and her friend — the little bear, called Mymo — can come to tea.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Review 1 · Reading · A Scottish Summer Camp",
          intro: "Read the text and do the tasks below.",
          paragraphs: [
            "Summer camps are becoming more and more popular with young people, but what are they like? Last month, a school reporter called Sally Henshaw travelled to Loch Lomond, Scotland.",
            "“I travelled for about ten hours.” Finally, it was dark when the minibus drove past a sign, I heard someone saying ‘Welcome to Camp Lomond’. As soon as I heard that voice I just wanted to go indoors and jump into a nice, soft bed. However, the camp leaders had other ideas. We all had a barbecue, and then we sat around a campfire and talked. Finally, one of the leaders divided us into groups of three and said: “Now it's time to put up your tents”, I don't know how three of us managed to sleep in a tent the size of a single bed, but somehow we did.",
            "When we woke up the next day, my new friend Ingrid opened the front of the tent, and we all looked out. There was Loch Lomond. “Loch” means “lake” in Scottish, and Loch Lomond is one of the most beautiful places I've ever seen! That morning after breakfast, we went horse-riding around the lake.",
            "In the next few days, the camp organized different activities. Most sports activities are in the afternoon, and in the morning, you can choose lessons like drawing, chess, drama and cookery. I've never been very good at art and I'm not a great actress, so I went along to the cookery class. I love food. The best things about the camp were learning new things and making new friends. Finally, since I came home, Ingrid and I have been texting every day.",
          ],
          keyWords: [
            "camp",
            "reporter",
            "minibus",
            "barbecue",
            "campfire",
            "leaders",
            "tents",
            "Loch",
            "horse-riding",
            "cookery",
          ],
        },
        {
          kind: "image",
          src: lochPhoto,
          alt: "A photograph of a green tent on a grassy shore beside a sandy beach and a calm blue lake under a cloudy sky.",
          caption: "A tent by Loch Lomond in Scotland",
        },
        {
          kind: "exerciseGroup",
          title: "Review 1 · A · Choose the correct answer",
          variant: "mcq",
          items: [
            {
              prompt: "1- How did Sally feel when she first arrived?",
              options: [
                "a- She was tired and cold.",
                "b- She was angry with the camp leaders.",
                "c- She missed her family.",
              ],
              answer: "a- She was tired and cold.",
            },
            {
              prompt: "2- The next morning, Sally.................. .",
              options: [
                "a- saw something terrible.",
                "b- rode a horse for the first time.",
                "c- put up a tent.",
              ],
              answer: "b- rode a horse for the first time.",
            },
            {
              prompt: "3- What types of activities did Sally do at the camp?",
              options: [
                "a- art and sports.",
                "b- drama and art.",
                "c- sport and cooking.",
              ],
              answer: "c- sport and cooking.",
            },
            {
              prompt: "4- What happened after Sally came home from the camp?",
              options: [
                "a- Ingrid visited her.",
                "b- She made something for her parents.",
                "c- She sent messages to Ingrid.",
              ],
              answer: "c- She sent messages to Ingrid.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Review 1 · B · Complete the following sentences from the text",
          variant: "fill",
          items: [
            {
              prompt: "1- When the minibus drove past a sign,........................... .",
              answer:
                "I heard someone saying ‘Welcome to Camp Lomond’.",
            },
            {
              prompt: "2- The leaders divided us........................... .",
              answer: "into groups of three",
            },
            {
              prompt: "3- When we woke up the next day,........................... .",
              answer:
                "my new friend Ingrid opened the front of the tent, and we all looked out.",
            },
            {
              prompt: "4- Ingrid and I have been texting every day since........................... .",
              answer: "I came home",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Review 1 · Grammar 1 · Put the verbs in the correct tense",
          variant: "fill",
          items: [
            {
              prompt: "1- I..................(phone) Mary two minutes ago.",
              answer: "phoned",
            },
            { prompt: "2- He..................(study) every night.", answer: "studies" },
            {
              prompt: "3- He..................(play) football now.",
              answer: "is playing",
            },
            {
              prompt:
                "4- Every morning she..................(wake) up early and gets ready for work.",
              answer: "wakes",
            },
            {
              prompt:
                "5- They..................(have) lunch when the phone rang.",
              answer: "were having",
            },
            {
              prompt:
                "6- What..................you (do) at 6 o'clock yesterday?",
              answer: "were you doing",
            },
            {
              prompt: "7- Jane..................(live) with her parents.",
              answer: "lives",
            },
            {
              prompt:
                "8- Last summer I..................(spend) two weeks in Brighton with my parents, and we..................(go) to London one weekend.",
              answer: "spent ... went",
            },
            {
              prompt:
                "9- While we..................(watch) TV, some guests arrived last night.",
              answer: "were watching",
            },
            {
              prompt: "10- They..................(visit) Greece next month.",
              answer: "are going to visit / will visit",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Review 1 · Grammar 2 · Select the correct word",
          variant: "mcq",
          items: [
            {
              prompt:
                "1- The teacher said that we (have to - had to) do the project.",
              options: ["have to", "had to"],
              answer: "had to",
            },
            {
              prompt: "2- Sandra drives her car (careful - carefully).",
              options: ["careful", "carefully"],
              answer: "carefully",
            },
            {
              prompt:
                "3- (What - When) do you do for a living? I work in a bank.",
              options: ["What", "When"],
              answer: "What",
            },
            {
              prompt:
                "4- If she (is - were) more clever, she wouldn't agree.",
              options: ["is", "were"],
              answer: "were",
            },
            {
              prompt: "5- (Who - Why) told you the story? My grandmother.",
              options: ["Who", "Why"],
              answer: "Who",
            },
            {
              prompt:
                "6- He is a (slow - slowly) eater. He spends too much time eating a sandwich.",
              options: ["slow", "slowly"],
              answer: "slow",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Review 1 · Grammar 3 · Complete these sentences",
          variant: "fill",
          items: [
            {
              prompt: "1- Helen: “I speak English and Spanish.” Helen said........................... .",
              answer:
                "(that) she spoke English and Spanish.",
            },
            {
              prompt: "2- If I had money,........................... .",
              answer:
                "I would travel around the world. (answers will vary)",
            },
            {
              prompt:
                "3- Harry and Marie: “We went swimming in the lake”. Harry and Marie said........................... .",
              answer: "(that) they had gone swimming in the lake.",
            },
            {
              prompt: "4- I would go to the party if........................... .",
              answer: "I were invited / my friends went with me. (answers will vary)",
            },
            {
              prompt: "5- When I opened my eyes,........................... .",
              answer: "I saw a beautiful sunny morning. (answers will vary)",
            },
            {
              prompt: "6- He will pass his exam if........................... .",
              answer: "he studies hard every day. (answers will vary)",
            },
            {
              prompt: "7- He was able to play the piano when........................... .",
              answer: "he was five years old. (answers will vary)",
            },
            {
              prompt: "8- If he speaks French well,........................... .",
              answer: "he will get the job in the hotel. (answers will vary)",
            },
            {
              prompt: "9- When did you buy these nice shoes? I........................... .",
              answer: "bought them last week from the market. (answers will vary)",
            },
            {
              prompt:
                "10- My friends were playing monopoly while........................... .",
              answer: "I was reading my book. (answers will vary)",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Review 1 · Writing · A post about a school club event",
          intro:
            "You are in a school club. The club has recently organized an important event (e.g. a camping trip). Follow the instructions below and write a post. Mention the name of your club, and what people do there; what event you organized or went to, and why this was important; what happened on the day of the event, including two good things and one problem.",
          modelTitle: "Keep in mind",
          model: [
            "Name of the club and what people do there.",
            "The event and why it was important.",
            "What happened on the day: two good things and one problem.",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Our club, the Green School Club, is a place where students learn about nature and how to protect the environment. Last month, we organized an important event: a camping trip to the mountains near our city. This trip was important because we wanted to plant young trees and clean the forest. On the day of the trip, we woke up very early and travelled by bus. The first good thing was the beautiful weather, and the second good thing was that we planted forty trees together. However, we had one problem: our bus broke down on the way home, so we returned very late at night. In spite of the problem, it was a wonderful day, and we are planning another trip soon.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I am a member of the Science Club at my school, and every Thursday we do interesting experiments together. Two weeks ago, our club organized a science fair in the school hall, and this event was very important because we wanted to show young students that science can be fun. On the day of the fair, more than two hundred students visited our tables. The first good thing was that our robot project won the teachers' prize, and the second good thing was that I made new friends from other schools. We had one problem, though: our electricity stopped for half an hour, so we couldn't use the computers. Luckily, the fair continued, and everyone went home happy.",
              ],
            },
          ],
        },
      ],
    },

    /* ───────────────────────────── WORKBOOK ─────────────────────────────── */
    {
      key: "workbook",
      title: "Workbook",
      blocks: [
        {
          kind: "exerciseGroup",
          title: "Speaking · Social media sites",
          intro: "With a partner,",
          image: {
            src: phonesArt,
            alt: "Three mobile phones showing social media screens: a photo-sharing app, a chat conversation and a news feed.",
            caption: "Social media on your phone",
          },
          variant: "open",
          items: [
            {
              prompt: "1- Choose two social media sites you know.",
              answer:
                "Answers will vary. Example: I know Facebook and WhatsApp.",
            },
            {
              prompt:
                "2- Exchange information you know about them: what can you use them for? How can you use them?",
              answer:
                "Answers will vary. Example: We use Facebook to share photos and stories with friends, and we use WhatsApp to send messages to family. You can use them on a phone or a computer, but you should be careful with your personal information.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · The Most Popular Social Media Sites",
          intro: "Read the following text and do the tasks below.",
          paragraphs: [
            "Nowadays social media is full of sites and platforms which allow people to communicate, work and shop with a great variety to choose from. Here are some of the most popular social media sites which are well-known and most used by people worldwide.",
            "Facebook — Facebook is the biggest social media site around the world, with more than two billion people using it every month. That's almost a third of the world's population! It's easy to get started on Facebook because almost all content formats work amazingly on Facebook texts, images, videos, live videos, and stories.",
            "YouTube — YouTube is a video-sharing platform where users watch billions of videos every day. To get started, you can create a YouTube channel for your account where you can upload videos for your subscribers to view, like, comment, and share.",
            "WhatsApp — WhatsApp is a messaging application used by people in over 180 countries. Originally, WhatsApp was only used by people to communicate with their family and friends. Gradually, people started communicating with businesses via WhatsApp.",
            "Messenger — Messenger is used to be a messaging feature within Facebook, and since 2011, Facebook has made Messenger into a standalone app by itself and greatly expanded on its features. Businesses can now advertise, create chat, send newsletters, and more on Messenger.",
            "Instagram — Instagram is a photo and video sharing social media app. It allows you to share a wide range of content such as photos, videos, stories, and live videos.",
          ],
          keyWords: [
            "platforms",
            "communicate",
            "population",
            "subscribers",
            "standalone",
            "newsletter",
            "worldwide",
          ],
        },
        {
          kind: "image",
          src: chatsArt,
          alt: "Two tilted screenshots of social media apps: one shows a page with photos and posts, the other shows a chat conversation.",
          caption: "Two social media screens: a feed and a chat",
        },
        {
          kind: "exerciseGroup",
          title: "Reading task A · Answer the following questions",
          variant: "qa",
          items: [
            {
              prompt: "1- In what ways does social media change our lives?",
              answer:
                "It allows people to communicate, work and shop with a great variety to choose from.",
            },
            {
              prompt: "2- How can you get started on YouTube?",
              answer:
                "You can create a YouTube channel for your account where you can upload videos for your subscribers to view, like, comment and share.",
            },
            {
              prompt: "3- When did Messenger start to be a standalone application?",
              answer: "In 2011.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading task B · Read the information then tick the correct choice",
          intro:
            "Read the information then tick the correct choice in the table: Facebook · YouTube · WhatsApp · Messenger · Instagram",
          variant: "fill",
          items: [
            {
              label: "1- You share photos and videos",
              prompt: "Tick the correct platform.",
              answer: "Instagram (the photo and video sharing app)",
            },
            {
              label: "2- Only used to communicate with family and friends",
              prompt: "Tick the correct platform.",
              answer:
                "WhatsApp (originally — later people started communicating with businesses too)",
            },
            {
              label: "3- Used to be a messaging feature within Facebook",
              prompt: "Tick the correct platform.",
              answer: "Messenger",
            },
            {
              label: "4- All content format works great on it",
              prompt: "Tick the correct platform.",
              answer:
                "Facebook (texts, images, videos, live videos and stories all work amazingly)",
            },
            {
              label: "5- You can upload videos for your subscribers to view",
              prompt: "Tick the correct platform.",
              answer: "YouTube",
            },
          ],
        },
        {
          kind: "image",
          src: wordGrid,
          alt: "A grid of twelve rows and nine columns of letters hiding nine vocabulary words.",
          caption: "Find the hidden words in the table",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Find words in the table to match their meanings",
          intro: "Find words in the table to match their meanings.",
          rightPool: [
            "a- social media",
            "b- communicate",
            "c- population",
            "d- worldwide",
            "e- format",
            "f- platform",
            "g- expand",
            "h- message",
            "i- account",
          ],
          pairs: [
            {
              left: "1- Applications like Facebook, WhatsApp, Instagram etc.",
              answer: "a- social media",
            },
            {
              left: "2- to make your ideas known to other people so that they understand them.",
              answer: "b- communicate",
            },
            {
              left: "3- group of people living in a particular area.",
              answer: "c- population",
            },
            { left: "4- throughout the world.", answer: "d- worldwide" },
            {
              left: "5- the general design, plan, etc. of something.",
              answer: "e- format",
            },
            {
              left: "6- a stage for people to stand on when they want to perform something.",
              answer: "f- platform",
            },
            {
              left: "7- to become larger in size, number or amount.",
              answer: "g- expand",
            },
            {
              left: "8- a written or spoken piece of information.",
              answer: "h- message",
            },
            {
              left: "9- an arrangement that allows people to use Internet.",
              answer: "i- account",
            },
          ],
        },
        {
          kind: "grammarOverview",
          title: "Grammar · Question Words",
          intro:
            "We use question words to ask about the information we need. The answer to each question word is different.",
          panels: [
            {
              title: "What / Which",
              use: [
                "What asks about a thing or an action: the subject or the object of a sentence.",
                "Which asks about choices, for things and people.",
              ],
              examples: [
                {
                  label: "What (subject)",
                  lines: ["What made you happy? — Her joke."],
                },
                {
                  label: "What (object)",
                  lines: ["What did Jack buy? — He bought a book."],
                },
                {
                  label: "Which (choice)",
                  lines: ["Which jacket do you want? — I want the blue one."],
                },
              ],
            },
            {
              title: "Who / Whom",
              use: [
                "Who asks about the doer of the action (the subject). It must be a person.",
                "Whom asks about the object of a sentence. It must be a person.",
              ],
              examples: [
                { label: "Who (subject)", lines: ["Who broke the vase? — John broke the vase."] },
                { label: "Whom (object)", lines: ["Whom did you meet yesterday? — I met John yesterday."] },
              ],
            },
            {
              title: "Where / When / Why",
              use: [
                "Where asks about places.",
                "When asks about time.",
                "Why asks about reasons.",
              ],
              examples: [
                { label: "Where", lines: ["Where is my bag? — It is in your bedroom."] },
                { label: "When", lines: ["When did they arrive? — They arrived yesterday."] },
                { label: "Why", lines: ["Why did she leave school? — She left school because she was ill."] },
              ],
            },
            {
              title: "How / How much / How many",
              use: [
                "How asks about manner (how something is done).",
                "How much asks about uncountable nouns (quantity).",
                "How many asks about countable nouns (number).",
              ],
              examples: [
                { label: "How (manner)", lines: ["How does she drive? — She drives carefully."] },
                { label: "How much (uncountable)", lines: ["How much sugar do you want? — Some sugar / A little."] },
                { label: "How many (countable)", lines: ["How many chairs are there in your class? — 10 chairs."] },
              ],
            },
          ],
          exerciseTitle: "Say the question word",
          exercises: [
            {
              prompt: "Ask about a place: .................. do you live?",
              answer: "Where",
            },
            {
              prompt: "Ask about a number: .................. players are there in the hotel?",
              answer: "How many",
            },
            {
              prompt: "Ask about a reason: .................. do they plant trees?",
              answer: "Why",
            },
          ],
          notes: [
            "In questions, the question word comes first, then the auxiliary verb or the verb be, then the subject.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar A · Select the correct question word",
          variant: "mcq",
          items: [
            {
              prompt: "1- (What , Why) were you late?",
              options: ["What", "Why"],
              answer: "Why",
            },
            {
              prompt: "2- (What , Who) is Mike doing now?",
              options: ["What", "Who"],
              answer: "What",
            },
            {
              prompt: "3- (Which , Where) platform do you follow?",
              options: ["Which", "Where"],
              answer: "Which",
            },
            {
              prompt: "4- (What , Why) is it difficult to find a permanent job?",
              options: ["What", "Why"],
              answer: "Why",
            },
            {
              prompt: "5- (What , Where) do you live?",
              options: ["What", "Where"],
              answer: "Where",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar B · Write the correct question word",
          variant: "fill",
          items: [
            {
              prompt:
                "1- ..................are you so tired? I have worked so hard lately.",
              answer: "Why",
            },
            {
              prompt: "2- ..................sent you this email? My friend.",
              answer: "Who",
            },
            {
              prompt:
                "3- ..................will you take a photo? When my friends come.",
              answer: "When",
            },
            {
              prompt:
                "4- ..................did you buy for the Mother's Day? A new dress.",
              answer: "What",
            },
            {
              prompt:
                "5- ..................are they going to build a new school? Near the hospital.",
              answer: "Where",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · A · Choose the correct answer",
          intro:
            "Listen to the dialogue between Tom and his manager and do the tasks. The recording is not part of this page yet, so the dialogue is printed below as a transcript: read it, then answer.",
          image: {
            src: tomCar,
            alt: "An illustration of a grey car beside a man holding car keys, with question marks above his head.",
            caption: "Tom is looking for his car's keys",
          },
          variant: "mcq",
          items: [
            {
              prompt: "1- Tom is.................. .",
              options: [
                "a- 15 minutes early",
                "b- 15 minutes late",
                "c- 20 minutes late",
              ],
              answer: "b- 15 minutes late",
            },
            {
              prompt: "2- The car's keys were in his.................. .",
              options: ["a- bedroom", "b- coat pocket", "c- bag"],
              answer: "b- coat pocket",
            },
            {
              prompt: "3- The traffic lights..................on the way to work.",
              options: [
                "a- turned green",
                "b- were not working",
                "c- seemed to take ages to change",
              ],
              answer: "c- seemed to take ages to change",
            },
            {
              prompt: "4- Tom was..................that day.",
              options: ["a- very stressed", "b- happy", "c- sad"],
              answer: "a- very stressed",
            },
            {
              prompt:
                "5- Tom sometimes thinks that it's better to.................. .",
              options: [
                "a- come to work by bus",
                "b- cycle to work",
                "c- walk to work",
              ],
              answer: "c- walk to work",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening transcript · Tom and his manager",
          intro:
            "This transcript stands in for the recording until the audio is supplied. All the answers above come from it.",
          paragraphs: [
            "Manager: Tom, you are fifteen minutes late again. What happened today?",
            "Tom: I'm very sorry, sir. First, I couldn't find my car's keys. I looked for them everywhere — in my bedroom and in my bag — and at last I found them in my coat pocket.",
            "Manager: Then you drove to work?",
            "Tom: Yes, but the traffic lights seemed to take ages to change, and there was a lot of traffic on the way to work.",
            "Manager: You look very stressed today.",
            "Tom: I am, sir. Sometimes I think that it's better to walk to work. It's slower, but it's quieter and healthier.",
            "Manager: Well, walk tomorrow, and please come on time.",
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · The most interesting pages",
          intro:
            "Write a paragraph about the most interesting pages you like to follow on the social media. Give reasons why you like to follow them. Keep in mind: check your spelling, grammar, vocabulary and punctuation.",
          modelTitle: "Keep in mind",
          model: [
            "Name the pages you like to follow.",
            "Give reasons why you like to follow them.",
            "Check your spelling, grammar, vocabulary and punctuation.",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "The most interesting pages I like to follow on social media are the science pages, the cooking pages and a book club page. First, I follow two science pages because they explain difficult ideas in a simple way, and I use their videos in my school projects. Also, I follow a cooking page because I love making new cakes for my family, and its recipes are clear and easy. Finally, the book club page is my favourite one, because it tells me about new books and gives honest reviews. These pages are useful and entertaining, so I never feel that I am wasting my time when I read them.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "On social media, I like to follow three kinds of pages: football pages, news pages and first-aid pages. The football pages are exciting because they show the matches of my favourite team and give short videos of the best goals. I also follow two news pages, because staying in touch with what happens in my country and in the world is important for my studies. The most useful page I follow is a first-aid page, because it teaches me what to do in an emergency. I like these pages for different reasons: some of them entertain me, and some of them teach me real skills for life.",
              ],
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Progress test 1 · Speaking · Discuss with a partner",
          intro: "With a partner discuss the following questions:",
          image: {
            src: holiHands,
            alt: "A black-and-white photograph of two hands covered with coloured powder thrown during the Holi festival.",
            caption: "Coloured powder at a Holi festival party",
          },
          variant: "open",
          items: [
            {
              prompt: "1- Have you ever attended a party? What was it?",
              answer:
                "Answers will vary. Example: Yes, I attended my cousin's birthday party last month.",
            },
            {
              prompt: "2- What did you wear? What did people do there?",
              answer:
                "Answers will vary. Example: I wore a new blue shirt. People danced, sang songs and ate a big cake.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title:
            "Progress test 1 · Reading · Celebrations of Culture From Around the World",
          intro: "Read the following text and do the tasks below.",
          paragraphs: [
            "Getting people together is at the heart of what we love about planning parties and events around the world. There are many reasons to get family and friends in one place celebrate and carry on traditions that have been around for many generations. So, why don't we take a tour of some of the world's biggest gatherings?",
            "Albuquerque International Balloon Fiesta — Hundreds of balloons set flight at this fiesta which lasts for 9 days in October in Albuquerque, New Mexico. Kids and adults alike gather to the massive launch site for its festival to see countless floating balloons of all shapes, sizes and colors light up the desert sky.",
            "Águeda, Portugal — Águeda's streets get a bright inspiration in July, as colorful umbrella canopies line the streets of this town. From the 7th to the 29th of July, visitors and locals can expect art setting up, performances and many street arts as the festival Águeda takes place.",
            "Yi Peng Lantern Festival — The sky of Chiang Mai in Thailand is set shining as thousands of lanterns are released throughout the city during the Yi Peng Lantern Festival. This citywide gathering takes place on the evening of the full moon on the 12th month of the Thai lunar calendar (usually November) and is often celebrated alongside Loy Krathong during three days of parades, markets, candle lightings and more.",
            "Holi Festival of Color, India — It is a celebration of the triumph of good over evil and the arrival of spring. Holi is a colored-powder-throwing party well-known in different cultures. In fact, if you live in Boston, Houston, Chicago or a number of other major cities in the States, there may be a Holi Fest near you.",
          ],
          keyWords: [
            "celebrations",
            "generations",
            "traditions",
            "fiesta",
            "canopies",
            "inspiration",
            "triumph",
            "parades",
            "ceremonies",
          ],
        },
        {
          kind: "image",
          src: celebrationPhotos,
          alt: "Three black-and-white photographs: a family watching hot-air balloons, a street covered with umbrella canopies, and a person holding a paper lantern.",
          caption: "Festivals around the world: balloons, umbrellas and lanterns",
        },
        {
          kind: "exerciseGroup",
          title:
            "Progress test 1 · A · Complete the following table with the correct information",
          intro:
            "Complete the table: Festival · Place · Date · Ceremonies (from the text).",
          variant: "fill",
          items: [
            {
              label: "1- Águeda",
              prompt: "Place? Date? Ceremonies?",
              answerLabel: "Answer",
              answer: [
                "Place: Águeda, Portugal.",
                "Date: from the 7th to the 29th of July.",
                "Ceremonies: colorful umbrella canopies line the streets; art setting up, performances and many street arts.",
              ],
            },
            {
              label: "2- Yi Peng Lantern Festival",
              prompt: "Place? Date? Ceremonies?",
              answerLabel: "Answer",
              answer: [
                "Place: Chiang Mai, Thailand.",
                "Date: the evening of the full moon on the 12th month of the Thai lunar calendar (usually November).",
                "Ceremonies: thousands of lanterns are released; three days of parades, markets and candle lightings (with Loy Krathong).",
              ],
            },
            {
              label: "3- Holi Festival of Color",
              prompt: "Place? Date? Ceremonies?",
              answerLabel: "Answer",
              answer: [
                "Place: India (and many cities in the United States).",
                "Date: the arrival of spring.",
                "Ceremonies: a celebration of the triumph of good over evil; a colored-powder-throwing party.",
              ],
            },
            {
              label: "4- International Balloon Fiesta",
              prompt: "Place? Date? Ceremonies?",
              answerLabel: "Answer",
              answer: [
                "Place: Albuquerque, New Mexico, US.",
                "Date: 9 days in October.",
                "Ceremonies: hundreds of balloons set flight; kids and adults gather at the massive launch site.",
              ],
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Progress test 1 · B · Answer the following questions",
          variant: "qa",
          items: [
            {
              prompt: "1- Why do people plan parties?",
              answer:
                "To get family and friends in one place to celebrate and carry on traditions that have been around for many generations.",
            },
            {
              prompt: "2- Which of the above festivals do you like best? Why?",
              answer:
                "Answers will vary. Example: I like the Yi Peng Lantern Festival best, because thousands of lanterns light the sky and it looks magical.",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title:
            "Progress test 1 · C · Match the words from the text with their definitions",
          intro: "Match the words from the text with their definitions.",
          rightPool: [
            "a- winning a championship",
            "b- the reason why somebody creates something",
            "c- public celebration with musical bands moving down the streets",
            "d- covers made of cloth",
          ],
          pairs: [
            {
              left: "1- inspiration",
              answer: "b- the reason why somebody creates something",
            },
            { left: "2- canopies", answer: "d- covers made of cloth" },
            {
              left: "3- parades",
              answer:
                "c- public celebration with musical bands moving down the streets",
            },
            { left: "4- triumph", answer: "a- winning a championship" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Progress test 1 · Grammar A · Choose the correct form of the verbs",
          variant: "mcq",
          items: [
            {
              prompt:
                "1- We have bought tickets for the match which we (attend - attended - are going to attend) this evening.",
              options: ["attend", "attended", "are going to attend"],
              answer: "are going to attend",
            },
            {
              prompt:
                "2- How long (did you know - do you know - have you known) your English teacher? Since last September.",
              options: ["did you know", "do you know", "have you known"],
              answer: "have you known",
            },
            {
              prompt:
                "3- Albert (didn't eat - hasn't eaten - doesn't eat) hamburgers every day.",
              options: ["didn't eat", "hasn't eaten", "doesn't eat"],
              answer: "doesn't eat",
            },
            {
              prompt:
                "4- I (didn't finish - don't finish - haven't finished) work yet.",
              options: ["didn't finish", "don't finish", "haven't finished"],
              answer: "haven't finished",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title:
            "Progress test 1 · Grammar B · Fill the gaps with the correct form of the verb",
          variant: "fill",
          items: [
            {
              prompt: "1- If I travelled abroad, I..................(visit) London.",
              answer: "would visit",
            },
            {
              prompt: "2- Michael..................(be) a university teacher.",
              answer: "is",
            },
            {
              prompt:
                "3- I..................(forget) to phone her yesterday.",
              answer: "forgot",
            },
            {
              prompt:
                "4- We..................(plan) to go on a trip next week.",
              answer: "are planning",
            },
            {
              prompt: "5- Dirty water..................(pollute) rivers.",
              answer: "pollutes",
            },
            {
              prompt:
                "6- I..................(just buy) a new pair of shoes.",
              answer: "have just bought",
            },
            {
              prompt:
                "7- They would help you if you..................(ask) them.",
              answer: "asked",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title:
            "Progress test 1 · Grammar C · Complete the sentences as required",
          variant: "fill",
          items: [
            {
              prompt: "1- If I were you,........................... .",
              answer: "I would study harder / I would help my parents. (answers will vary)",
            },
            {
              prompt: "2- She cooked lunch after she........................... .",
              answer: "had finished her work / came home. (answers will vary)",
            },
            {
              prompt: "3- “I help my mother at home”. Jina said........................... .",
              answer: "(that) she helped her mother at home.",
            },
            {
              prompt: "4- “We bought tickets for the match”. They said........................... .",
              answer: "(that) they had bought tickets for the match.",
            },
            {
              prompt:
                "5- “I can't finish my work without your help”. Nada told her mother........................... .",
              answer:
                "(that) she couldn't finish her work without her help.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Progress test 1 · Listening A · Decide if the sentences are True /T/ or False /F/",
          intro:
            "Listen to the dialogue between Frank and Sachi, then do the tasks. The recording is not part of this page yet, so the dialogue is printed below as a transcript: read it, then answer.",
          variant: "tf",
          items: [
            {
              prompt: "1- Frank called Sachi on the phone.",
              answer: "False — Sachi called Frank.",
            },
            {
              prompt: "2- Sachi has already bought the theatre tickets.",
              answer: "True",
            },
            {
              prompt: "3- Frank wants to cancel going to the theatre that day.",
              answer: "True",
            },
            {
              prompt: "4- Frank was free to go the next week.",
              answer:
                "False — Frank had three more parties with his band, and Sachi had exams every day.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Progress test 1 · Listening B · Choose the correct answer",
          variant: "mcq",
          items: [
            {
              prompt:
                "1- When Frank cancelled going to the theatre, Sachi.................. .",
              options: ["a- was happy with that.", "b- was upset.", "c- didn't care."],
              answer: "b- was upset.",
            },
            {
              prompt:
                "2- They missed their favourite dance group because.................. .",
              options: [
                "a- Frank's band had a party.",
                "b- Sachi was ill.",
                "c- Sachi had a birthday party.",
              ],
              answer: "a- Frank's band had a party.",
            },
            {
              prompt: "3- They arranged to go..................before the concert.",
              options: ["a- for dinner", "b- shopping", "c- walking"],
              answer: "a- for dinner",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening transcript · Frank and Sachi",
          intro:
            "This transcript stands in for the recording until the audio is supplied. All the answers above come from it.",
          paragraphs: [
            "Sachi: Hello, Frank. It's Sachi. I'm calling about the theatre on Friday.",
            "Frank: Hi Sachi. Oh no, I have bad news. I want to cancel going to the theatre this Friday.",
            "Sachi: But why? I have already bought the theatre tickets for our favourite dance group!",
            "Frank: I know, and I am very sorry. My band has a party to play at on Friday, so we have to practise that day.",
            "Sachi: What? We will miss our favourite dance group because of your band's party! I am really upset, Frank.",
            "Frank: I feel terrible. Let's go to the theatre together next week instead.",
            "Sachi: I'm afraid that's impossible. I have exams every day next week, and you have three more parties with your band.",
            "Frank: That's true. Then let's arrange to go for dinner before the next concert, and I will pay for the tickets.",
            "Sachi: Alright. Dinner before the next concert.",
          ],
        },
        {
          kind: "writingTask",
          title: "Progress test 1 · Writing · A special day",
          intro:
            "Write a paragraph about a special day in your life that you'll never forget.",
          modelTitle: "Keep in mind",
          model: [
            "Say which day it was and when it happened.",
            "Describe what happened on that day in order.",
            "Say why this day is special and you'll never forget it.",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "A special day in my life that I will never forget is my brother's graduation day. It was a sunny morning in June, and the whole family woke up very early. First, my mother cooked a big breakfast, and then we all wore our best clothes. When we arrived at the university hall, I felt very proud when I saw my brother on the stage in his black gown. The ceremony was long, but I enjoyed every minute of it. After that, we took many photos with him and his friends. Finally, we had dinner at a small restaurant near the sea. That day taught me that hard work always brings beautiful results.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I will never forget the day when my school team won the city's basketball championship. It was two years ago, in April, and the final match was in the big sports hall. All day at school, I was too excited to study. In the evening, my parents and my little sister came to cheer for us. The match was very difficult, and we were losing at half-time. However, in the last five minutes, our team scored three times and we won! When I held the golden cup, I felt that all the hard training was worth it. That night we celebrated with pizza, and I slept with the cup next to my bed.",
              ],
            },
          ],
        },
      ],
    },

    /* ───────────────────────── VOCABULARY + GRAMMAR ─────────────────────── */
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "dream", ar: "حلم" },
        { en: "reality", ar: "واقع" },
        { en: "to come true", ar: "يتحقق" },
        { en: "convenient", ar: "ملائم / مناسب" },
        { en: "unique", ar: "فريد" },
        { en: "trade", ar: "تجارة / بيع وشراء" },
        { en: "humble", ar: "متواضع / بسيط ومفيد" },
        { en: "online shopping", ar: "التسوق عبر الإنترنت" },
        { en: "customer", ar: "زبون" },
        { en: "founder", ar: "مؤسس" },
        { en: "character", ar: "طبع / شخصية" },
        { en: "personality", ar: "شخصية" },
        { en: "business strategy", ar: "استراتيجية العمل" },
        { en: "industrialist", ar: "رجل صناعة" },
        { en: "expert", ar: "خبير" },
        { en: "industry", ar: "صناعة" },
        { en: "garage", ar: "مرآب / كراج" },
        { en: "to take a risk", ar: "يغامر" },
        { en: "advice", ar: "نصيحة" },
        { en: "to start up a business", ar: "يؤسس مشروعاً" },
        { en: "brilliant", ar: "بارع / لامع" },
        { en: "certain", ar: "متأكد" },
        { en: "successful", ar: "ناجح" },
        { en: "question word", ar: "أداة استفهام" },
        { en: "subject", ar: "فاعل" },
        { en: "object", ar: "مفعول به" },
        { en: "memory", ar: "ذاكرة" },
        { en: "muscle", ar: "عضلة" },
        { en: "oxygen", ar: "أكسجين" },
        { en: "weight", ar: "وزن" },
        { en: "to improve", ar: "يحسّن" },
        { en: "to remember", ar: "يتذكر" },
        { en: "to forget", ar: "ينسى" },
        { en: "to decode", ar: "يفك الشفرة" },
        { en: "message", ar: "رسالة" },
        { en: "social media", ar: "وسائل التواصل الاجتماعي" },
        { en: "platform", ar: "منصة" },
        { en: "to communicate", ar: "يتواصل" },
        { en: "population", ar: "سكان / عدد السكان" },
        { en: "worldwide", ar: "على مستوى العالم" },
        { en: "format", ar: "تنسيق / شكل عام" },
        { en: "account", ar: "حساب" },
        { en: "to expand", ar: "يتمدد / يكبر" },
        { en: "application", ar: "تطبيق" },
        { en: "subscriber", ar: "مشترك / متابع" },
        { en: "to upload", ar: "يرفع محتوى" },
        { en: "to comment", ar: "يعلّق" },
        { en: "to share", ar: "يشارك" },
        { en: "feature", ar: "ميزة" },
        { en: "standalone", ar: "مستقل" },
        { en: "to advertise", ar: "يعلن" },
        { en: "newsletter", ar: "نشرة إخبارية" },
        { en: "channel", ar: "قناة" },
        { en: "camp", ar: "مخيم" },
        { en: "minibus", ar: "حافلة صغيرة" },
        { en: "tent", ar: "خيمة" },
        { en: "campfire", ar: "نار المخيم" },
        { en: "barbecue", ar: "شواء" },
        { en: "leader", ar: "قائد / مرشد" },
        { en: "lake", ar: "بحيرة" },
        { en: "horse-riding", ar: "ركوب الخيل" },
        { en: "cookery", ar: "الطبخ" },
        { en: "achievement", ar: "إنجاز" },
        { en: "surname", ar: "اسم العائلة" },
        { en: "dormitory", ar: "سكن الطلاب" },
        { en: "to launch", ar: "يطلق" },
        { en: "wealthy", ar: "ثري" },
        { en: "festival", ar: "مهرجان" },
        { en: "balloon", ar: "منطاد / بالون" },
        { en: "umbrella canopy", ar: "مظلة قماشية" },
        { en: "lantern", ar: "فانوس" },
        { en: "triumph", ar: "انتصار" },
        { en: "parade", ar: "موكب / استعراض" },
        { en: "inspiration", ar: "إلهام" },
        { en: "ceremony", ar: "حفل / مراسم" },
        { en: "tradition", ar: "تقليد" },
        { en: "generation", ar: "جيل" },
      ],
      grammar: [
        {
          title: "Question words: what, who, whom, which",
          explanation:
            "What asks about a thing or an action — as the subject (What made you happy?) or as the object (What did Jack buy?). Who asks about the person who does the action; whom asks about the person who receives it. Which asks about a choice between things or people. Remember: the question word comes first in the question.",
          examples: [
            {
              en: "What made you happy? — Her joke.",
              ar: "ما الذي أسعدك؟ — نكتتها.",
            },
            {
              en: "Who broke the vase? — John broke the vase.",
              ar: "من كسر المزهرية؟ — جون كسر المزهرية.",
            },
            {
              en: "Whom did you meet yesterday? — I met John yesterday.",
              ar: "من قابلتَ أمس؟ — قابلتُ جون أمس.",
            },
            {
              en: "Which jacket do you want? — I want the blue one.",
              ar: "أي سترة تريد؟ — أريد الزرقاء.",
            },
          ],
        },
        {
          title: "Question words: where, when, why, how, how much, how many",
          explanation:
            "Where asks about places, when asks about time, and why asks about reasons. How asks about manner — how something is done. How much asks about the quantity of uncountable nouns, and how many asks about the number of countable nouns. The answer to each question word tells you what kind of information is missing.",
          examples: [
            {
              en: "Where is my bag? — It is in your bedroom.",
              ar: "أين حقيبتي؟ — هي في غرفتك.",
            },
            {
              en: "Why did she leave school? — Because she was ill.",
              ar: "لماذا غادرت المدرسة؟ — لأنها كانت مريضة.",
            },
            {
              en: "How much sugar do you want? — A little.",
              ar: "كم من السكر تريد؟ — قليلاً.",
            },
            {
              en: "How many chairs are there in your class? — 10 chairs.",
              ar: "كم كرسيّاً في صفك؟ — 10 كراسي.",
            },
          ],
        },
        {
          title: "Adjectives and adverbs",
          explanation:
            "An adjective describes a noun and comes after be, seem, look or before a noun: a convenient tool, he is humble. An adverb describes a verb and answers the question “how?” — it usually ends in -ly: he played brilliantly, she completed it successfully. Adjectives: convenient, brilliant, certain, humble, successful. Their adverbs: conveniently, brilliantly, certainly, humbly, successfully.",
          examples: [
            {
              en: "The goalkeeper played brilliantly.",
              ar: "لعب حارس المرمى بشكل بارع.",
            },
            {
              en: "Fruit is a convenient source of vitamins.",
              ar: "الفاكهة مصدر ملائم للفيتامينات.",
            },
            {
              en: "Ahmad successfully completed a master's degree.",
              ar: "أكمل أحمد درجة الماجستير بنجاح.",
            },
            {
              en: "He is a modest and humble man.",
              ar: "إنه رجل متواضع.",
            },
          ],
        },
        {
          title: "Linking words in a biography",
          explanation:
            "When we write a biography, we link the events in order. We use first, then, later and after that for the order of events, finally for the last event, and however for a surprising or difficult fact. Linking words make the writing clear and easy to follow.",
          examples: [
            {
              en: "First, he was a clever student who loved computers.",
              ar: "أولاً، كان طالباً ذكياً يحب الحاسوب.",
            },
            {
              en: "Later, he launched Facebook from his dormitory room.",
              ar: "لاحقاً، أطلق فيسبوك من غرفة سكنه في الجامعة.",
            },
            {
              en: "However, his road was not easy.",
              ar: "غير أن طريقه لم يكن سهلاً.",
            },
            {
              en: "Finally, Time magazine named him among the wealthiest people.",
              ar: "أخيراً، صنّفته مجلة تايم ضمن أثرياء العالم.",
            },
          ],
        },
        {
          title: "Verb tenses: a review",
          explanation:
            "Present simple for habits (he studies every night); present continuous for actions happening now (he is playing now); past simple for finished actions (I phoned Mary); past continuous for an action in progress when something happened (they were having lunch when the phone rang); present perfect for actions connected to now, often with since, yet or just (I haven't finished yet); and be going to / will for future plans (they are going to visit Greece).",
          examples: [
            {
              en: "Every morning she wakes up early and gets ready for work.",
              ar: "كل صباح تستيقظ مبكراً وتستعد للعمل.",
            },
            {
              en: "They were having lunch when the phone rang.",
              ar: "كانوا يتناولون الغداء عندما رن الهاتف.",
            },
            {
              en: "How long have you known your English teacher? — Since last September.",
              ar: "منذ متى تعرف معلمك للغة الإنجليزية؟ — منذ سبتمبر الماضي.",
            },
            {
              en: "We have bought tickets for the match which we are going to attend this evening.",
              ar: "اشترينا تذاكر للمباراة التي سنحضرها هذا المساء.",
            },
          ],
        },
        {
          title: "Reported speech",
          explanation:
            "When we report what someone said, the tense usually moves one step back: “I speak English” becomes she said (that) she spoke English; “We went swimming” becomes they said (that) they had gone swimming. Pronouns change too: I → she, we → they. The word that is optional.",
          examples: [
            {
              en: "Helen: “I speak English and Spanish.” → Helen said (that) she spoke English and Spanish.",
              ar: "قالت هيلن إنها تتحدث الإنجليزية والإسبانية.",
            },
            {
              en: "They: “We bought tickets for the match.” → They said (that) they had bought tickets for the match.",
              ar: "قالوا إنهم اشتروا تذاكر للمباراة.",
            },
            {
              en: "Nada: “I can't finish my work without your help.” → Nada told her mother (that) she couldn't finish her work without her help.",
              ar: "قالت ندى لأمها إنها لا تستطيع إنهاء عملها دون مساعدتها.",
            },
          ],
        },
      ],
    },

    /* ───────────────────────────── LESSON TEST ──────────────────────────── */
    {
      key: "test",
      title: "Lesson Test",
      blocks: [
        {
          kind: "quiz",
          title: "Lesson Test · Unit 6 · Dream and Reality",
          intro:
            "Ten multiple-choice questions based on the Student's Book (Unit 6 and Review 1) and the Workbook (including Progress test 1).",
          questions: [
            {
              prompt: "The reading “Dreams can come true” is mainly about…",
              options: [
                "a school reporter's trip",
                "Jeff Bezos and the story of Amazon",
                "the negative effects of social media",
              ],
              answer: "Jeff Bezos and the story of Amazon",
              explanation:
                "The text tells how Jeff Bezos, the founder of Amazon, followed his dream and turned it into reality.",
            },
            {
              prompt: "Jeff Bezos started his project…",
              options: [
                "from his parents' garage",
                "at a university dormitory",
                "in a marketing company",
              ],
              answer: "from his parents' garage",
              explanation:
                "The text says: “With a humble help from his parents he started his project from their garage.”",
            },
            {
              prompt: "“Convenient” means…",
              options: ["very expensive", "suitable", "very special"],
              answer: "suitable",
              explanation:
                "The Key Words box defines convenient as suitable.",
            },
            {
              prompt:
                "Choose the correct word: “Ahmad … completed a master's degree.”",
              options: ["successful", "successfully", "success"],
              answer: "successfully",
              explanation:
                "We need an adverb to describe the verb completed: successfully.",
            },
            {
              prompt: "“… players are there in the hotel? There are 30 players.”",
              options: ["What", "How many", "When"],
              answer: "How many",
              explanation:
                "We ask about the number of countable nouns with how many.",
            },
            {
              prompt: "In “What did Jack buy?”, the question word asks about…",
              options: [
                "the subject of the sentence",
                "the object of the sentence",
                "a place",
              ],
              answer: "the object of the sentence",
              explanation:
                "“What did Jack buy?” asks about the thing he bought — the object.",
            },
            {
              prompt: "The giraffe's decoded message asks to come to…",
              options: ["school", "tea", "the park"],
              answer: "tea",
              explanation:
                "JEP F EVX JPJB SBJN QB QNE? decodes to “May I and mymo come to tea?”",
            },
            {
              prompt: "In Scottish, “Loch” means…",
              options: ["lake", "mountain", "tent"],
              answer: "lake",
              explanation:
                "The text says: “Loch” means “lake” in Scottish.",
            },
            {
              prompt: "Messenger became a standalone application in…",
              options: ["2004", "2011", "2020"],
              answer: "2011",
              explanation:
                "The Workbook text says: “since 2011, Facebook has made Messenger into a standalone app”.",
            },
            {
              prompt: "The Holi Festival of Color celebrates…",
              options: [
                "the triumph of good over evil and the arrival of spring",
                "the full moon on the 12th month of the Thai lunar calendar",
                "the launch of hundreds of balloons in October",
              ],
              answer: "the triumph of good over evil and the arrival of spring",
              explanation:
                "The text about Holi says it is a celebration of the triumph of good over evil and the arrival of spring.",
            },
          ],
        },
      ],
    },
  ],
};
