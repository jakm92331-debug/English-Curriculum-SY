import type { Lesson } from "./curriculum";

/* =========================================================================
   GRADE 5 · LESSON 2 — UNIT 2 · FAMILY
   Pupil's Book pp. 6–8 · Workbook pp. 8–10
   -------------------------------------------------------------------------
   Built in the platform's own design, the same way as Grade 8 Lesson 1:
   opening board, speaking scenes, platform transcript for the listening,
   the book's charts as reference boards, sorting boards, the reading text
   with its tasks, and a writing task with two model answers. No page scan
   of the book is reproduced.
   ========================================================================= */

export const GRADE_5_LESSON_2: Lesson = {
  id: "g5-l2",
  number: 2,
  title: "Unit 2 · Family",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Family",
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
              text: "Home is where you are loved the most and act the worst.",
              author: "Marjorie Pay Hinckley",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer about brothers, sisters and family size.",
            "Vocabulary: family words — father, aunt, cousin, nephew, grandchildren …",
            "Reading: John's family, a text from Canada.",
            "Grammar: the possessive 's and irregular plurals.",
            "Pronunciation: the vowel sounds in father, aunt, niece and piece.",
            "Listening: Nina talks about the people in her family photo.",
            "Writing: write about your own family and your pets.",
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening · Nina's family",
          intro:
            "The book's recording is not part of this site, so the platform prints the text that is read out in class. Read it (or listen to your teacher), then do the two listening tasks.",
          paragraphs: [
            "Hello! This is my family. My name is Nina. This is my mother, Sue — she is forty-five, and she works in a hospital. My grandparents are John and Lucy; they live in Aleppo, and they come to see us every Friday.",
            "I have two brothers. Clark is twenty and he is a student, and Ben is twelve — he is still at school. So Ben is Clark's brother, and they are both my mother's sons.",
            "And this smiling man is my husband, Marc. We have a small family of our own, and we are very happy.",
          ],
          keyWords: ["mother", "grandparents", "brother", "husband", "son"],
          tasks: [
            {
              label: "Listening 1",
              prompt:
                "Which of these words do you hear? father · sister · grandmother · mother · brother · grandfather · husband · uncle · aunt · wife · niece · daughter · cousin · son",
              answer:
                "You hear: mother, grandparents, brother, husband, son. The other words are not used for Nina's family.",
            },
            {
              label: "a",
              prompt: "Sue is Nina's ………………",
              answer: "mother",
            },
            { label: "b", prompt: "Ben is Clark's ………………", answer: "brother" },
            {
              label: "c",
              prompt: "John and Lucy are Nina's ………………",
              answer: "grandparents",
            },
            { label: "d", prompt: "Marc is Nina's ………………", answer: "husband" },
            { label: "e", prompt: "Clark is Sue's ………………", answer: "son" },
          ],
          taskVariant: "fill",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask and answer about your family",
          intro:
            "Practise with a partner. Use the phrases: I come from a small family / a big family. I've got one brother. I've got two sisters. I am an only child.",
          variant: "open",
          items: [
            {
              prompt: "Tell me about your family.",
              answerLabel: "Suggested answer",
              answer: "I come from a small family. I've got one brother and one sister.",
            },
            {
              prompt: "How many brothers and sisters have you got?",
              answerLabel: "Suggested answer",
              answer: "I've got two sisters and no brothers.",
            },
            {
              prompt: "Have you got any cousins?",
              answerLabel: "Suggested answer",
              answer: "Yes, I've got four cousins — two boys and two girls.",
            },
            {
              prompt: "Who do you live with?",
              answerLabel: "Suggested answer",
              answer:
                "I live with my parents, my grandmother and my little brother.",
            },
            {
              prompt: "Are you an only child?",
              answerLabel: "Suggested answer",
              answer: "No, I'm not. I've got one older sister.",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Speaking · Interview three pupils",
          intro:
            "Ask three classmates the questions you have practised, then fill in the table. The first row is an example.",
          head: ["Name", "Family size", "Brother / Brothers", "Sister / Sisters"],
          rows: [
            { label: "Rana (example)", cells: ["5", "one", "two"], tone: "ochre" },
            { label: "Pupil 1", cells: ["", "", ""] },
            { label: "Pupil 2", cells: ["", "", ""] },
            { label: "Pupil 3", cells: ["", "", ""] },
          ],
          note:
            "Q: Hi. What's your name? — A: My name's ………………. Then ask: How many brothers and sisters have you got?",
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · /ɑː/ and /iː/",
          intro:
            "Say the words carefully. In father and aunt the vowel is long /ɑː/. In niece and piece the vowel is long /iː/.",
          groups: [
            {
              label: "/ɑː/",
              hint: "a long, open a — the same sound in car and far.",
              words: ["father", "aunt"],
            },
            {
              label: "/iː/",
              hint: "a long, smiling i — the same sound in see and tea.",
              words: ["niece", "piece"],
            },
          ],
          items: [
            {
              label: "Sort",
              prompt: "Put these words in the right group: mother · brother · niece · father · piece · aunt · sister · child",
              answer: [
                "/ɑː/: father, aunt.",
                "/iː/: niece, piece.",
                "Neither: mother, brother, sister use /ʌ/ or /ə/; child uses /aɪ/.",
              ],
            },
          ],
        },
        {
          kind: "sortBoard",
          title: "Reading · Before you read: family relationships",
          intro:
            "Before you read, sort the family words into the right column. Male words describe men and boys; female words describe women and girls.",
          columns: [
            { label: "Male", hint: "father · son · uncle · nephew", tone: "teal" },
            { label: "Female", hint: "sister · wife · cousin · grandmother", tone: "vermilion" },
          ],
          items: [
            {
              label: "Male",
              prompt: "… and equally, aunt · daughter · granddaughter · mother",
              answer: "Neither — these are female words.",
            },
            {
              label: "Both",
              prompt: "cousin · grandchild · parent · child",
              answer:
                "These words can describe a male or a female person, so they belong to neither column.",
            },
          ],
          note:
            "Cousin and child are neutral: my cousin Amir is male, my cousin Lina is female. The book puts cousin in the female column, but in real English it can be both.",
        },
        {
          kind: "sortBoard",
          title: "Reading · Sort the family words (male, female, plural)",
          intro:
            "Complete the table with the right family member. Each word belongs in exactly one column.",
          columns: [
            { label: "Male", hint: "men and boys", tone: "teal" },
            { label: "Female", hint: "women and girls", tone: "vermilion" },
            { label: "Plural", hint: "more than one", tone: "ochre" },
          ],
          bank: [
            "aunt", "brother", "children", "cousins", "daughter", "father",
            "grandchildren", "granddaughter", "grandfather", "grandmother",
            "grandparents", "grandson", "husband", "mother", "nephew", "niece",
            "parents", "sister", "son", "uncle", "wife",
          ],
          items: [
            {
              label: "Male",
              prompt: "Write the male words from the box.",
              answer:
                "brother · father · grandfather · grandson · husband · nephew · son · uncle",
            },
            {
              label: "Female",
              prompt: "Write the female words from the box.",
              answer:
                "aunt · daughter · granddaughter · grandmother · mother · niece · sister · wife",
            },
            {
              label: "Plural",
              prompt: "Write the plural words from the box.",
              answer: "children · cousins · grandchildren · grandparents · parents",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · John's family",
          intro:
            "Read the text carefully, then label the family tree and answer the true-or-false questions.",
          paragraphs: [
            "Hello! My name is John. I am ten years old and I am from Canada. I am going to introduce my lovely family to you. It is quite big and we are very happy. My mother's name is Liza and my father's name is Peter. My mother has got black hair and she is very kind. My father is tall and he is a very funny person. My parents have got two children: my baby sister Laura and me. Laura is only one year old. My father has got a sister. Her name is Olivia. She is my aunt. My mother has got a brother. His name is Richard. He is my uncle. My grandparents are Kevin and Carla. We've got two pets: a cat called Lucy and a dog called Puppy. He is my favourite!",
          ],
          keyWords: ["introduce", "kind", "funny", "aunt", "uncle", "grandparents", "pets"],
          tasks: [
            {
              label: "a",
              prompt:
                "Write the family members' names: mother · father · sister · aunt · uncle · grandparents",
              answer: [
                "Mother: Liza. Father: Peter. Sister: Laura.",
                "Aunt: Olivia (father's sister). Uncle: Richard (mother's brother).",
                "Grandparents: Kevin and Carla. Pets: Lucy the cat and Puppy the dog.",
              ],
            },
            { label: "1", prompt: "Carla is Kevin's wife.", answer: "True — they are John's grandparents." },
            {
              label: "2",
              prompt: "Laura is Olivia's sister.",
              answer: "False — Laura is Olivia's niece; Olivia is Laura's aunt.",
            },
            { label: "3", prompt: "Liza and Peter are John's parents.", answer: "True." },
            { label: "4", prompt: "Richard is Laura's uncle.", answer: "True — he is their mother's brother." },
            {
              label: "5",
              prompt: "John's cat is called Puppy.",
              answer: "False — the cat is Lucy and the dog is Puppy.",
            },
            {
              prompt: "How many people are there in John's family? Name them.",
              answer:
                "Seven: John, his sister Laura, his parents Liza and Peter, his aunt Olivia, his uncle Richard — and his grandparents Kevin and Carla are also part of the family.",
            },
          ],
          taskVariant: "qa",
        },
        {
          kind: "referenceBoard",
          title: "Let's learn · The possessive 's and irregular plurals",
          intro:
            "We add 's to a singular name or noun to show that something belongs to it. For a plural noun that ends in s, we add only an apostrophe.",
          columns: [
            {
              heading: "Singular + 's",
              formula: "Lara + 's → Lara's",
              examples: [
                { en: "He is Lara's uncle.", ar: "هو عمّ لارا." },
                { en: "She is Charles's mother.", ar: "هي والدة تشارلز." },
              ],
            },
            {
              heading: "Plural + '",
              formula: "the children + 's → the children's",
              examples: [
                { en: "Those are the children's toys.", ar: "تلك ألعاب الأطفال." },
                { en: "These are the students' books.", ar: "هذه كتب الطلاب." },
              ],
            },
            {
              heading: "Irregular plurals",
              formula: "man → men · woman → women",
              lines: [
                "child → children",
                "person → people",
                "wife → wives",
                "family → families",
                "grandchild → grandchildren",
              ],
            },
          ],
          note:
            "The children's toys — not “the childrens'”. An irregular plural does not end in s, so it takes 's like a singular noun.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the sentences using the possessive ('s)",
          intro: "Put the words in brackets into the possessive form.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "I forgot my books in (my aunt / house).",
              answer: "my aunt's house",
            },
            {
              label: "2",
              prompt: "(Women / bags) are made of leather.",
              answer: "Women's bags",
            },
            { label: "3", prompt: "(Hani / shoes) are black.", answer: "Hani's shoes" },
            {
              label: "4",
              prompt: "(Giraffes / necks) are very long.",
              answer: "Giraffes' necks",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Complete the text about you",
          intro:
            "Write a short text about yourself and your family. Use the frame, then add two sentences of your own about your pet or your cousins.",
          modelTitle: "Writing frame",
          model: [
            "My name is ………………. I'm ……………… years old. My mother's name is ……………… She is a / an ……………….",
            "My father's name is ……………… He is a / an ………………. My grandmother's name is ………………. My grandfather's name is ……………….",
            "My sister's name is ……………… She is a / an ………………. My brother's name is ………………",
            "I have a pet. It is a ………………. My pet's name is ……………….",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My name is Sami and I am eleven years old. My mother's name is Huda and she is a teacher in a primary school near our house. My father's name is Nabil and he is an engineer. My grandmother's name is Fatima and my grandfather's name is Ahmad; they live in the same street as us, so I see them every day. My sister's name is Rana and she is a nurse. My brother's name is Omar and he is still at university. I have a pet. It is a small grey cat, and my pet's name is Simba. He sleeps on my bed every night, and in the morning he waits for me at the door when I come home from school. I love my family very much.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "My name is Lina, and I am ten years old. I come from a big family: there are seven people in our house. My mother's name is Amal and she works in a hospital; she is a doctor. My father's name is Khaled and he is a bus driver. My grandmother's name is Salma and she cooks the best food in the world. My grandfather's name is Yousef; he tells us stories about his village in the evening. I have two sisters, Dima and Nour, and one little brother called Zaid. We have got two pets: a parrot and a rabbit. The parrot's name is Kuku and the rabbit's name is Snow. I am very happy with my family, and I think a big family is never boring.",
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
          title: "Reading · My mother",
          intro: "Read the text, then do the two tasks below it.",
          paragraphs: [
            "My mother is 38 years old. She is kind and beautiful. She has got short brown hair. She works as a teacher in a school. She cooks very well. She does all the housework. She often helps me do my homework. She sometimes plays with me. She loves my brother and me very much. I love my mother, she is the best.",
          ],
          keyWords: ["kind", "beautiful", "housework", "often", "sometimes"],
          tasks: [
            { label: "1", prompt: "My mother (is / are) 38 years old.", answer: "is" },
            { label: "2", prompt: "She (have / has) got short hair.", answer: "has" },
            { label: "3", prompt: "She (work / works) as a teacher.", answer: "works" },
            { label: "4", prompt: "She can (cook / cooks) very well.", answer: "cook" },
            { label: "5", prompt: "She loves my brother and (me / my).", answer: "me" },
          ],
          taskVariant: "fill",
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Cross the odd word out",
          intro: "In each line, one word does not belong with the others. Say which one and why.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "women / men / children / girl",
              answer: "girl — the other three are plural forms.",
            },
            {
              label: "2",
              prompt: "niece / nephew / friend / cousin",
              answer: "friend — the other three are family words.",
            },
            {
              label: "3",
              prompt: "mother / son / daughter / granddaughter",
              answer: "mother — the other three can be a woman's children / grandchildren.",
            },
            {
              label: "4",
              prompt: "brother / grandfather / sister / uncle",
              answer: "sister — the other three are male.",
            },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Vocabulary · The family chart",
          intro:
            "Look at the family chart in the workbook, then complete the words. Anais and Henry are married; Robin and Elsa are their children.",
          head: ["Person", "Relationship"],
          rows: [
            { label: "Anais", cells: ["mother — she is Henry's wife"], tone: "ochre" },
            { label: "Henry", cells: ["husband — he is Anais's ………………"] },
            { label: "Robin", cells: ["brother — he is Elsa's ………………"] },
            { label: "Elsa", cells: ["daughter — she is Anais's ………………"] },
            { label: "Robin and Elsa", cells: ["children — they are Anais and Henry's ………………"] },
          ],
          note:
            "Henry is Anais's husband. Robin is Elsa's brother. Elsa is Anais's daughter. Robin and Elsa are children of Anais and Henry.",
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Guess who?",
          intro: "Read each sentence and write the missing family word.",
          variant: "fill",
          items: [
            {
              label: "1",
              prompt: "My mother has a baby girl. She is her ……………….",
              answer: "daughter",
            },
            { label: "2", prompt: "My son calls me ……………….", answer: "mother" },
            { label: "3", prompt: "My mother is my father's ……………….", answer: "wife" },
            { label: "4", prompt: "My father is my mother's ……………….", answer: "husband" },
            {
              label: "5",
              prompt: "My father has got one sister. She is my ……………….",
              answer: "aunt",
            },
            {
              label: "6",
              prompt: "My mother has got a brother. He's my ……………….",
              answer: "uncle",
            },
            {
              label: "7",
              prompt: "My grandfather is married to my ……………….",
              answer: "grandmother",
            },
            {
              label: "8",
              prompt: "My grandparents call me their ……………….",
              answer: "grandson / granddaughter",
            },
            {
              label: "9",
              prompt:
                "My sister has two children, a boy and a girl. Her son is my ……………… Her daughter is my ………………",
              answer: "nephew · niece",
            },
            {
              label: "10",
              prompt: "My uncle and aunt's children are my ……………….",
              answer: "cousins",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Which family word?",
          intro:
            "Match each description with the family word it describes. This practises the five groups of the workbook listening task.",
          rightPool: [
            "a. uncle and aunt",
            "b. grandparents",
            "c. cousins",
            "d. nephew and niece",
            "e. grandchildren",
          ],
          pairs: [
            {
              left: "1. your mother's father and mother",
              answer: "b. grandparents",
            },
            {
              left: "2. your father's brother and his wife",
              answer: "a. uncle and aunt",
            },
            {
              left: "3. the children of your aunt and uncle",
              answer: "c. cousins",
            },
            {
              left: "4. your sister's son and daughter",
              answer: "d. nephew and niece",
            },
            {
              left: "5. the children of your son and daughter",
              answer: "e. grandchildren",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write the plural",
          intro: "Write the plural of each word. Watch the spelling.",
          variant: "fill",
          items: [
            { label: "a", prompt: "man → ………………", answer: "men" },
            { label: "b", prompt: "woman → ………………", answer: "women" },
            { label: "c", prompt: "child → ………………", answer: "children" },
            { label: "d", prompt: "wife → ………………", answer: "wives" },
            { label: "e", prompt: "person → ………………", answer: "people" },
            { label: "f", prompt: "family → ………………", answer: "families" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Look and say: Molly's and Fred's things",
          intro:
            "In the workbook, Molly's things are a doll, crayons, a bicycle, a dress and books. Fred's things are a football, a skateboard, a helmet, a laptop and a bag. Write ten short sentences with 's.",
          variant: "fill",
          items: [
            { label: "1", prompt: "Molly's ……………….", answer: "doll is on the chair." },
            { label: "2", prompt: "Molly's ……………….", answer: "crayons are in the box." },
            { label: "3", prompt: "Molly's ……………….", answer: "bicycle is new." },
            { label: "4", prompt: "Molly's ……………….", answer: "dress is blue." },
            { label: "5", prompt: "Molly's ……………….", answer: "books are on the shelf." },
            { label: "6", prompt: "Fred's ……………….", answer: "football is under the bed." },
            { label: "7", prompt: "Fred's ……………….", answer: "skateboard is next to the door." },
            { label: "8", prompt: "Fred's ……………….", answer: "helmet is on his head." },
            { label: "9", prompt: "Fred's ……………….", answer: "laptop is on the table." },
            { label: "10", prompt: "Fred's ……………….", answer: "bag is full of books." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Write ('s) or ( ')",
          intro:
            "One person or thing takes 's; several people take only an apostrophe after the s. Tom and Jerry is the name of one cartoon, so it takes 's. The pupils is plural, so it takes only '.",
          variant: "fill",
          items: [
            { label: "a", prompt: "My friend …… pet is a golden fish.", answer: "'s" },
            { label: "b", prompt: "Tom and Jerry …… jokes are funny.", answer: "'s" },
            { label: "c", prompt: "The pupils …… uniform is blue.", answer: "'" },
            { label: "d", prompt: "Charles …… glasses are expensive.", answer: "'s" },
            { label: "e", prompt: "Ted …… trainers are lost.", answer: "'s" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Write about your family",
          intro:
            "Write a paragraph about your family members and your pets. Say who they are, what they do and why you love them.",
          bank: ["my mother", "my father", "my brother", "my sister", "my grandparents", "my pet", "he / she is", "we have got"],
          modelTitle: "Planning checklist",
          model: [
            "Who is in your family? (names and relationships)",
            "What does each person do? (job or school)",
            "Have you got a pet? What is its name?",
            "One thing you like doing together.",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "My family is not very big. There are five people in our flat: my father, my mother, my grandmother, my sister and me. My father's name is Majed and he is a mechanic. He is very funny, and he always makes us laugh at dinner. My mother's name is Rima and she is a nurse. She works at night sometimes, so on Fridays she sleeps in the afternoon and we try to be quiet. My grandmother's name is Zahra; she lives with us and she makes the best kibbeh in the neighbourhood. My sister Nour is eight, and she is the noisiest person in the house. We have got a cat called Mishmish. He is orange and very lazy, and he sleeps on my books when I am trying to study. I love my family because we help each other every day.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "I come from a big family, and our house is never quiet. My parents are both teachers, so they are at school when I am at school and we come home together. I have got three brothers and one sister. My eldest brother is called Fadi and he is at university in Damascus; he comes home at the weekend and brings us sweets. My twin brothers are six years old, and they break everything they touch. My sister Hala is my best friend, and we share a room and all our secrets. My grandparents live in the same building, so we eat lunch at their house every Friday. Our pet is a small dog called Biscuit, and he belongs to my sister. He waits for her at the door every afternoon. I think a big family is noisy, but it is also warm and safe.",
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
        { en: "parents", ar: "الوالدان" },
        { en: "father", ar: "أب" },
        { en: "mother", ar: "أم" },
        { en: "brother", ar: "أخ" },
        { en: "sister", ar: "أخت" },
        { en: "son", ar: "ابن" },
        { en: "daughter", ar: "ابنة" },
        { en: "children", ar: "أطفال / أولاد" },
        { en: "grandfather", ar: "جدّ" },
        { en: "grandmother", ar: "جدّة" },
        { en: "grandparents", ar: "الجدّ والجدّة" },
        { en: "grandson", ar: "حفيد" },
        { en: "granddaughter", ar: "حفيدة" },
        { en: "grandchildren", ar: "أحفاد" },
        { en: "uncle", ar: "عمّ / خال" },
        { en: "aunt", ar: "عمّة / خالة" },
        { en: "cousin", ar: "ابن أو ابنة العمّ أو الخال" },
        { en: "nephew", ar: "ابن الأخ أو الأخت" },
        { en: "niece", ar: "ابنة الأخ أو الأخت" },
        { en: "husband", ar: "زوج" },
        { en: "wife", ar: "زوجة" },
        { en: "only child", ar: "طفل وحيد" },
        { en: "family tree", ar: "شجرة العائلة" },
        { en: "family size", ar: "حجم العائلة / عدد أفرادها" },
        { en: "to introduce", ar: "يُعرّف بـ / يقدّم" },
        { en: "kind", ar: "طيّب / لطيف" },
        { en: "funny", ar: "مضحك / طريف" },
        { en: "housework", ar: "أعمال المنزل" },
        { en: "to have got", ar: "يملك / لديه" },
        { en: "pet", ar: "حيوان أليف" },
        { en: "possessive", ar: "الملكية" },
        { en: "plural", ar: "صيغة الجمع" },
        { en: "piece", ar: "قطعة" },
      ],
      grammar: [
        {
          title: "Have got / has got · possession",
          explanation:
            "Use have got with I, we, you and they, and has got with he, she and it. To make a question, put Have or Has before the subject. The short answers are Yes, I have / No, I haven't and Yes, she has / No, she hasn't.\n\nIn negatives we say haven't got / hasn't got: He hasn't got any brothers.",
          examples: [
            { en: "I have got one brother and two sisters.", ar: "لديّ أخ واحد وأختان." },
            { en: "She has got short brown hair.", ar: "لديها شعر بني قصير." },
            { en: "Have you got a brother? Yes, I have.", ar: "هل لديك أخ؟ نعم." },
            { en: "He hasn't got a pet.", ar: "ليس لديه حيوان أليف." },
          ],
        },
        {
          title: "The possessive 's",
          explanation:
            "Add 's to a singular name or noun to show possession: Nina's family, my aunt's house, Charles's mother.\n\nIf the noun is a regular plural ending in s, add only the apostrophe after the s: the students' books, the giraffes' necks.\n\nIf the plural is irregular and does not end in s, add 's as usual: the children's toys, the women's bags.",
          examples: [
            { en: "This is Nina's family.", ar: "هذه عائلة نينا." },
            { en: "These are the students' books.", ar: "هذه كتب الطلاب." },
            { en: "Those are the children's toys.", ar: "تلك ألعاب الأطفال." },
            { en: "My friend's pet is a golden fish.", ar: "حيوان صديقي الأليف سمكة ذهبية." },
          ],
        },
        {
          title: "Irregular plurals",
          explanation:
            "Some family words do not add s in the plural; their spelling changes inside the word. These forms have to be learned by heart.\n\nman → men · woman → women · child → children · person → people · wife → wives · family → families · grandchild → grandchildren",
          examples: [
            { en: "one child · two children", ar: "طفل واحد · طفلان" },
            { en: "one man · three men", ar: "رجل واحد · ثلاثة رجال" },
            { en: "one wife · two wives", ar: "زوجة واحدة · زوجتان" },
            { en: "one family · many families", ar: "عائلة واحدة · عائلات كثيرة" },
          ],
        },
        {
          title: "Talking about your family",
          explanation:
            "We use possessive adjectives before family words: my mother, your sister, his brother, her cousin, our grandparents, their son. We never say “the my mother”.\n\nTo ask about the size of a family we say: How many brothers and sisters have you got? — I've got two sisters. / I am an only child.",
          examples: [
            { en: "My mother's name is Liza.", ar: "اسم أمي ليزا." },
            { en: "How many brothers and sisters have you got?", ar: "كم أخاً وأختاً لديك؟" },
            { en: "I am an only child.", ar: "أنا طفل وحيد." },
            { en: "Their son is ten years old.", ar: "ابنهم عمره عشر سنوات." },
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
          title: "Lesson Test · Unit 2 · Family",
          intro:
            "Ten questions from this lesson — vocabulary, reading and grammar. Choose one answer for each question, then check your score.",
          questions: [
            {
              prompt: "Your mother's mother is your ………………",
              options: ["aunt", "grandmother", "niece", "cousin"],
              answer: "grandmother",
              explanation: "Your parent's mother is your grandmother.",
            },
            {
              prompt: "Your father's brother is your ………………",
              options: ["uncle", "cousin", "nephew", "son"],
              answer: "uncle",
              explanation: "Your parent's brother is your uncle; his wife is your aunt.",
            },
            {
              prompt: "Your aunt's or uncle's child is your ………………",
              options: ["grandparent", "cousin", "wife", "niece"],
              answer: "cousin",
              explanation: "Cousins are the children of your aunts and uncles.",
            },
            {
              prompt: "Choose the correct sentence.",
              options: [
                "She have got a brother.",
                "She has got a brother.",
                "She got has a brother.",
                "She has get a brother.",
              ],
              answer: "She has got a brother.",
              explanation: "She takes has got.",
            },
            {
              prompt: "Choose the correct question.",
              options: [
                "Have he got a pet?",
                "Has he got a pet?",
                "Has he gets a pet?",
                "Does he has got a pet?",
              ],
              answer: "Has he got a pet?",
              explanation: "With he we put Has before the subject.",
            },
            {
              prompt: "Choose the correct possessive form for one aunt.",
              options: ["aunts house", "aunt's house", "aunts' house", "aunt house's"],
              answer: "aunt's house",
              explanation: "One person takes 's.",
            },
            {
              prompt: "Which possessive form is correct for books belonging to several students?",
              options: [
                "the student's books",
                "the students' books",
                "the students's books",
                "the students books'",
              ],
              answer: "the students' books",
              explanation: "A regular plural ending in s takes only the apostrophe.",
            },
            {
              prompt: "What is the plural of child?",
              options: ["childs", "children", "childes", "childrens"],
              answer: "children",
              explanation: "Child → children is an irregular plural.",
            },
            {
              prompt: "What is the plural of wife?",
              options: ["wifes", "wives", "wifees", "wifies"],
              answer: "wives",
              explanation: "The f changes to v and we add -es: wife → wives.",
            },
            {
              prompt: "In John's family, who is Olivia?",
              options: [
                "John's mother",
                "John's aunt",
                "John's sister",
                "John's grandmother",
              ],
              answer: "John's aunt",
              explanation: "Olivia is John's father's sister, so she is his aunt.",
            },
          ],
        },
      ],
    },
  ],
};
