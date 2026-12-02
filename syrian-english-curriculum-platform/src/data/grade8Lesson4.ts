import type { Lesson } from "./curriculum";
import monumentsPhoto from "../assets/g8-l4-monuments.jpg";
import iguazuPhoto from "../assets/g8-l4-iguazu.jpg";
import iguazuLowPhoto from "../assets/g8-l4-iguazu-low.jpg";
import hotelDeskPhoto from "../assets/g8-l4-hotel-desk.jpg";
import hotelLobbyPhoto from "../assets/g8-l4-hotel-lobby.jpg";
import soundsPhoto from "../assets/g8-l4-sounds.jpg";
import coastPhoto from "../assets/g8-l4-coast.jpg";
import machuPicchuPhoto from "../assets/g8-l4-machu-picchu.jpg";
import helenKellerPhoto from "../assets/g8-l4-helen-keller.jpg";
import anneHelenPhoto from "../assets/g8-l4-anne-helen.jpg";
import alhambraPhoto from "../assets/g8-l4-alhambra.jpg";

/* =========================================================================
   GRADE 8 · LESSON 4 — UNIT 4 · INTERESTING DESTINATIONS
   Student's Book pp. 26–31 · Workbook pp. 14–17
   ========================================================================= */

export const GRADE_8_LESSON_4: Lesson = {
  id: "g8-l4",
  number: 4,
  title: "Unit 4 · Interesting Destinations",
  sections: [
    /* ─────────────────────────── STUDENT'S BOOK ─────────────────────────── */
    {
      key: "book",
      title: "Student's Book",
      blocks: [
        {
          kind: "quoteBoard",
          title: "Interesting Destinations",
          subtitle: "Student's Book · Unit 4 opening",
          quotes: [
            {
              text: "The world is a book, and those who do not travel read only one page.",
              author: "Saint Augustine",
            },
            {
              text: "Travel makes one modest. You see what a tiny place you occupy in the world.",
              author: "Gustave Flaubert",
            },
          ],
          sideNotes: [
            "Speaking: ask and answer questions about some monuments.",
            "Reading: Iguazu Falls.",
            "Vocabulary: words related to journeys.",
            "Grammar: revision of the past perfect and reported speech.",
            "Pronunciation: the sound /s/.",
            "Listening: a dialogue about check-in at a hotel room.",
            "Writing: completing a paragraph.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Monuments of the world",
          intro:
            "Look at these pictures and discuss with your partner the following questions.",
          image: {
            src: monumentsPhoto,
            alt: "Three photographs side by side: the Great Pyramid of Giza with the Sphinx in front of it, the ancient Roman theatre at Bosra built of dark basalt stone, and the Eiffel Tower in Paris against a blue sky.",
            caption: "The Great Pyramid · Bosra · Eiffel tower",
          },
          variant: "open",
          items: [
            {
              prompt: "1- In which cities are these places?",
              answer:
                "The Great Pyramid is in Giza, near Cairo in Egypt. Bosra is in Deraa Governorate in southern Syria. The Eiffel Tower is in Paris, France.",
            },
            {
              prompt: "2- What do you know about each place?",
              answer:
                "Suggested answer: The Great Pyramid is the oldest of the seven wonders of the ancient world, and it was a tomb for an Egyptian king. Bosra was an important Roman city on the caravan road; its theatre is one of the best preserved in the world and it is a UNESCO World Heritage site. The Eiffel Tower was built in 1889 for the Paris World Fair and it is 330 metres high.",
            },
            {
              prompt: "3- Which one would you like to visit? Why?",
              answer:
                "Answers will vary. Example: I would like to visit Bosra, because it is in my own country and I want to see a Roman theatre that is almost two thousand years old.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Iguazu Falls",
          intro: "Read the following text and do the tasks below.",
          paragraphs: [
            "Iguazu Falls are located on the Iguazu River and an area shared by Argentina, Brazil and Paraguay, so it is a three-country border zone. You can travel to the city Foz do Iguacu on the Brazilian side, or the town Puerto Iguazu, on the Argentine side. Both cities have airports, bus stations and rental car agencies, so you can choose to go by plane, bus or car.",
            "Iguazu National Park offers many activities to make your adventure unforgettable. You can experience the waterfalls in different ways; go on a trekking tour, take a helicopter ride above the Iguazu Falls, go canoeing in the Iguazu river.",
            "The World Tour Agency said that many people had visited the Iguazu Falls. They told us that the Falls had been so beautiful and could be ranked as one of the ten best places in the world. Tourists said that the Falls they had seen were unique landmarks.",
            "They also said that some tourists had found the Falls wonderful with their sub-tropical climate and rains all year. Others said that fresh fruit had been one of the key delights for travellers besides a variety of dishes such as black beans stew, seafood stew and mixed grilled meats. They added that the food at the open market had been good and cheap that tourists decided to have all their meals there.",
            "Travel experts consider that Iguazu is a magnificent holiday destination for adventure and nature lovers.",
          ],
          keyWords: [
            "located",
            "rental car",
            "trekking",
            "stew",
            "grilled",
            "expert",
            "magnificent",
          ],
        },
        {
          kind: "image",
          src: iguazuPhoto,
          alt: "An aerial view of the Iguazu Falls: a wide curtain of white water falling into a green river valley, surrounded by tropical forest.",
          caption: "Iguazu Falls, on the border of Argentina and Brazil",
        },
        {
          kind: "glossary",
          title: "Key words",
          items: [
            { term: "located", meaning: "situated" },
            {
              term: "rental car",
              meaning: "a car that you pay money to use for a period of time",
            },
            {
              term: "trekking",
              meaning:
                "a long hard walk lasting several days specially in mountains",
            },
            {
              term: "stew",
              meaning:
                "a hot meal made by cooking meat and vegetables in a liquid",
            },
            { term: "grilled", meaning: "cooked over a very strong heat" },
            {
              term: "expert",
              meaning: "someone who has a special skill or knowledge of a subject",
            },
            { term: "magnificent", meaning: "very good or beautiful" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading · Decide if these sentences are True or False",
          variant: "tf",
          items: [
            {
              prompt: "1- Iguazu Falls are located on the Argentina river.",
              answer: "False",
              answerLabel: "Answer",
            },
            {
              prompt: "2- You can go to the city Foz do Iguacu by bus only.",
              answer: "False",
            },
            {
              prompt: "3- The food at the open market is expensive.",
              answer: "False",
            },
            {
              prompt:
                "4- Travel experts consider that Iguazu is a magnificent holiday destination.",
              answer: "True",
            },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Complete the puzzle with words from the text",
          intro:
            "The book prints these clues in a crossword grid. Here they are as a word bank: choose the word from the text that matches each clue.",
          bank: [
            "grilled",
            "trekking",
            "stew",
            "rental car",
            "located",
            "magnificent",
            "expert",
          ],
          items: [
            {
              label: "Across 2",
              prompt: "cooked over a very strong heat.",
              answer: "grilled",
            },
            {
              label: "Across 5",
              prompt:
                "a long hard walk lasting several days specially in mountains.",
              answer: "trekking",
            },
            {
              label: "Down 1",
              prompt:
                "a hot meal made by cooking meat and vegetables in a liquid.",
              answer: "stew",
            },
            {
              label: "Down 3",
              prompt:
                "a car that you pay money to use for a short period of time.",
              answer: "rental car",
            },
            { label: "Down 4", prompt: "situated.", answer: "located" },
          ],
          note: "The five answers are grilled, trekking, stew, rental car and located. The bank also holds two words that are not needed: magnificent and expert.",
        },
        {
          kind: "grammarOverview",
          title: "Grammar · Revision of the past perfect tense",
          intro:
            "Answer the questions in the table using the past perfect tense, as in the first two examples.",
          panels: [
            {
              title: "Past perfect · form",
              use: [
                "had / hadn't + past participle for every person: I had stayed, she had had, they had left.",
                "Question: Had + subject + past participle? — Had our team practised before they played the match?",
              ],
              clues: ["before", "after", "by the time", "already", "when"],
              examples: [
                {
                  label: "Affirmative",
                  lines: ["Our team had practised before they played the match."],
                },
                {
                  label: "Negative",
                  lines: ["Our team hadn't practised before they played the match."],
                },
                {
                  label: "Interrogative",
                  lines: ["Had our team practised before they played the match?"],
                },
              ],
              notes: [
                "The past perfect makes it clear that one event happened before another one in the past.",
              ],
            },
            {
              title: "Past perfect · the table in the book",
              use: [
                "The answer explains what happened first, so it is always in the past perfect.",
              ],
              examples: [
                {
                  label: "Example 1",
                  lines: [
                    "Why was Mary tired this morning?",
                    "Because she had stayed up until 3 a.m.",
                  ],
                },
                {
                  label: "Example 2",
                  lines: [
                    "Why wasn't Paul hungry at lunch?",
                    "Because he had had a late breakfast.",
                  ],
                },
              ],
            },
          ],
          exerciseTitle: "Answer the questions using the past perfect",
          exercises: [
            {
              prompt: "1- Why didn't Andy go to his maths lesson?",
              answer:
                "Because he had forgotten his maths book at home. (Any sensible reason in the past perfect.)",
            },
            {
              prompt: "2- Why was Keith late for work yesterday?",
              answer:
                "Because he had missed the bus. (Any sensible reason in the past perfect.)",
            },
            {
              prompt: "3- Why was Amy so pleased this morning?",
              answer:
                "Because she had passed her driving test. (Any sensible reason in the past perfect.)",
            },
            {
              prompt: "4- Why was your plane late?",
              answer:
                "Because there had been a heavy storm at the airport. (Any sensible reason in the past perfect.)",
            },
            {
              prompt: "5- Why didn't the TV work when you switched it on?",
              answer:
                "Because somebody had unplugged it. (Any sensible reason in the past perfect.)",
            },
          ],
          notes: [
            "Every answer uses had + past participle, because the reason happened before the question in the past.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Complete the sentences from the text above",
          intro:
            "The report in the reading text is in reported speech. Complete each sentence with had + past participle.",
          variant: "fill",
          items: [
            {
              prompt:
                "1- The World Tour Agency ........... many people ........... the Iguazu Falls.",
              answer: "had told … had visited",
            },
            {
              prompt:
                "2- They .......... that the Falls .......... so beautiful.",
              answer: "said / told us … had been",
            },
            {
              prompt:
                "3- Tourists ......... the Falls they ........... were unique landmarks.",
              answer: "said … had seen",
            },
            {
              prompt:
                "4- They .......... the food at the open market .......... good and cheap.",
              answer: "added that … had been",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Grammar · Select the correct form (reported speech)",
          variant: "mcq",
          items: [
            {
              prompt: "1- Tom: “I was tired.” — Tom said that he … tired.",
              options: ["had been", "has been"],
              answer: "had been",
            },
            {
              prompt:
                "2- Sarah: “I went home early.” — She said she … home early.",
              options: ["went", "had gone"],
              answer: "had gone",
            },
            {
              prompt:
                "3- Workers: “We've worked hard.” — They said … had worked hard.",
              options: ["we", "they"],
              answer: "they",
            },
            {
              prompt:
                "4- Ellen: “I've never had so much luck.” — Ellen said she … so much luck.",
              options: ["has never had", "had never had"],
              answer: "had never had",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Check-in at a hotel room",
          intro:
            "Listen to a dialogue about “Check-in at a hotel room”, then do the following tasks. The recording is not part of this page yet, so the dialogue is printed below it as a transcript: read it, then answer.",
          image: {
            src: hotelDeskPhoto,
            alt: "A hotel reception: a young man in a black T-shirt stands at the desk while a receptionist in a brown coat types on a computer, with two monitors and a card terminal in front of them.",
            caption: "At the hotel reception desk",
          },
          variant: "tf",
          items: [
            {
              prompt: "1- A fan room is cheaper than a room with air-conditioning.",
              answer: "True",
            },
            {
              prompt: "2- The visitor will take a single room.",
              answer: "False",
            },
            { prompt: "3- The Wi-fi is free in the hotel.", answer: "True" },
            {
              prompt: "4- The visitor can pay in cash only.",
              answer: "False",
            },
            {
              prompt:
                "5- There is an automated teller machine in the hotel.",
              answer: "False",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Select the correct answer between brackets",
          variant: "mcq",
          items: [
            {
              prompt: "1- A room with air-conditioning costs …",
              options: ["$50", "$15"],
              answer: "$50",
            },
            {
              prompt: "2- The nearest ATM is in the …",
              options: ["shopping center", "hotel"],
              answer: "shopping center",
            },
            {
              prompt: "3- The visitor … have breakfast in the hotel.",
              options: ["can't", "can"],
              answer: "can't",
            },
            {
              prompt: "4- The visitor's room is on the … floor.",
              options: ["4th", "3rd"],
              answer: "4th",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening transcript · At the reception desk",
          intro:
            "This transcript stands in for the recording until the audio is supplied. All the answers above come from it.",
          paragraphs: [
            "Receptionist: Good evening. Welcome to the Blue River Hotel. How can I help you?",
            "Visitor: Good evening. I'd like a room for one night, please.",
            "Receptionist: Certainly. We have two kinds of room. A room with a fan is fifteen dollars. A room with air-conditioning is fifty dollars.",
            "Visitor: It's very hot today. I'll take the room with air-conditioning.",
            "Receptionist: Would you like a single room or a double room?",
            "Visitor: A double room, please. My brother is travelling with me.",
            "Receptionist: Of course. The Wi-fi is free in all the rooms.",
            "Visitor: Can I have breakfast in the hotel?",
            "Receptionist: I'm sorry, the restaurant is closed this week, so you can't have breakfast here. But there is a café next to the hotel.",
            "Visitor: That's fine. Can I pay by credit card?",
            "Receptionist: Yes, you can pay in cash or by card.",
            "Visitor: Good. Is there an ATM in the hotel?",
            "Receptionist: There isn't, but the nearest one is in the shopping centre, two minutes from here.",
            "Visitor: Thank you. And which floor is my room on?",
            "Receptionist: Your room is on the fourth floor. Here is your key — room 402.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Pronunciation · The sounds /s/ and /k/",
          intro:
            "In English the letter “c” is mostly pronounced as a /k/ sound, as in “cat”. We can also pronounce “c” as an /s/ sound if the letter after it is i, e or y, as in “city”. The letters c + k together make the sound /k/, as in duck, truck, clock, back.",
          image: {
            src: soundsPhoto,
            alt: "Two columns of words from the book: under the heading /s/ are face, juice, city, circle, icy; under the heading /k/ are corn, cat, cake, cook, cloud.",
            caption: "/s/: face · juice · city · circle · icy — /k/: corn · cat · cake · cook · cloud",
          },
          variant: "open",
          items: [
            {
              prompt:
                "1- Underline the /k/ sound in this sentence: “Take care not to make mistakes when you bake those cakes or you may get stomachache.”",
              answer:
                "The /k/ sounds are: Take, care, make, mistakes, bake, cakes, stomachache (the ch in stomachache is also /k/). The word “those” has no /k/.",
            },
            {
              prompt:
                "2- Choose the words that have the /s/ sound: close · cinema · come · practise · fancy · parcel · drank · cab · cup",
              answer:
                "cinema, practise, fancy, parcel — and close when it means “not far” (the adjective is /kləʊs/). The others have /k/: come, drank, cab, cup.",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Complete the paragraph: My Best Vacation",
          intro:
            "Complete the following paragraph with your own words. Read the two model answers, then write your own paragraph.",
          modelTitle: "The paragraph from the book",
          model: [
            "My Best Vacation",
            "The best ……… I had was two years ago. I ……… to Lattakia. I ……… in lots of different ………, including the blue beach and a really interesting place called Ras Al Ashmar.",
            "The scenery near Ras Al Ashmar is so ……………… There are very unusual mountains along the coast. I ……… some interesting places and I ……………… some wonderful people.",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "The best vacation I had was two years ago. I travelled to Lattakia with my family. We stayed in lots of different places, including the blue beach and a really interesting place called Ras Al Ashmar. The scenery near Ras Al Ashmar is so beautiful. There are very unusual mountains along the coast. I visited some interesting places and I met some wonderful people.",
                "We swam every morning before breakfast, and in the evening we ate fresh fish in a small restaurant near the sea. My little sister learned to swim on that trip, and she still talks about it. I took hundreds of photographs, and I put the best one on my bedroom wall so that I can remember that lovely week for ever.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "The best holiday I had was two years ago. I went to Lattakia by bus with my two best friends. I stayed in lots of different places, including the blue beach and a really interesting place called Ras Al Ashmar. The scenery near Ras Al Ashmar is so calm and green. There are very unusual mountains along the coast, and the sea is very clean there.",
                "I discovered some interesting places, and I made some wonderful people, who invited us to drink tea in their garden. In the evening we walked along the corniche and watched the fishing boats. I learned to cook fish with my friend's mother, and now I cook it at home every Friday. It was a simple holiday, but it is the one I remember best.",
              ],
            },
          ],
        },
        {
          kind: "heading",
          text: "Focus on Geography · Climate & Weather",
        },
        {
          kind: "exerciseGroup",
          title: "Geography · In pairs, ask and answer",
          intro: "Discuss these questions with your partner before you read the text.",
          variant: "open",
          items: [
            {
              prompt: "1- How is the climate in Syria?",
              answer:
                "Answers will vary. Example: Syria has a Mediterranean climate on the coast with hot dry summers and mild wet winters, and a drier continental climate inland, with cold winters in the mountains.",
            },
            {
              prompt: "2- Which weather would you prefer?",
              answer:
                "Answers will vary. Example: I prefer mild, sunny weather, because I can be outside without feeling too hot or too cold.",
            },
            {
              prompt: "3- Why is climate important when traveling?",
              answer:
                "Because it decides what clothes you pack, which season you choose, and which activities you can do — you cannot ski in the tropics, and you should not visit a desert in midsummer.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Climate & Weather",
          intro: "Read the text and do the tasks below.",
          paragraphs: [
            "The difference between weather and climate is a measure of time. Weather is what the conditions of the atmosphere are over a short period of time, and climate is how the atmosphere changes over relatively long periods of time.",
            "Sometimes the climate differs from one area to another in the same country, for example, Peru has a variety of climate types to choose where to go. It has the blue sky and sunshine of the tropical northern coast, the humid hot Amazon rainforest and the cold weather of the Andes, there is a climate to suit everyone's taste in Peru. On the other hand, some countries have moderate, cold or hot climate all over the year. For example, Portugal enjoys a warm temperate climate with wet winters and dry summers.",
          ],
        },
        {
          kind: "image",
          src: coastPhoto,
          alt: "A sunny coast with a golden beach, turquoise water and white houses on the cliff above, the kind of warm temperate climate described in the text.",
          caption: "A warm temperate coast",
        },
        {
          kind: "exerciseGroup",
          title: "Geography tasks · True or False",
          variant: "tf",
          items: [
            {
              prompt:
                "1- Climate is how the atmosphere “behaves” over short periods of time.",
              answer: "False",
            },
            {
              prompt: "2- Peru has the same climate in all its areas.",
              answer: "False",
            },
            { prompt: "3- The climate in Portugal is warm.", answer: "True" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Geography tasks · Write four sentences about the climate of Syria",
          intro:
            "Write four sentences describing the climate of Syria in the four seasons. These words may help you: warm · sunny · cold · moderate · windy · freezing · temperate.",
          image: {
            src: machuPicchuPhoto,
            alt: "The mountain-top ruins of Machu Picchu in Peru, with steep green peaks and a deep valley behind them.",
            caption: "The Andes: cold weather high above the rainforest",
          },
          variant: "open",
          items: [
            {
              prompt: "Spring",
              answer:
                "In spring the weather in Syria is moderate and often sunny, with some windy days.",
            },
            {
              prompt: "Summer",
              answer:
                "In summer it is very hot and sunny on the coast and in the desert, so people swim in the sea in the evening.",
            },
            {
              prompt: "Autumn",
              answer:
                "In autumn the temperature falls and the first rain arrives, so the weather becomes pleasant and mild.",
            },
            {
              prompt: "Winter",
              answer:
                "In winter it is cold and rainy in the cities and freezing in the mountains, where it sometimes snows.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Geography · Answer with “Yes” or “No”",
          variant: "open",
          items: [
            {
              prompt:
                "If the day before the day after the day before today was hotter than the day after the day before today, was the day before today hotter than today?",
              answer:
                "Yes. “The day before the day after the day before today” is today, and “the day after the day before today” is today as well — so the question compares today with today, and the day before today was hotter.",
            },
          ],
        },
        {
          kind: "heading",
          text: "Stories from Around the World · Teachers are Great Decision Makers",
        },
        {
          kind: "readingPassage",
          title: "Reading · Teachers are Great Decision Makers",
          intro: "Read the story and do the tasks below.",
          paragraphs: [
            "Helen Adams Keller was born a healthy child in Alabama, on June 27, 1880. At the age of 19 months, Helen became deaf and blind as a result of scarlet fever. As Helen grew from the time being a baby into childhood, she became wild. She would kick and scream when angry, and giggle when happy.",
            "Her family wanted their daughter to learn. They decided to help her and met the school's director who suggested a teacher who was called Ann Sullivan to work with Helen. Sullivan went to Keller's home in Alabama. Helen was six years old when Sullivan began to teach her finger spelling. She started by bringing Helen a doll to touch it and spell the word “doll”.",
            "At first, Keller refused to cooperate with Sullivan's instruction. Finally, Sullivan asked Helen's parents to allow her with Helen alone, so that Keller could concentrate only on Sullivan's instruction. Therefore, Sullivan and Helen moved to a nearby cottage.",
            "After a great struggle with Helen, a surprising event happened. Sullivan taught Keller the word “water”; she helped her make the connection between the object and the letters by taking Keller out to the water pump, and placing Keller's hand under the water. While Sullivan was flushing cool water over Keller's hand, she spelled out the word w-a-t-e-r. By nightfall, she had learned 30 words.",
            "Helen Keller overcame the difficult situation of being blind and deaf to become a famous American educator in the 20th century.",
          ],
        },
        {
          kind: "image",
          src: helenKellerPhoto,
          alt: "A black-and-white portrait of Helen Keller as a young woman, looking to the side.",
          caption: "Helen Keller",
        },
        {
          kind: "matchingExercise",
          title: "Story task 1 · Match the words to their definitions",
          intro: "Match the words in column A to their definitions in B.",
          rightPool: [
            "1- to succeed in dealing with a problem",
            "2- pass water by a sudden flow",
            "3- laugh in a silly way",
          ],
          pairs: [
            { left: "1- giggle", answer: "3- laugh in a silly way" },
            { left: "2- overcome", answer: "1- to succeed in dealing with a problem" },
            { left: "3- flushing", answer: "2- pass water by a sudden flow" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Story task 2 · Decide if the statements are True or False",
          image: {
            src: anneHelenPhoto,
            alt: "A black-and-white photograph of Ann Sullivan and Helen Keller sitting together outdoors: a young Helen leans towards her teacher, who is looking at her.",
            caption: "Ann Sullivan and Helen Keller",
          },
          variant: "tf",
          items: [
            {
              prompt: "1- Helen Keller was born in New York.",
              answer: "False — she was born in Alabama.",
            },
            {
              prompt: "2- She had scarlet fever at the age of two.",
              answer: "False — she was 19 months old.",
            },
            {
              prompt: "3- At first, Keller rejected to cooperate with Sullivan.",
              answer: "True",
            },
            {
              prompt: "4- Sullivan asked to be alone with Helen in a far cottage.",
              answer: "True",
            },
            {
              prompt:
                "5- Ann helped Keller to connect between the object and the letters by taking her out to the water.",
              answer: "True",
            },
          ],
        },
        {
          kind: "writingTask",
          title: "Story task 3 & 4 · Correct the false statements, then summarise",
          intro:
            "Correct the false statements and link the statements to summarise the story. Then tell your classmates the summary.",
          modelTitle: "Checklist for a summary",
          model: [
            "Say who the story is about and where it happens.",
            "Give the main events in order: first … then … finally …",
            "Correct the false statements instead of repeating them.",
            "Finish with the result: what Helen Keller became.",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Helen Keller was born in Alabama in 1880. At the age of nineteen months she became deaf and blind because of scarlet fever, and as she grew up she often kicked and screamed when she was angry. Her family wanted her to learn, so they found a teacher called Ann Sullivan. Sullivan came to the house and began teaching her finger spelling with a doll.",
                "At first Helen refused to cooperate. Therefore, Sullivan asked the parents to leave her alone with Helen, and the two of them moved to a small cottage near the house. One day, at the water pump, Sullivan put Helen's hand under the running water and spelled w-a-t-e-r into her other hand. Helen understood the connection between the object and the letters, and by that evening she had learned thirty words. Because of that decision, Helen Keller overcame her difficulties and became a famous American educator.",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "This story is about a girl called Helen Keller, who was born a healthy child in Alabama but lost her hearing and her sight at nineteen months old. She could not tell her family what she wanted, so she became wild and difficult. Her parents asked Ann Sullivan to teach her. Sullivan began with a doll, spelling the word into Helen's hand, but Helen refused to work with her at first.",
                "Sullivan decided that she needed to teach Helen alone, so they moved to a nearby cottage. There, at the water pump, she flushed cool water over Helen's hand while spelling the word w-a-t-e-r. That was the moment Helen understood that words name things, and by nightfall she had learned thirty words. It was a great decision by a great teacher, and Helen Keller later became a famous educator herself.",
              ],
            },
          ],
        },
        {
          kind: "image",
          src: iguazuLowPhoto,
          alt: "Iguazu Falls seen from above the river: brown-green water flows over a long rocky edge and falls in powerful white curtains, with forest on both banks.",
          caption: "The falls from the river side",
        },
      ],
    },

    /* ───────────────────────────── WORKBOOK ─────────────────────────────── */
    {
      key: "workbook",
      title: "Workbook",
      blocks: [
        {
          kind: "exerciseGroup",
          title: "Speaking · Work with your partner",
          intro: "Ask and answer the following questions.",
          variant: "open",
          items: [
            {
              label: "a",
              prompt: "Have you ever had a good holiday?",
              answer:
                "Answers will vary. Example: Yes, I had a very good holiday last summer.",
            },
            {
              label: "b",
              prompt: "Where did you go?",
              answer:
                "Answers will vary. Example: I went to the coast with my family.",
            },
            {
              label: "c",
              prompt: "What did you visit?",
              answer:
                "Answers will vary. Example: We visited an old castle and a famous beach.",
            },
            {
              label: "d",
              prompt: "Who did you go with?",
              answer: "Answers will vary. Example: I went with my parents and my cousin.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · Focus on Two Cities",
          intro: "Read the following text and do the tasks below.",
          paragraphs: [
            "Hi, my name is Sandra, and I come from Lebanon. I like to visit historical places. I am going to Granada, Spain. Granada is a great place to visit. It is a historical place and has lovely ancient ruins. Alhambra Palace is an ancient fortress and citadel located in Granada. It is an eight-century-old site which was named for the reddish walls and towers that surrounded the citadel.",
            "Hello, my name is Sarah, and I come from Iraq. I am going to Vancouver, Canada. Vancouver is the greatest city in the world! In the spring, you can ski in the mountains and swim in the ocean on the same day. It is a great place to walk. There are nice places to spend a sunny afternoon. Yaletown is a wonderful neighborhood. There are a lot of coffee shops, furniture stores, book stores and boutiques.",
          ],
        },
        {
          kind: "image",
          src: alhambraPhoto,
          alt: "A black-and-white photograph of the Alhambra in Granada: a long fortress wall with square towers and a tall watchtower, with mountains behind it.",
          caption: "The Alhambra, Granada",
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Answer the following questions",
          variant: "qa",
          items: [
            { prompt: "1- Where is Sandra from?", answer: "She is from Lebanon." },
            {
              prompt: "2- Why is Sandra going to visit Granada?",
              answer:
                "Because Granada is a great historical place with lovely ancient ruins, and she likes to visit historical places.",
            },
            {
              prompt: "3- How old is Alhambra Palace?",
              answer:
                "It is an eight-century-old site, so it is about eight hundred years old.",
            },
            {
              prompt: "4- Is Yaletown an entertaining place? Why?",
              answer:
                "Yes. It is a wonderful neighborhood with a lot of coffee shops, furniture stores, book stores and boutiques, and there are nice places to spend a sunny afternoon.",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Correct the wrong information",
          variant: "fill",
          items: [
            {
              prompt: "1- Alhambra Palace is a modern building.",
              answer: "Alhambra Palace is an ancient fortress and citadel.",
            },
            {
              prompt: "2- Alhambra Palace was named for its reddish doors.",
              answer:
                "Alhambra Palace was named for its reddish walls and towers.",
            },
            {
              prompt: "3- In Granada, you can go skiing and swimming on the same day.",
              answer:
                "In Vancouver, you can go skiing and swimming on the same day, not in Granada.",
            },
            {
              prompt:
                "4- It takes a long time to travel between Yaletown and Vancouver.",
              answer:
                "Yaletown is a neighborhood of Vancouver; it is a nearby area of the city, so it does not take a long time to travel between them.",
            },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Match the words with their definitions",
          intro: "Match the following words with their definitions.",
          rightPool: [
            "a- to move on snow or water for sport",
            "b- a small shop that sells clothes or other objects",
            "c- a place that is protected against attacks",
            "d- a castle",
            "e- a nearby area of a town or city",
          ],
          pairs: [
            { left: "1- fortress", answer: "c- a place that is protected against attacks" },
            { left: "2- citadel", answer: "d- a castle" },
            { left: "3- ski", answer: "a- to move on snow or water for sport" },
            {
              left: "4- neighborhood",
              answer: "e- a nearby area of a town or city",
            },
            {
              left: "5- boutique",
              answer: "b- a small shop that sells clothes or other objects",
            },
          ],
        },
        {
          kind: "grammarOverview",
          title: "Grammar · Reported speech and the past perfect",
          intro:
            "When we use reporting verbs like said and told, we change the tense of the verbs. Past simple in direct speech becomes past perfect in reported speech.",
          panels: [
            {
              title: "Direct → reported",
              use: [
                "Direct speech: “Vancouver was a great place to walk”, said Sarah.",
                "Reported speech: Sarah said (that) Vancouver had been a great place to walk.",
              ],
              examples: [
                {
                  label: "Past simple → past perfect",
                  lines: [
                    "“I was tired.” → He said (that) he had been tired.",
                    "“I went home.” → She said (that) she had gone home.",
                  ],
                },
                {
                  label: "Present perfect → past perfect",
                  lines: [
                    "“We've worked hard.” → They said (that) they had worked hard.",
                    "“I've never been here.” → She said (that) she had never been there.",
                  ],
                },
              ],
            },
            {
              title: "Past perfect",
              use: [
                "It is used to make it clear that one event happened before another one in the past.",
              ],
              clues: ["before", "after", "by the time", "already", "when"],
              examples: [
                {
                  label: "Affirmative",
                  lines: ["Our team had practised before they played the match."],
                },
                {
                  label: "Negative",
                  lines: ["Our team hadn't practised before they played the match."],
                },
                {
                  label: "Interrogative",
                  lines: ["Had our team practised before they played the match?"],
                },
              ],
              notes: [
                "tell needs a person: she told me (that) … · say does not: she said (that) …",
              ],
            },
          ],
          exerciseTitle: "B · Complete with the past perfect tense",
          exercises: [
            {
              prompt: "1- Before my dad arrived, I ........... my room. (clean)",
              answer: "had cleaned",
            },
            {
              prompt: "2- We reached the railway after the train ........... . (leave)",
              answer: "had left",
            },
            {
              prompt:
                "3- The kids .......... some ice-cream before they went back home. (have)",
              answer: "had had",
            },
            {
              prompt:
                "4- Laura repaired her glasses because her mother .......... them. (break)",
              answer: "had broken",
            },
            {
              prompt:
                "5- By the time the bell rang, I ......... already .......... working. (finish)",
              answer: "had … finished",
            },
          ],
          notes: [
            "With by the time, already usually stands between had and the past participle: I had already finished.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "C · Write the sentences in reported speech",
          variant: "fill",
          items: [
            {
              prompt: "1- “I learned English in 2012.” Sally said …",
              answer: "Sally said (that) she had learned English in 2012.",
            },
            {
              prompt: "2- “I did all my homework.” Hani said …",
              answer: "Hani said (that) he had done all his homework.",
            },
            {
              prompt: "3- “Someone took my book.” Samia said …",
              answer: "Samia said (that) someone had taken her book.",
            },
            {
              prompt: "4- “I was in France in 1993.” Ali said …",
              answer: "Ali said (that) he had been in France in 1993.",
            },
            {
              prompt: "5- “We haven't seen Omar for 15 years.” Ruba and Sana told us …",
              answer:
                "Ruba and Sana told us (that) they hadn't seen Omar for 15 years.",
            },
          ],
        },
        {
          kind: "readingPassage",
          title: "D · Read the dialogue, then complete the paragraph",
          intro:
            "Read the dialogue. Then complete the paragraph using reported speech.",
          paragraphs: [
            "Woman: Excuse me. I need some help.",
            "Me: Oh, Ok. I'm ready to help you.",
            "Woman: I've never been here before, and someone stole my purse this morning.",
            "Me: Well, I'm sorry. I haven't got any money.",
            "Woman: I don't want money. I'm trying to find the police station.",
            "Me: Well, I'm going that way.",
          ],
        },
        {
          kind: "exerciseGroup",
          title: "D · Complete the paragraph in reported speech",
          variant: "fill",
          items: [
            {
              prompt:
                "Yesterday, when I was in town, a woman came up to me. She looked worried and said she ......... some help.",
              answer: "needed",
            },
            {
              prompt:
                "I felt sorry for her, so I said I ......... happy to help her.",
              answer: "was",
            },
            {
              prompt:
                "She told me she ......... to the town before, and she said that someone ......... her purse that morning.",
              answer: "had never been … had stolen",
            },
            {
              prompt:
                "I said I ......... sorry but I ......... any money.",
              answer: "was … didn't have / hadn't got",
            },
            {
              prompt:
                "The woman said she ......... money. She said she ......... to find the police station. So I told her that I ......... that way.",
              answer: "didn't want … was trying … was going",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Carl's vacation",
          intro:
            "Listen to Carl talking to Lucy about his vacation, then do the tasks. The transcript below stands in for the recording.",
          image: {
            src: hotelLobbyPhoto,
            alt: "A hotel lobby seen through a large window: a checkered floor, a long reception counter with pendant lights, and trees outside.",
            caption: "The hotel where the story happens",
          },
          variant: "mcq",
          items: [
            {
              prompt: "1- Carl's vacation was in …",
              options: ["a. New York", "b. Hong Kong"],
              answer: "b. Hong Kong",
            },
            {
              prompt: "2- Carl left his credit card …",
              options: ["a. in an ATM", "b. at home"],
              answer: "a. in an ATM",
            },
            {
              prompt: "3- … found his card.",
              options: ["a. The police", "b. The card company"],
              answer: "b. The card company",
            },
            {
              prompt: "4- The credit card company cancelled the card …",
              options: [
                "a. so no one could use it",
                "b. but Carl could still use it",
              ],
              answer: "a. so no one could use it",
            },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Decide if the sentences are True or False",
          variant: "tf",
          items: [
            { prompt: "1- Carl's vacation was very good.", answer: "True" },
            {
              prompt: "2- Carl lost his credit card on the second day.",
              answer: "True",
            },
            {
              prompt: "3- The credit card was at the police station.",
              answer: "False",
            },
            { prompt: "4- Carl couldn't buy anything.", answer: "True" },
          ],
        },
        {
          kind: "readingPassage",
          title: "Listening transcript · Carl and Lucy",
          intro:
            "This transcript stands in for the recording until the audio is supplied.",
          paragraphs: [
            "Lucy: Hi Carl! How was your vacation in Hong Kong?",
            "Carl: The city was amazing, Lucy, but the vacation was not very good. Something terrible happened.",
            "Lucy: Oh no. What happened?",
            "Carl: On the second day, I used an ATM near my hotel and I left my credit card in the machine.",
            "Lucy: Did you go back for it?",
            "Carl: I did, but it wasn't there. I went to the police station, and they said nobody had handed it in.",
            "Lucy: So how did you pay for anything?",
            "Carl: I couldn't buy anything at all. I had no cash, and the card was gone. I telephoned the card company the next morning.",
            "Lucy: And what did they say?",
            "Carl: They cancelled the card at once, so no one could use it. They posted a new one to my home in New York, but that was two weeks later.",
            "Lucy: At least nobody took your money.",
            "Carl: That's true. The worst part was eating bread and water for four days!",
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · An invitation for one week's holiday",
          intro:
            "Write an invitation to your friends including a plan for one week's holiday. These ideas may help you: 1- the place to spend your holiday in; 2- the activities you are going to do; 3- things you need to take with you.",
          bank: ["in addition", "therefore", "first", "however", "on the other hand"],
          modelTitle: "Keep in mind",
          model: [
            "Linking words and phrases show how a sentence or paragraph relates to the previous one.",
            "in addition — to add information",
            "therefore — to show result",
            "first … — to order information",
            "however, on the other hand — to show contrast",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Dear friends,",
                "I hope you are all well. I am writing to invite you to spend one week of the summer holiday with me in Aleppo. First, we will meet at my house on Monday morning and travel together by bus. During the week, we are going to visit the old citadel, walk through the covered market and eat traditional food in a small restaurant. On Wednesday, we will go to the countryside for a picnic beside the river. In addition, we plan to swim in the pool every afternoon before dinner.",
                "You need to bring comfortable shoes, a hat, a swimming suit, a notebook and some money for souvenirs. However, you do not need to bring food, because my mother will cook for us every day. Please tell me before Friday if you can come. I am sure we will have a wonderful week together.",
                "Yours, Rana",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Dear Omar and Lina,",
                "Greetings from Tartous! I would like to invite you to spend a week with my family at the beach this summer. We are going to stay in a small house near the sea from the first of July. First, we will swim every morning and play football on the sand in the afternoon. Then, on the third day, we are going to take a boat to the island and have lunch there. On the last evening, we will make a fire on the beach and cook fish.",
                "You must take a towel, sun cream, a light jacket for the evening and your camera. In addition, bring a book, because the evenings are quiet and there is no television in the house. On the other hand, you do not need to bring any money, because everything is already paid for. Therefore, please answer this letter quickly so that I can book the boat tickets for all of us.",
                "Your friend, Samer",
              ],
            },
          ],
        },
      ],
    },

    /* ───────────────────────── VOCABULARY + GRAMMAR ─────────────────────── */
    {
      key: "vocabGrammar",
      title: "Vocabulary and Grammar",
      vocabulary: [
        { en: "destination", ar: "وجهة / مقصد" },
        { en: "monument", ar: "معلم أثري / نصب تذكاري" },
        { en: "located", ar: "واقع / موجود" },
        { en: "border", ar: "حدود" },
        { en: "border zone", ar: "منطقة حدودية" },
        { en: "rental car", ar: "سيارة مستأجرة" },
        { en: "agency", ar: "وكالة" },
        { en: "trekking", ar: "المشي لمسافات طويلة في الجبال" },
        { en: "canoeing", ar: "التجديف بالكانو" },
        { en: "waterfall", ar: "شلال" },
        { en: "stew", ar: "يخنة / طبق مطبوخ بالمرق" },
        { en: "seafood", ar: "مأكولات بحرية" },
        { en: "grilled", ar: "مشوي" },
        { en: "expert", ar: "خبير" },
        { en: "magnificent", ar: "رائع / فخم" },
        { en: "landmark", ar: "معلم بارز" },
        { en: "ancient", ar: "قديم / أثري" },
        { en: "ruins", ar: "أطلال / آثار" },
        { en: "fortress", ar: "حصن / قلعة" },
        { en: "citadel", ar: "قلعة / حصن في وسط المدينة" },
        { en: "tower", ar: "برج" },
        { en: "neighbourhood", ar: "حي / منطقة سكنية" },
        { en: "boutique", ar: "محل صغير لبيع الملابس" },
        { en: "ski", ar: "يتزلج على الثلج" },
        { en: "climate", ar: "مناخ" },
        { en: "weather", ar: "طقس" },
        { en: "humid", ar: "رطب" },
        { en: "tropical", ar: "استوائي" },
        { en: "temperate", ar: "معتدل" },
        { en: "moderate", ar: "معتدل (غير متطرف)" },
        { en: "rainforest", ar: "غابة مطيرة" },
        { en: "deaf", ar: "أصم" },
        { en: "blind", ar: "أعمى" },
        { en: "scarlet fever", ar: "الحمّى القرمزية" },
        { en: "cooperate", ar: "يتعاون" },
        { en: "giggle", ar: "يضحك ضحكة خفيفة" },
        { en: "overcome", ar: "يتغلب على / يتجاوز" },
        { en: "flushing", ar: "تدفق الماء / سكب الماء" },
        { en: "educator", ar: "مربٍّ / معلم" },
        { en: "invitation", ar: "دعوة" },
        { en: "in addition", ar: "بالإضافة إلى ذلك" },
        { en: "therefore", ar: "لذلك / وبالتالي" },
        { en: "however", ar: "لكن / مع ذلك" },
        { en: "on the other hand", ar: "من ناحية أخرى" },
        { en: "past perfect", ar: "الماضي التام" },
        { en: "reported speech", ar: "الكلام المنقول" },
        { en: "pronunciation", ar: "لفظ / نطق" },
        { en: "circle", ar: "دائرة" },
        { en: "juice", ar: "عصير" },
      ],
      grammar: [
        {
          title: "Past perfect",
          explanation:
            "Form: had + past participle for every person — I / you / he / she / it / we / they had travelled. Negative: hadn't + past participle. Question: Had + subject + past participle?\nIt makes clear that one event happened before another event in the past: When we arrived, the train had left.",
          examples: [
            {
              en: "Before my dad arrived, I had cleaned my room.",
              ar: "قبل أن يصل أبي كنت قد نظّفت غرفتي.",
            },
            {
              en: "Our team hadn't practised before they played the match.",
              ar: "لم يكن فريقنا قد تدرب قبل أن يلعب المباراة.",
            },
            {
              en: "Had our team practised before they played the match?",
              ar: "هل كان فريقنا قد تدرب قبل أن يلعب المباراة؟",
            },
            {
              en: "By the time the bell rang, I had already finished working.",
              ar: "بحلول الوقت الذي رنّ فيه الجرس كنت قد انتهيت من العمل.",
            },
          ],
        },
        {
          title: "Reported speech",
          explanation:
            "When we report what somebody said with said or told, the tense moves one step back: past simple → past perfect; present perfect → past perfect; present simple → past simple; will → would.\nPronouns change to match the new point of view, and tell needs a person: she told me (that) …",
          examples: [
            {
              en: "“Vancouver was a great place to walk”, said Sarah. → Sarah said (that) Vancouver had been a great place to walk.",
              ar: "«كانت فانكوفر مكاناً رائعاً للتنزه»، قالت سارة. ← قالت سارة إن فانكوفر كانت مكاناً رائعاً للتنزه.",
            },
            {
              en: "“I went home early.” → She said she had gone home early.",
              ar: "«ذهبت إلى البيت مبكراً». ← قالت إنها كانت قد ذهبت إلى البيت مبكراً.",
            },
            {
              en: "“We haven't seen Omar for 15 years.” → They told us they hadn't seen Omar for 15 years.",
              ar: "«لم نرَ عمر منذ 15 سنة». ← أخبرونا أنهم لم يروا عمر منذ 15 سنة.",
            },
          ],
        },
        {
          title: "Linking words in a letter or paragraph",
          explanation:
            "Linking words show how one sentence or paragraph relates to the previous one. Use in addition to add information, therefore to show a result, first / then / finally to order information, and however / on the other hand to show contrast.",
          examples: [
            {
              en: "You need comfortable shoes. In addition, bring a hat and a swimming suit.",
              ar: "تحتاج حذاءً مريحاً. بالإضافة إلى ذلك، أحضر قبعة ولباس سباحة.",
            },
            {
              en: "Everything is already paid for; therefore, you do not need money.",
              ar: "كل شيء مدفوع مسبقاً؛ لذلك لا تحتاج إلى مال.",
            },
            {
              en: "The hotel is cheap. However, it has no restaurant.",
              ar: "الفندق رخيص. لكن لا يوجد فيه مطعم.",
            },
          ],
        },
        {
          title: "Pronouncing c: /s/ and /k/",
          explanation:
            "The letter c is usually /k/ (cat, corn, cook). It is /s/ when the next letter is i, e or y (city, face, icy, circle). The letters c + k together are always /k/ (duck, clock, back).",
          examples: [
            { en: "/s/: face, juice, city, circle, icy, cinema, parcel.", ar: "‏/s/: face, juice, city, circle, icy, cinema, parcel." },
            { en: "/k/: corn, cat, cake, cook, cloud, come, cab, cup.", ar: "‏/k/: corn, cat, cake, cook, cloud, come, cab, cup." },
          ],
        },
      ],
    },

    /* ───────────────────────────── LESSON TEST ──────────────────────────── */
    {
      key: "test",
      title: "Lesson Test",
      blocks: [
        {
          kind: "quiz",
          title: "Lesson Test · Unit 4 · Interesting Destinations",
          intro:
            "Ten multiple-choice questions based on the Student's Book (pages 26–31) and the Workbook (pages 14–17).",
          questions: [
            {
              prompt: "Iguazu Falls are located on …",
              options: ["the Argentina River", "the Iguazu River", "the Paraguay River"],
              answer: "the Iguazu River",
              explanation:
                "The text says the Falls are located on the Iguazu River, in an area shared by three countries.",
            },
            {
              prompt: "How can you reach the city Foz do Iguacu?",
              options: ["By bus only", "By plane or bus only", "By plane, bus or car"],
              answer: "By plane, bus or car",
              explanation:
                "Both cities have airports, bus stations and rental car agencies.",
            },
            {
              prompt: "A rental car is a car that you …",
              options: [
                "buy for a long time",
                "pay money to use for a period of time",
                "borrow from a friend for free",
              ],
              answer: "pay money to use for a period of time",
              explanation: "This is the definition given in the Key words box.",
            },
            {
              prompt: "Which activity is NOT mentioned for Iguazu National Park?",
              options: ["A trekking tour", "A helicopter ride", "A skiing lesson"],
              answer: "A skiing lesson",
              explanation:
                "The park offers trekking, helicopter rides and canoeing.",
            },
            {
              prompt: "Complete: “Our team had practised before they played the match.” This sentence is in the …",
              options: ["past perfect", "present perfect", "past simple"],
              answer: "past perfect",
              explanation: "had + past participle is the past perfect.",
            },
            {
              prompt: "Choose the correct reported sentence: “I went home early,” said Sarah.",
              options: [
                "Sarah said she went home early.",
                "Sarah said she had gone home early.",
                "Sarah said she has gone home early.",
              ],
              answer: "Sarah said she had gone home early.",
              explanation:
                "Past simple in direct speech becomes past perfect in reported speech.",
            },
            {
              prompt: "A room with air-conditioning at the hotel costs …",
              options: ["$15", "$50", "$402"],
              answer: "$50",
              explanation:
                "The fan room is $15 and the room with air-conditioning is $50.",
            },
            {
              prompt: "Alhambra Palace in Granada was named for its …",
              options: ["reddish walls and towers", "green gardens", "white doors"],
              answer: "reddish walls and towers",
              explanation:
                "The Workbook text says it was named for the reddish walls and towers that surrounded the citadel.",
            },
            {
              prompt: "In which word is the letter “c” pronounced /s/?",
              options: ["corn", "city", "cook"],
              answer: "city",
              explanation:
                "“c” is /s/ before i, e or y — city, face, circle — and /k/ elsewhere.",
            },
            {
              prompt: "Helen Keller became deaf and blind as a result of …",
              options: ["a car accident", "scarlet fever", "a fire"],
              answer: "scarlet fever",
              explanation:
                "At the age of 19 months she became deaf and blind as a result of scarlet fever.",
            },
          ],
        },
      ],
    },
  ],
};
