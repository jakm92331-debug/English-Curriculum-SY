import type { Lesson } from "./curriculum";
import pupilPage1 from "../assets/grade5/g5-l2-pupil-page-6.png";
import pupilPage2 from "../assets/grade5/g5-l2-pupil-page-7.png";
import pupilPage3 from "../assets/grade5/g5-l2-pupil-page-8.png";
import workbookPage1 from "../assets/grade5/g5-l2-workbook-page-8.png";
import workbookPage2 from "../assets/grade5/g5-l2-workbook-page-9.png";
import workbookPage3 from "../assets/grade5/g5-l2-workbook-page-10.png";

export const GRADE_5_LESSON_2: Lesson = {
  id: "g5-l2",
  number: 2,
  title: "Unit 2 · Family",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        { kind: "heading", text: "Unit 2 · Family" },
        {
          kind: "paragraph",
          text: "Pupil's Book · pages 6–8. Talk about family members, read about John's family, practise possessive 's and learn family vocabulary, have got / has got, and irregular plurals.",
        },
        {
          kind: "image",
          src: pupilPage1,
          alt: "Pupil's Book page 6, Unit 2 Family. Listen and identify family relationships, match people by their family relationships, ask and answer about family size, and practise the vowel sounds in father, aunt, niece and piece.",
          caption: "Pupil's Book · page 6",
        },
        {
          kind: "image",
          src: pupilPage2,
          alt: "Pupil's Book page 7. Interview classmates about family size, complete a family-relationship chart, read about John's family, label family members, and answer true-or-false questions.",
          caption: "Pupil's Book · page 7",
        },
        {
          kind: "image",
          src: pupilPage3,
          alt: "Pupil's Book page 8. Practise possessive apostrophe s, sort family words into masculine, feminine and plural forms, complete a personal text about family, and describe relatives.",
          caption: "Pupil's Book · page 8",
        },
      ],
    },
    {
      key: "workbook",
      title: "Workbook",
      blocks: [
        { kind: "heading", text: "Unit 2 · Family · Workbook" },
        {
          kind: "paragraph",
          text: "Workbook · pages 8–10. Practise family vocabulary, possessive forms, have got / has got and irregular plurals. The complete workbook pages are shown below.",
        },
        {
          kind: "image",
          src: workbookPage1,
          alt: "Workbook page 8, Unit 2 Family. Read and answer questions about a mother, complete family relationships and solve family-word tasks.",
          caption: "Workbook · page 8",
        },
        {
          kind: "image",
          src: workbookPage2,
          alt: "Workbook page 9. Guess family relationships, complete a family tree, and write the plural forms of man, woman, child, wife, person and family.",
          caption: "Workbook · page 9",
        },
        {
          kind: "image",
          src: workbookPage3,
          alt: "Workbook page 10. Listen and number family words, describe Molly's and Fred's possessions, choose possessive apostrophes, and write about your family.",
          caption: "Workbook · page 10",
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      grammar: [
        {
          title: "Family relationships",
          explanation: "Use family words to describe how people are related. A parent's mother or father is a grandparent. Your parent's brother is your uncle; your parent's sister is your aunt. Their children are your cousins.",
          examples: [
            { en: "My mother's name is Liza. My father's name is Peter.", ar: "اسم أمي ليزا. اسم أبي بيتر." },
            { en: "My father's sister is my aunt.", ar: "أخت أبي هي عمتي." },
            { en: "My grandparents are Kevin and Carla.", ar: "جدّي وجدّتي هما كيفن وكارلا." },
          ],
        },
        {
          title: "Have got / has got",
          explanation: "Use have got with I, we, you and they. Use has got with he, she and it. Make a question by putting Have or Has before the subject. The short answers are Yes, I have / No, I haven't and Yes, she has / No, she hasn't.",
          examples: [
            { en: "I have got one brother and two sisters.", ar: "لدي أخ واحد وأختان." },
            { en: "She has got short brown hair.", ar: "لديها شعر بني قصير." },
            { en: "Have you got a brother? Has he got a pet?", ar: "هل لديك أخ؟ هل لديه حيوان أليف؟" },
          ],
        },
        {
          title: "Possessive 's and plural possession",
          explanation: "Add apostrophe s ('s) to a singular name or noun to show possession: Nina's family, my aunt's house. For a plural noun ending in s, add an apostrophe after the s: the students' books. Irregular plural nouns that do not end in s take 's: the children's toys.",
          examples: [
            { en: "This is Nina's family.", ar: "هذه عائلة نينا." },
            { en: "The women's bags are made of leather.", ar: "حقائب النساء مصنوعة من الجلد." },
            { en: "Those are the children's toys.", ar: "تلك ألعاب الأطفال." },
          ],
        },
        {
          title: "Irregular plurals",
          explanation: "Some common family and people words change their spelling in the plural: man → men, woman → women, child → children, person → people, wife → wives. Family becomes families.",
          examples: [
            { en: "one child · two children", ar: "طفل واحد · طفلان" },
            { en: "one person · two people", ar: "شخص واحد · شخصان" },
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
          title: "Check your learning · Family",
          intro: "Choose the best answer for each question.",
          questions: [
            { prompt: "Your mother's mother is your …", options: ["aunt", "grandmother", "niece"], answer: "grandmother" },
            { prompt: "Your father's brother is your …", options: ["uncle", "cousin", "nephew"], answer: "uncle" },
            { prompt: "Your aunt's or uncle's child is your …", options: ["grandparent", "cousin", "wife"], answer: "cousin" },
            { prompt: "Choose the correct sentence.", options: ["She have got a brother.", "She has got a brother.", "She got has a brother."], answer: "She has got a brother." },
            { prompt: "Choose the correct question.", options: ["Have he got a pet?", "Has he got a pet?", "Has he gets a pet?"], answer: "Has he got a pet?" },
            { prompt: "How do you write the possessive form for one aunt?", options: ["aunts house", "aunt's house", "aunts' house"], answer: "aunt's house" },
            { prompt: "Which possessive form is correct for books belonging to several students?", options: ["the student's books", "the students' books", "the students's books"], answer: "the students' books" },
            { prompt: "What is the plural of child?", options: ["childs", "children", "childes"], answer: "children" },
            { prompt: "What is the plural of wife?", options: ["wifes", "wives", "wifees"], answer: "wives" },
            { prompt: "In John's family, what is the name of his mother's brother?", options: ["Peter", "Richard", "Kevin"], answer: "Richard" },
          ],
        },
      ],
    },
  ],
};
