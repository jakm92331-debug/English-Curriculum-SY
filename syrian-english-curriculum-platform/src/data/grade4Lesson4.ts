import type { Lesson } from "./curriculum";
import homeCollage from "../assets/g4/g4-l4-p1-home-collage.jpg";
import crossSection from "../assets/g4/g4-l4-p1-cross-section.jpg";
import matchingObjects from "../assets/g4/g4-l4-p2-matching-objects.jpg";
import apartmentBuilding from "../assets/g4/g4-l4-p3-apartment-building.jpg";
import pronunciationIllustrations from "../assets/g4/g4-l4-p3-pronunciation-illustrations.jpg";
import furnishings from "../assets/g4/g4-l4-w1-furnishings.jpg";
import mixedRooms from "../assets/g4/g4-l4-w2-mixed-rooms.jpg";
import interiorScenes from "../assets/g4/g4-l4-w3-interior-scenes.jpg";
import houseScenes from "../assets/g4/g4-l4-w3-house-scenes.jpg";
import bedroom from "../assets/g4/g4-l4-w6-bedroom.jpg";

/* =========================================================================
   GRADE 4 · LESSON 4 — UNIT 4 · MY HOUSE
   Pupil's Book pp. 12–14 · Workbook pp. 14–16
   New listening scripts are printed in full: the book's original audio is not
   bundled with the platform. Supplied page art is used only as cropped task
   illustrations; no page scans are published.
   ========================================================================= */

export const GRADE_4_LESSON_4: Lesson = {
  id: "g4-l4",
  number: 4,
  title: "Unit 4 · My House",
  sections: [
    /* ─────────────────────────── PUPIL'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Pupil's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "My House",
          subtitle: "Pupil's Book · Unit 4 opening",
          quotes: [
            {
              text: "There is no place like home.",
              author: "English proverb",
            },
            {
              text: "A house is made of walls and beams; a home is built with love and dreams.",
              author: "Platform motto",
            },
            {
              text: "The best room in a house is the one where people feel welcome.",
              author: "Platform motto",
            },
          ],
          sideNotes: [
            "Speaking: say where you live and describe rooms and furniture.",
            "Listening: identify homes and rooms; hear Lily, Alan and Sarah describe their homes.",
            "Reading: Linda describes her dream house and a pupil describes a favourite bedroom.",
            "Vocabulary: homes, rooms, furniture and things in a house.",
            "Grammar: there is / there are, negatives, questions and place words.",
            "Pronunciation: silent letters and common spelling patterns.",
            "Writing: describe a dream house and a favourite room.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Number the homes and rooms",
          intro:
            "Look at the eight pictures. Listen to the new platform script (your teacher can read it aloud) and write each picture number beside the description. Script: “The living room has a big red sofa. I live in a small house with an attic. There is a garage under the house. The apartment has a balcony. We have a little garden. The kitchen is big and bright. My bed is beside a window and a lamp. This house is being built; look at the brick wall.”",
          image: {
            src: homeCollage,
            alt: "Eight small illustrations in two rows: a two-storey house, a living room with a red sofa, a kitchen, a house with a garage, an apartment balcony, a cottage with a garden, a bedroom, and a brick wall under construction.",
            caption: "Homes and rooms · read the pictures from left to right, then down",
          },
          variant: "fill",
          items: [
            { label: "a", prompt: "A living room with a big red sofa", answer: "Picture 2" },
            { label: "b", prompt: "A small house with an attic", answer: "Picture 1" },
            { label: "c", prompt: "A house with a garage", answer: "Picture 4" },
            { label: "d", prompt: "An apartment with a balcony", answer: "Picture 5" },
            { label: "e", prompt: "A cottage with a garden", answer: "Picture 6" },
            { label: "f", prompt: "A big, bright kitchen", answer: "Picture 3" },
            { label: "g", prompt: "A bedroom with a bed, window and lamp", answer: "Picture 7" },
            { label: "h", prompt: "A house being built, with a brick wall", answer: "Picture 8" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Lily and Alan's homes",
          intro:
            "Listen to the new platform script and mark each sentence true or false. Script: “Lily lives in a house. Her kitchen is small. There are three bedrooms and two bathrooms. She has a garden. Alan lives in an apartment. His kitchen is big. There are three bedrooms, but only one bathroom. There isn't a garden.”",
          variant: "tf",
          items: [
            { label: "Lily 1", prompt: "Lily lives in a house.", answer: "True ✓" },
            { label: "Lily 2", prompt: "Lily lives in an apartment.", answer: "False ✗" },
            { label: "Lily 3", prompt: "Lily has a small kitchen.", answer: "True ✓" },
            { label: "Lily 4", prompt: "There are three bedrooms in Lily's house.", answer: "True ✓" },
            { label: "Lily 5", prompt: "There are two bathrooms in Lily's house.", answer: "True ✓" },
            { label: "Lily 6", prompt: "Lily has a garden.", answer: "True ✓" },
            { label: "Alan 1", prompt: "Alan lives in an apartment.", answer: "True ✓" },
            { label: "Alan 2", prompt: "Alan's kitchen is small.", answer: "False ✗" },
            { label: "Alan 3", prompt: "There are three bedrooms in Alan's apartment.", answer: "True ✓" },
            { label: "Alan 4", prompt: "There are two bathrooms in Alan's apartment.", answer: "False ✗" },
            { label: "Alan 5", prompt: "There is a garden.", answer: "False ✗" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Where do you live?",
          intro:
            "Ask a partner and answer in complete sentences. Use the model as a guide, then give your own true answers.",
          variant: "open",
          items: [
            { prompt: "Where do you live?", answerLabel: "Book model", answer: "I live in a big house." },
            { prompt: "Is there a garden?", answerLabel: "Book model", answer: "Yes, there is. / No, there isn't." },
            { prompt: "How many bedrooms are there?", answerLabel: "Suggested answer", answer: "There are three bedrooms." },
            { prompt: "What is your favourite room?", answerLabel: "Personal answer", answer: "My favourite room is the living room." },
          ],
        },
        {
          kind: "image",
          src: matchingObjects,
          alt: "Six household objects shown in a row: bed, soap, dishes, refrigerator, sofa and sink, with word labels above them.",
          caption: "Household words from the reading activity",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Read and match",
          intro:
            "Match each word with the picture number. Read the pictures from left to right; all six are used.",
          rightPool: ["Picture 1", "Picture 2", "Picture 3", "Picture 4", "Picture 5", "Picture 6"],
          pairs: [
            { left: "dishes", answer: "Picture 3" },
            { left: "refrigerator", answer: "Picture 4" },
            { left: "sofa", answer: "Picture 5" },
            { left: "sink", answer: "Picture 6" },
            { left: "soap", answer: "Picture 2" },
            { left: "bed", answer: "Picture 1" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Describe the house",
          intro:
            "Look at the cutaway house. Use there is / there are and there isn't to describe it. Then add one detail of your own.",
          image: {
            src: crossSection,
            alt: "A colourful cutaway drawing of a two-floor house with several rooms, a bathroom upstairs, a living room, kitchen, bedroom and a window in the living room; no garden is shown.",
            caption: "A house with two floors · look carefully at each room",
          },
          variant: "open",
          items: [
            { prompt: "How many floors are there?", answer: "There are two floors." },
            { prompt: "Is there a window in the living room?", answer: "Yes, there is." },
            { prompt: "Is there a garden?", answer: "No, there isn't." },
            { prompt: "Name one room upstairs.", answer: "There is a bathroom upstairs." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Before you read",
          intro:
            "Think about a dream home before reading Linda's description. There are many possible personal answers.",
          variant: "open",
          items: [
            { label: "a", prompt: "What would your dream house be like?", answer: "Personal answer: My dream house would be big and bright, with a garden." },
            { label: "b", prompt: "How many rooms would there be?", answer: "Personal answer: There would be five rooms." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Linda's dream house",
          intro:
            "Read the passage, then answer the questions. Notice how the writer names rooms and places things inside the house.",
          paragraphs: [
            "My dream house is very big. It has many rooms. There is a huge living room with sofas and a big TV screen on the wall for my family and me to enjoy watching films. My bedroom is blue with a library to put my books in. There is a brand-new computer, a sound system and a telescope because I love to watch the stars. My bed is special. It is under the roof window. I can see the stars at night.",
          ],
          keyWords: ["dream house", "huge", "living room", "library", "telescope", "roof window", "stars"],
          tasks: [
            { label: "1", prompt: "Linda dreams of a house with …", options: ["three rooms", "small rooms", "lots of rooms"], answer: "lots of rooms" },
            { label: "2", prompt: "She wants to spend time with her family …", options: ["doing sport", "watching films", "playing computer games"], answer: "watching films" },
            { label: "3", prompt: "The computer, sound system and telescope are …", options: ["in her bedroom", "in the living room", "in the kitchen"], answer: "in her bedroom" },
          ],
          taskVariant: "qa",
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Find the odd word",
          intro:
            "In each group, three words fit together and one does not. Choose the odd word and explain why.",
          variant: "open",
          items: [
            { label: "1", prompt: "new · huge · book · special", answer: "Book — the other words describe a house or a thing in the story." },
            { label: "2", prompt: "house · bedroom · living room · sound system", answer: "Sound system — the others are places or rooms." },
            { label: "3", prompt: "library · computer · TV screen · telescope", answer: "Library — the other three are objects or devices in Linda's dream house." },
          ],
        },
        {
          kind: "referenceBoard",
          title: "Grammar · Let's learn: there is and there are",
          intro:
            "Use there is / there are to say that a person, place or thing exists. Match the verb to the noun that comes after it.",
          columns: [
            {
              heading: "One thing · singular",
              formula: "There is + a / an + one thing",
              lines: ["Use is with one room or one object."],
              examples: [
                { en: "There is a bathroom upstairs.", ar: "يوجد حمّام في الطابق العلوي." },
                { en: "There is an armchair in the living room.", ar: "يوجد كرسي بذراعين في غرفة الجلوس." },
              ],
            },
            {
              heading: "More than one · plural",
              formula: "There are + a number + plural noun",
              lines: ["Use are with two or more rooms or objects."],
              examples: [
                { en: "There are three bedrooms in my house.", ar: "توجد ثلاث غرف نوم في منزلي." },
                { en: "There are two windows in the kitchen.", ar: "توجد نافذتان في المطبخ." },
              ],
            },
            {
              heading: "Negative and question forms",
              formula: "There isn't / aren't · Is / Are there …?",
              lines: [
                "Use isn't with one thing and aren't with plural things.",
                "For a question, move is or are to the beginning.",
              ],
              examples: [
                { en: "There isn't a garden.", ar: "لا توجد حديقة." },
                { en: "There aren't any trees in the street.", ar: "لا توجد أي أشجار في الشارع." },
                { en: "Is there a garage? — Yes, there is.", ar: "هل يوجد مرآب؟ — نعم." },
                { en: "Are there sofas? — No, there aren't.", ar: "هل توجد أرائك؟ — لا." },
              ],
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Check the pattern",
          intro: "Complete each sentence with is, are or the correct question word.",
          variant: "fill",
          items: [
            { label: "1", prompt: "There … a bathroom upstairs.", answer: "is" },
            { label: "2", prompt: "There … three bedrooms in my house.", answer: "are" },
            { label: "3", prompt: "There … a garden. (negative)", answer: "isn't" },
            { label: "4", prompt: "… there a garage in your house?", answer: "Is" },
            { label: "5", prompt: "… there sofas in the living room?", answer: "Are" },
          ],
          note: "A short answer repeats there: Yes, there is. / No, there aren't. Do not answer only “Yes, it is” to an Is there question.",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the building description",
          intro:
            "Study the apartment-building picture. Fill each gap with is, are or isn't. The illustration is the clue for this exercise.",
          image: {
            src: apartmentBuilding,
            alt: "A tall colourful apartment building cut open to show rooms on several floors, with doors and windows; no trees or garden are drawn around it.",
            caption: "A building with several homes and rooms",
          },
          variant: "fill",
          items: [
            { label: "a", prompt: "There … a living room.", answer: "is" },
            { label: "b", prompt: "There … two bedrooms.", answer: "are" },
            { label: "c", prompt: "… there a kitchen?", answer: "Is" },
            { label: "d", prompt: "… there trees?", answer: "Are" },
            { label: "e", prompt: "There … a garden.", answer: "isn't" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Put the words in order",
          intro:
            "Reorder the words to make one statement and one yes / no question. Check the capital letter and punctuation.",
          variant: "fill",
          items: [
            { label: "a", prompt: "lives / a house / She / in", answer: "She lives in a house." },
            { label: "b", prompt: "there / a garage / Is", answer: "Is there a garage?" },
          ],
        },
        {
          kind: "image",
          src: pronunciationIllustrations,
          alt: "Four small illustrations labelled hour, white, vegetable and bridge, used for pronunciation practice.",
          caption: "Say each word, then notice the spelling pattern",
        },
        {
          kind: "soundBoard",
          title: "Pronunciation · Silent letters and spellings",
          intro:
            "Listen to the words and say them aloud. In American English the h is silent in hour; wh in white is pronounced as one /w/ sound; the final e in bridge is not pronounced; and the middle syllable of vegetable is weak. A silent letter is written but has no separate sound.",
          groups: [
            { label: "silent h", hint: "The word begins with a vowel sound.", words: ["hour"] },
            { label: "wh → /w/", hint: "Say one /w/ sound at the start.", words: ["white"] },
            { label: "silent final e", hint: "The last e is not pronounced.", words: ["bridge"] },
            { label: "weak middle syllable", hint: "Keep the middle vowel short and unstressed.", words: ["vegetable"] },
          ],
          items: [
            { label: "1", prompt: "Which word has a silent h?", answer: "hour" },
            { label: "2", prompt: "Which word begins with the /w/ sound spelled wh?", answer: "white" },
            { label: "3", prompt: "Which word has a silent final e?", answer: "bridge" },
            { label: "4", prompt: "Which word has a weak middle syllable?", answer: "vegetable" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Describe your dream house",
          intro:
            "Write a short paragraph about your dream house. Mention its size, floors, rooms, furniture, and whether it has a garden or garage. Use there is / there are at least three times.",
          bank: ["There is …", "There are …", "There isn't …", "There aren't any …", "upstairs", "downstairs", "next to", "under"],
          modelTitle: "Writing frame",
          model: [
            "My dream house is … . There are … floors and … rooms.",
            "There is … in the living room. There are … in my bedroom.",
            "There is / isn't a … outside. My favourite place is … because … .",
          ],
          models: [
            {
              title: "Model Answer 1 · A house with a garden",
              content: [
                "My dream house is a bright two-floor house near a park. There are four bedrooms upstairs and there is a large living room downstairs. There is a soft sofa next to a bookcase, and there is a big window behind it. The kitchen is beside the dining room, so my family can eat together. There are two bathrooms, one on each floor. Outside, there is a garden with flowers and a small tree. There is also a garage for our car. I love this house because it has space for my family, my books and my friends.",
              ],
            },
            {
              title: "Model Answer 2 · An apartment in the city",
              content: [
                "My dream home is a comfortable apartment on a quiet street. It is on the fifth floor of a tall building. There are three bedrooms, a kitchen and two bathrooms. The living room has a blue sofa, a television and a large bookcase. There is a desk beside the window in my bedroom, and there are some plants on the balcony. There isn't a garage in the apartment, but there is a car park under the building. There aren't any noisy shops near our home. I like this apartment because it is bright, safe and close to my school and my grandparents.",
              ],
            },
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
          kind: "image",
          src: furnishings,
          alt: "Seven labelled furniture drawings: sofa, wardrobe, armchair, lamp, oven, sink and telephone, each with an empty circle above it.",
          caption: "Furniture and household objects",
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match the furniture",
          intro:
            "Match each word to the picture number. The pictures are shown from left to right. All seven are used.",
          rightPool: ["Picture 1", "Picture 2", "Picture 3", "Picture 4", "Picture 5", "Picture 6", "Picture 7"],
          pairs: [
            { left: "a. lamp", answer: "Picture 4" },
            { left: "b. phone", answer: "Picture 7" },
            { left: "c. sofa", answer: "Picture 1" },
            { left: "d. wardrobe", answer: "Picture 2" },
            { left: "e. sink", answer: "Picture 6" },
            { left: "f. armchair", answer: "Picture 3" },
            { left: "g. oven", answer: "Picture 5" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · What is wrong with the rooms?",
          intro:
            "Study the four room drawings. Say what you can see and make one sensible sentence about each picture. Picture A has the book's example answer; the other responses are suggested models.",
          image: {
            src: mixedRooms,
            alt: "Four small black-and-white room scenes arranged in a two-by-two grid, showing bathroom, living-room, kitchen and storage-room furniture in surprising combinations.",
            caption: "Room pictures · compare each object with the room",
          },
          variant: "open",
          items: [
            { label: "A", prompt: "Describe the unusual furniture in the bathroom.", answer: "There is a sofa in the bathroom." },
            { label: "B", prompt: "Describe one object that does not belong beside the living-room sofa.", answer: "There is a cooker in the living room. (Suggested answer.)" },
            { label: "C", prompt: "Name two things you can see in the kitchen scene.", answer: "There are cupboards and a refrigerator. (Suggested answer.)" },
            { label: "D", prompt: "Use there is to describe one thing in the last picture.", answer: "There is an armchair beside the wardrobe. (Suggested answer.)" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Describe the rooms",
          intro:
            "Look at the three interior scenes. Name each room, then use there is / there are to give one detail and one negative sentence.",
          image: {
            src: interiorScenes,
            alt: "Three room illustrations in a row: a living room with a sofa and window, a bedroom with a bed and wardrobe, and a bathroom with a bath, sink and toilet.",
            caption: "Living room · bedroom · bathroom",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "Describe the living room.", answer: "There is a sofa in the living room. There isn't a TV." },
            { label: "2", prompt: "Describe the bedroom.", answer: "There is a bed and a wardrobe in the bedroom." },
            { label: "3", prompt: "Describe the bathroom.", answer: "There is a bath, a sink and a toilet in the bathroom." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Compare the houses",
          intro:
            "Look at the three house pictures. Compare their floors, gardens and garages. Answers can vary when the picture does not show a detail clearly.",
          image: {
            src: houseScenes,
            alt: "Three house drawings: a small house with a tiled roof, a larger house among trees and bushes, and a two-floor house with a car in its garage.",
            caption: "Three different homes",
          },
          variant: "open",
          items: [
            { label: "1", prompt: "Which picture shows a car in a garage?", answer: "Picture 3 shows a car in a garage." },
            { label: "2", prompt: "Which house has trees and bushes around it?", answer: "Picture 2 has trees and bushes around it." },
            { label: "3", prompt: "Say one sentence about Picture 1.", answer: "There is a small house with a tiled roof. (Suggested answer.)" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Sarah's house",
          intro:
            "Listen to the new platform script and choose the correct answer. Script: “Sarah lives in a house. It has big windows, not small ones. In the kitchen, her mum cooks. The trees are in the garden, not in the kitchen or the bedroom.”",
          variant: "mcq",
          items: [
            { label: "1", prompt: "Sarah lives in …", options: ["a house", "a flat", "a garage"], answer: "a house" },
            { label: "2", prompt: "The windows are not …", options: ["red", "small", "big"], answer: "small" },
            { label: "3", prompt: "In the kitchen, Mum …", options: ["studies", "cooks", "sleeps"], answer: "cooks" },
            { label: "4", prompt: "The trees are in the …", options: ["kitchen", "bedroom", "garden"], answer: "garden" },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match the activities and places",
          intro:
            "Match each activity to the correct room or place. Each answer is used once.",
          rightPool: ["the kitchen", "the garden", "the bathroom", "the garage", "the bedroom"],
          pairs: [
            { left: "1. I sleep in …", answer: "the bedroom" },
            { left: "2. Mum cooks in …", answer: "the kitchen" },
            { left: "3. The flowers are in …", answer: "the garden" },
            { left: "4. The car is in …", answer: "the garage" },
            { left: "5. I take a shower in …", answer: "the bathroom" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · My favourite room",
          intro:
            "Answer the four workbook questions about your own home. For question four, write a new yes / no question for a partner. Use a short answer such as Yes, there is. / No, there aren't.",
          items: [
            { label: "1", prompt: "Is there a garden?", answer: "Personal answer: Yes, there is. / No, there isn't." },
            { label: "2", prompt: "Are there two beds in your room?", answer: "Personal answer: Yes, there are. / No, there aren't." },
            { label: "3", prompt: "Is there a tub in the bathroom?", answer: "Personal answer: Yes, there is. / No, there isn't." },
            { label: "4", prompt: "Write a yes / no question about a room or object in your home.", answer: "Example: Is there a desk in your bedroom?" },
          ],
          models: [
            {
              title: "Model Answer 1 · My bright living room",
              content: [
                "My favourite room is the living room because my family spends time there together. There is a large sofa beside the window, and there are two armchairs near the bookcase. There is a television on the wall, but there isn't a computer in this room. We have a small table in front of the sofa. There are some family photos on the shelves. The room is bright in the morning because the windows are big. My mother sometimes reads on the sofa, and I play board games with my brother. I feel comfortable and happy in this room.",
              ],
            },
            {
              title: "Model Answer 2 · My quiet bedroom",
              content: [
                "My favourite room is my bedroom. It is small, but it has everything I need. There is a bed next to the wall and a wardrobe beside the door. There are two pillows on my bed and a blue blanket. My desk is under the window, so I can read and do my homework in the daylight. There is a lamp on the desk for the evening. There isn't a television in my room because I like it quiet. I keep my books on a shelf and my school bag near the wardrobe. I enjoy drawing and listening to music here.",
              ],
            },
          ],
        },
        {
          kind: "image",
          src: bedroom,
          alt: "A black-and-white bedroom drawing with a bed, a wardrobe and a computer on a desk between two pictures on the wall.",
          caption: "A pupil's favourite bedroom",
        },
        {
          kind: "readingPassage",
          title: "Reading · My favourite bedroom",
          intro:
            "Read the passage and use the bedroom illustration beside it to picture the furniture. Tick true or false.",
          paragraphs: [
            "This is my bedroom. It's my favourite room. There is a bed and a wardrobe. My computer is on the desk. I use it to surf the Net and do my homework. I search for information about school projects. I like to draw. I learned how to draw using some programmes on the computer. There are pictures on the wall; one is for my family and the other is for my house. I used my computer to draw them.",
          ],
          keyWords: ["wardrobe", "desk", "surf the Net", "school project", "programme"],
          tasks: [
            { label: "1", prompt: "Her favourite room is the living room.", answer: "False ✗" },
            { label: "2", prompt: "She uses the computer to surf the Internet only.", answer: "False ✗ — she also does homework, searches for information and draws." },
            { label: "3", prompt: "The computer is in the wardrobe.", answer: "False ✗ — it is on the desk." },
            { label: "4", prompt: "There are four pictures on the wall.", answer: "False ✗ — there are two pictures." },
          ],
          taskVariant: "tf",
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete with is or are",
          intro:
            "Choose is for one thing and are for plural things. In the third sentence, make the meaning negative.",
          variant: "fill",
          items: [
            { label: "1", prompt: "My house … big.", answer: "is" },
            { label: "2", prompt: "There … five rooms in our house.", answer: "are" },
            { label: "3", prompt: "There … not any trees around the house.", answer: "are" },
            { label: "4", prompt: "… there an armchair in your room?", answer: "Is" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Writing · Complete the room description",
          intro:
            "Finish the frame with information about your own home. You may use the model answer above, but choose details that are true for you.",
          variant: "fill",
          items: [
            { label: "1", prompt: "My favourite room is … . There … … .", answer: "Example: My favourite room is the kitchen. There is a table and four chairs." },
            { label: "2", prompt: "There … … . There isn't … .", answer: "Example: There are two windows. There isn't a TV." },
          ],
        },
      ],
    },

    /* ───────────────────── VOCABULARY AND GRAMMAR ─────────────────────── */
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "house", ar: "منزل" },
        { en: "apartment", ar: "شقة" },
        { en: "flat", ar: "شقة" },
        { en: "floor", ar: "طابق" },
        { en: "room", ar: "غرفة" },
        { en: "living room", ar: "غرفة الجلوس" },
        { en: "bedroom", ar: "غرفة نوم" },
        { en: "kitchen", ar: "مطبخ" },
        { en: "bathroom", ar: "حمّام" },
        { en: "garden", ar: "حديقة" },
        { en: "garage", ar: "مرآب" },
        { en: "balcony", ar: "شرفة" },
        { en: "window", ar: "نافذة" },
        { en: "door", ar: "باب" },
        { en: "upstairs", ar: "في الطابق العلوي" },
        { en: "downstairs", ar: "في الطابق السفلي" },
        { en: "roof", ar: "سقف" },
        { en: "sofa", ar: "أريكة" },
        { en: "armchair", ar: "كرسي بذراعين" },
        { en: "wardrobe", ar: "خزانة ملابس" },
        { en: "refrigerator", ar: "ثلاجة" },
        { en: "sink", ar: "حوض" },
        { en: "oven", ar: "فرن" },
        { en: "lamp", ar: "مصباح" },
        { en: "phone", ar: "هاتف" },
        { en: "bed", ar: "سرير" },
        { en: "dishes", ar: "أطباق" },
        { en: "soap", ar: "صابون" },
        { en: "dream house", ar: "منزل الأحلام" },
        { en: "huge", ar: "ضخم" },
        { en: "small", ar: "صغير" },
        { en: "big", ar: "كبير" },
        { en: "many", ar: "كثير" },
        { en: "library", ar: "مكتبة" },
        { en: "computer", ar: "حاسوب" },
        { en: "sound system", ar: "نظام صوت" },
        { en: "telescope", ar: "منظار فلكي" },
        { en: "star", ar: "نجمة" },
        { en: "stars", ar: "نجوم" },
        { en: "night", ar: "ليل" },
        { en: "there is", ar: "يوجد / توجد للمفرد" },
        { en: "there are", ar: "يوجد / توجد للجمع" },
        { en: "there isn't", ar: "لا يوجد / لا توجد للمفرد" },
        { en: "there aren't", ar: "لا يوجد / لا توجد للجمع" },
        { en: "hour", ar: "ساعة" },
        { en: "white", ar: "أبيض" },
        { en: "vegetable", ar: "خضار" },
        { en: "bridge", ar: "جسر" },
      ],
      grammar: [
        {
          title: "There is and there are: statements",
          explanation:
            "Use there is and there are to introduce something that exists in a place. Choose is when the noun after it is singular: There is a kitchen. Choose are when the noun is plural: There are two bedrooms. A singular countable noun normally needs a or an: There is a lamp, but There is an oven. The word that controls is / are is the noun after the verb, not the word there. Numbers greater than one usually take a plural noun ending in -s: two rooms, three windows. We also use there is / are with a place phrase at the end: There is a sofa in the living room. These forms describe what a home contains; they are different from it is / they are, which identify or describe a thing already named.",
          examples: [
            { en: "There is a small kitchen downstairs.", ar: "يوجد مطبخ صغير في الطابق السفلي." },
            { en: "There is an armchair next to the window.", ar: "يوجد كرسي بذراعين بجانب النافذة." },
            { en: "There are three bedrooms upstairs.", ar: "توجد ثلاث غرف نوم في الطابق العلوي." },
            { en: "There are two lamps in the living room.", ar: "يوجد مصباحان في غرفة الجلوس." },
          ],
        },
        {
          title: "There isn't / there aren't: negatives",
          explanation:
            "To say that something does not exist, use there isn't with a singular noun and there aren't with a plural noun. Isn't is short for is not; aren't is short for are not. Use a or an with a singular countable noun: There isn't a garage. In a negative plural sentence, any is common before the plural noun: There aren't any trees. Any is especially useful in negatives and questions; it does not change the plural verb. Avoid using no together with not: “There aren't no trees” has two negatives and is not the standard form. The full forms there is not / there are not are also correct, but the short forms sound natural in everyday speech.",
          examples: [
            { en: "There isn't a garden behind the house.", ar: "لا توجد حديقة خلف المنزل." },
            { en: "There aren't any trees in the street.", ar: "لا توجد أي أشجار في الشارع." },
            { en: "There isn't an oven in this kitchen.", ar: "لا يوجد فرن في هذا المطبخ." },
            { en: "There aren't two bathrooms upstairs.", ar: "لا يوجد حمّامان في الطابق العلوي." },
          ],
        },
        {
          title: "Questions and short answers with there is / are",
          explanation:
            "For a yes / no question, move is or are before there: Is there a garage? Are there two bedrooms? Use Is there with one thing and Are there with plural things. The short answer keeps there as the subject: Yes, there is. / No, there isn't. Yes, there are. / No, there aren't. Do not say “Yes, it is” when the question begins Is there; the answer is about whether a thing exists. In questions, use a / an with one countable object and any with a plural or uncountable noun: Is there a desk? Are there any windows? A question word can come first: How many rooms are there? Where is the garage? Remember the order: question word + is / are + there + noun.",
          examples: [
            { en: "Is there a window in your bedroom? — Yes, there is.", ar: "هل توجد نافذة في غرفة نومك؟ — نعم." },
            { en: "Are there any flowers in the garden? — No, there aren't.", ar: "هل توجد أزهار في الحديقة؟ — لا." },
            { en: "How many floors are there? — There are two.", ar: "كم طابقاً يوجد؟ — يوجد طابقان." },
            { en: "Is there an armchair by the desk? — No, there isn't.", ar: "هل يوجد كرسي قرب المكتب؟ — لا." },
          ],
        },
        {
          title: "Place words: in, on, under, next to and upstairs",
          explanation:
            "Place words tell us where a person or object is. Use in for something inside a room or container: in the bedroom. Use on when something touches a surface: on the desk. Use under when one thing is below another, and next to when two things are beside each other. Upstairs and downstairs describe a floor of a home; they do not need the preposition in: The bathroom is upstairs. A place phrase often comes after the noun and verb: There is a lamp on the table. These small words change the picture in the listener's mind, so choose the one that matches the position. In a negative sentence, the place phrase stays in the same position.",
          examples: [
            { en: "The computer is on the desk.", ar: "الحاسوب على المكتب." },
            { en: "The bed is next to the window.", ar: "السرير بجانب النافذة." },
            { en: "There is a box under the bed.", ar: "يوجد صندوق تحت السرير." },
            { en: "There is a bathroom upstairs.", ar: "يوجد حمّام في الطابق العلوي." },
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
          title: "Lesson Test · Unit 4 · My House",
          intro:
            "Ten questions about homes, rooms, Linda's dream house and the expanded there is / there are grammar. Choose one answer for each question.",
          questions: [
            {
              prompt: "Choose the correct sentence for one kitchen.",
              options: ["There are a kitchen.", "There is a kitchen.", "There is kitchens."],
              answer: "There is a kitchen.",
              explanation: "Use there is with one singular room.",
            },
            {
              prompt: "Complete: There … two bedrooms upstairs.",
              options: ["is", "are", "isn't"],
              answer: "are",
              explanation: "Bedrooms is plural, so use are.",
            },
            {
              prompt: "Choose the correct negative sentence.",
              options: ["There isn't any garden.", "There aren't a garden.", "There isn't a garden."],
              answer: "There isn't a garden.",
              explanation: "Garden is one singular countable noun, so use isn't a.",
            },
            {
              prompt: "Choose the correct question.",
              options: ["Is there a garage?", "There is a garage?", "Are there a garage?"],
              answer: "Is there a garage?",
              explanation: "Move is before there to make a singular yes / no question.",
            },
            {
              prompt: "How should you answer “Are there any windows?” if the answer is yes?",
              options: ["Yes, there are.", "Yes, there is.", "Yes, they are."],
              answer: "Yes, there are.",
              explanation: "Repeat the plural there are form in the short answer.",
            },
            {
              prompt: "The computer is … the desk.",
              options: ["under", "on", "upstairs"],
              answer: "on",
              explanation: "The passage says the computer is on the desk.",
            },
            {
              prompt: "How many rooms does Linda's dream house have?",
              options: ["Lots of rooms", "Only one room", "Three rooms"],
              answer: "Lots of rooms",
              explanation: "Linda says her dream house is very big and has many rooms.",
            },
            {
              prompt: "What does Linda enjoy watching with her family?",
              options: ["Films", "Football", "School lessons"],
              answer: "Films",
              explanation: "There is a TV screen for her family to enjoy watching films.",
            },
            {
              prompt: "Where are the computer, sound system and telescope?",
              options: ["In her bedroom", "In the garage", "In the garden"],
              answer: "In her bedroom",
              explanation: "Linda names these things while describing her bedroom.",
            },
            {
              prompt: "Which object do you use to look at the stars?",
              options: ["A sink", "A telescope", "A wardrobe"],
              answer: "A telescope",
              explanation: "A telescope helps people see distant objects in the sky.",
            },
          ],
        },
      ],
    },
  ],
};
