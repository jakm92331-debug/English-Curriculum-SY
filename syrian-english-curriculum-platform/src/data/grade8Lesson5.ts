import type { Lesson } from "./curriculum";
import socialMediaArt from "../assets/g8-l5-social-media.jpg";
import bewarePhoto from "../assets/g8-l5-beware.jpg";
import conferenceArt from "../assets/g8-l5-conference.jpg";
import soundsTable from "../assets/g8-l5-sounds.jpg";
import socialMediaTablet from "../assets/g8-l5-social-media-tablet.jpg";
import advantagesArt from "../assets/g8-l5-advantages.jpg";

/* =========================================================================
   GRADE 8 · LESSON 5 — UNIT 5 · SAFETY ONLINE
   Student's Book pp. 34–39 · Workbook pp. 18–21
   ========================================================================= */

export const GRADE_8_LESSON_5: Lesson = {
  id: "g8-l5",
  number: 5,
  title: "Unit 5 · Safety Online",
  sections: [
    /* ─────────────────────────── STUDENT'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Student's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Safety Online",
          subtitle: "Student's Book · Unit 5 opening",
          quotes: [
            {
              text: "The web is more a social creation than a technical one. I designed it for a social effect — to help people work together — and not as a technical toy.",
              author: "Tim Berners-Lee",
            },
            {
              text: "The Internet is becoming the town square for the global village of tomorrow.",
              author: "Bill Gates",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer some questions about media.",
            "Reading: cyber bullying.",
            "Vocabulary: related to journeys (as printed in the book — the vocabulary tasks in this unit are about bullying and social media).",
            "Grammar: second conditional.",
            "Pronunciation: /uː/ and /ʊ/.",
            "Listening: a dialogue between a teacher and a mother in a Parent-Teacher Conference.",
            "Writing: an email about sites of social media you follow.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Using the net",
          intro: "With a partner, ask and answer the following questions.",
          image: {
            src: socialMediaArt,
            alt: "A person holding their head in both hands, surrounded by the logos of social media apps: Twitter, Snapchat, Facebook, Pinterest, Instagram and YouTube.",
            caption: "Social media everywhere: Twitter · Snapchat · Facebook · Pinterest · Instagram · YouTube",
          },
          variant: "open",
          items: [
            {
              prompt: "1- Do you use your phone or a computer to surf the net?",
              answer:
                "Answers will vary. Example: Yes, I usually use my phone to surf the net, and I use the computer at school for my homework.",
            },
            {
              prompt: "2- Which sites do you usually follow?",
              answer:
                "Answers will vary. Example: I usually follow educational sites, news sites and a few pages about football.",
            },
            {
              prompt: "3- Do you comment on posts you see?",
              answer:
                "Answers will vary. Example: Yes, I comment on my friends' posts, but I never write anything unkind.",
            },
            {
              prompt:
                "4- Have you ever had an annoying message or comment on your phone?",
              answer:
                "Answers will vary. Example: Yes, once I received an unkind message from a number I did not know.",
            },
            {
              prompt: "5- What did you do then?",
              answer:
                "Answers will vary. Example: I did not reply. I told my father, and we blocked the number and reported it.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Beware!",
          intro: "Read the article and do the tasks below.",
          paragraphs: [
            "What is bullying?",
            "Bullying is a repeated, harsh, aggressive behaviour that can be physical, verbal, social or online. You may live in a constant fear of where and when the bullies will strike next, what they will do, and how far they will go.",
            "Cyber bullying can occur anywhere. It happens even at home, via smart phones, emails, texts, and social media, 24 hours a day. Cyber bullies use digital technology to annoy, threaten, or humiliate others, unlike traditional bullying which used to occur in streets, school yards or restaurants. Cyber bullying doesn't require face-to-face contact. Bullying can follow you anywhere so that no place, not even home, makes you feel safe. It's important to remember that you're not alone. There are plenty of people who can help you overcome the problem and retain your dignity.",
            "How to deal with a bully?",
            "There are many ways to deal with a bully. Firstly, you have to keep in mind that there is no simple solution to bullying or cyber bullying. You don't have to blame yourself. It is not your fault, no matter what a bully says or does. The bully is the person with the problem, not you. Secondly, try to find support and encouragement. Talking to a parent, teacher, counselor, or other trusted adults doesn't mean that you're weak. Thirdly, take a break from your smart phone, computer, tablet, and video games. Meet new people and connect with real friends who don't participate in any kind of bullying and who share the same values and interests with you.",
          ],
          keyWords: [
            "bullying",
            "cyber bullying",
            "aggressive",
            "constant",
            "humiliate",
            "retain",
            "dignity",
            "threaten",
            "counselor",
          ],
        },
        {
          kind: "image",
          src: bewarePhoto,
          alt: "A teenage girl in an orange sweater looks upset at the phone in her hand, while two other girls in the background look at a phone and smile.",
          caption: "Cyber bullying can follow you anywhere — even home.",
        },
        {
          kind: "matchingExercise",
          title: "Reading task A · Match the words with their definitions",
          intro: "Match the following words with their correct definitions.",
          rightPool: [
            "a- to keep something",
            "b- ready to attack",
            "c- staying the same",
            "d- your sense of your own value or importance",
            "e- embarrass",
          ],
          pairs: [
            { left: "1- aggressive", answer: "b- ready to attack" },
            { left: "2- constant", answer: "c- staying the same" },
            { left: "3- humiliate", answer: "e- embarrass" },
            { left: "4- retain", answer: "a- to keep something" },
            {
              left: "5- dignity",
              answer: "d- your sense of your own value or importance",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading task B · Answer the following questions",
          variant: "qa",
          items: [
            {
              prompt: "1- What does bullying mean?",
              answer:
                "Bullying is a repeated, harsh, aggressive behaviour that can be physical, verbal, social or online.",
            },
            {
              prompt: "2- How does cyberbullying occur?",
              answer:
                "It can occur anywhere, even at home, via smart phones, emails, texts and social media, 24 hours a day. Cyber bullies use digital technology to annoy, threaten or humiliate others, and it does not require face-to-face contact.",
            },
            {
              prompt:
                "3- Give two pieces of advice from the text above to deal with cyber bullying.",
              answer: [
                "Any two of these:",
                "Do not blame yourself — it is not your fault, no matter what a bully says or does.",
                "Find support and encouragement: talk to a parent, teacher, counselor or another trusted adult; asking for help does not mean that you are weak.",
                "Take a break from your smart phone, computer, tablet and video games, and connect with real friends who do not participate in bullying.",
              ],
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Compare traditional bullying with cyber bullying",
          intro:
            "Compare traditional bullying with cyber bullying. Fill in the table.",
          variant: "fill",
          items: [
            {
              label: "1- Place",
              prompt: "Where does it happen? — Traditional bullying / Cyber bullying",
              answerLabel: "Suggested answer",
              answer: [
                "Traditional bullying: in streets, school yards or restaurants; it needs face-to-face contact.",
                "Cyber bullying: anywhere, even at home; it does not require face-to-face contact.",
              ],
            },
            {
              label: "2- Tools",
              prompt: "What is used to bully? — Traditional bullying / Cyber bullying",
              answerLabel: "Suggested answer",
              answer: [
                "Traditional bullying: words and physical actions — no digital technology.",
                "Cyber bullying: digital technology — smart phones, emails, texts and social media.",
              ],
            },
            {
              label: "3- Feelings",
              prompt: "How does the victim feel? — Traditional bullying / Cyber bullying",
              answerLabel: "Suggested answer",
              answer: [
                "Traditional bullying: the victim can feel safe at home, away from the bullies.",
                "Cyber bullying: constant fear, 24 hours a day; no place, not even home, makes the victim feel safe.",
              ],
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Grammar A · Match A with B",
          intro: "Match A with B to make second conditional sentences.",
          rightPool: [
            "a- if we couldn't contact our friends.",
            "b- if we knew how to use social media correctly.",
            "c- I would ask my parents for help.",
          ],
          pairs: [
            { left: "1- If I had a problem", answer: "c- I would ask my parents for help." },
            {
              left: "2- Life would be very boring",
              answer: "a- if we couldn't contact our friends.",
            },
            {
              left: "3- It would be safer",
              answer: "b- if we knew how to use social media correctly.",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Grammar B · Fill the spaces with the correct word",
          intro: "Fill the spaces with the correct word.",
          bank: ["took", "strike", "If", "would"],
          items: [
            {
              prompt: "1- If you had a problem, you...............talk to a parent.",
              answer: "would",
            },
            {
              prompt: "2- Bullying would...............you even if you were at home.",
              answer: "strike",
            },
            {
              prompt:
                "3- ...............you asked for help, it wouldn't mean that you are weak.",
              answer: "If",
            },
            {
              prompt:
                "4- If you...............a break from your mobile, you would feel more relaxed.",
              answer: "took",
            },
          ],
          note: "Every word in the box is used once.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · A · Choose the correct answer",
          intro:
            "Listen to the following dialogue between a teacher and a mother in a Parent-Teacher Conference and do the tasks. The recording is not part of this page yet, so the dialogue is printed below as a transcript: read it, then answer.",
          image: {
            src: conferenceArt,
            alt: "An illustration of a Parent-Teacher Conference: a teacher with glasses sits at a table and speaks with a mother and a father, while other parents and students talk in the background under a banner that reads “Parent Teacher Conference”.",
            caption: "A Parent-Teacher Conference",
          },
          variant: "mcq",
          items: [
            {
              prompt: "1- The girl's name is..................... .",
              options: ["a- Sally", "b- Suzie", "c- Sandy"],
              answer: "c- Sandy",
            },
            {
              prompt: "2- She missed her lessons because she..................... .",
              options: ["a- was ill", "b- hates school", "c- was upset"],
              answer: "c- was upset",
            },
            {
              prompt: "3- Her schoolmates.....................about her appearance.",
              options: ["a- talked", "b- asked", "c- laughed"],
              answer: "c- laughed",
            },
            {
              prompt: "4- Her mother believes bullying her was..................... .",
              options: ["a- bad behaviour", "b- good behaviour", "c- not a big matter"],
              answer: "a- bad behaviour",
            },
            {
              prompt: "5- The teacher promised he would make .....................say sorry.",
              options: ["a- the other students", "b- Sally", "c- the father"],
              answer: "a- the other students",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · B · Decide if the statements are True or False",
          variant: "tf",
          items: [
            {
              prompt:
                "1- Sandy's mother was upset about the students' behaviour towards Sandy.",
              answer: "True",
            },
            {
              prompt: "2- Sandy didn't care about being bullied.",
              answer:
                "False — she says she doesn't care, but her mother knows that she is hurt.",
            },
            {
              prompt: "3- The mother believes that the teenage period is a difficult.",
              answer: "True",
            },
            {
              prompt:
                "4- The mother promised to talk to sandy when she comes to school.",
              answer:
                "False — the teacher promised to talk to Sandy when she comes back to school.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening transcript · At the Parent-Teacher Conference",
          intro:
            "This transcript stands in for the recording until the audio is supplied. All the answers above come from it.",
          paragraphs: [
            "Teacher: Good morning, Mrs. Mahmoud. Thank you for coming to the Parent-Teacher Conference.",
            "Mother: Good morning, Mr. Saleh. I was glad to receive your message. Is there a problem with Sandy?",
            "Teacher: I wanted to talk to you about her lessons. She has missed several lessons this week.",
            "Mother: I know. She was not ill, but she was very upset, so she did not want to come to school.",
            "Teacher: I'm sorry to hear that. Do you know what has happened?",
            "Mother: Some of her schoolmates laughed about her appearance and sent her unkind messages on her phone.",
            "Teacher: That is bullying. It is bad behaviour, and we do not accept it in our school.",
            "Mother: I am really upset about the students' behaviour towards Sandy. She says she doesn't care, but I know that she is hurt.",
            "Teacher: Teenagers are often shy and sensitive about their appearance. It is a difficult period for them.",
            "Mother: Yes, I believe that the teenage period is a difficult one.",
            "Teacher: I promise you that I will make the other students say sorry to her. I will also talk to Sandy when she comes back to school.",
            "Mother: Thank you very much. I will talk to her tonight and encourage her to come tomorrow.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Pronunciation · The sounds /uː/ and /ʊ/",
          intro:
            "Listen to the following words and pay attention to short and long. The letter u, and the letters oo, can make a long sound /uː/ (printed /u:/ in the book) or a short sound /ʊ/ (printed /u/ in the book).",
          image: {
            src: soundsTable,
            alt: "Two columns of words from the book: under the heading /uː/ are pool, fool, goose, cool; under the heading /ʊ/ are pull, full, wood /wʊd/, could.",
            caption: "/uː/: pool · fool · goose · cool — /ʊ/: pull · full · wood · could",
          },
          variant: "open",
          items: [
            {
              label: "A",
              prompt:
                "Listen and repeat: pool · fool · goose · cool — pull · full · wood /wʊd/ · could",
              answerLabel: "Answer",
              answer: [
                "Long /uː/: pool, fool, goose, cool.",
                "Short /ʊ/: pull, full, wood, could.",
                "The letters oo can make either sound: cool /kuːl/ is long, but could /kʊd/ is short.",
              ],
            },
            {
              label: "B",
              prompt:
                "Listen and complete the table with the following words: bull · flew · took · should · prove · wool · loose · room · good · foot · shoot · shoe · spoon · tooth · boot · cool · could · tool · fruit · put · true · push (the book prints “tooth” twice).",
              answerLabel: "Answer",
              answer: [
                "Short /ʊ/: bull, took, should, wool, good, foot, could, put, push.",
                "Long /uː/: flew, prove, loose, room, shoot, shoe, spoon, tooth, boot, cool, tool, fruit, true.",
              ],
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · An e-mail to Sami",
          intro:
            "The following is an e-mail from Sami. Help him to find a solution. What would you do if you were him? — “Hi, I'm Sami. My exam results were not good for this term and my parents were not happy with that. They say I spend too much time following social media and that's true. What would I do to stop it? Regards, Sami”",
          modelTitle: "Reply frame from the Student's Book",
          model: [
            "Reply:",
            "Hi Sami,",
            "If I were you, I would ........................................................................",
            "..............................................................................................",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Hi Sami,",
                "I understand how you feel, and I think your parents are right to worry about your exam results. If I were you, I would start by making a daily timetable. I would put my phone in another room while I study, and I would use social media for only half an hour in the evening. I would also turn off the notifications, because they interrupt my concentration. If I needed help, I would ask my teacher or a classmate to explain the difficult lessons. Finally, I would do some sport every day, because exercise helps me relax and sleep better. I am sure your marks will improve if you follow this plan.",
                "Regards,",
                "Rami",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Hi Sami,",
                "I know exactly how you feel, because I had the same problem last year. If I were you, I would delete the social media applications from my phone for one month and use the computer only for my homework. If I felt bored, I would read a book, play football with my friends or help my mother at home. I would also make a list of the subjects I am weak in and spend thirty minutes on each one every evening. If I were you, I would show my timetable to my parents, so that they could encourage me. If I followed this plan, I would have more time, better marks and a calmer mind.",
                "Best wishes,",
                "Lina",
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
          title: "Speaking · Work with a partner",
          intro:
            "Work with a partner to answer the following questions. Share your answers with your classmates.",
          image: {
            src: socialMediaTablet,
            alt: "A tablet held in two hands showing a screen with the words “SOCIAL MEDIA” and small icons of a computer, a phone and a Wi-fi signal.",
            caption: "Social media on every screen",
          },
          variant: "open",
          items: [
            {
              prompt: "1- What do you usually like to share on the social media?",
              answer:
                "Answers will vary. Example: I like to share photos of my family, short videos with my friends and useful information about my school projects.",
            },
            {
              prompt: "2- Do you believe all what you see on social media?",
              answer:
                "Answers will vary. Example: No, I do not believe everything. People usually share only the best part of their life, so I always check the source of the news.",
            },
            {
              prompt: "3- Why would you like to follow celebrities?",
              answer:
                "Answers will vary. Example: I would like to follow some celebrities because they are talented and their posts are entertaining, but I do not want to copy their lifestyle.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · How to Feel as Happy as You Look on Social Media",
          intro: "Read the following text and do the tasks below.",
          paragraphs: [
            "It's no secret that the way we present ourselves on social media don't always reflect how we're truly feeling. You can easily post a photo of yourself looking very excited on Instagram while sitting at home feeling bored. Social media can give us a false sense of other people's reality, since we often see only the best image people choose to share online. It's natural to compare yourself to how others appear on social media, but sometimes you feel upset. It's important to build a real life that you can feel good about. Here are some tips which may help you to feel as happy as you look on social media.",
            "1- Identify the real reason of your unhappiness. If you realize your negative feelings, you will feel healthier and happier.",
            "2- Evaluate your situation. If you feel frustrated, take some steps to make a change. You need to take a moment to evaluate where you are and what you want.",
            "3- Stop the endless surfing. By spending hours searching social media, you end up measuring your happiness against others, which only creates feelings of loneliness and grief. Remember they don't know every detail about your life and you don't know every detail about theirs. If you have negative emotions while searching through Instagram or Facebook, you will need to take a break from your phone and do something that makes you feel better.",
          ],
          keyWords: ["reflect", "grief", "frustrated", "evaluate", "emotions"],
        },
        {
          kind: "glossary",
          title: "Key Words",
          items: [
            { term: "reflect", meaning: "to send back a mirror image" },
            { term: "grief", meaning: "sadness" },
            {
              term: "frustrated",
              meaning: "feeling annoyed because you can't do what you want",
            },
            { term: "evaluate", meaning: "to judge how good something is" },
            { term: "emotions", meaning: "feelings" },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Reading task A · Match (A) with (B) to complete the sentences",
          intro: "Match (A) with (B) to complete the sentences.",
          rightPool: [
            "a- the reason of your real feelings.",
            "b- if you feel unhappy or upset.",
            "c- than they would be in real life.",
          ],
          pairs: [
            {
              left: "1- People look happier on social media",
              answer: "c- than they would be in real life.",
            },
            {
              left: "2- It is healthy to understand",
              answer: "a- the reason of your real feelings.",
            },
            {
              left: "3- Stop using social media for a while",
              answer: "b- if you feel unhappy or upset.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading task B · Answer the following questions",
          variant: "qa",
          items: [
            {
              prompt: "1- What kind of photos do people share online?",
              answer:
                "They share the best image of themselves — for example, a photo looking very excited on Instagram — even when they are sitting at home feeling bored.",
            },
            {
              prompt: "2- What causes the feeling of loneliness?",
              answer:
                "Spending hours searching social media and measuring your happiness against others creates feelings of loneliness and grief.",
            },
            {
              prompt: "3- When do we need a break from social media?",
              answer:
                "When we have negative emotions while searching through Instagram or Facebook, we need to take a break from the phone and do something that makes us feel better.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Select the right word between brackets",
          intro: "Select the right word between brackets.",
          variant: "mcq",
          items: [
            {
              prompt: "1- The children quickly got (bored, boredom) with staying indoors.",
              options: ["bored", "boredom"],
              answer: "bored",
            },
            {
              prompt: "2- Maya lives alone and often feels (loneliness, lonely).",
              options: ["loneliness", "lonely"],
              answer: "lonely",
            },
            {
              prompt: "3- Steve's parents always try to keep him (happiness, happy).",
              options: ["happiness", "happy"],
              answer: "happy",
            },
            {
              prompt: "4- Every job has its difficulties and (frustrated, frustrations).",
              options: ["frustrated", "frustrations"],
              answer: "frustrations",
            },
            {
              prompt:
                "5- Their decision was based on (emotions, emotional), so it was a wrong one.",
              options: ["emotions", "emotional"],
              answer: "emotions",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Grammar A · Match column A with B",
          intro: "Match column A with B to form conditional sentences.",
          rightPool: [
            "a- if there were no water.",
            "b- we would feel lonely.",
            "c- if there were no Internet.",
            "d- people would live peacefully.",
          ],
          pairs: [
            { left: "1- Life would be boring", answer: "c- if there were no Internet." },
            {
              left: "2- If there weren't any wars,",
              answer: "d- people would live peacefully.",
            },
            { left: "3- If we didn't have friends,", answer: "b- we would feel lonely." },
            { left: "4- Life would be impossible", answer: "a- if there were no water." },
          ],
        },
        {
          kind: "grammarOverview",
          title: "Grammar · The second conditional sentences",
          intro:
            "We use the second conditional sentences to talk about unreal, imagined and impossible conditions.",
          panels: [
            {
              title: "Affirmative",
              use: [
                "If clause: simple past.",
                "Result clause: would + base form of the verb.",
              ],
              examples: [
                {
                  label: "Example 1",
                  lines: ["If he had money, he would travel around the world."],
                },
                {
                  label: "Example 2",
                  lines: ["If he were here, he would solve the problem."],
                },
              ],
            },
            {
              title: "Negative statements",
              use: [
                "If clause: simple past.",
                "Result clause: would + not + base form of the verb.",
              ],
              examples: [
                {
                  label: "Example",
                  lines: [
                    "If he didn't have money, he would not travel around the world.",
                  ],
                },
              ],
            },
            {
              title: "Remember",
              use: [
                "The if clause uses the simple past tense form, but the meaning is not past.",
                "Use were for all subjects when the verb in the if clause is a form of be.",
                "You can begin conditional sentences with the if clause or the result clause.",
              ],
              examples: [
                {
                  label: "If clause first (comma)",
                  lines: ["If I had enough apples, I would bake an apple pie."],
                },
                {
                  label: "Result clause first (no comma)",
                  lines: ["I would bake an apple pie if I had enough apples."],
                },
              ],
            },
          ],
          exerciseTitle: "B · Choose the correct form of the verb to complete the sentences",
          exercises: [
            {
              prompt:
                "1- If there weren't social media, we (wouldn't/ won't) connect with our friends easily.",
              answer: "wouldn't",
            },
            {
              prompt: "2- I would buy a new bike if I (didn't spend/ spent) all my money.",
              answer: "spent",
            },
            {
              prompt:
                "3- Kids would face problems if they (share/ shared) personal information.",
              answer: "shared",
            },
          ],
          notes: [
            "The if clause takes the simple past (weren't, spent, shared); the result clause takes would or wouldn't + the base form (would connect, would buy, would face).",
          ],
        },
        {
          kind: "exerciseGroup",
          title:
            "Grammar C · Write the correct form of the verb in brackets using the second conditional",
          variant: "fill",
          items: [
            {
              prompt: "1- If I had the chance, I..................(visit ) London.",
              answer: "would visit",
            },
            {
              prompt:
                "2- Everyone.................. (be) safe if we did not share personal information on the Internet.",
              answer: "would be",
            },
            {
              prompt: "3- I..................(feel) very sad if I left my country.",
              answer: "would feel",
            },
            {
              prompt:
                "4- If you asked your parents for advice, you..................(not be) in trouble.",
              answer: "would not be",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · B · Decide if the sentences are True or False",
          intro:
            "Listen to the dialogue between John and Suzy and do the tasks. The recording is not part of this page yet, so the dialogue is printed below as a transcript: read it, then answer.",
          image: {
            src: advantagesArt,
            alt: "A grey graphic with a thumbs-up on the left and a thumbs-down on the right, and the words “Advantages and Disadvantages of Social Media” in the middle.",
            caption: "Advantages and disadvantages of social media",
          },
          variant: "tf",
          items: [
            { prompt: "1- John downloaded a video game.", answer: "True" },
            {
              prompt: "2- John believes that the solution is how to manage our time.",
              answer: "True",
            },
            {
              prompt:
                "3- Suzy finds social media so attractive that you can't stop following.",
              answer: "True",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · C · Choose the correct word to complete the sentences",
          variant: "mcq",
          items: [
            {
              prompt:
                "1- John feels so..................about the music application he downloaded.",
              options: ["a- nervous", "b- worried", "c- excited"],
              answer: "c- excited",
            },
            {
              prompt: "2- Suzy believes that social media.................. .",
              options: [
                "a- helps them to study",
                "b- wastes their study time",
                "c- needs much money",
              ],
              answer: "b- wastes their study time",
            },
            {
              prompt:
                "3- Suzy thinks that we can't stop surfing the social media because it is so..................",
              options: ["a- attractive", "b- popular", "c- cheap"],
              answer: "a- attractive",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening transcript · John and Suzy",
          intro:
            "This transcript stands in for the recording until the audio is supplied. All the answers above come from it.",
          paragraphs: [
            "Suzy: Hi John. You look very happy today.",
            "John: Hi Suzy. I am excited! I downloaded a new music application yesterday, and it has all my favourite songs.",
            "Suzy: That's great. Did you download anything else?",
            "John: Yes, I downloaded a video game too, but I haven't played it yet.",
            "Suzy: Be careful, John. Video games and social media can take a lot of our time. I think social media wastes our study time more than anything else.",
            "John: You're right. I spend hours on my phone every day, and my marks are not very good. What do you think the solution is?",
            "Suzy: I think the solution is to manage our time well.",
            "John: I agree. The solution is how to manage our time, not to stop using the Internet.",
            "Suzy: That's true, but it is not easy. Social media is so attractive that you can't stop following it.",
            "John: Yes, it is attractive, so we should learn how to use it correctly.",
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · A suggestion for Sarah",
          intro:
            "Write your suggestion for a suitable solution to the following teenager's problem. — “Hi, My name is Sarah. I live in Germany with my parents. We moved there two years ago. I am 14 years old. I go to an international school in Germany but I can't make friends here. I miss my friends in my home country. I can't speak German, so I find it difficult to socialize. I feel so lonely here and I miss my friends. What do you advise me to do?”",
          bank: [
            "Why don't you (infinitive) …?",
            "You could (infinitive) …",
            "(verb + ing) … is extremely beneficial.",
            "It is good to (infinitive) …",
          ],
          modelTitle: "Keep in mind",
          model: [
            "To make suggestions we use expressions like:",
            "Why don't you (infinitive) …",
            "You could (infinitive) …",
            "(verb + ing) … is extremely beneficial.",
            "It is good to (infinitive) …",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Hi Sarah,",
                "I understand how you feel, because moving to a new country is not easy. Why don't you join a club or a sports team at your school? You could also learn a few German words every day, and you would be able to talk to your classmates in their language. Joining a German language course is extremely beneficial, because it helps you to meet new people and to understand the lessons. It is also good to invite a classmate to your house for tea. If I were you, I would call my old friends once a week, but I would not spend the whole evening on the phone. Little by little, you will make real friends in Germany.",
                "Best wishes,",
                "Nour",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Dear Sarah,",
                "I know exactly how you feel. Two years ago my family moved to another city, and I could not make friends at first. Why don't you start a conversation with the student who sits next to you in class? You could ask her about the homework or about a hobby she likes. Learning German is extremely beneficial, so it is good to practise it for ten minutes every day, even if you make mistakes. You could also join an international club, where students from many countries meet and talk in English. If I were you, I would keep in touch with my old friends, but I would also say yes to every new invitation. You will feel at home soon.",
                "Yours,",
                "Rana",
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
        { en: "social media", ar: "وسائل التواصل الاجتماعي" },
        { en: "to surf the net", ar: "يتصفح الإنترنت" },
        { en: "comment", ar: "تعليق" },
        { en: "post", ar: "منشور" },
        { en: "bullying", ar: "التنمر" },
        { en: "cyberbullying", ar: "التنمر الإلكتروني" },
        { en: "aggressive", ar: "عدواني" },
        { en: "constant", ar: "مستمر / دائم" },
        { en: "to humiliate", ar: "يُذلّ / يُحرج" },
        { en: "to retain", ar: "يحتفظ بـ / يحافظ على" },
        { en: "dignity", ar: "كرامة" },
        { en: "to threaten", ar: "يهدد" },
        { en: "to annoy", ar: "يُزعج" },
        { en: "behaviour", ar: "سلوك" },
        { en: "face-to-face", ar: "وجهاً لوجه" },
        { en: "digital technology", ar: "التكنولوجيا الرقمية" },
        { en: "smart phone", ar: "هاتف ذكي" },
        { en: "counselor", ar: "مرشد / مستشار" },
        { en: "encouragement", ar: "تشجيع" },
        { en: "support", ar: "دعم / مساندة" },
        { en: "to blame", ar: "يلوم" },
        { en: "fault", ar: "خطأ / ذنب" },
        { en: "to strike", ar: "يضرب / يهاجم" },
        { en: "traditional", ar: "تقليدي" },
        { en: "to overcome", ar: "يتغلب على / يتجاوز" },
        { en: "appearance", ar: "مظهر" },
        { en: "schoolmates", ar: "زملاء المدرسة" },
        { en: "upset", ar: "منزعج / مستاء" },
        { en: "to promise", ar: "يعد" },
        { en: "parent-teacher conference", ar: "اجتماع أولياء الأمور والمعلمين" },
        { en: "teenager", ar: "مراهق" },
        { en: "pool", ar: "بركة سباحة" },
        { en: "goose", ar: "إوزة" },
        { en: "wool", ar: "صوف" },
        { en: "exam results", ar: "نتائج الامتحان" },
        { en: "celebrity", ar: "شخصية مشهورة" },
        { en: "to reflect", ar: "يعكس" },
        { en: "grief", ar: "حزن" },
        { en: "frustrated", ar: "محبط" },
        { en: "to evaluate", ar: "يقيّم" },
        { en: "emotions", ar: "مشاعر / عواطف" },
        { en: "bored", ar: "يشعر بالملل" },
        { en: "boredom", ar: "الملل" },
        { en: "lonely", ar: "وحيد" },
        { en: "loneliness", ar: "الوحدة" },
        { en: "happiness", ar: "السعادة" },
        { en: "happy", ar: "سعيد" },
        { en: "difficulties", ar: "صعوبات" },
        { en: "frustrations", ar: "إحباطات" },
        { en: "emotional", ar: "عاطفي" },
        { en: "to compare", ar: "يقارن" },
        { en: "to download", ar: "يُنزّل" },
        { en: "video game", ar: "لعبة فيديو" },
        { en: "application", ar: "تطبيق" },
        { en: "attractive", ar: "جذاب" },
        { en: "excited", ar: "متحمس" },
        { en: "to manage time", ar: "يدير الوقت" },
        { en: "to socialize", ar: "يتواصل اجتماعياً" },
        { en: "to advise", ar: "ينصح" },
        { en: "beneficial", ar: "مفيد" },
        { en: "second conditional", ar: "الحالة الشرطية الثانية" },
        { en: "if clause", ar: "جملة الشرط" },
        { en: "result clause", ar: "جملة جواب الشرط" },
        { en: "simple past", ar: "الماضي البسيط" },
        { en: "unreal", ar: "غير واقعي" },
        { en: "imagined", ar: "متخيَّل" },
        { en: "comma", ar: "فاصلة" },
      ],
      grammar: [
        {
          title: "The second conditional: form",
          explanation:
            "Form: if clause in the simple past + result clause with would + base form of the verb.\nNegative: would + not + base form of the verb — he would not travel.\nYou can begin the sentence with the if clause (followed by a comma) or with the result clause (no comma).",
          examples: [
            {
              en: "If he had money, he would travel around the world.",
              ar: "لو كان يملك مالاً، لسافر حول العالم.",
            },
            {
              en: "If he were here, he would solve the problem.",
              ar: "لو كان هنا، لحلّ المشكلة.",
            },
            {
              en: "If he didn't have money, he would not travel around the world.",
              ar: "لو لم يكن يملك مالاً، لما سافر حول العالم.",
            },
            {
              en: "If I had enough apples, I would bake an apple pie.",
              ar: "لو كان لديّ تفاح كافٍ، لخبزت فطيرة تفاح.",
            },
            {
              en: "I would bake an apple pie if I had enough apples.",
              ar: "لخبزت فطيرة تفاح لو كان لديّ تفاح كافٍ.",
            },
          ],
        },
        {
          title: "The second conditional: use",
          explanation:
            "We use the second conditional to talk about unreal, imagined and impossible conditions — things that are not true now, or that we are only imagining.\nThe if clause uses the simple past tense form, but the meaning is not past: “If I had a problem” means that I do not have a problem now.\nUse were for all subjects when the verb in the if clause is a form of be: If I were you … / If he were here …",
          examples: [
            {
              en: "If I had a problem, I would ask my parents for help.",
              ar: "لو كانت لديّ مشكلة، لطلبت المساعدة من والديّ.",
            },
            {
              en: "Life would be very boring if we couldn't contact our friends.",
              ar: "ستكون الحياة مملة جداً لو لم نتمكن من التواصل مع أصدقائنا.",
            },
            {
              en: "It would be safer if we knew how to use social media correctly.",
              ar: "سيكون الأمر أكثر أماناً لو كنا نعرف كيف نستخدم وسائل التواصل الاجتماعي بشكل صحيح.",
            },
            {
              en: "If I were you, I would talk to a parent.",
              ar: "لو كنت مكانك، لتحدثت إلى أحد الوالدين.",
            },
          ],
        },
        {
          title: "Adjectives and nouns for feelings",
          explanation:
            "Adjectives describe how a person feels: bored, lonely, happy, frustrated, emotional. Nouns name the feeling itself: boredom, loneliness, happiness, frustrations, emotions.\nAfter the verbs be, feel, get, seem and become we use an adjective, not a noun.",
          examples: [
            {
              en: "The children quickly got bored with staying indoors.",
              ar: "ملّ الأطفال بسرعة من البقاء في المنزل.",
            },
            {
              en: "Maya lives alone and often feels lonely.",
              ar: "تعيش مايا وحدها وغالباً ما تشعر بالوحدة.",
            },
            {
              en: "Steve's parents always try to keep him happy.",
              ar: "يحاول والدا ستيف دائماً إبقاءه سعيداً.",
            },
            {
              en: "Every job has its difficulties and frustrations.",
              ar: "كل عمل له صعوباته وإحباطاته.",
            },
            {
              en: "Their decision was based on emotions, so it was a wrong one.",
              ar: "كان قرارهم مبنياً على العواطف، لذلك كان قراراً خاطئاً.",
            },
          ],
        },
        {
          title: "Pronouncing u: /uː/ and /ʊ/",
          explanation:
            "The letter u, and the letters oo, can make a long sound /uː/ or a short sound /ʊ/. The book prints them as /u:/ and /u/.\nLong /uː/: pool, fool, goose, cool, flew, prove, loose, room, shoot, shoe, spoon, tooth, boot, tool, fruit, true.\nShort /ʊ/: pull, full, wood, could, bull, took, should, wool, good, foot, put, push.",
          examples: [
            {
              en: "/uː/: pool, fool, goose, cool, shoot, tooth, true.",
              ar: "‏/uː/ (صوت طويل): pool, fool, goose, cool, shoot, tooth, true.",
            },
            {
              en: "/ʊ/: pull, full, wood, could, took, good, put, push.",
              ar: "‏/ʊ/ (صوت قصير): pull, full, wood, could, took, good, put, push.",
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
          title: "Lesson Test · Unit 5 · Safety Online",
          intro:
            "Ten multiple-choice questions based on the Student's Book (pages 34–39) and the Workbook (pages 18–21).",
          questions: [
            {
              prompt: "Bullying is a repeated, harsh, aggressive behaviour that can be …",
              options: [
                "physical only",
                "physical, verbal, social or online",
                "online only",
              ],
              answer: "physical, verbal, social or online",
              explanation:
                "The article says bullying can be physical, verbal, social or online.",
            },
            {
              prompt: "Cyber bullying can occur …",
              options: [
                "only at school",
                "anywhere, even at home",
                "only in the street",
              ],
              answer: "anywhere, even at home",
              explanation:
                "It happens even at home, via smart phones, emails, texts and social media, 24 hours a day.",
            },
            {
              prompt: "Which word means “ready to attack”?",
              options: ["constant", "aggressive", "dignity"],
              answer: "aggressive",
              explanation:
                "Aggressive means ready to attack; constant means staying the same; dignity is your sense of your own value or importance.",
            },
            {
              prompt: "“To retain” means …",
              options: ["to keep something", "to embarrass", "to annoy"],
              answer: "to keep something",
              explanation:
                "Retain means to keep something — for example, to retain your dignity.",
            },
            {
              prompt: "Choose the correct second conditional sentence.",
              options: [
                "If I had a problem, I will ask my parents for help.",
                "If I had a problem, I would ask my parents for help.",
                "If I have a problem, I would ask my parents for help.",
              ],
              answer: "If I had a problem, I would ask my parents for help.",
              explanation:
                "The if clause takes the simple past (had) and the result clause takes would + base form (would ask).",
            },
            {
              prompt: "If you … a break from your mobile, you would feel more relaxed.",
              options: ["took", "take", "will take"],
              answer: "took",
              explanation:
                "The if clause of the second conditional uses the simple past: took.",
            },
            {
              prompt:
                "In the Parent-Teacher Conference dialogue, Sandy missed her lessons because she …",
              options: ["was ill", "hates school", "was upset"],
              answer: "was upset",
              explanation:
                "Her mother says she was not ill, but she was very upset, so she did not want to come to school.",
            },
            {
              prompt: "Which word has the long /uː/ sound?",
              options: ["pull", "shoot", "took"],
              answer: "shoot",
              explanation:
                "shoot /ʃuːt/ has the long sound; pull and took have the short /ʊ/ sound.",
            },
            {
              prompt:
                "According to the Workbook text, what creates feelings of loneliness and grief?",
              options: [
                "Sharing photos with friends",
                "Measuring your happiness against others on social media",
                "Taking a break from the phone",
              ],
              answer: "Measuring your happiness against others on social media",
              explanation:
                "Spending hours searching social media makes you measure your happiness against others, which creates loneliness and grief.",
            },
            {
              prompt: "Choose the correct word: “Maya lives alone and often feels …”",
              options: ["lonely", "loneliness", "loneliest"],
              answer: "lonely",
              explanation:
                "After the verb feels we need an adjective: lonely. Loneliness is the noun.",
            },
          ],
        },
      ],
    },
  ],
};
