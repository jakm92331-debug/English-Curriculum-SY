import type { Lesson } from "./curriculum";
import cityCabPhoto from "../assets/g8-l3-city-cab.jpg";
import transportForms from "../assets/g8-l3-transport.jpg";

export const GRADE_8_LESSON_3: Lesson = {
  id: "g8-l3",
  number: 3,
  title: "Unit 3 · Journeys Around the World",
  sections: [
    {
      key: "book",
      title: "Student's Book",
      blocks: [
        {
          kind: "heading",
          text: "Unit 3 · Let's Discover",
        },
        {
          kind: "paragraph",
          text: "In this unit, you will talk about forms of transport, read about a journey to Spain, revise the present perfect and reported speech, listen to an invention story, and complete an email about a trip.",
        },
        {
          kind: "exerciseGroup",
          title: "Speaking · Forms of transport",
          intro: "Look at the forms of transport, then ask your partner.",
          image: {
            src: transportForms,
            alt: "Nine forms of transport: aircraft, cable car, cruise ship, ferry, hot-air balloon, hovercraft, motorbike, scooter, and helicopter.",
            caption: "Aircraft · cable car · cruise ship · ferry · hot-air balloon · hovercraft · motorbike · scooter · helicopter",
          },
          variant: "open",
          items: [
            { prompt: "How many means of transportation can you see?", answer: "There are nine forms of transport." },
            { prompt: "Which transport do you like to travel by?", answer: "Answers will vary. Example: I like travelling by aircraft because it is fast." },
            { prompt: "In your opinion, what is the best way to travel? Why?", answer: "Answers will vary. Give a transport choice and a reason." },
            { prompt: "Which one would be the fastest, the cheapest, the most comfortable, and the safest?", answer: "Answers will vary. Example: A scooter may be the fastest way across a large city; a ferry may be the safest." },
            { prompt: "What do you usually pack when you go away for a short trip?", answer: "Answers will vary. Example: I pack clothes, toiletries, and my passport." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · My Amazing Journey",
          intro: "Read the text, then do the tasks below.",
          paragraphs: [
            "People need to interact and communicate with others. Travel is a means of amusement and enjoyment that allows interaction among people.",
            "I would like to share with you a journey to Spain accompanied by my family. The tourist company had done an amazing job. It organized the trip and confirmed the dates and places that we were going to visit in Spain. Our flight tickets showed that we needed two hours to reach our destination, which is about 800 kilometers.",
            "Upon arrival, a bus was waiting to drive us to the hotel. We enjoyed the beautiful views and lots of amazing things on our way to the hotel. We passed through a mountainous area with many high volcanic mountains. After checking in our rooms, we headed to a small restaurant which served delicious traditional food. The view from the restaurant was great.",
            "During the three-day trip, we visited various ancient sites and old markets and we bought nice souvenirs for our friends. Besides, we met people from different nationalities and we learnt about various traditions and cultures. That amazing trip has increased our knowledge about the world. At the end of the trip, we thanked the trip supervisor and the tourism company for their great efforts.",
          ],
          keyWords: ["amusement", "interaction", "accompanied", "confirmed", "arrival", "souvenirs"],
        },
        {
          kind: "glossary",
          title: "Key words from the reading",
          items: [
            { term: "amusement", meaning: "fun or pleasure" },
            { term: "interaction", meaning: "the act of communicating with somebody" },
            { term: "accompanied", meaning: "travelled or went somewhere with somebody" },
            { term: "confirm", meaning: "show that something is true or correct" },
            { term: "arrival", meaning: "the act of coming or being brought to a place" },
            { term: "souvenir", meaning: "something you buy to remind yourself of a place" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Answer the questions",
          variant: "qa",
          items: [
            { prompt: "Why is travelling an interesting activity?", answer: "Travel is a means of amusement and enjoyment that allows interaction among people." },
            { prompt: "Who did the travellers contact to confirm the date and the place of the trip?", answer: "They contacted the tourist company, which organized the trip and confirmed the dates and places." },
            { prompt: "What kind of food did the restaurant serve?", answer: "It served delicious traditional food." },
            { prompt: "How long did the trip last?", answer: "The trip lasted three days." },
            { prompt: "What did they see on their way?", answer: "They saw beautiful views and many high volcanic mountains in a mountainous area." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Choose the correct answer",
          variant: "mcq",
          items: [
            { prompt: "The writer travelled with his …", options: ["teachers", "friends", "family"], answer: "family" },
            { prompt: "The distance to the destination was about …", options: ["eighty kilometres", "eighty metres", "forty kilometres"], answer: "eighty kilometres" },
            { prompt: "They were … the efforts of the company and trip supervisor.", options: ["unsatisfied with", "upset about", "grateful for"], answer: "grateful for" },
          ],
        },
        {
          kind: "wordBankExercise",
          title: "Vocabulary · Complete the sentences",
          intro: "Find the bold words in the reading text and use them to complete each sentence.",
          bank: ["arrival", "accompanied", "confirmed", "interaction", "souvenirs", "amusement"],
          items: [
            { prompt: "Her eyes twinkled with …", answer: "amusement" },
            { prompt: "It has been … that our next flight will be next month.", answer: "confirmed" },
            { prompt: "The company apologized for the late … of the train.", answer: "arrival" },
            { prompt: "I bought some models of Eiffel Tower as … of Paris.", answer: "souvenirs" },
            { prompt: "Children under 14 should be … by an adult.", answer: "accompanied" },
            { prompt: "The … between teachers and students is very important to make learning easier.", answer: "interaction" },
          ],
        },
        {
          kind: "grammarOverview",
          title: "Grammar · Present perfect and reported speech",
          intro: "Revise the present perfect tense and how to report what somebody said.",
          panels: [
            {
              title: "Present perfect · Find Somebody Who",
              use: ["Use have/has + past participle for experiences and events connected with the present."],
              examples: [
                { label: "Ask a classmate", lines: ["Have you eaten breakfast?", "Have you met someone famous?", "Have you won a competition before?", "Have you climbed a mountain?", "Have you flown in an airplane?", "Have you been on a ship?", "Have you bought something expensive?"] },
                { label: "Report a finding", lines: ["Firas has been to France."] },
              ],
            },
            {
              title: "Reported speech",
              use: ["When reporting another person's words, the verb tense usually moves back: present simple → past simple; present continuous → past continuous; present perfect → past perfect.", "Pronouns and possessive adjectives change to match the speaker and listener. Say/tell and time or place words may also change when needed."],
              examples: [
                { label: "Examples", lines: ["Direct: I like ice cream. → She said (that) she liked ice cream.", "Direct: I am working in London. → She said (that) she was working in London.", "Direct: I haven't seen Julie. → She said (that) she hadn't seen Julie."] },
              ],
            },
          ],
          exerciseTitle: "Reported speech · Choose the correct words",
          exercises: [
            { prompt: "Jim said that he had forgotten to bring (his / my) lunch with him.", answer: "his" },
            { prompt: "My parents told me that they (would be / will be) home soon.", answer: "would be" },
            { prompt: "He told his father that he would clean the car (the following day / tomorrow).", answer: "the following day" },
            { prompt: "Gary said that he (has finished / had finished) reading the story.", answer: "had finished" },
            { prompt: "My sister said that she (is preparing / was preparing) for the exam.", answer: "was preparing" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Hie Liang's innovation · Choose the correct answer",
          intro: "Look at the picture. Listen to a man talking about an innovation, then do the tasks.",
          image: {
            src: cityCabPhoto,
            alt: "A traveller riding a motorized suitcase, the City Cab invention described in the listening task.",
            caption: "The City Cab: a suitcase that can be ridden like a small vehicle.",
          },
          variant: "mcq",
          items: [
            { prompt: "Hie Liang, who is from …, has invented a motorbike.", options: ["Syria", "China", "England"], answer: "China" },
            { prompt: "Hie Liang has invented a suitcase; he has called it the …", options: ["Bike", "Scooter", "City Cab"], answer: "City Cab" },
            { prompt: "Hie Liang's invention can travel up to …", options: ["30 km", "90 km", "60 km"], answer: "60 km" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Hie Liang's innovation · True or False",
          variant: "tf",
          items: [
            { prompt: "Hie Liang is an engineer.", answer: "True" },
            { prompt: "Getting to the airport can be an unpleasant experience.", answer: "True" },
            { prompt: "Hie Liang's invention is powered by an engine.", answer: "False" },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · Complete an email about a trip",
          intro: "Complete the email about a trip you have made using suitable sequencers.",
          bank: ["While", "Finally", "First", "Then"],
          modelTitle: "Email frame from the Student's Book",
          model: [
            "Hi Mohammed,",
            "I've just got back from my trip to South Africa. It was great. ______, we flew to Greece. We visited some of the islands. ______, we took a boat down the river for two weeks. We saw lots of interesting animals and plants. ______ we were travelling by boat, it started raining heavily and unfortunately my bag dropped into the water. ______ we caught the plane back home. I loved the trip, but I got sad because I lost my passport. It was a disaster.",
            "Write soon.\nLove,\nSally",
          ],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Hi Mohammed,\nI've just got back from my trip to South Africa. It was great. First, we flew to Greece. We visited some of the islands. Then, we took a boat down the river for two weeks. We saw lots of interesting animals and plants. While we were travelling by boat, it started raining heavily and unfortunately my bag dropped into the water. Finally we caught the plane back home. I loved the trip, but I got sad because I lost my passport. It was a disaster.\nWrite soon.\nLove,\nSally",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Dear Fadi,\nHow are you? I have just returned from an amazing journey to Jordan, and I want to tell you about it. First, we travelled by bus to Petra. The ancient city was more beautiful than any photograph I had seen. Then, we rode a horse through the narrow valley and watched the sunset from a high place. Last of all, we spent a night in the desert, where we ate traditional food and listened to Bedouin stories. While we were sitting around the fire, the sky was full of bright stars. I felt very lucky because I learned so much about history and nature. I will never forget this trip.\nBye,\nSami",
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
          title: "Speaking · Discuss travel",
          intro: "Work in pairs. Discuss these questions.",
          variant: "open",
          items: [
            { prompt: "When you travel abroad, do you try to learn about the place, culture, or language? Why?", answer: "Answers will vary. Example: Yes, because learning about a place helps me understand its people." },
            { prompt: "Do you enjoy visiting tourist areas, old cities, or new cities? Why?", answer: "Answers will vary. Give a preference and a reason." },
          ],
        },
        {
          kind: "readingPassage",
          title: "Reading · My Favourite Country",
          intro: "Read the text and do the tasks below.",
          paragraphs: [
            "Last summer, my family and I had the opportunity to travel and discover the beautiful continent of Australia. It was not an easy choice among the other beautiful places in the world, but this country has always fascinated us with its culture. In fact, Australia is one of the richest continents and is also one of the largest countries in the world. It is located in the southern hemisphere, and all its states use the Australian dollar. Australian English is the national and popular language of the country. It is similar to English in grammar and spelling with some notable exceptions.",
            "When my parents learned about wonders of Australia that awaited us, they immediately bought airline tickets. We woke up early in the morning to catch a direct flight to Australia. The flight lasted about 20 hours. Finally, we arrived in Sydney and settled in a hotel.",
            "The next day, we visited the Opera House, which had beautiful architecture. It was a perfect day. In the afternoon we went to Taronga Zoo to see the famous Australian animals like kangaroos and koalas. The following days, we enjoyed the beaches, shopping centres and beautiful museums of Sydney. Unfortunately, we had to prepare our luggage to return home to Montreal before I could realize that our seven-day vacation had already passed.",
          ],
          keyWords: ["opportunity", "continent", "fascinated", "hemisphere", "exceptions", "settled"],
        },
        {
          kind: "glossary",
          title: "Workbook · Key words",
          items: [
            { term: "opportunity", meaning: "a chance to do something" },
            { term: "continent", meaning: "a large mass of land" },
            { term: "fascinated", meaning: "attracted to something" },
            { term: "hemisphere", meaning: "a half of the Earth" },
            { term: "exceptions", meaning: "things that are not included" },
            { term: "settled", meaning: "stayed" },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · Answer the questions",
          variant: "qa",
          items: [
            { prompt: "Why did the family choose travelling to Australia?", answer: "They were fascinated by Australia's culture and the wonders of Australia." },
            { prompt: "Who bought the airline tickets?", answer: "The narrator's parents bought the airline tickets." },
            { prompt: "Where did they settle when they arrived in Sydney?", answer: "They settled in a hotel." },
            { prompt: "Which animals did they see?", answer: "They saw kangaroos and koalas at Taronga Zoo." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reading tasks · True or False",
          variant: "tf",
          items: [
            { prompt: "It was an easy choice to travel to Australia.", answer: "False" },
            { prompt: "Australia is one of the poorest continents in the world.", answer: "False" },
            { prompt: "The flight lasted about 20 days.", answer: "False — it lasted about 20 hours." },
            { prompt: "They went to visit the Opera House on the second day.", answer: "True" },
          ],
        },
        {
          kind: "matchingExercise",
          title: "Vocabulary · Complete the crossword clues",
          intro: "Match each clue with a key word from the reading.",
          rightPool: ["settled", "continent", "hemisphere", "opportunity", "fascinated", "exceptions"],
          pairs: [
            { left: "Across · stayed", answer: "settled" },
            { left: "Across · a large mass of land", answer: "continent" },
            { left: "Down · a half of the Earth", answer: "hemisphere" },
            { left: "Down · a chance to do something", answer: "opportunity" },
            { left: "Down · attracted to something", answer: "fascinated" },
            { left: "Down · something that is not included", answer: "exceptions" },
          ],
        },
        {
          kind: "grammarOverview",
          title: "Workbook Grammar · Present perfect and reported speech",
          intro: "Review the form and complete the textbook practice.",
          panels: [
            {
              title: "Present perfect",
              use: ["Use have/has + past participle for an event that started in the past and whose effect continues now, or an event that started in the past and is still going on."],
              examples: [
                { label: "Forms", lines: ["Affirmative: I/you/we/they have seen; he/she/it has seen.", "Negative: I/you/we/they haven't seen; he/she/it hasn't seen.", "Questions: Have they seen the film? Has she seen the film?"] },
                { label: "Workbook examples", lines: ["We (buy) have bought a new lamp.", "We haven't planned our holiday yet.", "Where have you been? I haven't seen you for ages.", "She hasn't seen him for a long time.", "School has just started.", "Has he spoken to his boss lately?"] },
              ],
            },
            {
              title: "Reported speech",
              use: ["Reported speech commonly backshifts present simple to past simple, present continuous to past continuous, and present perfect to past perfect. Pronouns and possessives change to fit the new speaker."],
              examples: [
                { label: "Workbook examples", lines: ["I like ice cream. → She said (that) she liked ice cream.", "I am working in London. → She said (that) she was working in London.", "I haven't seen Julie. → She said (that) she hadn't seen Julie."] },
              ],
              notes: ["Pronoun changes in context: I → he/she; we → they; you → I/we; us → them; our → their; me → him/her; my → his/her."] ,
            },
          ],
          exerciseTitle: "Present perfect · Put the verbs into the correct form",
          exercises: [
            { prompt: "We (not / plan) … our holiday yet.", answer: "We haven't planned our holiday yet." },
            { prompt: "Where (you / be) …? I haven't seen you for ages.", answer: "Where have you been?" },
            { prompt: "She (not / see) … him for a long time.", answer: "She hasn't seen him for a long time." },
            { prompt: "School (just / start) …", answer: "School has just started." },
            { prompt: "(he / speak) … to his boss lately?", answer: "Has he spoken to his boss lately?" },
            { prompt: "She said (her / she) went early.", answer: "She said she went early." },
            { prompt: "He said (we / he) was going to Canada.", answer: "He said he was going to Canada." },
            { prompt: "They said they (spent / spend) a nice holiday.", answer: "They said they spent a nice holiday." },
            { prompt: "They told me that they (took / take) (they / their) grandchildren on holiday.", answer: "They told me that they took their grandchildren on holiday." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Reported speech · Rewrite the sentences",
          variant: "open",
          items: [
            { prompt: "Sally: ‘I always forget my things.’ Report Sally's words.", answer: "Sally said (that) she always forgot her things." },
            { prompt: "Hani: ‘I work very hard at school.’ Report Hani's words.", answer: "Hani said (that) he worked very hard at school." },
            { prompt: "Samia and Nada: ‘Our class is going to the museum.’ Report their words.", answer: "Samia and Nada said (that) their class was going to the museum." },
            { prompt: "Ali: ‘I have a headache.’ Report Ali's words.", answer: "Ali said (that) he had a headache." },
            { prompt: "Ruba and Sana: ‘We are having lunch at our house on Saturday.’ Report their words.", answer: "Ruba and Sana said (that) they were having lunch at their house on Saturday." },
          ],
        },
        {
          kind: "exerciseGroup",
          title: "Listening · Sami and Sally's journeys",
          intro: "Listen to Sami and Sally speaking about their journeys to some countries and do the tasks.",
          variant: "open",
          items: [
            { prompt: "True or False: Sami said that they knew nothing about other cultures.", answer: "Use the listening recording to decide." },
            { prompt: "True or False: Sami travelled with his family to Bahrain only.", answer: "Use the listening recording to decide." },
            { prompt: "True or False: Sally stayed at home.", answer: "Use the listening recording to decide." },
            { prompt: "Which places did Sally visit: Egypt and Lebanon, Yemen and Syria, or Yemen and Jordan?", answer: "Use the listening recording to choose." },
            { prompt: "Sami is careless of, interested in, or annoyed about knowing new cultures?", answer: "Use the listening recording to choose." },
            { prompt: "Sami will tell his parents, neighbours, or friends to visit the Dead Sea next year?", answer: "Use the listening recording to choose." },
          ],
        },
        {
          kind: "writingTask",
          title: "Writing · An email about a journey",
          intro: "Write an email to a friend about a journey you had. Begin with Dear … and ‘How are you?’, use First, Then, and Last of all to put ideas in order, and finish with Bye.",
          modelTitle: "Planning checklist",
          model: ["Dear …,", "How are you?", "First, …", "Then, …", "Last of all, …", "Bye, …"],
          models: [
            {
              title: "Model Answer 1",
              content: [
                "Dear Ruba,\nHow are you? I have just come back from a journey to Lebanon with my family, and I want to tell you about it. First, we drove to Beirut early in the morning. The road along the sea was wonderful, and we stopped many times to take photographs. Then, we visited the old city of Byblos and walked through its ancient markets. We bought some small souvenirs for our friends. Last of all, we took a boat to a little island near the coast. While we were sailing, we saw dolphins jumping beside the boat. I felt so excited that I forgot to eat my lunch! It was a tiring but beautiful day. Bye,\nSami",
              ],
            },
            {
              title: "Model Answer 2",
              content: [
                "Dear Lina,\nHow are you? I had a great trip to Turkey last week. First, we flew to Istanbul and stayed in a small hotel near the Blue Mosque. Then, we spent a whole day at Topkapi Palace, where we learned about the sultans and saw amazing old clothes and jewels. Last of all, we sailed across the Bosphorus and watched the sunset between two continents. While we were on the boat, my little brother dropped his hat into the water. We laughed a lot, and a kind passenger gave him a new one. I loved the journey because every place had a new story.\nBye,\nOmar",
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
        { en: "amusement", ar: "تسلية / متعة" },
        { en: "interaction", ar: "تفاعل" },
        { en: "accompanied", ar: "مُرافَق" },
        { en: "confirm", ar: "يؤكد" },
        { en: "arrival", ar: "وصول" },
        { en: "souvenir", ar: "تذكار" },
        { en: "opportunity", ar: "فرصة" },
        { en: "continent", ar: "قارة" },
        { en: "fascinated", ar: "مفتون / منجذب" },
        { en: "hemisphere", ar: "نصف الكرة الأرضية" },
        { en: "exception", ar: "استثناء" },
        { en: "settled", ar: "أقام / استقر" },
        { en: "traditional", ar: "تقليدي" },
        { en: "ancient", ar: "قديم / أثري" },
        { en: "nationality", ar: "جنسية" },
        { en: "culture", ar: "ثقافة" },
        { en: "sequencer", ar: "أداة ترتيب الأحداث" },
        { en: "reported speech", ar: "الكلام المنقول" },
        { en: "present perfect", ar: "المضارع التام" },
      ],
      grammar: [
        {
          title: "Present perfect",
          explanation: "Form: have/has + past participle. Use it for experiences or events that began in the past and continue or have a present result. Negative: haven't/hasn't + past participle. Question: Have/Has + subject + past participle?",
          examples: [
            { en: "Firas has been to France.", ar: "ذهب فراس إلى فرنسا (في تجربة سابقة)." },
            { en: "We haven't planned our holiday yet.", ar: "لم نخطط لعطلتنا بعد." },
            { en: "Has he spoken to his boss lately?", ar: "هل تحدث إلى مديره مؤخراً؟" },
          ],
        },
        {
          title: "Reported speech",
          explanation: "When reporting words, backshift the tense when appropriate: present simple → past simple; present continuous → past continuous; present perfect → past perfect. Change pronouns and possessive adjectives to match the new point of view; time and place expressions may also change.",
          examples: [
            { en: "‘I like ice cream.’ → She said (that) she liked ice cream.", ar: "«أحب المثلجات». ← قالت إنها تحب المثلجات." },
            { en: "‘I am working in London.’ → She said (that) she was working in London.", ar: "«أعمل في لندن». ← قالت إنها كانت تعمل في لندن." },
            { en: "‘I haven't seen Julie.’ → She said (that) she hadn't seen Julie.", ar: "«لم أرَ جولي». ← قالت إنها لم تكن قد رأت جولي." },
          ],
        },
        {
          title: "Sequencers in a trip email",
          explanation: "Use First, Then, and Finally / Last of all to show the order of events. Use While for two things happening at the same time.",
          examples: [
            { en: "First, we flew to Greece. Then we visited some islands.", ar: "أولاً سافرنا بالطائرة إلى اليونان. ثم زرنا بعض الجزر." },
            { en: "While we were travelling by boat, it started raining.", ar: "بينما كنا نسافر بالقارب، بدأ المطر." },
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
          title: "Lesson Test · Unit 3 · Journeys Around the World",
          intro: "Ten multiple-choice questions based on the Student's Book and Workbook lesson.",
          questions: [
            { prompt: "How long did the journey to Spain last?", options: ["Two hours", "Three days", "Seven days"], answer: "Three days", explanation: "The passage says, ‘During the three-day trip’." },
            { prompt: "What food did the restaurant in Spain serve?", options: ["Fast food", "Traditional food", "Seafood only"], answer: "Traditional food" },
            { prompt: "A souvenir is …", options: ["a ticket for a journey", "something bought to remember a place", "a traditional meal"], answer: "something bought to remember a place" },
            { prompt: "The travellers were … the company's efforts.", options: ["grateful for", "upset about", "unsatisfied with"], answer: "grateful for" },
            { prompt: "Which sentence is in the present perfect?", options: ["She has climbed a mountain.", "She climbed a mountain yesterday.", "She is climbing a mountain."], answer: "She has climbed a mountain." },
            { prompt: "Choose the correct reported sentence: ‘I like ice cream,’ she said.", options: ["She said she likes ice cream.", "She said she liked ice cream.", "She said I liked ice cream."], answer: "She said she liked ice cream." },
            { prompt: "Hie Liang is from …", options: ["Syria", "China", "England"], answer: "China" },
            { prompt: "What is the name of Hie Liang's suitcase invention?", options: ["City Cab", "Air Cab", "Travel Bike"], answer: "City Cab" },
            { prompt: "The Workbook family settled in …", options: ["a hotel in Sydney", "a hotel in Montreal", "a hotel in Cairo"], answer: "a hotel in Sydney" },
            { prompt: "Which sequencer shows two actions happening at the same time?", options: ["Finally", "First", "While"], answer: "While" },
          ],
        },
      ],
    },
  ],
};
