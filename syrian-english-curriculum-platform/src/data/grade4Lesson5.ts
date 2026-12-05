import type { Lesson } from "./curriculum";
import subjects from "../assets/g4/g4-l5-p1-subjects.jpg";
import classroom from "../assets/g4/g4-l5-p1-classroom.jpg";
import students from "../assets/g4/g4-l5-p2-students.jpg";
import revisionBoy from "../assets/g4/g4-l5-pupil-revision-boy.jpg";
import revisionChoices from "../assets/g4/g4-l5-pupil-revision-choices.jpg";
import workbookPictures from "../assets/g4/g4-l5-workbook-subject-pictures.jpg";
import workbookSpeakers from "../assets/g4/g4-l5-workbook-speakers.jpg";
import subjectIcons from "../assets/g4/g4-l5-p3-subject-icons.jpg";
import boardScenes from "../assets/g4/g4-l5-workbook-board-scenes.jpg";
import speakingScenes from "../assets/g4/g4-l5-workbook-speaking-scenes.jpg";
import luna from "../assets/g4/g4-l5-workbook-luna.jpg";
import revisionPictures from "../assets/g4/g4-l5-workbook-revision-pictures.jpg";

/* =========================================================================
   GRADE 4 · LESSON 5 — UNIT 5 · SCHOOL SUBJECTS
   Pupil's Book pp. 15–19 · Workbook pp. 17–21
   The final two pages in each book are the supplied Revision 1 pages. The
   lessons rebuild their tasks as interactive blocks; only individual task
   illustrations are used, never full page scans.
   ========================================================================= */

export const GRADE_4_LESSON_5: Lesson = {
  id: "g4-l5",
  number: 5,
  title: "Unit 5 · School Subjects",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "School Subjects",
          subtitle: "Pupil's Book · Unit 5 opening",
          quotes: [
            {
              text: "Education is the passport to the future.",
              author: "Malcolm X",
            },
            {
              text: "The beautiful thing about learning is that nobody can take it away from you.",
              author: "B. B. King",
            },
            {
              text: "Curiosity makes every subject a new adventure.",
              author: "Platform motto",
            },
          ],
          sideNotes: [
            "Speaking: ask about favourite subjects and give an opinion.",
            "Listening: identify school-subject pictures and listen for opinions.",
            "Reading: Ali and Luna explain what they study and enjoy.",
            "Vocabulary: school subjects, opinions and classroom words.",
            "Grammar: be + adjective, like / love, good at, and days in a timetable.",
            "Writing: describe your favourite school subject.",
            "Revision: practise family, home, appearance, routines, time and subjects.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Number the school subjects",
          intro:
            "Look at the nine picture groups. Listen to the new platform script (your teacher can read it aloud) and write the picture number beside each subject. Script: “We read stories and learn new words in English. We sing and play instruments in music. We draw and paint in art. We learn about countries and maps in geography. We add numbers in maths. We study plants and do experiments in science. We play games and exercise in sports. We learn about people and events in history. We read and write Arabic words in Arabic.”",
          image: {
            src: subjects,
            alt: "Nine picture groups representing school subjects: sports equipment, maths tools, musical instruments, a globe and map, English books, a castle for history, Arabic books and letters, science equipment, and art materials.",
            caption: "School subjects · read the pictures from left to right, then down",
          },
          variant: "fill",
          items: [
            { label: "a", prompt: "Stories and new words", answer: "Picture 5 · English" },
            { label: "b", prompt: "Singing and instruments", answer: "Picture 3 · music" },
            { label: "c", prompt: "Drawing and painting", answer: "Picture 9 · art" },
            { label: "d", prompt: "Countries and maps", answer: "Picture 4 · geography" },
            { label: "e", prompt: "Adding numbers", answer: "Picture 2 · maths" },
            { label: "f", prompt: "Plants and experiments", answer: "Picture 8 · science" },
            { label: "g", prompt: "Games and exercise", answer: "Picture 1 · sports" },
            { label: "h", prompt: "People and events in the past", answer: "Picture 6 · history" },
            { label: "i", prompt: "Reading and writing Arabic words", answer: "Picture 7 · Arabic" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Listen again and repeat",
          intro:
            "Repeat the sentence frames. Script: “My favourite subject is English. I like geography. I love history. I am good at art. Science is useful.” Replace the subject with your own choice.",
          variant: "open",
          items: [
            { label: "1", prompt: "My favourite subject is … .", answer: "Example: My favourite subject is English." },
            { label: "2", prompt: "I like … .", answer: "Example: I like geography." },
            { label: "3", prompt: "I love … .", answer: "Example: I love history." },
            { label: "4", prompt: "I am good at … .", answer: "Example: I am good at art." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Ask about favourite subjects",
          intro:
            "Use the classroom picture and the model dialogue. Ask your partner the question, then change the subject and give your own answer.",
          image: {
            src: classroom,
            alt: "A classroom scene with pupils at desks and speech bubbles about favourite subjects: English, history, maths and art.",
            caption: "A class sharing their favourite subjects",
          },
          variant: "open",
          items: [
            { prompt: "What is your favourite subject?", answerLabel: "Book model", answer: "My favourite subject is English." },
            { prompt: "Which subject do you love?", answerLabel: "Book model", answer: "I love history." },
            { prompt: "What subject are you good at?", answerLabel: "Book model", answer: "I am good at art." },
            { prompt: "Which subject do you like?", answerLabel: "Book model", answer: "I like maths." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Give an opinion",
          intro:
            "Read the pupils' opinions in the picture. Practise saying one positive and one negative opinion, then make your own sentences.",
          image: {
            src: students,
            alt: "Four pupils talking around a table; their speech bubbles say that history is great, English is easy, maths isn't difficult, art is interesting and Arabic isn't boring.",
            caption: "Use an adjective to say what you think about a subject",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "Say one positive opinion about a subject.", answer: "History is great. / English is easy. / Art is interesting." },
            { label: "2", prompt: "Say one negative opinion using isn't.", answer: "Maths isn't difficult. / Arabic isn't boring." },
            { label: "3", prompt: "Choose a subject and give your own opinion.", answer: "Personal answer: Science is interesting." },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match the opinion words",
          intro:
            "Match each adjective to its meaning. Each definition is used once.",
          rightPool: [
            "not easy to do",
            "helping you do what you want",
            "very good",
            "not interesting in any way",
          ],
          pairs: [
            { left: "boring", answer: "not interesting in any way" },
            { left: "useful", answer: "helping you do what you want" },
            { left: "great", answer: "very good" },
            { left: "difficult", answer: "not easy to do" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Ali's school subjects",
          intro:
            "Read Ali's paragraph and mark the sentences true or false. Find the clue in the text for each answer.",
          paragraphs: [
            "Hello, I'm Ali. I'm going to tell you about my school subjects. I like English and Arabic very much; they are very easy. But my favourite subject is geography; it is quite useful. Science is very interesting for me. I also love history; it's great and important. Maths isn't difficult and I like it. Music class and sports are fun, but I am not good at art.",
          ],
          keyWords: ["favourite", "useful", "interesting", "important", "difficult", "good at"],
          tasks: [
            { label: "1", prompt: "English isn't difficult for Ali.", answer: "True ✓" },
            { label: "2", prompt: "Ali is not good at art.", answer: "True ✓" },
            { label: "3", prompt: "Ali's favourite subject is science.", answer: "False ✗ — his favourite subject is geography." },
            { label: "4", prompt: "Music class is boring for Ali.", answer: "False ✗ — music and sports are fun." },
            { label: "5", prompt: "Ali doesn't like maths.", answer: "False ✗ — he says maths isn't difficult and he likes it." },
          ],
          taskVariant: "tf",
        },
        {
          kind: "matchingExercise",
          title: "Reading · Match a subject and an opinion",
          intro:
            "Use Ali's paragraph to match the opinion with the subject or subjects. Each answer is used once.",
          rightPool: ["music and sports", "English and Arabic", "science", "geography"],
          pairs: [
            { left: "Fun", answer: "music and sports" },
            { left: "Easy", answer: "English and Arabic" },
            { left: "Interesting", answer: "science" },
            { left: "Useful", answer: "geography" },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: talking about subjects",
          intro:
            "These sentence frames help you ask what someone studies, say what you enjoy and give an opinion.",
          columns: [
            {
              heading: "Ask and name a favourite",
              formula: "What's your favourite subject?",
              lines: ["Answer with My favourite subject is + a subject."],
              examples: [
                { en: "My favourite subject is art.", ar: "مادتي المفضلة هي الفن." },
                { en: "My favourite subject is geography.", ar: "مادتي المفضلة هي الجغرافيا." },
              ],
            },
            {
              heading: "Say what you like",
              formula: "I like / love + a subject",
              lines: ["Love is stronger than like."],
              examples: [
                { en: "I love Arabic.", ar: "أحب اللغة العربية كثيراً." },
                { en: "I like history.", ar: "أحب التاريخ." },
              ],
            },
            {
              heading: "Give an opinion or a skill",
              formula: "Subject + is + adjective · I am good at + noun",
              lines: ["Use is to describe a subject. Use good at to say a skill."],
              examples: [
                { en: "Geography is interesting. Science is useful.", ar: "الجغرافيا ممتعة. العلوم مفيدة." },
                { en: "I am good at maths.", ar: "أنا جيد في الرياضيات." },
              ],
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the sentence frames",
          intro: "Use is, love or at to finish each sentence.",
          variant: "fill",
          items: [
            { label: "1", prompt: "My favourite subject … geography.", answer: "is" },
            { label: "2", prompt: "I … Arabic.", answer: "love" },
            { label: "3", prompt: "Science … useful.", answer: "is" },
            { label: "4", prompt: "I am good … maths.", answer: "at" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Put the words in order",
          intro:
            "Reorder the words. Use the sentence frames from the board above.",
          variant: "fill",
          items: [
            { label: "1", prompt: "is / geography / favourite / subject / My", answer: "My favourite subject is geography." },
            { label: "2", prompt: "good / am / English / at / I", answer: "I am good at English." },
            { label: "3", prompt: "is / useful / science", answer: "Science is useful." },
          ],
        },
        {
          kind: "image",
          src: subjectIcons,
          alt: "A colourful collage of sports equipment, a calculator, school books, a globe, science tools and art supplies.",
          caption: "Subjects, learning tools and activities",
        },
        {
          kind: "writingTask",
          title: "Writing · Write about your subjects",
          intro:
            "Write a short paragraph about the subjects you study. Include your favourite subject, one like / love sentence, two opinions and a subject you are good at or find difficult.",
          bank: ["I like …", "My favourite subject is …", "… is interesting.", "… isn't difficult.", "I love …", "I am good at …"],
          modelTitle: "Writing frame",
          model: [
            "I like … . My favourite subject is … .",
            "… is interesting / useful / easy. … isn't difficult.",
            "I love … . I am good at … .",
          ],
          models: [
            {
              title: "Model Answer 1 · Geography",
              content: [
                "My favourite subject is geography. I like looking at maps and learning about countries, rivers and mountains. We have geography on Monday and Thursday. The lessons are interesting because we talk about places around the world. Geography is useful, too, because it helps me understand where people live. I also like English, and I am good at reading short stories. Maths is sometimes difficult for me, but I practise every week. I love art because I can draw pictures of the places I learn about. My teacher is kind and explains new words clearly. I enjoy going to school and learning something new in every lesson.",
              ],
            },
            {
              title: "Model Answer 2 · Science",
              content: [
                "My favourite subject is science. We have science on Tuesday and Friday, and our class often goes to the lab. I like learning about animals, plants and the human body. Science is interesting because we can ask questions and look for answers. Sometimes we do a safe experiment with water, light or magnets. I want to learn more about space, too. I also love music because I like singing with my friends. English is easy for me, and I am good at spelling new words. History is important, but it is not my favourite subject. I think school is fun when we learn together and help one another.",
              ],
            },
          ],
        },
        {
          kind: "image",
          src: revisionBoy,
          alt: "A young pupil standing in a red shirt and blue trousers, used as the character in a revision reading.",
          caption: "Meet Bill",
        },
        {
          kind: "readingPassage",
          title: "Reading · Revision 1 · Bill's profile",
          intro:
            "Read Bill's profile and choose the correct answer in each sentence.",
          paragraphs: [
            "Hello! I am Bill. I am eleven years old. I live in Italy with my family in a big house. I have two brothers, John and Carlos. They are tall and thin. I usually get up early to go to school. I like maths, but I love geography.",
          ],
          keyWords: ["eleven years old", "usually", "get up", "geography"],
          tasks: [
            { label: "1", prompt: "His name is …", options: ["Bill", "John", "Carlos"], answer: "Bill" },
            { label: "2", prompt: "He lives in …", options: ["Syria", "Italy", "Lebanon"], answer: "Italy" },
            { label: "3", prompt: "He lives in a big …", options: ["house", "flat", "school"], answer: "house" },
            { label: "4", prompt: "He has …", options: ["a sister", "one brother", "two brothers"], answer: "two brothers" },
          ],
          taskVariant: "qa",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Correct the revision mistakes",
          intro:
            "Each sentence has one grammar mistake. Rewrite the complete sentence correctly.",
          variant: "fill",
          items: [
            { label: "1", prompt: "There is two beds and a wardrobe in my bedroom.", answer: "There are two beds and a wardrobe in my bedroom." },
            { label: "2", prompt: "I like history but my friend like English.", answer: "I like history, but my friend likes English." },
            { label: "3", prompt: "Lily always wake up at 7 o'clock in the morning.", answer: "Lily always wakes up at 7 o'clock in the morning." },
            { label: "4", prompt: "Dana are 12 years old.", answer: "Dana is 12 years old." },
            { label: "5", prompt: "Sally is brown eyes.", answer: "Sally has got brown eyes." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Unscramble the revision words",
          intro:
            "Unscramble the letters and complete each sentence. The apostrophe in o'clock belongs in the answer.",
          variant: "fill",
          items: [
            { label: "1", prompt: "s · i · t · H · o · y · r — … is interesting.", answer: "History" },
            { label: "2", prompt: "c · A · a · b · r · i — I am good at … .", answer: "Arabic" },
            { label: "3", prompt: "e · e · m · t — Nice to … you, Luna.", answer: "meet" },
            { label: "4", prompt: "e · e · y · s — She's got blue … .", answer: "eyes" },
            { label: "5", prompt: "c · o · o · c · ' · k · l — I have breakfast at 7 … .", answer: "o'clock" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Choose the matching picture",
          intro:
            "For each sentence, study the two pictures in the matching row from left to right. Choose Picture A or Picture B.",
          image: {
            src: revisionChoices,
            alt: "Ten small revision illustrations arranged in five rows of two: an older man and a boy, two houses, breakfast and waking-up scenes, two boys and a girl, and maths and English symbols.",
            caption: "Picture A is the left drawing in a row; Picture B is the right drawing",
          },
          variant: "mcq",
          items: [
            { label: "a", prompt: "I am ten years old.", options: ["Picture A", "Picture B"], answer: "Picture B" },
            { label: "b", prompt: "There are two floors in my house.", options: ["Picture A", "Picture B"], answer: "Picture A" },
            { label: "c", prompt: "I have breakfast early in the morning.", options: ["Picture A", "Picture B"], answer: "Picture A" },
            { label: "d", prompt: "I've got two brothers.", options: ["Picture A", "Picture B"], answer: "Picture A" },
            { label: "e", prompt: "I am good at maths.", options: ["Picture A", "Picture B"], answer: "Picture A" },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Reading · Match the revision questions and answers",
          intro:
            "Match each question to one answer. Use each answer once.",
          rightPool: [
            "I am Lily.",
            "I like history.",
            "He's got brown hair with blue eyes.",
            "It's half past six.",
            "No, there aren't. There are two beds.",
          ],
          pairs: [
            { left: "1. What does he look like?", answer: "He's got brown hair with blue eyes." },
            { left: "2. Are there sofas in your bedroom?", answer: "No, there aren't. There are two beds." },
            { left: "3. What's your name?", answer: "I am Lily." },
            { left: "4. What's your favourite subject?", answer: "I like history." },
            { left: "5. What time is it?", answer: "It's half past six." },
          ],
        },
      ],
    },

    /* ───────────────────────────── WORKBOOK ───────────────────────────── */
    {
      key: "workbook",
      title: "Workbook",
      blocks: [
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Write the school subjects",
          intro:
            "Unscramble the letters to write the subject. The first one is completed as a model.",
          variant: "fill",
          items: [
            { label: "1", prompt: "r · A · b · c · a · i", answer: "Arabic (model)" },
            { label: "2", prompt: "c · i · s · e · n · c · e", answer: "science" },
            { label: "3", prompt: "o · e · g · r · h · g · y · p · a", answer: "geography" },
            { label: "4", prompt: "t · a · r", answer: "art" },
            { label: "5", prompt: "h · s · t · i · y · o · r", answer: "history" },
            { label: "6", prompt: "u · i · c · s · m", answer: "music" },
            { label: "7", prompt: "n · g · E · i · h · s · l", answer: "English" },
            { label: "8", prompt: "p · o · s · t · r · s", answer: "sports" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Vocabulary · Look and write the subject",
          intro:
            "Look at the eight subject drawings and write the subject shown in each box. The pictures are in reading order.",
          image: {
            src: workbookPictures,
            alt: "Eight black-and-white drawings representing geography, science, Arabic, sports, English, history, music and art, arranged in two rows of four.",
            caption: "Eight school-subject illustrations",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "Picture 1: globe, compass and map", answer: "geography" },
            { label: "2", prompt: "Picture 2: microscope and lab equipment", answer: "science" },
            { label: "3", prompt: "Picture 3: Arabic letters and books", answer: "Arabic" },
            { label: "4", prompt: "Picture 4: ball and sports equipment", answer: "sports" },
            { label: "5", prompt: "Picture 5: English words and letters", answer: "English" },
            { label: "6", prompt: "Picture 6: a historical building", answer: "history" },
            { label: "7", prompt: "Picture 7: musical notes and instruments", answer: "music" },
            { label: "8", prompt: "Picture 8: a paintbrush and easel", answer: "art" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Complete the dialogue",
          intro:
            "Lucy likes history. Complete the conversation with Sarah and Peter, then practise it with a partner.",
          image: {
            src: workbookSpeakers,
            alt: "Three pupils holding books and talking about school subjects.",
            caption: "Lucy, Sarah and Peter talk about their favourite subjects",
          },
          variant: "fill",
          items: [
            { label: "Sarah", prompt: "My favourite subject … … .", answer: "My favourite subject is science. (Suggested answer.)" },
            { label: "Sarah", prompt: "What's … favourite subject, Peter?", answer: "What's your favourite subject, Peter?" },
            { label: "Peter", prompt: "… … geography.", answer: "I like geography. (Suggested answer.)" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Tick the opinions you hear",
          intro:
            "Listen to the new platform script and tick the sentence in each pair. Script: “One: I like geography. Two: Art is fun. Three: Arabic is easy. Four: Science is interesting.”",
          variant: "tf",
          items: [
            { label: "1a", prompt: "I like geography.", answer: "True ✓" },
            { label: "1b", prompt: "History is great.", answer: "False ✗" },
            { label: "2a", prompt: "Art is fun.", answer: "True ✓" },
            { label: "2b", prompt: "I am good at Arabic.", answer: "False ✗" },
            { label: "3a", prompt: "Maths isn't difficult.", answer: "False ✗" },
            { label: "3b", prompt: "Arabic is easy.", answer: "True ✓" },
            { label: "4a", prompt: "My favourite subject is sports.", answer: "False ✗" },
            { label: "4b", prompt: "Science is interesting.", answer: "True ✓" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the classroom sentences",
          intro:
            "Use the classroom pictures as clues. Complete each sentence with a subject, an adjective or the missing verb.",
          image: {
            src: boardScenes,
            alt: "Six classroom-board scenes: an English alphabet board, a world map, art materials, maths diagrams, music notes and a science atom diagram.",
            caption: "English · geography · art · maths · music · science",
          },
          variant: "fill",
          items: [
            { label: "1", prompt: "I like … . (Use the alphabet board.)", answer: "English" },
            { label: "2", prompt: "Geography is … .", answer: "interesting" },
            { label: "3", prompt: "Art is … .", answer: "interesting" },
            { label: "4", prompt: "I am … at maths.", answer: "good" },
            { label: "5", prompt: "… is interesting. (Use the music notes.)", answer: "Music" },
            { label: "6", prompt: "Science … useful.", answer: "is" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Talk about your favourite subjects",
          intro:
            "Look at the four study scenes. Name a subject in each scene, then answer the questions about yourself.",
          image: {
            src: speakingScenes,
            alt: "Four pupils doing school activities: looking at a globe, painting at an easel, studying at a desk, and using science equipment in a laboratory.",
            caption: "Geography · art · study · science",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "Which subject is shown in Picture 1?", answer: "Geography." },
            { label: "2", prompt: "Which subject is shown in Picture 2?", answer: "Art." },
            { label: "3", prompt: "Which subject is shown in Picture 4?", answer: "Science." },
            { label: "4", prompt: "What is your favourite subject? Why?", answer: "Personal answer: My favourite subject is science because it is interesting." },
          ],
        },
        {
          kind: "image",
          src: luna,
          alt: "Luna, a pupil wearing safety glasses, works at a laboratory table with test tubes and science equipment.",
          caption: "Luna enjoys science experiments",
        },
        {
          kind: "readingPassage",
          title: "Reading · Luna's favourite subject",
          intro:
            "Read about Luna and use the laboratory illustration to picture the science lesson. Then choose the correct answer.",
          paragraphs: [
            "Hello, I'm Luna. My favourite subject is science. In my school we have science on Monday and Thursday. I like the science class very much. It is interesting and useful. I feel happy most when we go to the lab, because we do experiments. I am good at science and I want to be a scientist when I grow up.",
          ],
          keyWords: ["lab", "experiment", "useful", "scientist", "grow up"],
          tasks: [
            { label: "1", prompt: "Luna likes … very much.", options: ["art", "science", "maths"], answer: "science" },
            { label: "2", prompt: "Science class is on … .", options: ["Sunday", "Tuesday", "Monday and Thursday"], answer: "Monday and Thursday" },
            { label: "3", prompt: "Luna is most happy in the … .", options: ["lab", "school", "science class"], answer: "lab" },
            { label: "4", prompt: "Luna wants to be a … when she grows up.", options: ["doctor", "teacher", "scientist"], answer: "scientist" },
          ],
          taskVariant: "qa",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Reorder the sentences",
          intro:
            "Put the words in the correct order. Begin each sentence with a capital letter.",
          variant: "fill",
          items: [
            { label: "1", prompt: "easy / is / English", answer: "English is easy." },
            { label: "2", prompt: "good / I / at / music / am", answer: "I am good at music." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · My favourite subject",
          intro:
            "Use the four workbook prompts to write about one subject. Include its name, the days you study it, two reasons you like it, and one final detail.",
          items: [
            { label: "1", prompt: "My …", answer: "My favourite subject is science." },
            { label: "2", prompt: "We have … on … and … .", answer: "We have science on Monday and Thursday." },
            { label: "3", prompt: "I like it because it is … and … .", answer: "I like it because it is interesting and useful." },
            { label: "4", prompt: "Add one more sentence about the subject.", answer: "I want to be a scientist when I grow up." },
          ],
          bank: ["interesting", "easy", "useful", "fun", "on Monday", "on Thursday", "in the lab"],
          models: [
            {
              title: "Model Answer 1 · Science",
              content: [
                "My favourite subject is science. We have science on Monday and Thursday. I like it because it is interesting and useful. In class, we learn about plants, animals, the weather and space. Sometimes our teacher takes us to the lab. We do safe experiments and write down what we see. I am good at asking questions, and I like finding answers in books. Science can be difficult when we learn new words, but I practise them at home. I also enjoy geography because I like looking at maps. When I grow up, I would like to be a scientist and discover something helpful for people.",
              ],
            },
            {
              title: "Model Answer 2 · English",
              content: [
                "My favourite subject is English. We have English on Sunday, Tuesday and Thursday. I like it because we read stories, learn new words and practise speaking. English is useful when I travel or meet new friends. I am good at reading, and I can write short paragraphs about my family and home. Sometimes spelling is difficult, so I check new words in my notebook. My teacher makes our lessons fun with songs, games and pair work. I also like art because I enjoy drawing. At school, I try to listen carefully and help my classmates. I feel proud when I can use a new English sentence by myself.",
              ],
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Choose the correct revision form",
          intro:
            "Choose the word or phrase that makes each sentence correct. These questions review earlier units as well as this one.",
          variant: "mcq",
          items: [
            { label: "1", prompt: "I (go / goes) to bed at nine o'clock in the evening.", options: ["go", "goes"], answer: "go" },
            { label: "2", prompt: "She's good (at / in) geography.", options: ["at", "in"], answer: "at" },
            { label: "3", prompt: "She (are / is) from Lebanon.", options: ["are", "is"], answer: "is" },
            { label: "4", prompt: "She's got (have got / has got) blond hair.", options: ["have got", "has got"], answer: "has got" },
            { label: "5", prompt: "(There is / There are) two lamps in the living room.", options: ["There is", "There are"], answer: "There are" },
          ],
        },
        {
          kind: "image",
          src: revisionPictures,
          alt: "Four black-and-white revision drawings in a vertical strip: a boy holding a flower, a tree beside a house, a boy waking in bed, and children with number symbols.",
          caption: "Revision picture prompts",
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Make a sentence about each picture",
          intro:
            "Use each small drawing as a prompt. Write one complete sentence for every picture.",
          variant: "open",
          items: [
            { label: "1", prompt: "The boy is holding …", answer: "The boy is holding a flower." },
            { label: "2", prompt: "There is … beside the house.", answer: "There is a tree beside the house." },
            { label: "3", prompt: "The boy … in the morning.", answer: "The boy gets up in the morning." },
            { label: "4", prompt: "The children are good at … .", answer: "The children are good at maths." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Reorder the revision sentences",
          intro:
            "Put the words in order and check the punctuation.",
          variant: "fill",
          items: [
            { label: "1", prompt: "got / She / has / green / eyes", answer: "She has got green eyes." },
            { label: "2", prompt: "in / morning / make / bed / my / I / the", answer: "I make my bed in the morning." },
            { label: "3", prompt: "There / sofa / isn't / a / bathroom / in / the", answer: "There isn't a sofa in the bathroom." },
            { label: "4", prompt: "Hello / Jane / meet / Nice / you / to", answer: "Nice to meet you, Jane!" },
            { label: "5", prompt: "difficult / Geography / isn't", answer: "Geography isn't difficult." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Complete the revision dialogue",
          intro:
            "Answer the questions about yourself. Practise asking and answering with a partner.",
          variant: "open",
          items: [
            { label: "1", prompt: "What's your name?", answerLabel: "Personal answer", answer: "My name is … ." },
            { label: "2", prompt: "Where are you from?", answerLabel: "Personal answer", answer: "I am from … ." },
            { label: "3", prompt: "What's your teacher's name?", answerLabel: "Personal answer", answer: "My teacher's name is … ." },
            { label: "4", prompt: "What does your teacher look like?", answerLabel: "Suggested answer", answer: "She is kind and has got brown eyes. (Change the details to match your teacher.)" },
            { label: "5", prompt: "What's your favourite subject?", answerLabel: "Personal answer", answer: "My favourite subject is … ." },
            { label: "6", prompt: "What do you do in the morning?", answerLabel: "Personal answer", answer: "I get up, wash my face and have breakfast." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Revision 1 · Lebanon",
          intro:
            "Read the short text about Lebanon. Mark each statement true or false and correct the false ones.",
          paragraphs: [
            "Every summer, I usually go to Lebanon to visit my grandparents. Lebanon is close to Syria. Lebanon is famous for its rivers, sea and mountains. You can do a lot of exciting activities there: you can go diving in the sea and hiking in the mountains. It is fun to go shopping in its old markets. That's why I love Lebanon.",
          ],
          keyWords: ["usually", "close to", "river", "mountain", "diving", "hiking", "market"],
          tasks: [
            { label: "1", prompt: "Lebanon is close to Syria.", answer: "True ✓" },
            { label: "2", prompt: "Lebanon is famous only for its mountains.", answer: "False ✗ — it is famous for rivers, the sea and mountains." },
            { label: "3", prompt: "There is nothing to do in Lebanon.", answer: "False ✗ — there are many activities, including diving and hiking." },
            { label: "4", prompt: "It is fun to go shopping in the old markets.", answer: "True ✓" },
          ],
          taskVariant: "tf",
        },
      ],
    },

    /* ───────────────────── VOCABULARY AND GRAMMAR ─────────────────────── */
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "school subject", ar: "مادة دراسية" },
        { en: "favourite subject", ar: "المادة المفضلة" },
        { en: "art", ar: "الفن" },
        { en: "Arabic", ar: "اللغة العربية" },
        { en: "English", ar: "اللغة الإنكليزية" },
        { en: "geography", ar: "الجغرافيا" },
        { en: "history", ar: "التاريخ" },
        { en: "maths", ar: "الرياضيات" },
        { en: "music", ar: "الموسيقى" },
        { en: "sports", ar: "الرياضة" },
        { en: "science", ar: "العلوم" },
        { en: "easy", ar: "سهل" },
        { en: "difficult", ar: "صعب" },
        { en: "interesting", ar: "ممتع / شيق" },
        { en: "boring", ar: "ممل" },
        { en: "useful", ar: "مفيد" },
        { en: "great", ar: "رائع" },
        { en: "important", ar: "مهم" },
        { en: "fun", ar: "ممتع" },
        { en: "good at", ar: "جيد في / بارع في" },
        { en: "laboratory", ar: "مختبر" },
        { en: "lab", ar: "مختبر" },
        { en: "experiment", ar: "تجربة" },
        { en: "scientist", ar: "عالِم" },
        { en: "grow up", ar: "يكبر" },
        { en: "Monday", ar: "الاثنين" },
        { en: "Thursday", ar: "الخميس" },
        { en: "map", ar: "خريطة" },
        { en: "country", ar: "بلد" },
        { en: "plant", ar: "نبات" },
        { en: "instrument", ar: "آلة موسيقية" },
        { en: "paint", ar: "يرسم بالألوان" },
      ],
      grammar: [
        {
          title: "Ask and answer about a favourite subject",
          explanation:
            "To ask someone to name one favourite school subject, say “What's your favourite subject?” The word favourite describes the singular noun subject. Answer with “My favourite subject is …” and the name of one subject: My favourite subject is science. The question begins with what is, so the answer needs a subject and the verb is. Do not copy the question's your into the answer; change it to my. School-subject names are usually capitalized when they are language names (English and Arabic) and when they begin a sentence. In the answer, the subject name is followed by is because the speaker names one favourite subject. You can also ask “Which subject do you like best?” and give the same kind of answer.",
          examples: [
            { en: "What's your favourite subject? — My favourite subject is art.", ar: "ما مادتك المفضلة؟ — مادتي المفضلة هي الفن." },
            { en: "What's your favourite subject? — My favourite subject is geography.", ar: "ما مادتك المفضلة؟ — مادتي المفضلة هي الجغرافيا." },
            { en: "Which subject do you like best? — I like English best.", ar: "أي مادة تحب أكثر؟ — أحب الإنكليزية أكثر." },
          ],
        },
        {
          title: "Like / love and be good at",
          explanation:
            "Use like or love before a noun to say which subject you enjoy: I like history. I love Arabic. Love is stronger than like. The subject name comes directly after the verb; we do not say “I like to history.” To talk about a skill, use be good at + a noun: I am good at maths. The verb be changes with the subject: I am, you are, he / she is. At is a preposition and stays in the phrase good at. With another action after at, use an -ing form: She is good at drawing. A negative opinion can use don't like: I don't like tests. Do not confuse “I like science” (an opinion) with “I am good at science” (a skill).",
          examples: [
            { en: "I like history.", ar: "أحب التاريخ." },
            { en: "I love Arabic.", ar: "أحب اللغة العربية كثيراً." },
            { en: "I am good at maths.", ar: "أنا جيد في الرياضيات." },
            { en: "She is good at drawing.", ar: "هي جيدة في الرسم." },
          ],
        },
        {
          title: "Be + adjective: describe a subject",
          explanation:
            "Use a form of be before an adjective to give an opinion about a school subject: Science is interesting. With one subject name, use is. To make the sentence negative, put not after be; the short form is isn't: Maths isn't difficult. The adjective does not take a plural ending, even when the subject name ends in s: Maths is useful, not Maths are useful in this school-subject pattern. Useful, easy, difficult, interesting, boring, great and fun are adjectives. In this unit, sports is treated as the name of a subject or class, so the book uses Sports is fun. When sports means many separate games, English speakers also commonly say Sports are fun. Keep the subject and verb together, and do not put an adjective directly after the subject without is / are.",
          examples: [
            { en: "Geography is interesting.", ar: "الجغرافيا ممتعة." },
            { en: "Science is useful.", ar: "العلوم مفيدة." },
            { en: "Maths isn't difficult.", ar: "الرياضيات ليست صعبة." },
            { en: "Arabic isn't boring.", ar: "اللغة العربية ليست مملة." },
          ],
        },
        {
          title: "School timetables: have + on + day",
          explanation:
            "Use the present simple to talk about a regular school timetable. Say We have science on Monday or We have English on Mondays. The subject comes after have, and on comes before a day of the week. Days always begin with a capital letter: Monday, Thursday. Use on Monday when you name one particular day, and on Mondays when you mean every Monday. If two days are listed, repeat on or put it before the pair: We have science on Monday and Thursday. A timetable is a routine, so use the present simple, not the present continuous: We have art on Tuesday (not We are having art on Tuesday in this simple routine pattern). The subject remains singular in an opinion sentence, but have agrees with the person: I / we have; he / she has.",
          examples: [
            { en: "We have science on Monday and Thursday.", ar: "لدينا علوم يوم الاثنين والخميس." },
            { en: "I have English on Tuesdays.", ar: "لديّ إنكليزي كل يوم ثلاثاء." },
            { en: "She has music on Friday.", ar: "لديها موسيقى يوم الجمعة." },
            { en: "They have art on Monday.", ar: "لديهم فن يوم الاثنين." },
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
          title: "Lesson Test · Unit 5 · School Subjects",
          intro:
            "Ten questions about subjects, opinions, school routines and the expanded Grammar section. Choose one answer for each question.",
          questions: [
            {
              prompt: "Complete: My favourite subject … science.",
              options: ["am", "is", "are"],
              answer: "is",
              explanation: "My favourite subject is one subject, so use is.",
            },
            {
              prompt: "Choose the correct sentence.",
              options: ["Geography is interesting.", "Geography interesting.", "Geography are interesting."],
              answer: "Geography is interesting.",
              explanation: "Use is between the singular subject name and an adjective.",
            },
            {
              prompt: "Choose the correct negative sentence.",
              options: ["Maths isn't difficult.", "Maths don't difficult.", "Maths aren't difficult."],
              answer: "Maths isn't difficult.",
              explanation: "Maths is one school subject in this pattern, so use isn't.",
            },
            {
              prompt: "Complete: I am good … art.",
              options: ["in", "at", "on"],
              answer: "at",
              explanation: "The phrase is be good at + a subject or skill.",
            },
            {
              prompt: "Which subject is Ali's favourite?",
              options: ["Geography", "Science", "Music"],
              answer: "Geography",
              explanation: "Ali says geography is his favourite subject.",
            },
            {
              prompt: "Which subjects are fun for Ali?",
              options: ["Music and sports", "Maths and science", "English and Arabic"],
              answer: "Music and sports",
              explanation: "Ali says music class and sports are fun.",
            },
            {
              prompt: "When does Luna have science at school?",
              options: ["Monday and Thursday", "Sunday and Tuesday", "Wednesday and Friday"],
              answer: "Monday and Thursday",
              explanation: "The reading states that science is on Monday and Thursday.",
            },
            {
              prompt: "Where does Luna feel happiest?",
              options: ["In the lab", "In the library", "In the garden"],
              answer: "In the lab",
              explanation: "She is happiest when the class goes to the lab to do experiments.",
            },
            {
              prompt: "What does Luna want to be when she grows up?",
              options: ["A scientist", "A teacher", "A doctor"],
              answer: "A scientist",
              explanation: "Luna says she wants to be a scientist.",
            },
            {
              prompt: "Complete the sentence: We have science … Monday.",
              options: ["in", "at", "on"],
              answer: "on",
              explanation: "Use on before a day of the week.",
            },
          ],
        },
      ],
    },
  ],
};
