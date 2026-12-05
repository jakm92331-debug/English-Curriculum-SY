import type { Lesson } from "./curriculum";
import schoolyard from "../assets/g4/g4-l1-p1-schoolyard.jpg";
import dialogueMap from "../assets/g4/g4-l1-p2-dialogue-map.jpg";
import nancy from "../assets/g4/g4-l1-p3-nancy.jpg";
import handshake from "../assets/g4/g4-l1-w1-handshake.jpg";
import numbers from "../assets/g4/g4-l1-w2-numbers.jpg";
import londonFamily from "../assets/g4/g4-l1-w3-london-family.jpg";

/* =========================================================================
   GRADE 4 · LESSON 1 — UNIT 1 · NICE TO MEET YOU
   Pupil's Book pp. 3–5 · Workbook pp. 5–7
   Built in the platform's own design: opening board, speaking, listening
   with a printed script, reading, vocabulary, expanded grammar, writing and
   a ten-question test. The supplied pages are used as sources; only their
   illustrations are shown, never a full scan of a printed page.
   ========================================================================= */

export const GRADE_4_LESSON_1: Lesson = {
  id: "g4-l1",
  number: 1,
  title: "Unit 1 · Nice to Meet You",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Nice to Meet You",
          subtitle: "Pupil's Book · Unit 1 opening",
          quotes: [
            {
              text: "A friend is someone who makes it easy to believe in yourself.",
              author: "Unknown",
            },
            {
              text: "Every new friendship begins with a simple hello.",
              author: "Platform motto",
            },
            {
              text: "We are all learners on the same journey.",
              author: "Platform motto",
            },
          ],
          sideNotes: [
            "Speaking: greet a new classmate, give your name and ask another pupil's name.",
            "Listening: number the children and order two short introductions.",
            "Reading: meet Ahmed, a new student from Lebanon, and his teacher and family.",
            "Vocabulary: greetings, names, countries, numbers 1–20 and classroom language.",
            "Grammar: am, is and are; contractions; questions and short answers.",
            "Writing: write a clear introduction about yourself.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen and number the children",
          intro:
            "Look at the picture. Your teacher reads three names. Write 1, 2 or 3 beside the correct speech bubble. Script: 1 “Paul and Robin.” 2 “Luna and Charles.” 3 “Suzan and Wissam.” The script is printed here so you can check the task at home.",
          image: {
            src: schoolyard,
            alt: "Four groups of children in a schoolyard: Suzan and Wissam near the building, Luna and Charles beside a bench, Paul and Robin in the foreground, and two pupils waving near a tree.",
            caption: "Schoolyard conversations: Suzan and Wissam · Luna and Charles · Paul and Robin",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Paul and Robin", answer: "1" },
            { label: "2", prompt: "Luna and Charles", answer: "2" },
            { label: "3", prompt: "Suzan and Wissam", answer: "3" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Order the conversation",
          intro:
            "Read the two conversations and number the lines from 1 to 10. Conversation A is between Luna and Susan; conversation B is between Paul and Robin.",
          variant: "fill",
          items: [
            { label: "A1", prompt: "Good morning.", answer: "1" },
            { label: "A2", prompt: "Good morning, Luna.", answer: "2" },
            { label: "A3", prompt: "How're you?", answer: "3" },
            { label: "A4", prompt: "I'm fine thanks, and you?", answer: "4" },
            { label: "A5", prompt: "How're you doing?", answer: "5" },
            { label: "A6", prompt: "Hello Susan.", answer: "6" },
            { label: "B1", prompt: "Hi! I'm Paul. What's your name?", answer: "7" },
            { label: "B2", prompt: "Hi! My name's Robin.", answer: "8" },
            { label: "B3", prompt: "Nice to meet you, Robin.", answer: "9" },
            { label: "B4", prompt: "Nice to meet you, too.", answer: "10" },
          ],
          note:
            "A natural performance of conversation A can end after “I'm fine thanks, and you?” The remaining lines are an alternative friendly continuation.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Practise the conversation",
          intro:
            "Work with a partner. Use your own names instead of Paul and Robin. Change partners and perform the conversation again without looking at the model.",
          variant: "open",
          items: [
            {
              prompt: "Greet your partner and say your name.",
              answerLabel: "Model",
              answer: "Hello! My name's Hala. What's your name?",
            },
            {
              prompt: "Answer and say your name.",
              answerLabel: "Model",
              answer: "Hi, Hala! My name's Omar.",
            },
            {
              prompt: "Say that you are pleased to meet your partner.",
              answerLabel: "Model",
              answer: "Nice to meet you, Omar.",
            },
            {
              prompt: "Reply politely.",
              answerLabel: "Model",
              answer: "Nice to meet you, too.",
            },
            {
              prompt: "Ask how your partner is.",
              answerLabel: "Model",
              answer: "How are you?",
            },
            {
              prompt: "Answer and ask the same question.",
              answerLabel: "Model",
              answer: "I'm fine, thank you. And you?",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · A new student",
          intro:
            "Read the dialogue, then practise it with a partner. Jane introduces her friend Ahmed to another pupil.",
          paragraphs: [
            "Jane: Ahmed, this is my friend Paul. He's a new student.",
            "Ahmed: Hello Paul. Nice to meet you.",
            "Paul: Hello Ahmed. Nice to meet you, too.",
            "Jane: Where are you from, Ahmed?",
            "Ahmed: I'm from Lebanon.",
            "Paul: I'm from Syria. Welcome to our school!",
          ],
          keyWords: ["new student", "friend", "Nice to meet you", "Where are you from?"],
          tasks: [
            { label: "a", prompt: "Who is Jane's friend?", answer: "Ahmed is Jane's friend." },
            { label: "b", prompt: "Where is Ahmed from?", answer: "He is from Lebanon." },
            { label: "c", prompt: "Where is Paul from?", answer: "He is from Syria." },
            {
              label: "d",
              prompt: "What does Paul say to welcome Ahmed?",
              answer: "He says, “Welcome to our school!”",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Before you read: the Arab world",
          intro:
            "Look at the map. Answer the questions, then read Ahmed's text below.",
          image: {
            src: dialogueMap,
            alt: "The introduction dialogue between Jane, Ahmed and Paul above a blue map showing countries of the Arab world.",
            caption: "Introducing a friend and asking where someone is from",
          },
          variant: "qa",
          items: [
            {
              label: "a",
              prompt: "Where are you from?",
              answerLabel: "Personal answer",
              answer: "I'm from Syria. (Use your own country.)",
            },
            {
              label: "b",
              prompt: "Name some Arab countries.",
              answer:
                "Syria, Lebanon, Jordan, Libya, Tunisia, Sudan and Palestine are examples shown or used in this unit.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Hello, my friends",
          intro:
            "Read Ahmed's introduction. Notice how he gives his name, age, grade, country, family and school.",
          paragraphs: [
            "Hello my friends,",
            "I'm Ahmed. I'm ten years old and I'm in grade 4. I'm from Lebanon, but I live in Syria. My father is a doctor and my mother is a teacher. I've got two little brothers, Adam and Allan. They are twins. We are all in the same school. It is a very big school.",
          ],
          keyWords: ["grade", "doctor", "teacher", "twins", "the same school"],
          tasks: [
            { label: "a1", prompt: "Ahmed is from Syria.", answer: "False — he is from Lebanon but lives in Syria." },
            { label: "a2", prompt: "Adam and Allan are in Ahmed's class.", answer: "False — they are in the same school, not necessarily the same class." },
            { label: "a3", prompt: "Ahmed's mother is a teacher.", answer: "True." },
            { label: "b1", prompt: "Hello, I (1) … Ahmed.", answer: "am" },
            { label: "b2", prompt: "I (2) … from Lebanon.", answer: "am" },
            { label: "b3", prompt: "My father (3) … a doctor.", answer: "is" },
            { label: "b4", prompt: "Adam and Allan (4) … my little brothers.", answer: "are" },
            { label: "b5", prompt: "Our school (5) … very big.", answer: "is" },
          ],
          taskVariant: "tf",
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · am, is and are",
          intro:
            "The present simple of be has three forms. A contraction joins the pronoun and the verb: I am = I'm, you are = you're, he is = he's, she is = she's, it is = it's, we are = we're, they are = they're.",
          columns: [
            {
              heading: "I + am",
              formula: "I am + name / age / country / job",
              examples: [
                { en: "I'm a student.", ar: "أنا طالب." },
                { en: "I'm ten years old.", ar: "عمري عشر سنوات." },
                { en: "I'm from Syria.", ar: "أنا من سوريا." },
              ],
            },
            {
              heading: "he / she / it + is",
              formula: "he / she / it + is + complement",
              examples: [
                { en: "He's a doctor.", ar: "هو طبيب." },
                { en: "She's a teacher.", ar: "هي معلّمة." },
                { en: "It's a big school.", ar: "إنها مدرسة كبيرة." },
              ],
            },
            {
              heading: "you / we / they + are",
              formula: "you / we / they + are + complement",
              examples: [
                { en: "You're from Libya.", ar: "أنت من ليبيا." },
                { en: "They're twins.", ar: "هما توأمان." },
                { en: "We're in class 4.", ar: "نحن في الصف الرابع." },
              ],
            },
          ],
          note:
            "Use am only with I. Use is with one person or thing (he, she, it, a name). Use are with you, we, they or two or more people.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete with am, is or are",
          intro: "Choose the correct form of be. Say the full sentence before revealing the answer.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Lana and Zein … at the supermarket.", answer: "are" },
            { label: "2", prompt: "Jad and Luna … in the same class.", answer: "are" },
            { label: "3", prompt: "Zein … from Tunis.", answer: "is" },
            { label: "4", prompt: "I … ten years old.", answer: "am" },
            { label: "5", prompt: "The dog … in the park.", answer: "is" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Reorder the words",
          intro: "Write each sentence in the correct order. Begin with a capital letter and end with a full stop.",
          variant: "fill",
          items: [
            { label: "1", prompt: "ten / Sally / old / years / is", answer: "Sally is ten years old." },
            { label: "2", prompt: "grade / four / are / Sami and Reem / in", answer: "Sami and Reem are in grade four." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Plan your introduction",
          intro:
            "Look at the picture of Nancy. Use the frame to plan five sentences about yourself. Do not copy Nancy's answers; write your own name, country, age, grade and family information.",
          image: {
            src: nancy,
            alt: "Nancy smiling beside a speech bubble that says: My name is Nancy!",
            caption: "A confident introduction begins with your name",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "Hello, my name's …", answer: "Write your own name." },
            { label: "2", prompt: "I'm from …", answer: "Write your country." },
            { label: "3", prompt: "I'm … years old.", answer: "Write your age in words." },
            { label: "4", prompt: "I'm in grade …", answer: "Write grade four." },
            { label: "5", prompt: "My father is a / an …", answer: "Write your father's job." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write about yourself",
          intro:
            "Write a short introduction of at least six sentences. Use am, is and are, and include your name, country, age, grade and one sentence about your family. Read your paragraph aloud and check capital letters and full stops.",
          modelTitle: "Writing frame",
          model: [
            "Hello, my name's … I'm from …, and I'm … years old.",
            "I'm in grade … My father is a / an …, and my mother is a / an ….",
            "I've got … We are …",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Hello, my name's Hala. I'm from Syria, and I'm ten years old. I'm in grade four at Al-Noor School. My father is an engineer, and my mother is a doctor. I've got one brother and one sister. My brother is twelve years old, and my sister is seven. We are a happy family. My school is big and clean. I like my school because my teachers are kind and my friends are friendly. I am happy to be a student in grade four, and I enjoy learning English every day.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Hi! My name is Omar. I am from Lebanon, but I live in Damascus with my family. I am ten years old, and I am in grade four. My father is a teacher, and my mother is a nurse. I have two little brothers. They are twins, and they are five years old. We are all in the same city, but we do not go to the same school. My favourite subject is English. I like to read stories and play football with my friends after school. I am proud of my family and my school.",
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
          kind: "wordBankExercise",
          title: "Vocabulary · Fill in the spaces",
          intro:
            "Use the words in the box. Each word is used once. The next activity shows two pupils shaking hands.",
          bank: ["name", "old", "meet", "today", "Rosa", "My", "fine"],
          items: [
            { label: "1", prompt: "Hi! I'm …", answer: "Rosa" },
            { label: "2", prompt: "Hello Rosa, nice to … you.", answer: "meet" },
            { label: "3", prompt: "How are you …?", answer: "today" },
            { label: "4", prompt: "I'm …, thank you. And you?", answer: "fine" },
            { label: "5", prompt: "What's your …?", answer: "name" },
            { label: "6", prompt: "… name's Allan.", answer: "My" },
            { label: "7", prompt: "How … are you? I'm 10.", answer: "old" },
          ],
          note: "The word My starts the sentence, so it is written with a capital letter.",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match the questions and answers",
          intro:
            "Match each question in column A with the correct answer in column B. Every answer is used once.",
          rightPool: [
            "a. Hi! I'm Robin.",
            "b. I'm doing well, and you?",
            "c. Nice to meet you, too.",
            "d. I'm fine, thank you.",
            "e. My name's Susan.",
            "f. I'm ten years old.",
          ],
          pairs: [
            { left: "1. How are you?", answer: "d. I'm fine, thank you." },
            { left: "2. Hi! I'm Paul.", answer: "a. Hi! I'm Robin." },
            { left: "3. How are you doing?", answer: "b. I'm doing well, and you?" },
            { left: "4. What's your name?", answer: "e. My name's Susan." },
            { left: "5. How old are you?", answer: "f. I'm ten years old." },
            { left: "6. Nice to meet you.", answer: "c. Nice to meet you, too." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Order the introduction",
          intro:
            "Look at the picture. Put the three sentences in the correct order to make a polite introduction between Kris and Steve.",
          image: {
            src: handshake,
            alt: "Two pupils meeting and shaking hands in a friendly introduction.",
            caption: "Introduce one friend to another",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Hi, Steve. Nice to meet you.", answer: "3" },
            { label: "2", prompt: "Kris, this is Steve.", answer: "1" },
            { label: "3", prompt: "Nice to meet you, too.", answer: "2" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Numbers from one to twenty",
          intro:
            "Look at the number chart. Cover the words and say each number aloud. Then cover the digits and write the words from memory.",
          image: {
            src: numbers,
            alt: "A blue chart matching numbers 1 to 20 with their English words; one, four, eight, ten, sixteen and seventeen are already completed.",
            caption: "Number words 1–20",
          },
          variant: "fill",
          items: [
            { label: "2", prompt: "2", answer: "two" },
            { label: "3", prompt: "3", answer: "three" },
            { label: "5", prompt: "5", answer: "five" },
            { label: "6", prompt: "6", answer: "six" },
            { label: "7", prompt: "7", answer: "seven" },
            { label: "9", prompt: "9", answer: "nine" },
            { label: "11", prompt: "11", answer: "eleven" },
            { label: "12", prompt: "12", answer: "twelve" },
            { label: "13", prompt: "13", answer: "thirteen" },
            { label: "14", prompt: "14", answer: "fourteen" },
            { label: "15", prompt: "15", answer: "fifteen" },
            { label: "18", prompt: "18", answer: "eighteen" },
            { label: "19", prompt: "19", answer: "nineteen" },
            { label: "20", prompt: "20", answer: "twenty" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening · Numbers and countries",
          intro:
            "Your teacher reads five short sentences. Write the number under each country. Script: “Jordan is eleven. Libya is fifteen. Syria is nineteen. Sudan is twenty. Palestine is fourteen.”",
          paragraphs: [
            "Jordan is eleven.",
            "Libya is fifteen.",
            "Syria is nineteen.",
            "Sudan is twenty.",
            "Palestine is fourteen.",
          ],
          tasks: [
            { label: "Jordan", prompt: "Write the number.", answer: "11 — eleven" },
            { label: "Libya", prompt: "Write the number.", answer: "15 — fifteen" },
            { label: "Syria", prompt: "Write the number.", answer: "19 — nineteen" },
            { label: "Sudan", prompt: "Write the number.", answer: "20 — twenty" },
            { label: "Palestine", prompt: "Write the number.", answer: "14 — fourteen" },
          ],
          taskVariant: "fill",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Order the words",
          intro: "Make four sentences. Put the question mark at the end of questions 3 and 4.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Syria / are / We / from", answer: "We are from Syria." },
            { label: "2", prompt: "ten / Robin / old / is / years", answer: "Robin is ten years old." },
            { label: "3", prompt: "you / are / How / doing", answer: "How are you doing?" },
            { label: "4", prompt: "Where / from / you / are", answer: "Where are you from?" },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Grammar · Complete the paragraph",
          intro:
            "Fill the spaces with am, is or are. Read the whole paragraph aloud to check that it sounds natural.",
          bank: ["am", "is", "are"],
          items: [
            { label: "1", prompt: "Hi, I … Edward, and this is my wife Suzy.", answer: "am" },
            { label: "2", prompt: "My son's name … Jad.", answer: "is" },
            { label: "3", prompt: "We … from Lebanon, and we … in London on holiday.", answer: "are · are" },
            { label: "4", prompt: "We are staying with friends from Tunisia, and they … very kind.", answer: "are" },
            { label: "5", prompt: "London … beautiful, but the weather … cold.", answer: "is · is" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · am, is and are in context",
          intro:
            "Look at the family in London. Complete the sentences with the correct form of be, then make two more sentences of your own.",
          image: {
            src: londonFamily,
            alt: "A family standing in London beside a suitcase, with Big Ben and a red bus in the background.",
            caption: "A family on holiday in London",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "I … Hala.", answer: "am" },
            { label: "2", prompt: "You … Tala.", answer: "are" },
            { label: "3", prompt: "He … Tom.", answer: "is" },
            { label: "4", prompt: "It … my bag.", answer: "is" },
            { label: "5", prompt: "We … friends.", answer: "are" },
            { label: "6", prompt: "They … my family.", answer: "are" },
            { label: "7", prompt: "She … my best friend.", answer: "is" },
            { label: "8", prompt: "You and I … in London. (two people)", answer: "are" },
          ],
        },
      ],
    },

    /* ───────────────────── VOCABULARY AND GRAMMAR ─────────────────────── */
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "hello", ar: "مرحباً" },
        { en: "good morning", ar: "صباح الخير" },
        { en: "nice to meet you", ar: "سعيد بلقائك" },
        { en: "how are you?", ar: "كيف حالك؟" },
        { en: "I'm fine", ar: "أنا بخير" },
        { en: "thank you", ar: "شكراً لك" },
        { en: "and you?", ar: "وأنت؟" },
        { en: "name", ar: "اسم" },
        { en: "my name is", ar: "اسمي" },
        { en: "what's your name?", ar: "ما اسمك؟" },
        { en: "friend", ar: "صديق" },
        { en: "new student", ar: "طالب جديد" },
        { en: "this is my friend", ar: "هذا صديقي" },
        { en: "where are you from?", ar: "من أين أنت؟" },
        { en: "I'm from", ar: "أنا من" },
        { en: "country", ar: "بلد" },
        { en: "Syria", ar: "سوريا" },
        { en: "Lebanon", ar: "لبنان" },
        { en: "Jordan", ar: "الأردن" },
        { en: "Libya", ar: "ليبيا" },
        { en: "Tunisia", ar: "تونس" },
        { en: "Sudan", ar: "السودان" },
        { en: "Palestine", ar: "فلسطين" },
        { en: "ten years old", ar: "بعمر عشر سنوات" },
        { en: "grade four", ar: "الصف الرابع" },
        { en: "doctor", ar: "طبيب" },
        { en: "teacher", ar: "معلّم" },
        { en: "twins", ar: "توأمان" },
        { en: "the same school", ar: "المدرسة نفسها" },
        { en: "student", ar: "طالب" },
        { en: "pupil", ar: "تلميذ" },
        { en: "family", ar: "عائلة" },
        { en: "father", ar: "أب" },
        { en: "mother", ar: "أم" },
        { en: "brother", ar: "أخ" },
        { en: "sister", ar: "أخت" },
        { en: "one", ar: "واحد" },
        { en: "two", ar: "اثنان" },
        { en: "three", ar: "ثلاثة" },
        { en: "four", ar: "أربعة" },
        { en: "five", ar: "خمسة" },
        { en: "six", ar: "ستة" },
        { en: "seven", ar: "سبعة" },
        { en: "eight", ar: "ثمانية" },
        { en: "nine", ar: "تسعة" },
        { en: "eleven", ar: "أحد عشر" },
        { en: "twelve", ar: "اثنا عشر" },
        { en: "thirteen", ar: "ثلاثة عشر" },
        { en: "fourteen", ar: "أربعة عشر" },
        { en: "fifteen", ar: "خمسة عشر" },
        { en: "sixteen", ar: "ستة عشر" },
        { en: "seventeen", ar: "سبعة عشر" },
        { en: "eighteen", ar: "ثمانية عشر" },
        { en: "nineteen", ar: "تسعة عشر" },
        { en: "twenty", ar: "عشرون" },
      ],
      grammar: [
        {
          title: "The verb be: am, is and are",
          explanation:
            "We use the present simple of be to identify people, give ages, say where someone is from, describe a thing and name a job. The form depends on the subject. I takes am. He, she, it and a singular name take is. You, we and they take are. In everyday speech and informal writing, we often use contractions: I'm, you're, he's, she's, it's, we're and they're. A contraction has the same meaning as the full form, but the apostrophe marks the missing letter or letters. After be, we usually put a noun, an adjective, an age, a place or a prepositional phrase. We do not add another verb in the same way we do in Arabic: “He is a doctor”, not “He is works a doctor”. When the subject is two people joined by and, use are.",
          examples: [
            { en: "I am a student. = I'm a student.", ar: "أنا طالب." },
            { en: "Ahmed is ten years old. = Ahmed's ten.", ar: "أحمد عمره عشر سنوات." },
            { en: "They are from Lebanon. = They're from Lebanon.", ar: "هم من لبنان." },
            { en: "Lana and Zein are in the same class.", ar: "لانا وزين في الصف نفسه." },
            { en: "She is a teacher. = She's a teacher.", ar: "هي معلّمة." },
          ],
        },
        {
          title: "Negative sentences and questions with be",
          explanation:
            "To make a negative sentence, put not after am, is or are. We often contract the negative: am not becomes amn't in very formal English but is usually written I'm not; is not becomes isn't; are not becomes aren't. To make a yes/no question, move the verb before the subject: Am I …? Is he …? Are they …? A wh-question begins with a question word such as where, who, how or what, followed by the verb: Where are you from? What is your name? Short answers keep the verb from the question: Yes, I am; No, she isn't; Yes, they are. Do not shorten a positive short answer: say “Yes, I am”, not “Yes, I'm” in a formal short answer. In a full negative answer we may say “No, I'm not”, but in a short answer the full form “No, I am not” is also correct.",
          examples: [
            { en: "I'm not from Syria. I'm from Lebanon.", ar: "لست من سوريا. أنا من لبنان." },
            { en: "He isn't a doctor. He's a teacher.", ar: "هو ليس طبيباً. هو معلّم." },
            { en: "Are you ten years old? — Yes, I am. / No, I'm not.", ar: "هل عمرك عشر سنوات؟ — نعم. / لا." },
            { en: "Where is Ahmed from? — He's from Lebanon.", ar: "من أين أحمد؟ — هو من لبنان." },
            { en: "What's your name? — My name's Hala.", ar: "ما اسمك؟ — اسمي هالة." },
          ],
        },
        {
          title: "Greetings and introductions",
          explanation:
            "A greeting is the first thing we say when we meet someone. Good morning is used in the morning, good afternoon in the afternoon and good evening in the evening. Hello and hi are suitable at most times. When we meet a person for the first time, we say Nice to meet you; the other person usually replies Nice to meet you, too. To ask someone's name, say What's your name? The answer can be My name's … or, more casually, I'm …. To ask about someone's health or mood, say How are you? A common answer is I'm fine, thank you. And you? We use How are you doing? when we want a slightly more conversational response, such as I'm doing well. Remember that a question mark is required in writing, and each new speaker's line begins with a capital letter.",
          examples: [
            { en: "Good morning! How are you?", ar: "صباح الخير! كيف حالك؟" },
            { en: "I'm fine, thank you. And you?", ar: "أنا بخير، شكراً. وأنت؟" },
            { en: "Hello! My name's Paul. What's your name?", ar: "مرحباً! اسمي بول. ما اسمك؟" },
            { en: "Nice to meet you, Robin. — Nice to meet you, too.", ar: "سعيد بلقائك، روبن. — وأنا أيضاً." },
            { en: "Where are you from? — I'm from Syria.", ar: "من أين أنت؟ — أنا من سوريا." },
          ],
        },
        {
          title: "Talking about age, grade and jobs",
          explanation:
            "In English, age is expressed with be: I am ten years old. We may also say I'm ten in informal conversation, but I am ten years is incomplete. Grade is expressed with in: I'm in grade four. Jobs are expressed with a or an before the job: He's a doctor; she's an engineer. Use a before a consonant sound and an before a vowel sound. The article depends on pronunciation, not only spelling: an hour but a university. Names of countries normally begin with a capital letter, and we say I'm from + country. When we write an introduction, we usually move from general information to more personal information: name, country, age, grade, school and family. This order makes the paragraph easy to follow.",
          examples: [
            { en: "I'm ten years old.", ar: "عمري عشر سنوات." },
            { en: "She's in grade four.", ar: "هي في الصف الرابع." },
            { en: "My father is a doctor.", ar: "أبي طبيب." },
            { en: "My mother is an engineer.", ar: "أمي مهندسة." },
            { en: "We're from Syria.", ar: "نحن من سوريا." },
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
          title: "Lesson Test · Unit 1 · Nice to Meet You",
          intro:
            "Ten questions from the Pupil's Book, Workbook and expanded grammar. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "What do you say when you meet someone for the first time?",
              options: ["Nice to meet you.", "Good night.", "I'm ten.", "Where is the school?"],
              answer: "Nice to meet you.",
              explanation: "Nice to meet you is the standard first-meeting expression.",
            },
            {
              prompt: "Complete: “My name … Hala.”",
              options: ["am", "is", "are", "be"],
              answer: "is",
              explanation: "My name is singular, so we use is.",
            },
            {
              prompt: "Choose the correct sentence.",
              options: ["They is twins.", "They are twins.", "They am twins.", "They be twins."],
              answer: "They are twins.",
              explanation: "They takes are.",
            },
            {
              prompt: "Where is Ahmed from?",
              options: ["Syria", "Lebanon", "London", "Tunisia"],
              answer: "Lebanon",
              explanation: "The reading says Ahmed is from Lebanon but lives in Syria.",
            },
            {
              prompt: "What is Ahmed's mother's job?",
              options: ["Doctor", "Teacher", "Nurse", "Engineer"],
              answer: "Teacher",
              explanation: "The text says: My mother is a teacher.",
            },
            {
              prompt: "Which number is fifteen?",
              options: ["5", "14", "15", "50"],
              answer: "15",
              explanation: "Fifteen is written 15.",
            },
            {
              prompt: "Complete: “Where … you from?”",
              options: ["am", "is", "are", "be"],
              answer: "are",
              explanation: "You takes are, and the question order is Where + are + you.",
            },
            {
              prompt: "Which sentence is negative?",
              options: ["She is a teacher.", "Is she a teacher?", "She isn't a teacher.", "She's a teacher."],
              answer: "She isn't a teacher.",
              explanation: "Isn't is the contracted negative of is not.",
            },
            {
              prompt: "Choose the correct short answer: “Are you ten years old?” — “Yes, …”",
              options: ["I is.", "I am.", "I're.", "I be."],
              answer: "I am.",
              explanation: "The positive short answer uses the full form am after I.",
            },
            {
              prompt: "Which word begins with a capital letter because it is a country?",
              options: ["teacher", "morning", "Jordan", "friend"],
              answer: "Jordan",
              explanation: "Names of countries are capitalized in English.",
            },
          ],
        },
      ],
    },
  ],
};
