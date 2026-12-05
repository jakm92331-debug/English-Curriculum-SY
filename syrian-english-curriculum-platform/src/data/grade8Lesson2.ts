import type { Lesson } from "./curriculum";
import lookAtPhoto from "../assets/g8-l2-look-at-photo.jpg";

export const GRADE_8_LESSON_2: Lesson = {
  id: "g8-l2",
  number: 2,
  title: "Unit 2 · A Challenge",
  sections: [
    {
      key: "book",
      title: "Student's Book",
      blocks: [
        {
          kind: "heading",
          text: "Unit 2 · A Challenge",
        },
        {
          kind: "paragraph",
          text: "Student's Book · Unit 2 (pages 12–17). The unit deals with school problems, bullying, past tenses, silent letters and Newton's laws of motion.",
        },
        {
          kind: "list",
          items: [
            "Speaking: ask and answer some questions to make a survey.",
            "Reading: a text about school problems.",
            "Vocabulary: words related to the text.",
            "Grammar: revision of tenses.",
            "Pronunciation: silent letters (h, gh).",
            "Listening: about Carol and her new school.",
            "Writing: sentences with conjunctions.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Make a survey",
          intro:
            "Find someone new in your classroom and make a survey about him or her. Ask and answer the following questions, then record the name, questions and answers in a table.",
          variant: "open",
          items: [
            {
              prompt: "What's your feeling when you are back to school?",
              answerLabel: "Suggested answer",
              answer:
                "I usually feel happy to meet my friends again, although I sometimes feel a little worried about the new school year.",
            },
            {
              prompt: "What difficulties are you facing?",
              answerLabel: "Suggested answer",
              answer:
                "I sometimes find it difficult to organize my time between schoolwork, homework and the things I do at home.",
            },
            {
              prompt: "How can you overcome these difficulties?",
              answerLabel: "Suggested answer",
              answer:
                "I can make a study plan, start with the most important task and ask my teachers for help when I need it.",
            },
            {
              prompt: "Who helps you to overcome them?",
              answerLabel: "Suggested answer",
              answer:
                "My parents and teachers help me, and my friends also encourage me when I face a problem.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · A Worrying Time",
          intro:
            "What about being back to school? Does thinking of being back to school worry you?",
          paragraphs: [
            "Schools are good places for socializing, but everyone worries about things that happen at school from time to time. No single person passed through school without experiencing some problems or events.",
            "The stresses of school life that we are exposed to make us sometimes feel unhappy, depressed, out of control and have low self-esteem. We may feel less motivated in our classrooms or careless about doing homework so that our marks may become low and we don't get good results. Sometimes we find it hard to get up and get ready for school.",
            "Some people may hesitate to go to school, or even refuse to go at all. School problems we may worry about are, for example, finding school work difficult, having problems in classrooms especially if others are noisy, not getting on with teachers, problems at home, and bullies who often cause complicated problems, etc.",
            "In this situation, the most important thing is to recognize that there's a problem to be solved and ask for help as soon as possible. We may ask our parents at home, or teachers and social workers in schools. They can help in solving the problems that we face.",
          ],
          keyWords: [
            "expose",
            "depressed",
            "self-esteem",
            "abilities",
            "hesitate",
            "bully",
            "complicated",
          ],
        },
        {
          kind: "glossary",
          title: "Key words from the reading",
          items: [
            { term: "expose", meaning: "to show something that is usually hidden" },
            { term: "depressed", meaning: "very sad and without hope" },
            {
              term: "self-esteem",
              meaning: "a feeling of being happy with your character and abilities",
            },
            {
              term: "hesitate",
              meaning: "to be slow to act because you feel uncertain",
            },
            {
              term: "bully",
              meaning: "someone who uses their strength to frighten or hurt a weaker person",
            },
            { term: "complicated", meaning: "difficult to understand" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Answer the questions",
          variant: "qa",
          items: [
            {
              prompt: "When may our marks become low?",
              answer:
                "Our marks may become low when we feel less motivated and become careless about doing our homework.",
            },
            {
              prompt: "Mention two problems that we face at school.",
              answer:
                "Finding school work difficult and having noisy classmates are two problems. Other possible answers include not getting on with teachers, problems at home and bullying.",
            },
            {
              prompt: "Think of a problem or event that happened to you during your school life.",
              answerLabel: "Suggested answer",
              answer:
                "Last year, I found mathematics difficult and I was afraid to take part in the lesson because I thought my classmates would laugh at my mistakes.",
            },
            {
              prompt: "How did you solve it?",
              answerLabel: "Suggested answer",
              answer:
                "I spoke to my teacher and my parents. My teacher explained the difficult points again and gave me extra practice, so I gradually became more confident.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Choose the correct answer",
          variant: "mcq",
          items: [
            {
              prompt: "Schools are good places for ..........",
              options: ["a. wasting time", "b. meeting people", "c. facing problems"],
              answer: "b. meeting people",
            },
            {
              prompt: "Stresses of school life may cause .......... to students.",
              options: ["a. enjoyment", "b. motivation", "c. depression"],
              answer: "c. depression",
            },
            {
              prompt: "Bullying is .......... problem.",
              options: ["a. a complex", "b. an easy", "c. a simple"],
              answer: "a. a complex",
            },
            {
              prompt: "When students are careless of studying and doing homework, they will ..........",
              options: ["a. be rewarded", "b. graduate", "c. have bad results"],
              answer: "c. have bad results",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Complete the sentences",
          intro: "Complete the sentences using the words below.",
          bank: [
            "self-esteem",
            "hesitate",
            "possible",
            "complicated",
            "bullying",
            "depressed",
            "exposed",
          ],
          items: [
            {
              prompt: ".......... is a problem in many schools.",
              answer: "Bullying",
            },
            {
              prompt: "The story I've read last night is .......... I'll try and explain it.",
              answer: "complicated",
            },
            {
              prompt: "Nada felt lonely and ..........",
              answer: "depressed",
            },
            {
              prompt: "Potatoes turn green when .......... to light.",
              answer: "exposed",
            },
            {
              prompt: "John didn't .......... for a moment about taking the job.",
              answer: "hesitate",
            },
            {
              prompt: "We need to be more satisfied with ourselves to build our ..........",
              answer: "self-esteem",
            },
          ],
          note: "Unused word from the box: possible.",
        },
        {
          kind: "grammarOverview",
          title: "Grammar in context · Revision of tenses",
          intro:
            "Complete the story with the suitable verb forms, then select the correct tense in the sentences that follow.",
          panels: [
            {
              title: "Past Simple",
              use: [
                "completed actions in the recent or distant past",
                "actions that happened one after another in a story",
              ],
              clues: ["yesterday", "last night", "ten years ago", "ago"],
              examples: [
                {
                  label: "Forms",
                  lines: [
                    "I came to live here ten years ago.",
                    "I didn't go to the library yesterday.",
                    "Did you go to the library yesterday?",
                  ],
                },
              ],
            },
            {
              title: "Past Progressive",
              use: [
                "an action that was in progress at a specific time in the past",
                "a longer background action that was interrupted by another action",
              ],
              clues: ["when", "while", "at that moment"],
              examples: [
                {
                  label: "Forms",
                  lines: [
                    "I was walking down the street when a man came up to me.",
                    "He wasn't carrying a stick.",
                    "Was he carrying a stick?",
                  ],
                },
              ],
              notes: [
                "Use was with I / he / she / it.",
                "Use were with you / we / they.",
              ],
            },
          ],
          exerciseTitle: "A · Complete the story · B · Select the correct tense",
          exercises: [
            {
              label: "A1",
              prompt: "I won't forget what had happened before I (1) .......... to live here.",
              answer: "came",
            },
            {
              label: "A2",
              prompt: "I (2) .......... down the street when suddenly a man came up to me.",
              answer: "was walking",
            },
            {
              label: "A3",
              prompt: "A man (3) .......... to me and asked me to lend him some money.",
              answer: "came up",
            },
            {
              label: "A4",
              prompt: "Well, he (4) .......... a big stick and he looked a bit dangerous.",
              answer: "was carrying",
            },
            {
              label: "A5",
              prompt: "I (5) .......... still in my place for about five seconds.",
              answer: "stood",
            },
            {
              label: "A6",
              prompt: "And I (6) .......... what to do.",
              answer: "was wondering",
            },
            {
              label: "A7",
              prompt: "Then I (7) .......... to run away without the slightest hesitation.",
              answer: "decided",
            },
            {
              label: "B1",
              prompt: "My stereo (stops - stopped) working last night.",
              answer: "stopped",
            },
            {
              label: "B2",
              prompt: "The weather (is - was) dreadful at the weekend.",
              answer: "was",
            },
            {
              label: "B3",
              prompt: "Samer (was taking - is taking) a shower when the telephone rang.",
              answer: "was taking",
            },
            {
              label: "B4",
              prompt: "John was playing tennis when he (hurts - hurt) his leg.",
              answer: "hurt",
            },
            {
              label: "B5",
              prompt: "I (was going - went) home when I met my friend.",
              answer: "was going",
            },
          ],
          notes: [
            "Verb box: was carrying · was wondering · came · was walking · decided · came up · stood.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Carol's new school · True or False",
          intro:
            "Listen to Carol talking about her new school and decide if the statements are true or false. The recording itself was not included in the supplied pages, so this key should be checked against the classroom audio.",
          variant: "tf",
          items: [
            {
              prompt: "Carol comes from London.",
              answer: "False",
            },
            {
              prompt: "Her new school is private.",
              answer: "False",
            },
            {
              prompt: "Her teachers are cruel and careless.",
              answer: "False",
            },
            {
              prompt: "Her new school is similar to the old one.",
              answer: "False",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Carol's new school · Choose the correct answer",
          variant: "mcq",
          items: [
            {
              prompt: "Carol's new school is located in ..........",
              options: ["a. the city center", "b. countryside", "c. a well-known place"],
              answer: "b. countryside",
            },
            {
              prompt: "The school building is ..........",
              options: ["a. in a bad condition", "b. poor", "c. excellent"],
              answer: "c. excellent",
            },
            {
              prompt: "Carol .......... her new school.",
              options: ["a. likes", "b. hates", "c. dislikes"],
              answer: "a. likes",
            },
            {
              prompt: "Carol's mother keeps telling her: ..........",
              options: [
                "a. carry your bag",
                "b. make your bed",
                "c. play with your brother",
              ],
              answer: "b. make your bed",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Pronunciation · Silent letters (h, gh)",
          intro:
            "Listen to the following words and underline the silent letters. Then choose words with silent h or silent gh from the box to fill the table.",
          variant: "open",
          items: [
            {
              label: "h",
              prompt: "hour · when · where · ghost · chaos",
              answerLabel: "Answer",
              answer: "The letter h is silent in all five words.",
            },
            {
              label: "gh",
              prompt: "thought · neighbour · straight · might · weigh",
              answerLabel: "Answer",
              answer: "The letters gh are silent in all five words.",
            },
            {
              label: "Sort",
              prompt:
                "daughter · rhyme · what · how · tough · honest · though · which · right · school · bright · honour · brought · while · why",
              answerLabel: "Answer",
              answer: [
                "Silent h: rhyme, what, honest, which, honour, while, why.",
                "Silent gh: daughter, though, right, bright, brought.",
                "Distractors: how (h is pronounced), tough (gh is pronounced /f/), school (h is part of the /sk/ sound).",
              ],
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Your ideal school",
          intro:
            "Answer the questions, then join your answers using the conjunctions and, but or to to form a short paragraph.",
          items: [
            {
              prompt: "How would you like your ideal school to be?",
              answerLabel: "Suggested answer",
              answer:
                "I would like my ideal school to be modern, safe and clean, with well-equipped classrooms, a large library and friendly teachers.",
            },
            {
              prompt: "Is your current school ideal? Why?",
              answerLabel: "Suggested answer",
              answer:
                "My current school is good, but it is not ideal because some classrooms are crowded and we need more science equipment.",
            },
            {
              prompt: "What subjects do you prefer to study?",
              answerLabel: "Suggested answer",
              answer:
                "I prefer to study English, science and mathematics because they help me understand the world and prepare for my future.",
            },
            {
              prompt: "How do you like to study them?",
              answerLabel: "Suggested answer",
              answer:
                "I like to study them through practical activities, group work and educational technology.",
            },
            {
              prompt: "Do you use the Internet while you are studying? Why?",
              answerLabel: "Suggested answer",
              answer:
                "Yes, I use the Internet to find information and watch educational videos, but I try to choose reliable sources.",
            },
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My ideal school is modern, safe and clean. It has well-equipped classrooms, a large library and a beautiful garden. I prefer to study English, science and mathematics because they are useful and interesting. I like to study them through practical activities and group work. My current school is good, but it is not ideal because some classrooms are crowded. I use the Internet to find information and watch educational videos, but I always check that the websites are reliable. My teachers also encourage us to ask questions and to share our ideas with the class.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I would like my school to be a comfortable place where every student can learn and develop new skills. It should have friendly teachers, modern laboratories and enough space for sports and reading. I enjoy science and English, and I like to learn them by doing experiments and working with my classmates. My school has many good things, but it needs more computers and learning resources. I sometimes use the Internet to help me with my homework, but I do not depend on it completely. I would also like a quiet study room where I can read after lessons.",
              ],
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Focus on Physics · Newton's laws of motion",
          intro:
            "Newton's laws of motion relate an object's motion to the forces acting on it.",
          paragraphs: [
            "The 1st law: An object will not change its motion unless a force acts on it.",
            "The 2nd law: The acceleration of an object depends on two things: force and mass. (Force = mass × acceleration)",
            "The 3rd law: For every action, there is an equal and opposite reaction.",
          ],
          bullets: [
            "Acceleration means the rate at which something goes faster.",
            "The more force, the more acceleration.",
            "With the same force: small mass → large acceleration; large mass → small acceleration.",
          ],
          keyWords: ["motion", "force", "acceleration", "mass", "action", "reaction"],
        },
        {
          kind: "exerciseGroup",
          title: "Focus on Physics · Discuss",
          variant: "open",
          items: [
            {
              prompt: "Do you love physics? Why?",
              answerLabel: "Suggested answer",
              answer:
                "Yes, I do, because physics explains everyday events and helps us understand how things move and work.",
            },
            {
              prompt: "How do we use physics in our daily life?",
              answerLabel: "Suggested answer",
              answer:
                "We use physics when we ride a bicycle, push a door, play football, travel in a car or use tools and machines.",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Focus on Physics · Match column A with B",
          intro:
            "Match each of Newton's laws with the statement that expresses it. The right-hand list has extra statements (distractors) that describe the same laws in other words — they are not needed.",
          rightPool: [
            "An object will not change its motion unless a force acts on it.",
            "The more force, the more acceleration.",
            "ACTION → ← REACTION (equal and opposite forces).",
            "With the same force: small mass → large acceleration; large mass → small acceleration.",
            "Force = mass × acceleration.",
            "Acceleration means the rate at which something goes faster.",
          ],
          pairs: [
            {
              left: "Newton's first law",
              answer: "An object will not change its motion unless a force acts on it.",
            },
            {
              left: "Newton's second law",
              answer: "Force = mass × acceleration.",
            },
            {
              left: "Newton's third law",
              answer: "ACTION → ← REACTION (equal and opposite forces).",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Focus on Physics · Rewrite Newton's laws",
          intro: "Rewrite Newton's laws using your own words.",
          variant: "open",
          items: [
            {
              prompt: "Rewrite Newton's first law using your own words.",
              answerLabel: "Suggested answer",
              answer:
                "An object keeps doing what it is doing unless a force makes it move differently.",
            },
            {
              prompt: "Rewrite Newton's second law using your own words.",
              answerLabel: "Suggested answer",
              answer:
                "A stronger force makes an object speed up more, while a heavier object needs more force to gain the same acceleration.",
            },
            {
              prompt: "Rewrite Newton's third law using your own words.",
              answerLabel: "Suggested answer",
              answer:
                "When one object pushes another, the second object pushes back with the same amount of force in the opposite direction.",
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
          kind: "exerciseGroup",
          title: "Speaking · Look at the photo",
          intro: "Look at the photo and answer the questions.",
          /* The textbook's actual photo, so the Workbook stays closed. */
          image: {
            src: lookAtPhoto,
            alt: "A girl covers her face with both hands while classmates behind her laugh and point at her.",
            caption: "A student covers her face as classmates laugh behind her.",
          },
          variant: "open",
          items: [
            {
              prompt: "What can you see?",
              answerLabel: "Suggested answer",
              answer:
                "I can see a girl covering her face with her hands. Behind her, some classmates are laughing and pointing at her.",
            },
            {
              prompt: "Why do you think the girl is standing like that?",
              answerLabel: "Suggested answer",
              answer:
                "I think she feels upset and embarrassed because her classmates are laughing at her. She may be a victim of bullying.",
            },
            {
              prompt: "Speak about a problem you or your friend faced at school and how it was solved.",
              answerLabel: "Suggested answer",
              answer:
                "A new student in our class was being called unkind names. He told the teacher, and she spoke to the students involved. They apologized and began to include him in their activities.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Bullying",
          intro: "Read the following text and do the tasks below.",
          paragraphs: [
            "People bully in many ways like name-calling, saying or writing unpleasant things about other people, keeping them apart from activities on purpose to harm them and hurt their feelings, leaving them alone and not talking to them, making them feel uncomfortable or scared, taking or damaging their belongings, and obliging them to do something they really don't want to do.",
            "Hitting, kicking, knocking things out of their hands, pushing, etc. are also bullying.",
            "In fact, some bullies don't even know that they're bullying or how the person they bully actually feels. People bully for many reasons. Some of these reasons are because they may feel it makes them popular, or they think it's just for entertainment. Sometimes people bully because that's the only way they can be the centre of attention or because they are jealous of the person they're bullying.",
            "Therefore, we need to be strong and self-confident. We should always keep in mind the golden rule: “Treat others the way you would want them to treat you.”",
          ],
          keyWords: [
            "bully",
            "on purpose",
            "damaging",
            "belongings",
            "oblige",
            "popular",
            "entertainment",
            "jealous",
          ],
        },
        {
          kind: "glossary",
          title: "Workbook key words",
          items: [
            { term: "bully", meaning: "to frighten or hurt a weaker person" },
            { term: "on purpose", meaning: "not by accident" },
            { term: "damaging", meaning: "having a bad effect on something or somebody" },
            { term: "belongings", meaning: "the things that you own" },
            { term: "oblige", meaning: "to force somebody to do something" },
            { term: "popular", meaning: "liked or enjoyed by a large number of people" },
            { term: "entertainment", meaning: "things that interest people" },
            {
              term: "jealous",
              meaning: "wanting something that somebody else has and you wish you had",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · True or False",
          variant: "tf",
          items: [
            {
              prompt: "All bullies know that they are bullying.",
              answer: "False",
            },
            {
              prompt: "Bullies misbehave in order to draw other people's attention.",
              answer: "True",
            },
            {
              prompt: "People feel happy when we keep them away from activities.",
              answer: "False",
            },
            {
              prompt: "Knocking things out of others' hands is fun.",
              answer: "False",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Choose the correct answer",
          variant: "mcq",
          items: [
            {
              prompt: "People bully in many ways like ..........",
              options: [
                "a. saying kind and friendly words to other people",
                "b. calling other people with nice names",
                "c. hurting other people and their feelings",
              ],
              answer: "c. hurting other people and their feelings",
            },
            {
              prompt: "Some bullies feel that bullying gives them the state of being .......... by a large number of people.",
              options: ["a. liked", "b. entertained", "c. harmed"],
              answer: "a. liked",
            },
            {
              prompt: "Self-confidence helps people to .......... bullying.",
              options: ["a. live with", "b. get accustomed to", "c. overcome"],
              answer: "c. overcome",
            },
            {
              prompt: "We should treat people .......... we like them to treat us.",
              options: [
                "a. a different way",
                "b. the same way as",
                "c. the opposite way",
              ],
              answer: "b. the same way as",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Verb and noun",
          intro: "Complete the table. The first two are done for you.",
          rightPool: [
            "bullying",
            "pushing",
            "kicking",
            "knocking",
            "hitting",
            "belongings",
          ],
          pairs: [
            { left: "bully", answer: "bullying" },
            { left: "push", answer: "pushing" },
            { left: "kick", answer: "kicking" },
            { left: "knock", answer: "knocking" },
            { left: "hit", answer: "hitting" },
            { left: "belong", answer: "belongings" },
          ],
        },
        {
          kind: "grammarOverview",
          title: "Grammar · Past Simple and Past Progressive",
          intro:
            "The past simple describes a completed past action. The past progressive describes an action that was in progress at a specific time in the past.",
          panels: [
            {
              title: "Past Simple",
              use: [
                "an action that happened in the recent or distant past",
                "the duration of the action is not important",
              ],
              examples: [
                {
                  label: "Affirmative",
                  lines: ["I went to the library yesterday."],
                },
                {
                  label: "Negative",
                  lines: ["I didn't go to the library yesterday."],
                },
                {
                  label: "Interrogative",
                  lines: ["Did you go to the library yesterday?"],
                },
              ],
            },
            {
              title: "Past Progressive",
              use: [
                "an action that was in progress at a specific time in the past",
                "a background action that was in progress when another action happened",
              ],
              examples: [
                {
                  label: "Affirmative",
                  lines: ["Ahmad was watching T.V. when his friend came to visit him."],
                },
                {
                  label: "Negative",
                  lines: ["Ahmad wasn't watching T.V. when his friend came to visit him."],
                },
                {
                  label: "Interrogative",
                  lines: ["Was Ahmad watching T.V. when his friend came to visit him?"],
                },
              ],
            },
          ],
          exerciseTitle: "A · Select the correct tense · B · Write the verbs in the correct tense",
          exercises: [
            {
              label: "A1",
              prompt: "She (read - was reading) a book when the phone rang.",
              answer: "was reading",
            },
            {
              label: "A2",
              prompt: "When they (were arriving - arrived), we were waiting for the bus.",
              answer: "arrived",
            },
            {
              label: "A3",
              prompt: "The teacher (was - was being) angry because we were talking.",
              answer: "was",
            },
            {
              label: "A4",
              prompt: "I was studying when the electricity (went - goes) out.",
              answer: "went",
            },
            {
              label: "A5",
              prompt: "I (break - broke) my arm while we were playing football.",
              answer: "broke",
            },
            {
              label: "B1",
              prompt: "When the lights (go) .......... out, I was taking a bath.",
              answer: "went",
            },
            {
              label: "B2",
              prompt: "He found a coin while he (walk) ..........",
              answer: "was walking",
            },
            {
              label: "B3",
              prompt: "While we (eat) .......... the cake, John came.",
              answer: "were eating",
            },
            {
              label: "B4",
              prompt: "It was raining heavily when they (have) .......... an accident.",
              answer: "had",
            },
            {
              label: "B5",
              prompt: "I (drive) .......... when somebody hit my car.",
              answer: "was driving",
            },
          ],
          notes: [
            "Use when before the short past-simple action and while before the longer past-progressive action.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Jessica and Mike · True or False",
          intro:
            "Listen to the dialogue between Jessica and Mike, then do the tasks. The recording itself was not included in the supplied pages, so this key should be checked against the classroom audio.",
          variant: "tf",
          items: [
            {
              prompt: "The book Mike was reading is from his father.",
              answer: "False",
            },
            {
              prompt: "Jessica came to attend Mike's birthday.",
              answer: "True",
            },
            {
              prompt: "Mike's brother bought him a jacket.",
              answer: "True",
            },
            {
              prompt: "His grandmother brought him some clothes.",
              answer: "False",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Listening · Match the person with the present",
          intro: "Match the person in column A with the present he or she brought in column B.",
          rightPool: ["a phone", "twenty pounds", "two tickets to see a film", "a computer game"],
          pairs: [
            { left: "1. uncle", answer: "two tickets to see a film" },
            { left: "2. aunt", answer: "twenty pounds" },
            { left: "3. grandmother", answer: "a computer game" },
            { left: "4. mum", answer: "a phone" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Characteristics of your ideal school",
          intro:
            "Write a paragraph about the characteristics of your ideal school. Remember: adjectives describe nouns. We use adjectives before nouns and after the verb to be. Examples: My school has new desks. My school is beautiful.",
          bank: [
            "modern",
            "beautiful",
            "clean",
            "safe",
            "spacious",
            "well-equipped",
            "friendly",
            "qualified",
            "quiet",
            "green",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My ideal school is modern, beautiful and safe. It has spacious classrooms, a well-equipped science laboratory and a large library full of useful books. The teachers are qualified and friendly, and they always help students when they have difficulties. My ideal school also has a green garden where students can relax and a large playground where they can practise different sports. It is clean and quiet, so everyone can study comfortably and happily. There is also a small theatre where we can give talks, perform plays and celebrate our success together.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I would like my ideal school to be a welcoming place for every learner. The classrooms should be bright and well-equipped, and the school should have modern computers, a rich library and safe places for practical activities. The teachers should be patient and understanding. There should also be clubs for reading, science, art and sport because students need to discover their abilities. Most importantly, my ideal school should encourage respect and cooperation so that no student feels lonely or afraid. I believe that such a school would help every child become confident, curious and ready for the future.",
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
        { en: "challenge", ar: "تحدٍّ" },
        { en: "survey", ar: "استبيان / مسح" },
        { en: "to socialize", ar: "يخالط الآخرين / يتواصل اجتماعياً" },
        { en: "to worry", ar: "يقلق" },
        { en: "stress", ar: "ضغط / توتّر" },
        { en: "to be exposed to", ar: "يتعرّض لـ" },
        { en: "depressed", ar: "حزين جداً وفاقد الأمل" },
        { en: "self-esteem", ar: "تقدير الذات" },
        { en: "abilities", ar: "قدرات" },
        { en: "motivated", ar: "لديه دافع" },
        { en: "careless", ar: "مُهمِل / غير مبالٍ" },
        { en: "results", ar: "نتائج" },
        { en: "to hesitate", ar: "يتردّد" },
        { en: "to refuse", ar: "يرفض" },
        { en: "noisy", ar: "صاخب" },
        { en: "to get on with somebody", ar: "ينسجم مع شخص / تكون علاقته جيدة به" },
        { en: "to recognize", ar: "يدرك / يتعرّف" },
        { en: "to solve a problem", ar: "يحل مشكلة" },
        { en: "social worker", ar: "عامل اجتماعي / أخصائي اجتماعي" },
        { en: "bully", ar: "متنمّر" },
        { en: "to bully", ar: "يتنمّر على" },
        { en: "bullying", ar: "التنمّر" },
        { en: "complicated", ar: "معقّد / صعب الفهم" },
        { en: "complex", ar: "معقّد" },
        { en: "to overcome", ar: "يتغلّب على" },
        { en: "difficulty", ar: "صعوبة" },
        { en: "cruel", ar: "قاسٍ" },
        { en: "private", ar: "خاص" },
        { en: "to be located in", ar: "يقع في" },
        { en: "countryside", ar: "ريف / منطقة ريفية" },
        { en: "condition", ar: "حالة" },
        { en: "excellent", ar: "ممتاز" },
        { en: "to dislike", ar: "يكره / لا يحب" },
        { en: "silent letter", ar: "حرف صامت لا يُلفظ" },
        { en: "neighbour", ar: "جار" },
        { en: "honest", ar: "صادق" },
        { en: "honour", ar: "شرف / تكريم" },
        { en: "ideal", ar: "مثالي" },
        { en: "conjunction", ar: "أداة ربط" },
        { en: "physics", ar: "الفيزياء" },
        { en: "law", ar: "قانون" },
        { en: "motion", ar: "حركة" },
        { en: "force", ar: "قوة" },
        { en: "acceleration", ar: "تسارع" },
        { en: "mass", ar: "كتلة" },
        { en: "action", ar: "فعل / تأثير" },
        { en: "reaction", ar: "ردّ فعل" },
        { en: "equal", ar: "متساوٍ" },
        { en: "opposite", ar: "معاكس / مضاد" },
        { en: "rate", ar: "معدل" },
        { en: "name-calling", ar: "التنابز بالألقاب / الشتم" },
        { en: "unpleasant", ar: "غير لطيف / مزعج" },
        { en: "on purpose", ar: "عن قصد / عمداً" },
        { en: "to harm", ar: "يؤذي / يضر" },
        { en: "to damage", ar: "يُتلف / يضر" },
        { en: "belongings", ar: "متعلقات / أشياء يملكها الشخص" },
        { en: "to oblige", ar: "يُرغم / يُجبر" },
        { en: "to scare", ar: "يُخيف" },
        { en: "popular", ar: "محبوب / مشهور" },
        { en: "entertainment", ar: "ترفيه" },
        { en: "centre of attention", ar: "مركز الاهتمام" },
        { en: "jealous", ar: "غيور / حاسد" },
        { en: "self-confident", ar: "واثق بنفسه" },
        { en: "to treat", ar: "يعامل" },
        { en: "to misbehave", ar: "يسيء التصرف" },
        { en: "to draw somebody's attention", ar: "يلفت انتباه شخص" },
        { en: "to attend", ar: "يحضر" },
        { en: "present", ar: "هدية" },
        { en: "characteristic", ar: "سمة / صفة" },
        { en: "adjective", ar: "صفة" },
        { en: "noun", ar: "اسم" },
      ],
      grammar: [
        {
          title: "Past Simple",
          explanation:
            "Use the past simple for an action that started and finished in the past, or for a sequence of completed actions in a story. The duration is not the focus. Regular verbs usually take -ed, while irregular verbs have special past forms such as go → went, come → came and stand → stood.\n\nNegative: did not / didn't + base verb. Question: Did + subject + base verb?",
          examples: [
            { en: "I went to the library yesterday.", ar: "ذهبتُ إلى المكتبة أمس." },
            { en: "A man came up to me.", ar: "اقترب مني رجل." },
            { en: "Did you go to the library yesterday?", ar: "هل ذهبتَ إلى المكتبة أمس؟" },
          ],
        },
        {
          title: "Past Progressive",
          explanation:
            "Use the past progressive for an action that was in progress at a specific moment in the past. Its form is was / were + verb-ing. Use was with I / he / she / it and were with you / we / they.\n\nNegative: was not / were not + verb-ing. Question: Was / Were + subject + verb-ing?",
          examples: [
            { en: "I was walking down the street.", ar: "كنتُ أمشي في الشارع." },
            { en: "Ahmad was watching T.V.", ar: "كان أحمد يشاهد التلفاز." },
            { en: "Were they waiting for the bus?", ar: "هل كانوا ينتظرون الحافلة؟" },
          ],
        },
        {
          title: "Past Progressive with Past Simple",
          explanation:
            "Use the past progressive for the longer background action and the past simple for the shorter action that interrupts it. While usually introduces the progressive action; when usually introduces the past-simple action.",
          examples: [
            {
              en: "I was taking a bath when the lights went out.",
              ar: "كنتُ أستحم عندما انطفأت الأنوار.",
            },
            {
              en: "He found a coin while he was walking.",
              ar: "وجد قطعة نقود بينما كان يمشي.",
            },
            {
              en: "I was driving when somebody hit my car.",
              ar: "كنتُ أقود السيارة عندما صدمها شخص ما.",
            },
          ],
        },
        {
          title: "Adjectives",
          explanation:
            "Adjectives describe nouns. We normally put an adjective before a noun, or after the verb to be. They do not change for singular and plural nouns.",
          examples: [
            { en: "My school has new desks.", ar: "في مدرستي مقاعد جديدة." },
            { en: "My school is beautiful.", ar: "مدرستي جميلة." },
            { en: "The teachers are friendly and qualified.", ar: "المعلمون ودودون ومؤهلون." },
          ],
        },
        {
          title: "Joining ideas with and, but and to",
          explanation:
            "Use and to add a similar idea, but to show a contrast, and to before a base verb to explain purpose or to connect two actions.",
          examples: [
            {
              en: "The school is modern and well-equipped.",
              ar: "المدرسة حديثة ومجهزة تجهيزاً جيداً.",
            },
            {
              en: "My school is good, but it needs a larger library.",
              ar: "مدرستي جيدة، لكنها تحتاج إلى مكتبة أكبر.",
            },
            {
              en: "I use the Internet to find information.",
              ar: "أستخدم الإنترنت لأجد المعلومات.",
            },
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
          title: "Lesson Test · Unit 2 · A Challenge",
          intro:
            "Ten questions from this lesson — reading, vocabulary, grammar, pronunciation and physics. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "According to the reading text, schools are good places for ______.",
              options: [
                "wasting time",
                "meeting people",
                "facing problems",
                "avoiding lessons",
              ],
              answer: "meeting people",
              explanation:
                "The text says: “Schools are good places for socializing.”",
            },
            {
              prompt: "To hesitate means to be slow to act because you feel ______.",
              options: ["happy", "strong", "uncertain", "certain"],
              answer: "uncertain",
              explanation:
                "Key word: “to hesitate” = to be slow to act because you feel uncertain.",
            },
            {
              prompt:
                "Self-esteem is the feeling of being happy with your own ______ and abilities.",
              options: ["character", "marks", "friends", "school"],
              answer: "character",
              explanation:
                "Key word: “self-esteem” = a feeling of being happy with your character and abilities.",
            },
            {
              prompt:
                "The golden rule in the Bullying text says: “Treat others the way you would want them to ______ you.”",
              options: ["ignore", "bully", "avoid", "treat"],
              answer: "treat",
              explanation:
                "The Workbook text ends with: “Treat others the way you would want them to treat you.”",
            },
            {
              prompt: "I ______ down the street when suddenly a man came up to me.",
              options: ["walk", "walked", "was walking", "am walking"],
              answer: "was walking",
              explanation:
                "Past progressive for the longer action in progress; the past simple (came up) interrupts it.",
            },
            {
              prompt: "My stereo ______ working last night.",
              options: ["stops", "is stopping", "was stopping", "stopped"],
              answer: "stopped",
              explanation:
                "“Last night” is a finished time in the past, so we use the past simple.",
            },
            {
              prompt: "While we ______ the cake, John came.",
              options: ["were eating", "eat", "ate", "are eating"],
              answer: "were eating",
              explanation:
                "“While” introduces the longer action in progress: we + were eating.",
            },
            {
              prompt: "In which word is the letter h silent?",
              options: ["how", "honest", "school", "house"],
              answer: "honest",
              explanation:
                "The h is not pronounced in “honest”. It is pronounced in “how” and “house”; in “school” it is part of the /sk/ sound.",
            },
            {
              prompt: "In which word are the letters gh silent?",
              options: ["thought", "tough", "laugh", "give"],
              answer: "thought",
              explanation:
                "The gh is silent in “thought”. In “tough” and “laugh” it is pronounced /f/.",
            },
            {
              prompt: "Newton's second law says that Force = ______.",
              options: [
                "mass + acceleration",
                "mass ÷ acceleration",
                "mass × acceleration",
                "acceleration − mass",
              ],
              answer: "mass × acceleration",
              explanation: "Newton's second law: Force = mass × acceleration.",
            },
          ],
        },
      ],
    },
  ],
};