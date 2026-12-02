import type { Lesson } from "./curriculum";

export const GRADE_8_LESSON_1: Lesson = {
  id: "g8-l1",
  number: 1,
  title: "Unit 1 · Future Plans",
  sections: [
    {
      key: "book",
      title: "Student's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Future Plans",
          subtitle: "Student's Book · Unit opening",
          quotes: [
            {
              text: "Education is the most powerful weapon you can use to change the world.",
              author: "Nelson Mandela",
            },
            {
              text: "Education is not preparation for life, education is life itself.",
              author: "John Dewey",
            },
            {
              text: "You learn something every day if you pay attention.",
              author: "Ray LeBlond",
            },
          ],
          sideNotes: [
            "Speaking: talk about schools in different times.",
            "Reading: a text about schools in the past, present and future.",
            "Vocabulary: words from the reading text.",
            "Grammar: revision of tenses.",
            "Listening: a dialogue at the beginning of the school year.",
            "Writing: complete a paragraph about a future school.",
          ],
        },
        {
          kind: "sceneGrid",
          title: "Speaking · Schools through time",
          intro:
            "Instead of copying the textbook photos, the lesson opens with a visual reading of six school scenes: two from the past, two from the present, and two from the future.",
          scenes: [
            {
              number: 1,
              title: "Old classroom with one teacher",
              period: "Past",
              description: "A traditional classroom with old furniture and a formal style of teaching.",
            },
            {
              number: 2,
              title: "Interactive digital table",
              period: "Future",
              description: "Students are learning through touch screens and advanced classroom technology.",
            },
            {
              number: 3,
              title: "Black-and-white lesson",
              period: "Past",
              description: "An older type of classroom from an earlier stage of school life.",
            },
            {
              number: 4,
              title: "Active modern classroom",
              period: "Present",
              description: "Students raise their hands and take part in an ordinary classroom of today.",
            },
            {
              number: 5,
              title: "Science-based learning space",
              period: "Future",
              description: "A highly equipped learning environment with modern tools and practical work.",
            },
            {
              number: 6,
              title: "School corridor with students",
              period: "Present",
              description: "A familiar present-day school scene with students moving through the building.",
            },
          ],
          exercises: [
            {
              prompt: "Look at the scenes above. What can you see?",
              answerLabel: "Suggested answer",
              answer:
                "I can see different kinds of schools and classrooms. Some scenes show old schools from the past, some show schools of today, and some suggest future schools with more technology and practical work.",
            },
            {
              prompt: "Which of them refers to the present, the past and the future?",
              answerLabel: "Answer",
              answer: [
                "Past: 1 and 3",
                "Present: 4 and 6",
                "Future: 2 and 5",
              ],
            },
            {
              prompt: "Which school do you prefer, and why?",
              answerLabel: "Suggested answer",
              answer:
                "I prefer the future school because it combines technology with practical learning, and it can make lessons more interesting and useful.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Schools in the Past, Present and Future",
          intro: "Read the text and then move to the questions below.",
          paragraphs: [
            "In the past and about 30 years ago, there were no computers or Internet as we have today. At that period, schools were not provided with technological innovations of our time.",
            "The 21st century schools have changed with the development of modern technology and the needs of students. Nowadays, teachers and students use modern technologies. They are using the Internet, computers, laptops, mobiles and a number of other means which are continually being improved and updated. Modern technologies have played a major role in education so that teachers no longer have to rely on their traditional methods of teaching.",
            "That is why the concept of a future school comes in. A future school combines high-quality education with the possibility of new technologies in order to convey useful and practical knowledge.",
            "Future educators will have to face the fact that students will need to learn in a flexible, personalized format. This may mean having a more technology-focused classroom. In these future schools, students will prefer their learning experience to meet their interests, their academic needs and their future careers.",
          ],
          bullets: [
            "flying vehicles instead of school buses",
            "robotic teachers instead of humans",
            "practical work more than books",
          ],
          keyWords: [
            "provided",
            "innovations",
            "major",
            "rely",
            "concept",
            "combines",
            "convey",
            "practical",
            "flexible",
            "personalized",
            "format",
          ],
        },
        {
          kind: "glossary",
          title: "Key words from the reading",
          items: [
            { term: "to provide", meaning: "to give something to be used" },
            { term: "innovations", meaning: "ideas or ways of doing new things" },
            { term: "major", meaning: "very important" },
            { term: "rely", meaning: "depend on" },
            { term: "concept", meaning: "idea or plan" },
            { term: "to combine", meaning: "to put two or more different things together" },
            { term: "to convey", meaning: "to make ideas known to somebody" },
            { term: "practical", meaning: "connected with real situations rather than ideas" },
            { term: "flexible", meaning: "able to change or suit new situations" },
            { term: "to personalize", meaning: "to make something belong to a particular person" },
            { term: "format", meaning: "the general plan or design of something" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Answer the questions",
          variant: "qa",
          items: [
            {
              prompt: "How have the 21st century schools changed?",
              answer:
                "They have changed with the development of modern technology and the needs of students.",
            },
            {
              prompt: "What does the bold word “they” in the text refer to?",
              answer: "It refers to teachers and students.",
            },
            {
              prompt: "Why does a future school combine high-quality education with new technologies?",
              answer: "In order to convey useful and practical knowledge.",
            },
            {
              prompt: "What will classrooms focus on in the future?",
              answer:
                "They will focus more on technology and on meeting students’ interests, academic needs and future careers.",
            },
            {
              prompt: "Mention one of the main features that are expected to be changed in future schools.",
              answer:
                "Any one of these is correct: flying vehicles instead of school buses, robotic teachers instead of humans, or practical work more than books.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Choose the correct answer",
          variant: "mcq",
          items: [
            {
              prompt: "Before the 21st century, technology was ............. it is used today.",
              options: [
                "a. never used as",
                "b. used less than",
                "c. used the same as",
              ],
              answer: "b. used less than",
            },
            {
              prompt: "Students will prefer their learning experience to be ............. in future schools.",
              options: ["a. neglected", "b. prevented", "c. satisfying"],
              answer: "c. satisfying",
            },
            {
              prompt: "Nowadays technologies are ............. being improved and updated.",
              options: ["a. carelessly", "b. continuously", "c. completely"],
              answer: "b. continuously",
            },
            {
              prompt: "Modern technologies have played a ............. in education.",
              options: ["a. main role", "b. minor role", "c. useless function"],
              answer: "a. main role",
            },
            {
              prompt: "Future education will .............",
              options: [
                "a. be based on traditional ways",
                "b. depend on functional activities",
                "c. rely on books during school work",
              ],
              answer: "b. depend on functional activities",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Complete the sentences",
          bank: ["combined", "rely", "innovations", "concept", "major", "provides", "flexible"],
          items: [
            {
              prompt: "Smoking is one of the .......... causes of cancer.",
              answer: "major",
            },
            {
              prompt: "You need to be more .......... when you deal with other people.",
              answer: "flexible",
            },
            {
              prompt: "This hotel .......... good services for the guests.",
              answer: "provides",
            },
            {
              prompt: "Diets are more effective when .......... with exercise.",
              answer: "combined",
            },
            {
              prompt: "People in this village .......... on the river for their water.",
              answer: "rely",
            },
            {
              prompt: "Many people feel excited by the speed of technological ..........",
              answer: "innovations",
            },
          ],
          note: "Unused word from the box: concept.",
        },
        {
          kind: "grammarOverview",
          title: "Grammar · Revision of tenses",
          intro:
            "This page revises the simple present, the present progressive, and the future tense with will and be going to.",
          panels: [
            {
              title: "Present Simple",
              use: [
                "facts which are always true",
                "habits or things we do regularly",
              ],
              clues: ["always", "often", "usually", "sometimes", "never", "every day / week / year"],
              examples: [
                {
                  label: "Affirmative",
                  lines: ["Water boils at 100 degrees.", "I drink coffee every morning."],
                },
                {
                  label: "Negative",
                  lines: ["I do not drink coffee every morning.", "He does not drink coffee every morning."],
                },
                {
                  label: "Interrogative",
                  lines: ["Does water boil at 100 degrees?", "Do you drink coffee every morning?"],
                },
              ],
            },
            {
              title: "Present Progressive",
              use: [
                "activities happening at the moment of speaking",
                "temporary activities",
              ],
              clues: ["now", "at the moment", "these days", "this week / month / year"],
              examples: [
                {
                  label: "Affirmative",
                  lines: [
                    "The water is boiling now, so you can put in the pasta.",
                    "I am drinking too much coffee these days because I am so busy at work.",
                  ],
                },
                {
                  label: "Negative",
                  lines: ["I am not watching TV these days because I am so busy at work."],
                },
                {
                  label: "Interrogative",
                  lines: ["Are you drinking too much coffee these days?"],
                },
              ],
              notes: [
                "play → playing",
                "hide → hiding",
                "die → dying",
              ],
            },
            {
              title: "Future Tense",
              use: [
                "with will: decisions, promises, predictions, and future facts",
                "with be going to: planned events and predictions based on evidence",
              ],
              examples: [
                {
                  label: "With will",
                  lines: [
                    "We will go to the theater tomorrow.",
                    "I will help you if I have enough time.",
                    "It is cloudy. I think it will rain.",
                    "Global warming will cause more deserts.",
                  ],
                },
                {
                  label: "With be going to",
                  lines: [
                    "They are going to spend their vacation in Spain next year.",
                    "He is going to graduate next year.",
                  ],
                },
                {
                  label: "Negative / interrogative",
                  lines: [
                    "We will not go to the theater tomorrow.",
                    "Will you go to the theater tomorrow?",
                    "He is not going to graduate next year.",
                    "Is he going to graduate next year?",
                  ],
                },
              ],
            },
          ],
          exerciseTitle: "Grammar practice",
          exercises: [
            {
              prompt: "Underline the simple present, present progressive and future tenses in the reading text above.",
              answerLabel: "Answer guide",
              answer: [
                "Simple present examples from the text: schools have changed / teachers and students use modern technologies / a future school combines / students will prefer ...",
                "Present progressive example: They are using the Internet, computers, laptops and mobiles.",
                "Future examples: Future educators will have to face ... / students will need to learn ... / students will prefer ...",
              ],
            },
            {
              prompt: "She is very good at English. She (understands - understand) English very well.",
              answer: "understands",
            },
            {
              prompt: "Hani (want - wants) ice-cream whenever we go to the park.",
              answer: "wants",
            },
            {
              prompt: "She (works - is working) at this moment.",
              answer: "is working",
            },
            {
              prompt: "We usually (arrive - are arriving) on time.",
              answer: "arrive",
            },
            {
              prompt: "Mom (makes - is making) dinner now.",
              answer: "is making",
            },
            {
              prompt: "They (visit - will visit) the National Museum next week.",
              answer: "will visit",
            },
            {
              prompt: "He (spends - is going to spend) his vacation in Lattakia next summer.",
              answer: "is going to spend",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Dialogue at the beginning of the school year",
          intro:
            "These answers follow the task prompts from the lesson page and are presented as the listening answer key.",
          variant: "tf",
          items: [
            {
              prompt: "The teacher asked the students about their English books.",
              answer: "False",
            },
            {
              prompt: "Judie spent three weeks in Lebanon.",
              answer: "True",
            },
            {
              prompt: "Mary went to see her grandparents.",
              answer: "True",
            },
            {
              prompt: "Taim went alone on his journey.",
              answer: "False",
            },
            {
              prompt: "George is not sure of his feelings about starting school.",
              answer: "True",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Choose the right answer",
          variant: "mcq",
          items: [
            {
              prompt: "Mary spent .......... days in Aleppo.",
              options: ["a. fifty", "b. fifteen", "c. five"],
              answer: "b. fifteen",
            },
            {
              prompt: "Judie went with her .......... to Lebanon.",
              options: ["a. aunt", "b. relatives", "c. family"],
              answer: "c. family",
            },
            {
              prompt: "Taim went on a sightseeing tour around .......... places in Jordan.",
              options: ["a. too many", "b. all", "c. some"],
              answer: "c. some",
            },
            {
              prompt: "The teacher asked .......... about being ready to start school again.",
              options: ["a. all the students", "b. only Judie", "c. both Judie and George"],
              answer: "a. all the students",
            },
            {
              prompt: "The teacher wanted her students to .......... vacation.",
              options: [
                "a. decide where to go on",
                "b. write about the places they have visited in their",
                "c. plan for their next",
              ],
              answer: "c. plan for their next",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Complete the paragraph",
          intro:
            "Use the phrases in the box, then write the corrected paragraph with capital letters and full stops.",
          bank: [
            "be done electronically",
            "should be designed",
            "put safety as their major concern",
            "in their laboratories",
            "teachers and students",
          ],
          items: [
            {
              label: "1",
              prompt: "my future school (1) .......... with much care on health and well-being",
              answer: "should be designed",
            },
            {
              label: "2",
              prompt: "(2) .......... will be engaged in virtual reality screens",
              answer: "teachers and students",
            },
            {
              label: "3",
              prompt: "and discuss different topics (3) ..........",
              answer: "in their laboratories",
            },
            {
              label: "4",
              prompt: "exams can (4) ..........",
              answer: "be done electronically",
            },
            {
              label: "5",
              prompt: "planners and designers should (5) ..........",
              answer: "put safety as their major concern",
            },
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My future school should be designed with much care on health and well-being. Students will learn in a safe and modern environment where technology supports every subject. Teachers and students will be engaged in virtual reality screens to explain lessons clearly and make learning more enjoyable. They will discuss different topics in their laboratories and use practical activities more than memorization alone. Exams can be done electronically to save time and organize results better. In my opinion, planners and designers should put safety as their major concern because a good school must be useful, comfortable, advanced and secure for everybody.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "In my opinion, a future school should be designed carefully to protect students and improve learning at the same time. It should care about health and well-being, and it should also provide modern tools for every lesson. Teachers and students will be engaged in virtual reality screens, so difficult ideas can become easier and more practical. Students will discuss different topics in their laboratories and gain useful experience through real activities. Exams can be done electronically in order to make assessment faster and clearer. Above all, planners and designers should put safety as their major concern, because successful learning needs both technology and protection.",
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
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer",
          intro: "Workbook warm-up questions.",
          variant: "open",
          items: [
            {
              prompt: "At what age do children usually start school?",
              answerLabel: "Suggested answer",
              answer: "Children usually start school at about the age of six.",
            },
            {
              prompt: "Who accompanies them on their first day?",
              answerLabel: "Suggested answer",
              answer: "Their parents usually accompany them on their first day.",
            },
            {
              prompt: "How did you feel when you went to school for the first time?",
              answerLabel: "Suggested answer",
              answer: "I felt nervous at first, but later I felt happy and excited.",
            },
            {
              prompt: "Describe your feelings about school this year.",
              answerLabel: "Suggested answer",
              answer:
                "I feel positive about school this year because I want to learn new things, improve my English and do well in my studies.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · School Life",
          intro: "Read the workbook text and then answer the tasks below.",
          paragraphs: [
            "Some people start their school life at a very early age when they cannot recognize how important the school and the learning process are. Little kids go to a sort of school which is called kindergarten. At that early age, children are exposed to new concepts that they really do not care for or even understand, especially when they are learning a foreign language.",
            "Most people remember the first day of being at school with their parents holding their hands. They remember when they entered a strange building in which there are tables, chairs, lockers, colourful drawings, pictures and people they do not know. Quickly, their parents leave them there crying and shouting, feeling depressed. But soon they are accustomed to the situation and they begin to love the place and have the feeling of familiarity.",
            "After that, those little children grow up and go to their schools alone. They learn new things from their teachers and from their books. They begin to read, write and study independently. Soon they will have varied topics, discovering that they have remarkable skills in some areas, but limited ones in others.",
            "Then they reach higher schools, where they have much work to do. Here their achievement varies and their knowledge increases. Their attitudes will become different towards friends and goals in life. The difference between things that they have chosen and things which can help them decide their future career becomes much clearer for them.",
            "When they start working and see the different aspects of life, they discover how lovely school life was.",
          ],
          keyWords: [
            "concept",
            "independently",
            "attitude",
            "accustomed to",
            "familiarity",
            "expose",
            "remarkable",
          ],
        },
        {
          kind: "glossary",
          title: "Workbook key words",
          items: [
            { term: "concept", meaning: "an idea, a problem, etc." },
            { term: "independently", meaning: "doing things confidently and freely" },
            { term: "attitude", meaning: "the way that you think and feel about something or somebody" },
            { term: "accustomed to", meaning: "used to do something" },
            { term: "familiarity", meaning: "a good knowledge of a particular subject or place" },
            { term: "to expose", meaning: "to show something that is usually hidden" },
            { term: "remarkable", meaning: "unusual or surprising" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Answer the questions",
          variant: "qa",
          items: [
            {
              prompt: "In your opinion, is school important? Why?",
              answerLabel: "Suggested answer",
              answer:
                "Yes, school is important because it helps us learn, develop our skills and prepare for our future life.",
            },
            {
              prompt: "What is a kindergarten?",
              answer:
                "It is a sort of school for little children at a very early age.",
            },
            {
              prompt: "Why do little children feel depressed on their first day at school?",
              answer:
                "Because they are left in a strange place with people they do not know, so they cry and feel upset at first.",
            },
            {
              prompt: "When can people decide their future career?",
              answer:
                "They can decide it when they grow up, reach higher schools, and understand the things that help them choose their future career.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Choose the correct answer",
          variant: "mcq",
          items: [
            {
              prompt: "At an early age, kids .......... new concepts.",
              options: ["a. care for", "b. experience", "c. understand"],
              answer: "b. experience",
            },
            {
              prompt: "After a short time of being at school, it becomes a .......... place for children.",
              options: ["a. strange", "b. mysterious", "c. well-known"],
              answer: "c. well-known",
            },
            {
              prompt: "When children grow up, they do their work depending on ..........",
              options: ["a. themselves", "b. other friends", "c. their parents"],
              answer: "a. themselves",
            },
            {
              prompt: "Aspects of life make people discover that they .......... the good days of school life.",
              options: ["a. refuse to remember", "b. forget about", "c. long for"],
              answer: "c. long for",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match column A with B",
          rightPool: [
            "a. an idea of how something should be done",
            "b. to be aware that something exists or is true",
            "c. to be different from each other in size, shape, etc.",
            "d. a thing that somebody has done successfully",
            "e. not very great in amount",
            "f. a series of actions or steps taken to achieve a particular aim",
            "g. from a country that is not your own",
          ],
          pairs: [
            { left: "1. recognize", answer: "b. to be aware that something exists or is true" },
            { left: "2. foreign", answer: "g. from a country that is not your own" },
            { left: "3. concept", answer: "a. an idea of how something should be done" },
            { left: "4. vary", answer: "c. to be different from each other in size, shape, etc." },
            { left: "5. achievement", answer: "d. a thing that somebody has done successfully" },
            { left: "6. limited", answer: "e. not very great in amount" },
            { left: "7. process", answer: "f. a series of actions or steps taken to achieve a particular aim" },
          ],
        },
        {
          kind: "grammarOverview",
          title: "Grammar · Workbook revision of tenses",
          intro:
            "The workbook revises the same three systems again: present simple, present progressive and future forms.",
          panels: [
            {
              title: "Present Simple",
              use: [
                "facts which are always true",
                "habits or repeated actions",
              ],
              clues: ["always", "often", "usually", "sometimes", "never", "every day / week / year"],
              examples: [
                {
                  label: "Examples",
                  lines: [
                    "Water boils at 100 degrees.",
                    "I drink coffee every morning.",
                    "I do not drink coffee every morning.",
                    "Do you drink coffee every morning?",
                  ],
                },
              ],
            },
            {
              title: "Present Progressive",
              use: [
                "actions happening now",
                "temporary activities",
              ],
              clues: ["now", "at the moment", "these days", "this week / month / year"],
              examples: [
                {
                  label: "Examples",
                  lines: [
                    "The water is boiling now.",
                    "I am drinking too much coffee these days.",
                    "I am not watching TV these days.",
                    "Are you drinking too much coffee these days?",
                  ],
                },
              ],
              notes: ["play → playing", "hide → hiding", "die → dying"],
            },
            {
              title: "Future with will / be going to",
              use: [
                "will: decisions, promises and predictions",
                "be going to: plans and evidence-based predictions",
              ],
              examples: [
                {
                  label: "Examples",
                  lines: [
                    "We will go to the theater tomorrow.",
                    "They are going to spend their vacation in Spain next year.",
                    "We will not go to the theater tomorrow.",
                    "Is he going to graduate next year?",
                  ],
                },
              ],
            },
          ],
          exerciseTitle: "Make the verbs in brackets in the correct tense",
          exercises: [
            {
              prompt: "(you / come) tonight?",
              answer: "Will you come tonight?",
            },
            {
              prompt: "(he / eat) rice every day?",
              answer: "Does he eat rice every day?",
            },
            {
              prompt: "(I / work) at the moment.",
              answer: "I am working at the moment.",
            },
            {
              prompt: "(she / come) to London often?",
              answer: "Does she come to London often?",
            },
            {
              prompt: "(he / play) tennis now.",
              answer: "He is playing tennis now.",
            },
          ],
          notes: [
            "The workbook page also asks students to return to the reading text and underline examples according to the tense rules.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Jokes · True or False",
          intro:
            "This page checks understanding of short school jokes, so the answers are given as a listening key.",
          variant: "tf",
          items: [
            {
              prompt: "Mia wants a new teacher in her class.",
              answer: "True",
            },
            {
              prompt: "Dad found Vic sitting in the goldfish bowl.",
              answer: "False",
            },
            {
              prompt: "Margret, a grade 1 teacher, had her hair cut short and coloured for a change.",
              answer: "True",
            },
            {
              prompt: "Tim has problem-solving skills.",
              answer: "True",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Jokes · Choose the correct answer",
          variant: "mcq",
          items: [
            {
              prompt: "Mia said that her teacher keeps ..........",
              options: [
                "a. answering all the questions they ask her about",
                "b. speaking all the time",
                "c. asking them for the answers",
              ],
              answer: "c. asking them for the answers",
            },
            {
              prompt: "Steve told his teacher that she got a ..........",
              options: ["a. hand", "b. hat", "c. head"],
              answer: "b. hat",
            },
            {
              prompt: "Tim wanted to be .......... in the future.",
              options: ["a. a pilot", "b. an astronaut", "c. a teacher"],
              answer: "b. an astronaut",
            },
            {
              prompt: "Tim wanted to land on the sun ..........",
              options: ["a. at night", "b. during the day", "c. early in the morning"],
              answer: "a. at night",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Your first day at school",
          intro:
            "Write a paragraph with a topic sentence, supporting details and a conclusion. Use capital letters and a full stop at the end of each sentence.",
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My first day at school is one of the days I still remember very clearly. Early in the morning, my parents took me to school and held my hand when we entered the building. At first, I felt nervous because the place was strange and there were many children and teachers I did not know. I saw tables, chairs, colourful drawings and many school things around me. After a short time, my teacher welcomed me kindly and spoke to me in a calm voice. Soon I felt better, made some new friends and started to enjoy the day. In the end, I went home happy and excited to come again.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My first day at school was an important experience in my life because it changed my feelings about learning. When I arrived, I stayed close to my mother and father because I was afraid of the new place. Everything looked unfamiliar, from the classrooms to the students’ faces, and I did not know what would happen next. For a few minutes, I felt shy and uncomfortable. However, my teacher smiled, helped me sit down and introduced me to some classmates. Little by little, I became calmer and more confident. By the end of the day, the school no longer seemed strange, and I began to feel safe, comfortable and interested in school life.",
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
        { en: "to provide", ar: "يُوفِّر" },
        { en: "to be provided with", ar: "يُزوَّد بـ" },
        { en: "innovation", ar: "ابتكار" },
        { en: "innovations", ar: "ابتكارات" },
        { en: "technological innovations", ar: "ابتكارات تكنولوجية" },
        { en: "modern technology", ar: "التكنولوجيا الحديثة" },
        { en: "modern technologies", ar: "التقنيات الحديثة" },
        { en: "major", ar: "رئيسي / مهم جداً" },
        { en: "major role", ar: "دور رئيسي" },
        { en: "to rely on", ar: "يعتمد على" },
        { en: "traditional methods", ar: "الأساليب التقليدية" },
        { en: "concept", ar: "مفهوم / فكرة" },
        { en: "future school", ar: "مدرسة المستقبل" },
        { en: "high-quality education", ar: "تعليم عالي الجودة" },
        { en: "to combine", ar: "يَدمج / يجمع" },
        { en: "to convey", ar: "يُوصِل / ينقل" },
        { en: "useful knowledge", ar: "معرفة مفيدة" },
        { en: "practical knowledge", ar: "معرفة عملية" },
        { en: "practical", ar: "عملي" },
        { en: "flexible", ar: "مرن" },
        { en: "personalized", ar: "مُخصَّص / شخصي" },
        { en: "to personalize", ar: "يُخصِّص / يُشخْصِن" },
        { en: "personalized format", ar: "صيغة مخصَّصة" },
        { en: "format", ar: "صيغة / شكل عام" },
        { en: "future educator", ar: "مُعلِّم مستقبلي" },
        { en: "technology-focused", ar: "مُركَّز على التكنولوجيا" },
        { en: "technology-focused classroom", ar: "صف مُركَّز على التكنولوجيا" },
        { en: "learning experience", ar: "تجربة التعلّم" },
        { en: "academic needs", ar: "الاحتياجات الأكاديمية" },
        { en: "future career", ar: "المهنة المستقبلية" },
        { en: "kindergarten", ar: "رياض الأطفال" },
        { en: "learning process", ar: "عملية التعلّم" },
        { en: "to recognize", ar: "يتعرّف / يدرك" },
        { en: "to be exposed to", ar: "يتعرّض لـ" },
        { en: "new concepts", ar: "مفاهيم جديدة" },
        { en: "foreign", ar: "أجنبي" },
        { en: "foreign language", ar: "لغة أجنبية" },
        { en: "first day at school", ar: "اليوم الأول في المدرسة" },
        { en: "to hold somebody’s hand", ar: "يمسك بيد شخص" },
        { en: "strange building", ar: "بناء غريب / غير مألوف" },
        { en: "colourful drawings", ar: "رسومات ملوّنة" },
        { en: "to feel depressed", ar: "يشعر بالحزن / الاكتئاب" },
        { en: "accustomed to", ar: "معتاد على" },
        { en: "familiarity", ar: "ألفة / معرفة" },
        { en: "to grow up", ar: "يكبر" },
        { en: "independently", ar: "باستقلالية" },
        { en: "remarkable", ar: "ملحوظ / لافت" },
        { en: "remarkable skills", ar: "مهارات مميزة" },
        { en: "limited", ar: "محدود" },
        { en: "achievement", ar: "إنجاز" },
        { en: "attitude", ar: "موقف / توجّه" },
        { en: "to vary", ar: "يختلف / يتنوّع" },
        { en: "process", ar: "عملية / مسار" },
        { en: "higher schools", ar: "المدارس الأعلى / المراحل الأعلى" },
        { en: "aspects of life", ar: "جوانب الحياة" },
        { en: "virtual reality screens", ar: "شاشات الواقع الافتراضي" },
        { en: "health and well-being", ar: "الصحة والرفاه" },
        { en: "to be done electronically", ar: "يُنجَز إلكترونياً" },
        { en: "major concern", ar: "اهتمام رئيسي" },
      ],
      grammar: [
        {
          title: "Present Simple",
          explanation:
            "Use the present simple for facts, permanent situations, repeated actions and habits. The base form is used with I / you / we / they, while the verb usually takes -s with he / she / it. In negative sentences we use do not / does not + base verb, and in questions we use Do / Does + subject + base verb?\n\nSignal words often include always, often, usually, sometimes, never and every day / week / year.",
          examples: [
            { en: "Water boils at 100 degrees.", ar: "يغلي الماء عند 100 درجة." },
            { en: "She understands English very well.", ar: "هي تفهم الإنكليزية جيداً جداً." },
            { en: "Do you drink coffee every morning?", ar: "هل تشرب القهوة كل صباح؟" },
          ],
        },
        {
          title: "Present Progressive",
          explanation:
            "Use the present progressive for actions happening now or around the moment of speaking, and for temporary situations. Its form is: am / is / are + verb-ing. Negative form: am not / is not / are not + verb-ing. Question form: Am / Is / Are + subject + verb-ing?\n\nCommon time expressions are now, at the moment, these days, this week, this month and this year.",
          examples: [
            { en: "She is working at this moment.", ar: "هي تعمل في هذه اللحظة." },
            { en: "Mom is making dinner now.", ar: "أمي تُحضِّر العشاء الآن." },
            { en: "Are you studying these days?", ar: "هل أنت تدرس هذه الأيام؟" },
          ],
        },
        {
          title: "Future with will",
          explanation:
            "Use will for quick decisions, promises, offers, predictions and future facts. The form is: will + base verb. Negative: will not / won't + base verb. Question: Will + subject + base verb?\n\nIn the lesson, will is used for predictions and for actions expected in the future.",
          examples: [
            { en: "They will visit the National Museum next week.", ar: "سيزورون المتحف الوطني الأسبوع القادم." },
            { en: "I think it will rain.", ar: "أعتقد أنه ستمطر." },
            { en: "Will you come tonight?", ar: "هل ستأتي الليلة؟" },
          ],
        },
        {
          title: "Future with be going to",
          explanation:
            "Use be going to for plans decided before the moment of speaking and for predictions based on evidence. The form is: am / is / are + going to + base verb. Negative: am / is / are not going to + base verb. Question: Am / Is / Are + subject + going to + base verb?\n\nThis form is useful in a lesson called Future Plans because it shows intentions and prepared plans.",
          examples: [
            {
              en: "He is going to spend his vacation in Lattakia next summer.",
              ar: "هو سوف يقضي عطلته في اللاذقية الصيف القادم.",
            },
            { en: "They are going to spend their vacation in Spain.", ar: "هم سوف يقضون عطلتهم في إسبانيا." },
            { en: "Is he going to graduate next year?", ar: "هل سيتخرّج السنة القادمة؟" },
          ],
        },
        {
          title: "How to choose between the three tense groups",
          explanation:
            "Choose the present simple when the action is regular or generally true. Choose the present progressive when the action is happening now or is temporary. Choose will when the action is a future decision, prediction or promise. Choose be going to when the future action is already planned or when there is evidence for the prediction.\n\nAlways look for time markers such as now, next week, every day, at the moment, usually, tomorrow and next summer before selecting the tense.",
          examples: [
            { en: "We usually arrive on time.", ar: "نحن عادةً نصل في الوقت المحدد." },
            { en: "He is playing tennis now.", ar: "هو يلعب التنس الآن." },
            { en: "They will visit next week.", ar: "سيزورون الأسبوع القادم." },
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
          title: "Lesson Test · Unit 1 · Future Plans",
          intro:
            "Ten questions from this lesson — reading, vocabulary and grammar. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt:
                "About 30 years ago, schools were not provided with technological ______.",
              options: ["innovations", "problems", "activities", "exams"],
              answer: "innovations",
              explanation:
                "The text says: “schools were not provided with technological innovations of our time.”",
            },
            {
              prompt:
                "A future school combines high-quality education with new technologies in order to ______ useful and practical knowledge.",
              options: ["refuse", "convey", "hide", "forget"],
              answer: "convey",
              explanation: "Key word: “to convey” = to make ideas known to somebody.",
            },
            {
              prompt: "If you rely on something, you ______ it.",
              options: ["avoid", "give up", "forget", "depend on"],
              answer: "depend on",
              explanation: "Key word: “to rely on” = to depend on.",
            },
            {
              prompt: "A flexible plan is one that can ______ to suit new situations.",
              options: ["never change", "disappear", "change", "fail"],
              answer: "change",
              explanation:
                "Key word: “flexible” = able to change or suit new situations.",
            },
            {
              prompt: "A kindergarten is a sort of school for ______.",
              options: [
                "university students",
                "little children at a very early age",
                "teachers",
                "workers",
              ],
              answer: "little children at a very early age",
              explanation:
                "The Workbook text: “Little kids go to a sort of school which is called kindergarten.”",
            },
            {
              prompt:
                "Soon the children become accustomed to the situation. “Accustomed to” means ______.",
              options: ["used to", "afraid of", "angry with", "surprised at"],
              answer: "used to",
              explanation: "Key word: “accustomed to” = used to do something.",
            },
            {
              prompt: "She is very good at English. She ______ English very well.",
              options: [
                "understand",
                "is understanding",
                "will understand",
                "understands",
              ],
              answer: "understands",
              explanation:
                "A fact that is always true → present simple; he / she / it takes -s.",
            },
            {
              prompt: "Mom ______ dinner now.",
              options: ["makes", "made", "is making", "will make"],
              answer: "is making",
              explanation:
                "“Now” means the action is happening at the moment → present progressive.",
            },
            {
              prompt: "He ______ his vacation in Lattakia next summer.",
              options: [
                "is going to spend",
                "spends",
                "spent",
                "was spending",
              ],
              answer: "is going to spend",
              explanation:
                "A plan decided before speaking, with a future time (next summer) → be going to.",
            },
            {
              prompt: "In the writing model, exams can be done ______.",
              options: ["by hand", "on paper", "electronically", "by post"],
              answer: "electronically",
              explanation:
                "The model paragraph: “Exams can be done electronically.”",
            },
          ],
        },
      ],
    },
  ],
};
