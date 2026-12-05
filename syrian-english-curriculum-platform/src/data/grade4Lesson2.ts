import type { Lesson } from "./curriculum";
import familyPhoto from "../assets/g4/g4-l2-p1-family-photo.jpg";
import faces from "../assets/g4/g4-l2-p2-faces.jpg";
import lookLikeBoard from "../assets/g4/g4-l2-p3-look-like-board.jpg";
import johnFamily from "../assets/g4/g4-l2-w1-john-family.jpg";
import twoScenes from "../assets/g4/g4-l2-w2-two-scenes.jpg";
import familyPortrait from "../assets/g4/g4-l2-w3-family-portrait.jpg";

/* =========================================================================
   GRADE 4 · LESSON 2 — UNIT 2 · MY FAMILY
   Pupil's Book pp. 6–8 · Workbook pp. 8–10
   ========================================================================= */

export const GRADE_4_LESSON_2: Lesson = {
  id: "g4-l2",
  number: 2,
  title: "Unit 2 · My Family",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "My Family",
          subtitle: "Pupil's Book · Unit 2 opening",
          quotes: [
            {
              text: "Family is not an important thing. It's everything.",
              author: "Michael J. Fox",
            },
            {
              text: "The family is one of nature's masterpieces.",
              author: "George Santayana",
            },
            {
              text: "A happy family is a little world of its own.",
              author: "Platform motto",
            },
          ],
          sideNotes: [
            "Speaking: name members of a family and describe what people look like.",
            "Listening: match family words and appearance words to pictures.",
            "Reading: Sanaa's family and John White's family.",
            "Vocabulary: family members, hair, eyes, height and appearance.",
            "Grammar: is / are, have got / has got and the possessive 's.",
            "Writing: describe your own family and a friend's appearance.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and match the family",
          intro:
            "Look at the family photo. Your teacher reads six sentences. Write the number of the sentence beside the correct person. Script: 1 “This is my father.” 2 “This is my mother.” 3 “This is my sister.” 4 “This is my brother.” 5 “This is my grandfather.” 6 “This is my grandmother.”",
          image: {
            src: familyPhoto,
            alt: "A family photograph with grandparents, parents, a sister and two boys, including a baby; a boy points to the picture.",
            caption: "A family photograph: six family members to identify",
          },
          variant: "fill",
          items: [
            { label: "father", prompt: "Write 1–6.", answer: "1" },
            { label: "mother", prompt: "Write 1–6.", answer: "2" },
            { label: "sister", prompt: "Write 1–6.", answer: "3" },
            { label: "brother", prompt: "Write 1–6.", answer: "4" },
            { label: "grandfather", prompt: "Write 1–6.", answer: "5" },
            { label: "grandmother", prompt: "Write 1–6.", answer: "6" },
          ],
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · Hair and eye words",
          intro:
            "Listen and repeat the appearance words. Say each word slowly, then say the complete phrase: brown hair, blond hair, black hair, brown eyes, green eyes, blue eyes.",
          groups: [
            {
              label: "hair",
              hint: "The h is pronounced. Hold the word for one beat.",
              words: ["brown hair", "blond hair", "black hair"],
            },
            {
              label: "eyes",
              hint: "The word ends in /z/: eye → eyes.",
              words: ["brown eyes", "green eyes", "blue eyes"],
            },
          ],
          items: [
            {
              label: "Repeat",
              prompt: "Say: He's got brown hair and green eyes. She's got blond hair and blue eyes.",
              answer: "He has brown hair and green eyes. She has blond hair and blue eyes.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Describe Adam's family",
          intro:
            "Look at the picture and describe the people. Begin with “This is Adam's family.” Use is for height and has got for hair and eyes.",
          image: {
            src: familyPhoto,
            alt: "Adam's family: a tall father with green eyes, a mother, grandparents, a sister and a little brother.",
            caption: "Describe height, hair and eyes",
          },
          variant: "open",
          items: [
            {
              prompt: "What does Adam's father look like?",
              answerLabel: "Model answer",
              answer: "Adam's father is tall. He's got green eyes.",
            },
            {
              prompt: "Describe Adam's mother.",
              answerLabel: "Suggested answer",
              answer: "Adam's mother has got long blond hair. She is tall.",
            },
            {
              prompt: "Describe Adam's grandparents.",
              answerLabel: "Suggested answer",
              answer: "Adam's grandfather is short and has got white hair. His grandmother is short too.",
            },
            {
              prompt: "Describe Adam's sister.",
              answerLabel: "Suggested answer",
              answer: "Adam's sister is little and has got brown hair.",
            },
            {
              prompt: "Describe Adam's little brother.",
              answerLabel: "Suggested answer",
              answer: "Adam's little brother is short and has got dark hair.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Talk about your family",
          intro:
            "Use the model to talk about your own grandfather or grandmother. Then ask a partner the same questions.",
          variant: "open",
          items: [
            {
              prompt: "My grandfather is …",
              answerLabel: "Example",
              answer: "My grandfather is seventy years old. He is tall and kind.",
            },
            {
              prompt: "He has got …",
              answerLabel: "Example",
              answer: "He has got short white hair and brown eyes.",
            },
            {
              prompt: "My grandmother is …",
              answerLabel: "Example",
              answer: "My grandmother is sixty-five years old. She is short and funny.",
            },
            {
              prompt: "She has got …",
              answerLabel: "Example",
              answer: "She has got long grey hair and green eyes.",
            },
            {
              prompt: "How many people are there in your family?",
              answerLabel: "Personal answer",
              answer: "There are six people in my family.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Describe the four faces",
          intro:
            "Look at the four faces. Match each face with the most complete description. Use both hair and eye words.",
          image: {
            src: faces,
            alt: "Four faces: a boy with short black hair and brown eyes; a girl with long blond hair and green eyes; a girl with long brown hair and brown eyes; and a boy with short blond hair and green eyes.",
            caption: "Four different appearances",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Top left", answer: "short black hair and brown eyes" },
            { label: "2", prompt: "Top right", answer: "long blond hair and green eyes" },
            { label: "3", prompt: "Bottom left", answer: "long brown hair and brown eyes" },
            { label: "4", prompt: "Bottom right", answer: "short blond hair and green eyes" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Before you read",
          intro:
            "Answer the question before reading Sanaa's text. Then compare your answer with the description in the reading.",
          variant: "open",
          items: [
            {
              prompt: "What does your friend look like?",
              answerLabel: "Suggested answer",
              answer:
                "My friend is tall and thin. He has got short black hair and brown eyes. He is funny and kind.",
            },
            {
              prompt: "What is your friend's name?",
              answerLabel: "Personal answer",
              answer: "My friend's name is Ali.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Sanaa's family",
          intro:
            "Read the text carefully. Then decide whether the sentences are true or false and choose the correct words.",
          paragraphs: [
            "Hi, I am Sanaa from Lattakia. I'm thirty-five years old. I've got two children, a son and a daughter. My son Dani is ten years old. He's got brown hair and green eyes. My daughter Tina is eight years old. She's got blond hair and big blue eyes. We usually read stories together. We are a happy family.",
          ],
          keyWords: ["children", "son", "daughter", "usually", "stories", "happy family"],
          tasks: [
            { label: "a1", prompt: "Sanaa is from Lattakia.", answer: "True." },
            { label: "a2", prompt: "Dani is eight years old.", answer: "False — Dani is ten." },
            { label: "a3", prompt: "Tina has got two children.", answer: "False — Sanaa has two children." },
            { label: "b1", prompt: "Tina (has / have) got blond hair.", answer: "has" },
            { label: "b2", prompt: "Dani (is / has) got green eyes.", answer: "has" },
            { label: "b3", prompt: "They usually (read / write) stories.", answer: "read" },
          ],
          taskVariant: "tf",
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · What does he or she look like?",
          intro:
            "Use is / are for height and general description. Use has got / have got for hair, eyes and possessions. The question What does he / she look like? asks about appearance, not personality.",
          image: {
            src: lookLikeBoard,
            alt: "A grammar board with examples: He is tall. She is short. He's got blond hair. She's got brown eyes.",
            caption: "is / are for height · has got / have got for hair and eyes",
          },
          columns: [
            {
              heading: "is / are",
              formula: "He / she + is · They + are",
              examples: [
                { en: "He is tall.", ar: "هو طويل." },
                { en: "She is short.", ar: "هي قصيرة." },
                { en: "They are friendly.", ar: "هم ودودون." },
              ],
            },
            {
              heading: "has got / have got",
              formula: "he / she + has got · I / you / we / they + have got",
              examples: [
                { en: "He's got blond hair.", ar: "لديه شعر أشقر." },
                { en: "She's got brown eyes.", ar: "لديها عيون بنية." },
                { en: "I've got two sisters.", ar: "لديّ أختان." },
              ],
            },
          ],
          note:
            "Has got and have got mean has / have here. In American English, has and have are also common: He has brown hair.",
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · is or has got",
          intro: "Choose the correct words. Remember: is describes; has got names a feature.",
          bank: ["is", "has got"],
          items: [
            { label: "1", prompt: "She … long hair.", answer: "has got" },
            { label: "2", prompt: "He … tall and thin.", answer: "is" },
            { label: "3", prompt: "My grandmother's hair … white.", answer: "is" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Reorder the sentences",
          intro: "Put the words in the correct order. Use the possessive 's in sentence b.",
          variant: "fill",
          items: [
            { label: "a", prompt: "is / What / brother's? / name / your", answer: "What is your brother's name?" },
            { label: "b", prompt: "name / His / John / is", answer: "His name is John." },
            { label: "c", prompt: "short / is / He", answer: "He is short." },
            { label: "d", prompt: "has / He / got / hair / black", answer: "He has got black hair." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Complete about your family",
          intro:
            "Read and complete the four sentences with your own information. Then read them aloud to a partner.",
          variant: "open",
          items: [
            { label: "1", prompt: "My father …", answerLabel: "Example", answer: "My father has got short brown hair." },
            { label: "2", prompt: "My mother …", answerLabel: "Example", answer: "My mother has got long black hair." },
            { label: "3", prompt: "My sister …", answerLabel: "Example", answer: "My sister is tall and has got green eyes." },
            { label: "4", prompt: "My brother …", answerLabel: "Example", answer: "My brother is short and has got blond hair." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Describe a family member",
          intro:
            "Choose one person in your family. Write six to eight sentences about them. Include their name, relationship to you, age, height, hair, eyes and one thing they like doing.",
          modelTitle: "Writing frame",
          model: [
            "This is my … His / Her name is …",
            "He / She is … years old and is …",
            "He / She has got … hair and … eyes.",
            "He / She likes …",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "This is my mother, and her name is Rania. She is thirty-eight years old. She is tall and thin. She has got long brown hair and green eyes. She is a doctor, and she works in a hospital in Damascus. My mother is kind and patient. She likes reading stories and listening to music. In the evening, she often helps me with my homework. At the weekend, we sometimes visit my grandparents together. I love my mother because she always listens to me and gives me good advice. I am very happy to be her daughter.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I would like to describe my younger brother, Sami. He is eight years old. He is short and has got short black hair and brown eyes. He is a pupil at my old primary school. Sami is funny and active. He likes playing football and drawing pictures. Every afternoon, he plays in the garden with his friends. He sometimes watches cartoons, but he usually prefers playing outside. At home, he helps our mother by putting away his toys. I like spending time with him because he makes me laugh. We are good friends, even when we disagree about which game to play.",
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
          kind: "readingPassage",
          title: "Reading · John White's family",
          intro:
            "Read the text and complete the family tree. Look at the family photo to check the relationships.",
          paragraphs: [
            "Hi, I am John White. I am from London. I am ten. I have a lovely family. I've got a sister, Eve, and a brother, Daniel. My grandfather, Robert, is next to me. My sister is next to my grandmother, Liza. She's got short blond hair. My dad, James, is standing behind my grandfather. My mum, Mary, is behind my grandmother. My grandmother is carrying my little brother, Daniel. My grandmother is wearing a blouse and a skirt. We are a happy family.",
          ],
          keyWords: ["lovely", "next to", "behind", "carrying", "blouse", "skirt"],
          tasks: [
            { label: "1", prompt: "John's grandfather", answer: "Robert" },
            { label: "2", prompt: "John's grandmother", answer: "Liza" },
            { label: "3", prompt: "John's mother", answer: "Mary" },
            { label: "4", prompt: "John's father", answer: "James" },
            { label: "5", prompt: "John's sister", answer: "Eve" },
            { label: "6", prompt: "John's little brother", answer: "Daniel" },
            { label: "7", prompt: "Where is John from?", answer: "He is from London." },
          ],
          taskVariant: "fill",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Check the family photo",
          intro:
            "Look at John's family photo and answer the questions. Use the correct family word in each answer.",
          image: {
            src: johnFamily,
            alt: "John's family standing together: grandfather Robert, grandmother Liza, father James, mother Mary, John, sister Eve and little brother Daniel.",
            caption: "John's family tree in one photograph",
          },
          variant: "qa",
          items: [
            { prompt: "Who is standing next to John?", answer: "His grandfather, Robert, is next to him." },
            { prompt: "Who is next to Liza?", answer: "John's sister, Eve, is next to her." },
            { prompt: "Who is carrying Daniel?", answer: "His grandmother is carrying him." },
            { prompt: "What is Liza wearing?", answer: "She is wearing a blouse and a skirt." },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Reading · Match Kevin's sentences",
          intro:
            "Read the four beginnings and match them with the correct endings. Each ending is used once.",
          rightPool: [
            "a. her new dress.",
            "b. He is a pilot.",
            "c. In Damascus.",
            "d. from London.",
          ],
          pairs: [
            { left: "1. Hi, I am Kevin. I am", answer: "d. from London." },
            { left: "2. My mother is wearing", answer: "a. her new dress." },
            { left: "3. What does your father do?", answer: "b. He is a pilot." },
            { left: "4. Where do they live?", answer: "c. In Damascus." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening · Hani and Maha",
          intro:
            "Listen to the script and decide whether each sentence is true or false. Script: “Hani is nine years old. Maha is his cousin. Hani's father works in the post office. Maha has got brown hair and green eyes.”",
          paragraphs: [
            "Hani is nine years old. Maha is his cousin. Hani's father works in the post office. Maha has got brown hair and green eyes.",
          ],
          tasks: [
            { label: "1", prompt: "Hani is nine years old.", answer: "True." },
            { label: "2", prompt: "Maha is Hani's sister.", answer: "False — she is his cousin." },
            { label: "3", prompt: "His father works in the post office.", answer: "True." },
            { label: "4", prompt: "Maha has got brown hair.", answer: "True." },
          ],
          taskVariant: "tf",
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Adam's family or Tom's family?",
          intro:
            "Look at the two scenes. Your teacher reads two descriptions. Write Adam's family or Tom's family under each picture. Script: A “Adam's family is at home. They are cleaning the room and doing housework.” B “Tom's family is in the park. They are flying a kite and playing together.”",
          image: {
            src: twoScenes,
            alt: "Two family scenes: a family cleaning and doing housework at home on the left, and a family flying a kite in the park on the right.",
            caption: "Family at home · family in the park",
          },
          variant: "fill",
          items: [
            { label: "A", prompt: "Left picture", answer: "Adam's family" },
            { label: "B", prompt: "Right picture", answer: "Tom's family" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Describe this family",
          intro:
            "Look at the family portrait. Write four sentences about their appearance. Use is / are and has got / have got.",
          image: {
            src: familyPortrait,
            alt: "A family of four: a father with short dark hair, a boy with glasses, a girl with long hair and a mother with long dark hair.",
            caption: "A family of four",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "The father …", answerLabel: "Example", answer: "The father is tall. He has got short dark hair." },
            { label: "2", prompt: "The son …", answerLabel: "Example", answer: "The son is short. He has got glasses and brown hair." },
            { label: "3", prompt: "The daughter …", answerLabel: "Example", answer: "The daughter is thin. She has got long brown hair." },
            { label: "4", prompt: "The mother …", answerLabel: "Example", answer: "The mother is tall. She has got long dark hair." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer about a friend",
          intro:
            "Work with a partner. Ask the question and answer with a full sentence. Then change roles.",
          variant: "open",
          items: [
            {
              prompt: "A: What does your friend look like?",
              answerLabel: "Model dialogue",
              answer: "B: My friend is tall and thin. He has got short black hair and brown eyes.",
            },
            {
              prompt: "Ask about your friend's hair.",
              answerLabel: "Model",
              answer: "What colour is your friend's hair? — It's black.",
            },
            {
              prompt: "Ask about your friend's eyes.",
              answerLabel: "Model",
              answer: "What colour are your friend's eyes? — They're brown.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the right word",
          intro: "Read each mini-dialogue and choose a, b or c.",
          variant: "mcq",
          items: [
            {
              label: "1",
              prompt: "What does your brother look like? — He is tall. He's got … short black hair with big green eyes.",
              options: ["a. He's", "b. He's got", "c. He's wearing"],
              answer: "b. He's got",
            },
            {
              label: "2",
              prompt: "… is your favourite subject? — My favourite subject is maths.",
              options: ["a. When", "b. What", "c. Where"],
              answer: "b. What",
            },
            {
              label: "3",
              prompt: "How old are you? — I … eleven years old.",
              options: ["a. am", "b. have", "c. have got"],
              answer: "a. am",
            },
            {
              label: "4",
              prompt: "What does she look like? — She has got … black hair.",
              options: ["a. long", "b. small", "c. tall"],
              answer: "a. long",
            },
            {
              label: "5",
              prompt: "Where do they live? — They live … Lattakia.",
              options: ["a. on", "b. at", "c. in"],
              answer: "c. in",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · My family",
          intro:
            "Complete the frame with your own information, then write a paragraph of at least six sentences. Include family members, ages, appearance and one thing your family enjoys doing together.",
          modelTitle: "Writing frame",
          model: [
            "My name … I'm … years old. I live in …",
            "I've got … sisters and … brothers.",
            "My father is an/a … He's got … and …",
            "My mother … We usually … together.",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My name is Hala, and I am ten years old. I live in Damascus with my family. There are five people in my family. I have got one sister and one brother. My father is an engineer. He is tall and has got short black hair and brown eyes. My mother is a doctor. She is kind and has got long dark hair. My sister is thirteen years old, and my brother is seven. We usually visit our grandparents on Friday and have lunch together. My grandmother tells us funny stories, and my grandfather helps me with my homework. I love my family because everyone helps each other.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Hello! My name is Omar. I am ten years old, and I live in Aleppo. I come from a big family with six people. I have got two brothers and one sister. My father is a teacher. He is patient and has got brown hair and green eyes. My mother is a nurse. She has got short blond hair and blue eyes. My older brother is a student, and my little brother is five years old. My sister likes drawing, and I like playing football. At the weekend, we often go to the park with our parents. We are a happy family, and we enjoy spending time together.",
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
        { en: "family", ar: "عائلة" },
        { en: "father", ar: "أب" },
        { en: "mother", ar: "أم" },
        { en: "brother", ar: "أخ" },
        { en: "sister", ar: "أخت" },
        { en: "grandfather", ar: "جد" },
        { en: "grandmother", ar: "جدة" },
        { en: "parents", ar: "والدان" },
        { en: "son", ar: "ابن" },
        { en: "daughter", ar: "ابنة" },
        { en: "children", ar: "أطفال" },
        { en: "family photo", ar: "صورة عائلية" },
        { en: "look like", ar: "يبدو شكله" },
        { en: "tall", ar: "طويل" },
        { en: "short", ar: "قصير" },
        { en: "thin", ar: "نحيف" },
        { en: "long hair", ar: "شعر طويل" },
        { en: "short hair", ar: "شعر قصير" },
        { en: "blond hair", ar: "شعر أشقر" },
        { en: "black hair", ar: "شعر أسود" },
        { en: "brown hair", ar: "شعر بني" },
        { en: "white hair", ar: "شعر أبيض" },
        { en: "brown eyes", ar: "عيون بنية" },
        { en: "green eyes", ar: "عيون خضراء" },
        { en: "blue eyes", ar: "عيون زرقاء" },
        { en: "big eyes", ar: "عيون كبيرة" },
        { en: "glasses", ar: "نظارات" },
        { en: "have got", ar: "لديه / لديها" },
        { en: "has got", ar: "لديه / لديها" },
        { en: "possessive 's", ar: "ملكية بإضافة S" },
        { en: "lovely", ar: "جميل / محبوب" },
        { en: "next to", ar: "بجانب" },
        { en: "behind", ar: "خلف" },
        { en: "carrying", ar: "يحمل" },
        { en: "blouse", ar: "بلوزة" },
        { en: "skirt", ar: "تنورة" },
        { en: "usually", ar: "عادةً" },
        { en: "stories", ar: "قصص" },
        { en: "happy family", ar: "عائلة سعيدة" },
        { en: "what colour", ar: "ما اللون" },
        { en: "pilot", ar: "طيار" },
      ],
      grammar: [
        {
          title: "Is and are for description",
          explanation:
            "We use is with he, she, it and one person, and are with you, we and they. These verbs link a person to a description such as tall, short, thin, young, old, kind or funny. Unlike has got, is does not introduce a body part: we say He is tall, but He has got brown hair. When we describe two people, use are: My parents are tall. When we ask about appearance, we say What does he look like? for one person and What do they look like? for more than one. The answer usually begins He is … / She is … or He has got … / She has got …. Remember that look like asks about appearance, while look is also an action verb in other contexts: Look at the photo.",
          examples: [
            { en: "He is tall and thin.", ar: "هو طويل ونحيف." },
            { en: "She is short and friendly.", ar: "هي قصيرة وودودة." },
            { en: "They are kind.", ar: "هم لطفاء." },
            { en: "What does your friend look like?", ar: "ما شكل صديقك؟" },
            { en: "My grandparents are old and funny.", ar: "جداي كبيران في السن ومرحان." },
          ],
        },
        {
          title: "Have got and has got",
          explanation:
            "Have got and has got show possession, family relationships and physical features. Use have got with I, you, we and they; use has got with he, she and it. The short forms are I've, you've, we've, they've, he's and she's. In the negative, put not after have or has: I haven't got, he hasn't got. In questions, put have or has before the subject: Have you got a sister? Has she got blue eyes? Short answers repeat the auxiliary: Yes, I have; No, he hasn't. When the subject is plural, the main idea remains plural: They've got two children. American English often uses have and has without got: I have a sister / He has brown hair. Both forms are correct, but keep the same style within a paragraph.",
          examples: [
            { en: "I've got two brothers.", ar: "لديّ أخوان." },
            { en: "She's got long blond hair.", ar: "لديها شعر أشقر طويل." },
            { en: "He hasn't got glasses.", ar: "ليس لديه نظارات." },
            { en: "Have you got any cousins? — Yes, I have.", ar: "هل لديك أبناء عم؟ — نعم." },
            { en: "What has she got? — She's got brown eyes.", ar: "ماذا لديها؟ — لديها عيون بنية." },
          ],
        },
        {
          title: "The possessive 's",
          explanation:
            "We add 's to a singular name or noun to show that something belongs to that person: Ahmed's father, John's sister, my friend's hair. With a plural noun that already ends in s, we usually add only an apostrophe: the girls' school, my grandparents' house. The possessive word answers the question Whose …? We can ask Whose is this bag? or Whose bag is this? For people, we often use whose with a family word: What's your brother's name? The possessive 's does not replace is or has got. Compare “Sanaa's daughter” meaning her daughter with “Sanaa's ten” meaning Sanaa is ten years old. The apostrophe is small but important because it changes the meaning.",
          examples: [
            { en: "This is Adam's family.", ar: "هذه عائلة آدم." },
            { en: "What is your brother's name?", ar: "ما اسم أخيك؟" },
            { en: "My grandmother's hair is white.", ar: "شعر جدتي أبيض." },
            { en: "Whose bag is this? — It's Tina's bag.", ar: "لمن هذه الحقيبة؟ — إنها حقيبة تينا." },
            { en: "My parents' house is big.", ar: "منزل والديّ كبير." },
          ],
        },
        {
          title: "Describing hair and eyes",
          explanation:
            "When we describe hair, we usually put length before colour: long blond hair, short black hair. For eyes, we may put size before colour: big blue eyes. The pattern with have got is subject + has got / have got + length + colour + hair, or subject + has got / have got + size + colour + eyes. Adjectives describe nouns; they do not normally change for plural nouns in English: brown eyes, not browns eyes. We ask What colour is his hair? but What colour are her eyes? because hair is singular and eyes is plural. Be careful with the difference between blond and brown, and between green and grey. Use the vocabulary in complete sentences rather than giving isolated words.",
          examples: [
            { en: "He's got short black hair.", ar: "لديه شعر أسود قصير." },
            { en: "She's got long blond hair and big blue eyes.", ar: "لديها شعر أشقر طويل وعيون زرقاء كبيرة." },
            { en: "What colour is your mother's hair?", ar: "ما لون شعر أمك؟" },
            { en: "What colour are your friend's eyes?", ar: "ما لون عيني صديقك؟" },
            { en: "My grandfather has got white hair.", ar: "جدّي لديه شعر أبيض." },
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
          title: "Lesson Test · Unit 2 · My Family",
          intro:
            "Ten questions about family members, appearance and the expanded grammar. Choose one answer for each question.",
          questions: [
            {
              prompt: "Who is your father's mother?",
              options: ["Your sister", "Your grandmother", "Your aunt", "Your daughter"],
              answer: "Your grandmother",
              explanation: "Your father's mother is your grandmother.",
            },
            {
              prompt: "Choose the correct sentence about height.",
              options: ["He has got tall.", "He is tall.", "He are tall.", "He tall."],
              answer: "He is tall.",
              explanation: "Height is described with is, not has got.",
            },
            {
              prompt: "Choose the correct sentence about hair.",
              options: ["She has got long blond hair.", "She is got long blond hair.", "She have got long blond hair.", "She has got long blond hairs."],
              answer: "She has got long blond hair.",
              explanation: "She takes has got, and hair is uncountable in this sentence.",
            },
            {
              prompt: "What does Sanaa's son look like?",
              options: ["Blond hair and blue eyes", "Brown hair and green eyes", "White hair and brown eyes", "Black hair and blue eyes"],
              answer: "Brown hair and green eyes",
              explanation: "The text says Dani has got brown hair and green eyes.",
            },
            {
              prompt: "How old is Tina?",
              options: ["Eight", "Nine", "Ten", "Thirty-five"],
              answer: "Eight",
              explanation: "Sanaa says her daughter Tina is eight years old.",
            },
            {
              prompt: "What is John's grandmother's name?",
              options: ["Mary", "Eve", "Liza", "Sue"],
              answer: "Liza",
              explanation: "The reading names John's grandmother Liza.",
            },
            {
              prompt: "Complete: “My brother's … is Omar.”",
              options: ["name", "eyes", "hair", "family"],
              answer: "name",
              explanation: "The possessive 's connects brother to name.",
            },
            {
              prompt: "Which question asks about appearance?",
              options: ["How old are you?", "Where are you from?", "What does he look like?", "What's your name?"],
              answer: "What does he look like?",
              explanation: "What does he look like? asks about appearance.",
            },
            {
              prompt: "Choose the correct negative sentence.",
              options: ["I haven't got a sister.", "I don't got a sister.", "I hasn't got a sister.", "I not have a sister."],
              answer: "I haven't got a sister.",
              explanation: "The negative of have got is haven't got.",
            },
            {
              prompt: "They live … Lattakia.",
              options: ["on", "at", "in", "to"],
              answer: "in",
              explanation: "We use in before cities and countries.",
            },
          ],
        },
      ],
    },
  ],
};
