import type { Lesson } from "./curriculum";
import dialogue from "../assets/g3/g3-l1-p1-dialogue.jpg";
import learnFamily from "../assets/g3/g3-l1-p2-learn-family.jpg";
import families from "../assets/g3/g3-l1-p3-families.jpg";
import songScene from "../assets/g3/g3-l1-p4-song.jpg";
import familyPhoto from "../assets/g3/g3-l1-p5-family-photo.jpg";
import sallyPanels from "../assets/g3/g3-l1-w1-sally.jpg";
import steve from "../assets/g3/g3-l1-w2-steve.jpg";

/* =========================================================================
   GRADE 3 · LESSON 1 — UNIT 1 · BACK TO SCHOOL
   Pupil's Book pp. 3–5 · Workbook pp. 3–5
   Built from the supplied pages: the printed tasks are recreated as answerable
   lesson blocks, listening scripts are printed in full, and only cropped task
   illustrations are used (never a scan of a book page).
   ========================================================================= */

export const GRADE_3_LESSON_1: Lesson = {
  id: "g3-l1",
  number: 1,
  title: "Unit 1 · Back to School",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Back to School",
          subtitle: "Pupil's Book · Unit 1 opening",
          quotes: [
            { text: "School is where old friends meet and new friends begin.", author: "Platform motto" },
            { text: "A smile and a hello are the best way to start the year.", author: "Platform motto" },
            { text: "Every first day is the start of a new adventure.", author: "Platform motto" },
          ],
          sideNotes: [
            "Speaking: greet your friends, introduce yourself and talk about your family.",
            "Listening: follow the first-day dialogue and tick the right family picture.",
            "Reading: read about John, Carla and their new friend Zak on the first day.",
            "Vocabulary: family words, school words and the sound oo.",
            "Grammar: have got and has got; questions with do.",
            "Pronunciation: the long sound oo in zoo and broom.",
            "Writing: write about you — your name, home, family and age.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Listen and read: our first day",
          intro:
            "Your teacher reads the dialogue aloud; the full script is printed here so you can read along and check every answer at home. The pictures tell the story of John, Carla and their new friend Zak on the first day of school.",
          paragraphs: [
            "Dad: John! Carla! Are you ready?",
            "John: Yes, Dad. I'm very excited to meet my friends.",
            "Carla: It's my first day at school.",
            "John: Hi, Ted! How are you?",
            "Ted: I'm fine. Thank you.",
            "John: This is my sister, Carla.",
            "John: Look! That is a new pupil.",
            "Ted: Let's talk to him.",
            "John: Good idea!",
            "John: Hello, I'm John.",
            "Zak: Hello, I'm Zak. I'm in grade three.",
            "John: Where do you live, Zak?",
            "Zak: I live in a flat with my parents, and I've got a little brother.",
            "Miss Maria: Good morning. I'm Miss Maria.",
            "Children: Good morning, Miss Maria.",
            "Miss Maria: Welcome back to school.",
          ],
          keyWords: ["ready", "excited", "pupil", "flat", "parents", "welcome"],
          tasks: [
            {
              label: "1",
              prompt: "Who is very excited to meet his friends?",
              options: ["John", "Carla", "Zak"],
              answer: "John",
            },
            {
              label: "2",
              prompt: "Zak is in grade …",
              options: ["two", "three", "four"],
              answer: "three",
            },
            {
              label: "3",
              prompt: "Where does Zak live?",
              options: ["In a house", "In a flat", "On a farm"],
              answer: "In a flat",
            },
            {
              label: "4",
              prompt: "Who is the teacher?",
              options: ["Miss Maria", "Ted", "Carla"],
              answer: "Miss Maria",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "image",
          src: dialogue,
          alt: "Four comic panels: Dad with John and Carla getting ready at home; the children beside a blue car outside school; two boys meeting in the schoolyard; Miss Maria welcoming her class.",
          caption: "The first day of school · from home to the classroom",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Meet the class",
          intro:
            "Ask and answer with a partner. Use the dialogue above first, then answer with true information about yourself.",
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "How does John feel on the first day?",
              answer: "He is very excited to meet his friends.",
            },
            {
              label: "2",
              prompt: "Is it Carla's first day at school?",
              answer: "Yes, it is.",
            },
            {
              label: "3",
              prompt: "Where does Zak live?",
              answer: "He lives in a flat with his parents.",
            },
            {
              label: "4",
              prompt: "What has Zak got?",
              answer: "He has got a little brother.",
            },
            {
              label: "5",
              prompt: "Introduce yourself to the class.",
              answerLabel: "Model",
              answer: "Hello, I'm … . I'm in grade three. Nice to meet you.",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: have got and has got",
          intro:
            "The book's little box shows how we say what people own or carry. Use have got with I, you, we and they, and has got with he, she and one name.",
          image: {
            src: learnFamily,
            alt: "Two lesson pictures: a family standing together in front of a big house, and a boy running with a black-and-white football.",
            caption: "We have got a big house. · He has got a ball.",
          },
          columns: [
            {
              heading: "I · you · we · they",
              formula: "I / you / we / they + have got",
              lines: ["Use have got to say what people own, carry or have with them."],
              examples: [
                { en: "We have got a big house.", ar: "لدينا منزل كبير." },
                { en: "I've got two sisters and two brothers.", ar: "لديّ أختان وأخوان." },
              ],
            },
            {
              heading: "he · she",
              formula: "he / she + has got",
              lines: ["With he, she or one person's name, have changes to has."],
              examples: [
                { en: "He has got a ball.", ar: "لديه كرة." },
                { en: "She has got a little brother.", ar: "لديها أخ صغير." },
              ],
            },
          ],
          note: "In speech and informal writing we shorten them: I've got, you've got, we've got, they've got, he's got, she's got.",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Tick the correct family",
          intro:
            "Look at the picture with the two family scenes. Your teacher reads this new platform script; the script is printed here so the task can be checked at home. Script: “Hello! This is my family. I live with my parents. I've got two sisters and a little brother. My little brother has got a teddy bear.” Tick the picture that shows this family.",
          image: {
            src: families,
            alt: "Two family pictures side by side: on the left, parents with two girls and a small boy holding a teddy bear on a red sofa; on the right, parents with a boy and a little baby girl on a red sofa.",
            caption: "Picture 1 · Picture 2 — which family is in the script?",
          },
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "Which picture shows the family in the script?",
              answer: "Picture 1 — the family on the left, with the teddy bear",
            },
            {
              label: "2",
              prompt: "How many children has the family got?",
              answer: "Three children — two girls and a little brother",
            },
            {
              label: "3",
              prompt: "What has the little brother got?",
              answer: "A teddy bear",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Talk about your family",
          intro:
            "Look at the picture of the boy showing his family photo. Use the model sentences, then talk about your own family.",
          image: {
            src: familyPhoto,
            alt: "A smiling boy holding up a large photo frame with a family portrait of parents and four children.",
            caption: "I live with my family. I've got two sisters and two brothers.",
          },
          variant: "open",
          items: [
            {
              label: "1",
              prompt: "Say who you live with.",
              answerLabel: "Model",
              answer: "I live with my family.",
            },
            {
              label: "2",
              prompt: "Say what you have got.",
              answerLabel: "Model",
              answer: "I've got two sisters and two brothers.",
            },
            {
              label: "3",
              prompt: "Ask your friend about their family.",
              answerLabel: "Model",
              answer: "How many brothers and sisters have you got?",
            },
            {
              label: "4",
              prompt: "Answer about your family.",
              answerLabel: "Personal answer",
              answer: "I've got one brother. His name is … .",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Sing: Going back to school",
          intro:
            "The full song is printed here — that is the script, so you can sing it at home. “Going back to school today. Hip hip hurray! Going to see my friends again. I can't wait. Going back to school today. Hip hip hurray! Lots of things to do today. I love my class.”",
          image: {
            src: songScene,
            alt: "Four happy children with school backpacks skipping toward a cheerful school building on a sunny morning, with musical notes in the sky.",
            caption: "Going back to school today · Hip hip hurray!",
          },
          variant: "qa",
          items: [
            {
              label: "1",
              prompt: "Is the child happy to go back to school?",
              answer: "Yes — the song says “Hip hip hurray!”",
            },
            {
              label: "2",
              prompt: "Who is the child going to see again?",
              answer: "Their friends.",
            },
            {
              label: "3",
              prompt: "How does the child feel about their class?",
              answer: "The child loves their class.",
            },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · The sound oo",
          intro: "Listen, repeat and notice the long oo sound in the middle of each word.",
          groups: [
            { label: "oo", hint: "a long sound, like in moon", words: ["zoo", "broom"] },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write about you",
          intro:
            "Write about yourself in six to eight sentences. Use the frame to plan, then write in your own words: your name, where you live, who you live with, your age, and what you have got.",
          bank: ["My name's …", "I live in …", "I live with my …", "I'm … years old.", "I've got …"],
          modelTitle: "Plan first",
          model: ["Name: … · Home: … · Family: …", "Age: … · Brothers and sisters: … · Things you have got: …"],
          models: [
            {
              title: "Model Answer 1 · Sally introduces herself",
              content: [
                "My name's Sally. I live in a flat in London with my family. I live with my parents, my sister and my little brother. I'm ten years old, and I'm in grade five at school. I've got one sister and one brother. My sister is eight years old, and my brother is four. My little brother has got a brown teddy bear, and he takes it everywhere. My family is small, but we are very happy together. I like my flat because my room is bright and I can see the park from my window. After school, I play with my brother and help my mother at home.",
              ],
            },
            {
              title: "Model Answer 2 · Adam introduces himself",
              content: [
                "My name's Adam. I live in a house in a small town with my parents and my three sisters. I'm nine years old, and I'm in grade three. Today is my first day at school, and I'm very excited to meet my new friends. I've got a red ball, and I play football in the playground at break. My eldest sister helps me with my homework, and my little sister draws pictures for me. My mother and father are kind, and our house is always full of laughter. In the evening, we read books together in the living room. I love my family very much.",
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
          src: sallyPanels,
          alt: "Three line-art panels: Sally standing between a girl and a boy; parents standing behind two children; Sally walking toward a school building.",
          caption: "Look at the picture of Sally and her family",
        },
        {
          kind: "choiceBoard",
          title: "Reading · Look at the picture, read then tick",
          intro:
            "Look at the picture of Sally and her family above. Read both sentences for each panel and tick the correct one.",
          items: [
            {
              label: "1",
              prompt: "Sally's family:",
              choices: [
                { label: "a", text: "Sally has got two sisters." },
                { label: "b", text: "Sally has got a sister and a brother." },
              ],
              answer: "b. Sally has got a sister and a brother.",
            },
            {
              label: "2",
              prompt: "The children:",
              choices: [
                { label: "a", text: "They live with their parents." },
                { label: "b", text: "They live with their grandparents." },
              ],
              answer: "a. They live with their parents.",
            },
            {
              label: "3",
              prompt: "Sally's way to school:",
              choices: [
                { label: "a", text: "Sally walks to school." },
                { label: "b", text: "Sally goes to school by car." },
              ],
              answer: "a. Sally walks to school.",
            },
          ],
          note: "In panel 1, count the children with Sally: one sister and one brother.",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Read and match the questions",
          intro: "Match each question with its answer. Every answer is used once.",
          rightPool: [
            "a. He's Dani.",
            "b. I'm ten years old.",
            "c. I live in a flat in London.",
            "d. I live with my parents.",
          ],
          pairs: [
            { left: "1. How old are you?", answer: "b. I'm ten years old." },
            { left: "2. Where do you live?", answer: "c. I live in a flat in London." },
            { left: "3. Who do you live with?", answer: "d. I live with my parents." },
            { left: "4. What's your brother's name?", answer: "a. He's Dani." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and circle",
          intro:
            "Steve introduces himself. Look at the picture of Steve, then circle the correct word in each sentence. Your teacher reads this new platform script; the script is printed here so the task can be checked at home. Script: “Hello! I'm Steve. I'm ten years old. I live with my parents. I go to school by bus. I've got a sister in grade one.”",
          image: {
            src: steve,
            alt: "Line-art portrait of a cheerful curly-haired boy with one hand on his chest, introducing himself.",
            caption: "Steve introduces himself",
          },
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "I'm Steve. I'm (nine / ten) years old.",
              options: ["nine", "ten"],
              answer: "ten",
            },
            {
              label: "2",
              prompt: "I live with my (parents / grandmother).",
              options: ["parents", "grandmother"],
              answer: "parents",
            },
            {
              label: "3",
              prompt: "I go to school by (bus / car).",
              options: ["bus", "car"],
              answer: "bus",
            },
            {
              label: "4",
              prompt: "I've got a (brother / sister) in grade one.",
              options: ["brother", "sister"],
              answer: "sister",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Read and write: have got or has got",
          intro:
            "Complete each sentence with have got or has got. Use have got with I, we, you and they; use has got with he, she and one name.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Maya …… a little sister.", answer: "has got" },
            { label: "2", prompt: "I …… two brothers.", answer: "have got" },
            { label: "3", prompt: "He …… a car.", answer: "has got" },
            { label: "4", prompt: "We …… a nice flat.", answer: "have got" },
          ],
          note: "Check the subject first: one person (Maya, he, she) takes has got; I, we, you and they take have got.",
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "ready", ar: "جاهز" },
        { en: "excited", ar: "متحمس" },
        { en: "meet", ar: "يَلْتَقِي" },
        { en: "friend", ar: "صَدِيق" },
        { en: "pupil", ar: "تِلْمِيذ" },
        { en: "first day at school", ar: "اليوم الأول في المدرسة" },
        { en: "flat", ar: "شَقَّة" },
        { en: "parents", ar: "الوالِدان" },
        { en: "sister", ar: "أُخْت" },
        { en: "little brother", ar: "أخ صغير" },
        { en: "family", ar: "عائِلة" },
        { en: "house", ar: "مَنْزِل" },
        { en: "ball", ar: "كُرَة" },
        { en: "welcome", ar: "أهلاً وسهلاً" },
        { en: "grade", ar: "صَفّ دراسي" },
        { en: "school", ar: "مَدْرَسة" },
        { en: "broom", ar: "مَكْنَسة" },
        { en: "zoo", ar: "حَدِيقة الحَيَوان" },
      ],
      grammar: [
        {
          title: "have got and has got: what people own or carry",
          explanation:
            "Use have got to say what people own, carry or have with them. With I, you, we and they, use have got: I've got two sisters. With he, she or one person's name, use has got: He has got a ball. In speech we shorten have to 've and has to 's: we've got, she's got. To make a negative, add not after have or has: I haven't got a brother; He hasn't got a ball. To ask a question, put have or has before the subject: Have you got a sister? — Yes, I have. Has Zak got a brother? — Yes, he has. Do not use do or does with have got, and keep got after have or has in this pattern.",
          examples: [
            { en: "We have got a big house.", ar: "لدينا منزل كبير." },
            { en: "He has got a ball. / He's got a ball.", ar: "لديه كرة." },
            { en: "Have you got a little brother? — Yes, I have.", ar: "هل لديك أخ صغير؟ — نعم." },
          ],
        },
        {
          title: "Questions with do: where do you live?",
          explanation:
            "Use do to ask about an action or a fact in the present simple. Put do before I, you, we and they, then use the base verb: Where do you live? — I live in a flat. With he, she or one person's name, use does and still use the base verb: Where does Zak live? — He lives with his parents. For a short answer, repeat the helper: Yes, I do; No, he doesn't. After does, never add -s to the verb: say does live, not does lives. For questions about identity or age, use am, is or are instead: How old are you? — I'm ten.",
          examples: [
            { en: "Where do you live? — I live in a flat.", ar: "أين تعيش؟ — أعيش في شقة." },
            { en: "Does Zak live in a house? — No, he doesn't.", ar: "هل يعيش زاك في منزل؟ — لا." },
            { en: "How old are you? — I'm ten years old.", ar: "كم عمرك؟ — عمري عشر سنوات." },
          ],
        },
        {
          title: "Talking about your family: my, your, his and her",
          explanation:
            "Use a possessive word before the family member you name. With I, use my: my parents, my sister. With you, use your: your family. With he or a boy's name, use his: his little brother. With she or a girl's name, use her: her mother. These words come before the noun, never after it: say my brother, not the brother my. When you introduce someone, you can also say This is my sister, Carla. Do not put a and my together: say my family, not a my family.",
          examples: [
            { en: "I live with my parents.", ar: "أعيش مع والديّ." },
            { en: "This is my sister, Carla.", ar: "هذه أختي، كارلا." },
            { en: "Zak has got a little brother. His brother is small.", ar: "لدى زاك أخ صغير. أخوه صغير." },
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
          title: "Lesson Test · Unit 1 · Back to School",
          intro:
            "Ten questions on the dialogue, family words, have got and has got, and the expanded Grammar section. Choose one answer for each question.",
          questions: [
            {
              prompt: "Complete: We … got a big house.",
              options: ["have", "has", "are"],
              answer: "have",
              explanation: "With we, use have got.",
            },
            {
              prompt: "Complete: He … got a ball.",
              options: ["have", "has", "is"],
              answer: "has",
              explanation: "With he, use has got.",
            },
            {
              prompt: "Zak lives in a … .",
              options: ["house", "flat", "farm"],
              answer: "flat",
              explanation: "In the dialogue Zak says he lives in a flat with his parents.",
            },
            {
              prompt: "Who is the new pupil in the dialogue?",
              options: ["John", "Ted", "Zak"],
              answer: "Zak",
              explanation: "John and Ted meet Zak, the new pupil, in the schoolyard.",
            },
            {
              prompt: "Choose the correct question.",
              options: ["Where do you live?", "Where you live?", "Where do you lives?"],
              answer: "Where do you live?",
              explanation: "Put do before you, then use the base verb live.",
            },
            {
              prompt: "In the workbook, Sally has got … .",
              options: ["two sisters", "a sister and a brother", "two brothers"],
              answer: "a sister and a brother",
              explanation: "The picture shows Sally with one sister and one brother.",
            },
            {
              prompt: "Which word do you say when someone arrives at your school?",
              options: ["ready", "welcome", "pupil"],
              answer: "welcome",
              explanation: "Miss Maria says “Welcome back to school.”",
            },
            {
              prompt: "Complete: I … two brothers.",
              options: ["has got", "have got", "am got"],
              answer: "have got",
              explanation: "With I, use have got.",
            },
            {
              prompt: "Which words share the long oo sound?",
              options: ["zoo, broom", "ball, family", "flat, grade"],
              answer: "zoo, broom",
              explanation: "The pronunciation work of the lesson is the sound oo.",
            },
            {
              prompt: "How old is Steve in the workbook?",
              options: ["nine", "ten", "twelve"],
              answer: "ten",
              explanation: "Steve's script says “I'm ten years old.”",
            },
          ],
        },
      ],
    },
  ],
};
