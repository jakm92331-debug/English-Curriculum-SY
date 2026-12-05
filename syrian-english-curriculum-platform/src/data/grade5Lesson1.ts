import type { Lesson } from "./curriculum";
import pupilPage1 from "../assets/grade5/g5-l1-pupil-page-3.png";
import pupilPage2 from "../assets/grade5/g5-l1-pupil-page-4.png";
import pupilPage3 from "../assets/grade5/g5-l1-pupil-page-5.png";
import workbookPage1 from "../assets/grade5/g5-l1-workbook-page-5.png";
import workbookPage2 from "../assets/grade5/g5-l1-workbook-page-6.png";
import workbookPage3 from "../assets/grade5/g5-l1-workbook-page-7.png";

export const GRADE_5_LESSON_1: Lesson = {
  id: "g5-l1",
  number: 1,
  title: "Unit 1 · At School",
  sections: [
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        { kind: "heading", text: "Unit 1 · At School" },
        {
          kind: "paragraph",
          text: "Pupil's Book · pages 3–5. Explore places at school and school rules, learn about school stages in Syria and Britain, and practise have to / has to and the silent h in what, when, why, hour, honest and honour.",
        },
        {
          kind: "image",
          src: pupilPage1,
          alt: "Pupil's Book page 3, Unit 1 At School. Activities identify school places, number school rules, practise a question and answer about the science lab, and pronounce words with silent h.",
          caption: "Pupil's Book · page 3",
        },
        {
          kind: "image",
          src: pupilPage2,
          alt: "Pupil's Book page 4. Activities practise school vocabulary and school stages, compare the ages for nursery, basic or primary, and secondary school in Syria and Britain, and complete true-or-false questions.",
          caption: "Pupil's Book · page 4",
        },
        {
          kind: "image",
          src: pupilPage3,
          alt: "Pupil's Book page 5. A have to and has to reference chart is followed by grammar choices, sentence ordering, and a task to write classroom rules.",
          caption: "Pupil's Book · page 5",
        },
      ],
    },
    {
      key: "workbook",
      title: "Workbook",
      blocks: [
        { kind: "heading", text: "Unit 1 · At School · Workbook" },
        {
          kind: "paragraph",
          text: "Workbook · pages 5–7. Review school places, classroom rules, school stages and have to / has to. The complete workbook pages are shown below.",
        },
        {
          kind: "image",
          src: workbookPage1,
          alt: "Workbook page 5, Unit 1 At School. Fill in sentences using the names of school places and match school rules with pictures.",
          caption: "Workbook · page 5",
        },
        {
          kind: "image",
          src: workbookPage2,
          alt: "Workbook page 6. Listen and match people with school places, match school situations with rules, and order nursery, basic and secondary school stages.",
          caption: "Workbook · page 6",
        },
        {
          kind: "image",
          src: workbookPage3,
          alt: "Workbook page 7. Correct grammar mistakes in a text about Ameer’s school, answer true-or-false questions, and write school rules.",
          caption: "Workbook · page 7",
        },
      ],
    },
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      grammar: [
        {
          title: "Have to / has to · obligation",
          explanation: "Use have to with I, we, you and they, and has to with he, she and it. The form stays have to after does in questions and after doesn't in negatives.",
          examples: [
            { en: "I have to listen to the teacher.", ar: "يجب أن أستمع إلى المعلم." },
            { en: "She has to wear a school uniform.", ar: "يجب عليها أن ترتدي الزي المدرسي." },
            { en: "Do we have to wear a uniform? Yes, we do. / No, we don't.", ar: "هل يجب أن نرتدي زياً موحداً؟ نعم. / لا." },
            { en: "He doesn't have to bring a sandwich.", ar: "ليس عليه أن يحضر شطيرة." },
          ],
        },
        {
          title: "School stages and ages",
          explanation: "The chart on the Pupil's Book page compares the school stages in Syria and Britain. In the Syrian system shown, nursery starts at age three, basic school at six and secondary school at fifteen. In Britain, primary school starts at five and secondary school at eleven.",
          examples: [
            { en: "Lili is four years old. She is in nursery school.", ar: "ليلي عمرها أربع سنوات. هي في المدرسة التحضيرية." },
            { en: "Adam is seven years old. He is in basic school.", ar: "آدم عمره سبع سنوات. هو في التعليم الأساسي." },
          ],
        },
        {
          title: "Silent h",
          explanation: "The letter h is silent at the beginning of hour, honest and honour. In what, when and why, the h is pronounced.",
          examples: [
            { en: "hour · honest · honour", ar: "ساعة · صادق · شرف" },
            { en: "what · when · why", ar: "ماذا · متى · لماذا" },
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
          title: "Check your learning · At School",
          intro: "Choose the best answer for each question.",
          questions: [
            { prompt: "Where do students do chemical experiments?", options: ["In the science lab", "In the library", "In the bathroom"], answer: "In the science lab" },
            { prompt: "Where can students borrow books?", options: ["In the playground", "In the library", "In the computer lab"], answer: "In the library" },
            { prompt: "Which subject pronouns take have to?", options: ["He, she and it", "I, we, you and they", "She and it only"], answer: "I, we, you and they" },
            { prompt: "Which subject takes has to?", options: ["They", "We", "He"], answer: "He" },
            { prompt: "Choose the correct sentence.", options: ["She have to arrive on time.", "She has to arrive on time.", "She has arrive on time."], answer: "She has to arrive on time." },
            { prompt: "Which form follows doesn't?", options: ["has to", "have to", "having to"], answer: "have to" },
            { prompt: "What is the correct question?", options: ["Does she have to wear a uniform?", "Does she has to wear a uniform?", "Do she have to wear a uniform?"], answer: "Does she have to wear a uniform?" },
            { prompt: "At what age does basic school begin in Syria, according to the chart?", options: ["Three", "Six", "Fifteen"], answer: "Six" },
            { prompt: "When do children in Britain begin secondary school, according to the text?", options: ["At five", "At eleven", "At fifteen"], answer: "At eleven" },
            { prompt: "Which word has a silent h?", options: ["when", "hour", "why"], answer: "hour" },
          ],
        },
      ],
    },
  ],
};
