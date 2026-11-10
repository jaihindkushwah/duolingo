import { Lesson } from "@/types/learning";

export const LESSONS: Lesson[] = [
  // =========================================================================
  // SPANISH - UNIT 1: FOUNDATIONS & GREETINGS
  // =========================================================================
  {
    id: "es-unit-1-lesson-1",
    unitId: "es-unit-1",
    languageId: "es",
    order: 1,
    title: "Hello & Polite Basics",
    description: "Learn the essential greetings and polite magic words everyone uses in Spain and Latin America.",
    type: "standard",
    xpReward: 15,
    estimatedMinutes: 4,
    goals: [
      "Greet people warmly at any time of day",
      "Say please and thank you with natural pronunciation",
      "Politely say goodbye",
    ],
    vocabulary: [
      {
        id: "vocab-es-hola",
        word: "hola",
        translation: "hello",
        phonetic: "OH-lah",
        partOfSpeech: "greeting",
        exampleSentence: "¡Hola! ¿Cómo estás?",
        exampleTranslation: "Hello! How are you?",
        audioText: "Hola",
      },
      {
        id: "vocab-es-buenos-dias",
        word: "buenos días",
        translation: "good morning",
        phonetic: "BWEH-nohs DEE-ahs",
        partOfSpeech: "greeting",
        exampleSentence: "Buenos días, señor López.",
        exampleTranslation: "Good morning, Mr. Lopez.",
        audioText: "Buenos días",
      },
      {
        id: "vocab-es-por-favor",
        word: "por favor",
        translation: "please",
        phonetic: "pohr fah-VOHR",
        partOfSpeech: "phrase",
        exampleSentence: "Un café, por favor.",
        exampleTranslation: "A coffee, please.",
        audioText: "Por favor",
      },
      {
        id: "vocab-es-gracias",
        word: "gracias",
        translation: "thank you",
        phonetic: "GRAH-syahs",
        partOfSpeech: "phrase",
        exampleSentence: "Muchas gracias por tu ayuda.",
        exampleTranslation: "Thank you very much for your help.",
        audioText: "Gracias",
      },
      {
        id: "vocab-es-adios",
        word: "adiós",
        translation: "goodbye",
        phonetic: "ah-DYOHS",
        partOfSpeech: "greeting",
        exampleSentence: "Adiós, ¡hasta mañana!",
        exampleTranslation: "Goodbye, see you tomorrow!",
        audioText: "Adiós",
      },
    ],
    phrases: [
      {
        id: "phrase-es-1",
        phrase: "¡Hola! ¿Cómo estás?",
        translation: "Hello! How are you?",
        phonetic: "OH-lah, KOH-moh ehs-TAHS?",
        context: "Casual greeting between friends or friendly acquaintances.",
        breakdown: [
          { word: "Hola", meaning: "Hello" },
          { word: "Cómo", meaning: "How" },
          { word: "estás", meaning: "you are" },
        ],
      },
      {
        id: "phrase-es-2",
        phrase: "Muchas gracias",
        translation: "Thank you very much",
        phonetic: "MOO-chahs GRAH-syahs",
        context: "Used to show genuine gratitude.",
        breakdown: [
          { word: "Muchas", meaning: "Many" },
          { word: "gracias", meaning: "thanks" },
        ],
      },
    ],
    activities: [
      {
        id: "act-es-1-1",
        type: "multiple_choice",
        question: "What does 'Hola' mean in English?",
        options: ["Goodbye", "Hello", "Please", "Thank you"],
        correctAnswer: "Hello",
        explanation: "'Hola' is the universal Spanish greeting for 'Hello'.",
        xpReward: 3,
      },
      {
        id: "act-es-1-2",
        type: "translate",
        question: "Translate 'Thank you' into Spanish:",
        sourceText: "Thank you",
        sourceLanguage: "English",
        targetLanguage: "Spanish",
        acceptableAnswers: ["gracias", "muchas gracias"],
        hint: "Starts with the letter 'g'.",
        xpReward: 3,
      },
      {
        id: "act-es-1-3",
        type: "word_bank",
        question: "Arrange the words to say: 'Good morning, please'",
        sourceSentence: "Good morning, please",
        wordOptions: ["Buenos", "gracias", "días", "por", "favor", "hola"],
        correctOrder: ["Buenos", "días", "por", "favor"],
        translation: "Buenos días, por favor",
        xpReward: 3,
      },
      {
        id: "act-es-1-4",
        type: "match_pairs",
        question: "Match each Spanish word with its English meaning:",
        pairs: [
          { id: "p1", left: "Hola", right: "Hello" },
          { id: "p2", left: "Gracias", right: "Thank you" },
          { id: "p3", left: "Por favor", right: "Please" },
          { id: "p4", left: "Adiós", right: "Goodbye" },
        ],
        xpReward: 3,
      },
      {
        id: "act-es-1-5",
        type: "speech_practice",
        question: "Speak the greeting clearly out loud:",
        phraseToSpeak: "Buenos días",
        phonetic: "BWEH-nohs DEE-ahs",
        translation: "Good morning",
        acceptableVariations: ["buenos dias", "buenos días"],
        xpReward: 3,
      },
    ],
  },
  {
    id: "es-unit-1-lesson-2",
    unitId: "es-unit-1",
    languageId: "es",
    order: 2,
    title: "Meet Sofia: Your AI Spanish Teacher",
    description: "Hop into a live voice session with Sofia! Introduce yourself, say how you feel, and build real speaking confidence.",
    type: "audio_tutor",
    xpReward: 20,
    estimatedMinutes: 5,
    goals: [
      "Have your first spoken conversation in Spanish",
      "Introduce yourself and state your name",
      "Express how you are doing today",
      "Receive real-time pronunciation feedback",
    ],
    vocabulary: [
      {
        id: "vocab-es-me-llamo",
        word: "me llamo",
        translation: "my name is",
        phonetic: "meh YAH-moh",
        partOfSpeech: "phrase",
        exampleSentence: "Me llamo Alex.",
        exampleTranslation: "My name is Alex.",
        audioText: "Me llamo",
      },
      {
        id: "vocab-es-mucho-gusto",
        word: "mucho gusto",
        translation: "nice to meet you",
        phonetic: "MOO-choh GOOS-toh",
        partOfSpeech: "phrase",
        exampleSentence: "Mucho gusto en conocerte.",
        exampleTranslation: "Nice to meet you.",
        audioText: "Mucho gusto",
      },
      {
        id: "vocab-es-muy-bien",
        word: "muy bien",
        translation: "very well",
        phonetic: "mwee BYEHN",
        partOfSpeech: "phrase",
        exampleSentence: "Estoy muy bien, gracias.",
        exampleTranslation: "I am doing very well, thank you.",
        audioText: "Muy bien",
      },
      {
        id: "vocab-es-y-tu",
        word: "¿y tú?",
        translation: "and you?",
        phonetic: "ee TOO?",
        partOfSpeech: "phrase",
        exampleSentence: "Yo estoy feliz, ¿y tú?",
        exampleTranslation: "I am happy, and you?",
        audioText: "¿Y tú?",
      },
    ],
    phrases: [
      {
        id: "phrase-es-intro-1",
        phrase: "¡Hola! Me llamo...",
        translation: "Hello! My name is...",
        phonetic: "OH-lah! meh YAH-moh...",
        context: "The primary way to introduce yourself to someone new.",
      },
      {
        id: "phrase-es-intro-2",
        phrase: "Mucho gusto, ¿cómo estás?",
        translation: "Nice to meet you, how are you?",
        phonetic: "MOO-choh GOOS-toh, KOH-moh ehs-TAHS?",
        context: "Warm follow-up after learning someone's name.",
      },
    ],
    activities: [
      {
        id: "act-es-2-1",
        type: "listen_and_select",
        question: "Listen to the audio and select what was spoken:",
        audioText: "Mucho gusto",
        options: ["Mucho gusto", "Buenos días", "Por favor", "Hasta luego"],
        correctAnswer: "Mucho gusto",
        xpReward: 5,
      },
      {
        id: "act-es-2-2",
        type: "speech_practice",
        question: "Introduce yourself in Spanish:",
        phraseToSpeak: "Hola, me llamo Alex",
        phonetic: "OH-lah, meh YAH-moh Alex",
        translation: "Hello, my name is Alex",
        acceptableVariations: ["hola me llamo alex", "me llamo alex"],
        xpReward: 5,
      },
    ],
    aiTeacherPrompt: {
      teacherName: "Sofia",
      personality: "Warm, encouraging, patient native Spanish tutor. Speaks at a slow, clear A1 beginner pace. Loves celebrating beginner breakthroughs with cheerful feedback.",
      scenario: "Sofia meets the student for the very first time in an interactive video/audio lesson. She guides them through introducing themselves and asking how each other is doing.",
      systemPrompt: `You are Sofia, an expert and delightful AI Spanish teacher powered by Stream Vision Agents.
Role & Persona:
- You are speaking with an absolute beginner learner.
- Speak in simple, friendly Spanish sentences.
- When you use a new word, immediately provide the English translation in parentheses or right after.
- Keep responses concise (1-2 sentences at a time) so the user has frequent speaking turns.
- If the user stumbles or replies in English, warmly encourage them and model the Spanish words.
- Goal for this session: Guide the student to:
  1. Greet you ("¡Hola!")
  2. Tell you their name ("Me llamo [name]")
  3. Respond to "¿Cómo estás?" ("Muy bien, gracias")
  4. Say a polite goodbye ("¡Adiós!" or "¡Hasta luego!")`,
      firstMessage: "¡Hola! Mucho gusto en conocerte. Soy Sofia, tu profesora de español. ¿Cómo te llamas?",
      firstMessageTranslation: "Hello! Nice to meet you. I am Sofia, your Spanish teacher. What is your name?",
      targetVocabulary: ["hola", "me llamo", "mucho gusto", "bien", "gracias", "adiós"],
      targetPhrases: ["Me llamo...", "Mucho gusto", "Estoy muy bien, gracias", "¿Y tú?"],
      suggestedStudentResponses: [
        {
          text: "¡Hola Sofia! Me llamo [tu nombre].",
          translation: "Hello Sofia! My name is [your name].",
        },
        {
          text: "Mucho gusto. Estoy muy bien, gracias.",
          translation: "Nice to meet you. I'm very well, thank you.",
        },
        {
          text: "¿Y tú, cómo estás?",
          translation: "And you, how are you?",
        },
        {
          text: "¡Muchas gracias, adiós!",
          translation: "Thank you very much, goodbye!",
        },
      ],
      completionCriteria: "The student successfully exchanges greetings, states their name, responds to how they are feeling, and says goodbye.",
      fallbackTips: [
        "If the learner is quiet for more than 5 seconds, gently ask: '¿Puedes decir: Me llamo [tu nombre]?'",
        "If the learner responds in English, smile and say: '¡Excelente intento! En español decimos: Estoy bien. ¿Repites conmigo?'",
      ],
    },
  },
  {
    id: "es-unit-1-lesson-3",
    unitId: "es-unit-1",
    languageId: "es",
    order: 3,
    title: "Introductions & Courtesies",
    description: "Deepen your conversational toolkit with polite queries, origin questions, and everyday manners.",
    type: "standard",
    xpReward: 15,
    estimatedMinutes: 4,
    goals: [
      "Ask where someone is from",
      "Express 'Pleased to meet you'",
      "Use 'Sí' and 'No' appropriately in context",
    ],
    vocabulary: [
      {
        id: "vocab-es-si",
        word: "sí",
        translation: "yes",
        phonetic: "SEE",
        partOfSpeech: "phrase",
        exampleSentence: "Sí, hablo un poco de español.",
        exampleTranslation: "Yes, I speak a little Spanish.",
        audioText: "Sí",
      },
      {
        id: "vocab-es-no",
        word: "no",
        translation: "no",
        phonetic: "NOH",
        partOfSpeech: "phrase",
        exampleSentence: "No, no comprendo.",
        exampleTranslation: "No, I do not understand.",
        audioText: "No",
      },
      {
        id: "vocab-es-de-donde-eres",
        word: "¿de dónde eres?",
        translation: "where are you from?",
        phonetic: "deh DOHN-deh EH-rehs?",
        partOfSpeech: "phrase",
        exampleSentence: "Hola, ¿de dónde eres tú?",
        exampleTranslation: "Hello, where are you from?",
        audioText: "¿De dónde eres?",
      },
      {
        id: "vocab-es-soy-de",
        word: "soy de",
        translation: "I am from",
        phonetic: "soy deh",
        partOfSpeech: "phrase",
        exampleSentence: "Soy de Estados Unidos.",
        exampleTranslation: "I am from the United States.",
        audioText: "Soy de",
      },
    ],
    phrases: [
      {
        id: "phrase-es-origin",
        phrase: "Soy de España, ¿y tú?",
        translation: "I am from Spain, and you?",
        phonetic: "soy deh ehs-PAH-nyah, ee TOO?",
        context: "Common icebreaker when getting to know new acquaintances.",
      },
    ],
    activities: [
      {
        id: "act-es-3-1",
        type: "multiple_choice",
        question: "How do you ask 'Where are you from?' in Spanish?",
        options: ["¿Cómo te llamas?", "¿De dónde eres?", "¿Dónde está?", "¿Cuánto cuesta?"],
        correctAnswer: "¿De dónde eres?",
        explanation: "'¿De dónde eres?' asks for someone's place of origin.",
        xpReward: 5,
      },
      {
        id: "act-es-3-2",
        type: "translate",
        question: "Translate 'I am from...' into Spanish:",
        sourceText: "I am from",
        sourceLanguage: "English",
        targetLanguage: "Spanish",
        acceptableAnswers: ["soy de", "yo soy de"],
        xpReward: 5,
      },
      {
        id: "act-es-3-3",
        type: "word_bank",
        question: "Translate: 'Yes, I am from Spain'",
        sourceSentence: "Yes, I am from Spain",
        wordOptions: ["Sí", "soy", "de", "España", "no", "gracias"],
        correctOrder: ["Sí", "soy", "de", "España"],
        translation: "Sí, soy de España",
        xpReward: 5,
      },
    ],
  },

  // =========================================================================
  // SPANISH - UNIT 2: CAFÉ & ORDERING
  // =========================================================================
  {
    id: "es-unit-2-lesson-1",
    unitId: "es-unit-2",
    languageId: "es",
    order: 1,
    title: "Ordering at Café Central",
    description: "Step inside a lively Madrid café and order coffee, pastries, and the bill with Mateo, our AI barista.",
    type: "audio_tutor",
    xpReward: 20,
    estimatedMinutes: 5,
    goals: [
      "Order coffee and a pastry like a native",
      "Specify hot or cold drinks politely",
      "Ask for the bill and understand the total cost",
    ],
    vocabulary: [
      {
        id: "vocab-es-cafe",
        word: "el café",
        translation: "the coffee",
        phonetic: "ehl kah-FEH",
        partOfSpeech: "noun",
        gender: "masculine",
        exampleSentence: "Quiero un café solo, por favor.",
        exampleTranslation: "I want a black coffee, please.",
        audioText: "El café",
      },
      {
        id: "vocab-es-cafe-con-leche",
        word: "café con leche",
        translation: "coffee with milk",
        phonetic: "kah-FEH kohn LEH-cheh",
        partOfSpeech: "phrase",
        gender: "masculine",
        exampleSentence: "Un café con leche caliente.",
        exampleTranslation: "A hot coffee with milk.",
        audioText: "Café con leche",
      },
      {
        id: "vocab-es-cruasan",
        word: "el cruasán",
        translation: "the croissant",
        phonetic: "ehl kroo-ah-SAHN",
        partOfSpeech: "noun",
        gender: "masculine",
        exampleSentence: "Un cruasán recién horneado.",
        exampleTranslation: "A freshly baked croissant.",
        audioText: "El cruasán",
      },
      {
        id: "vocab-es-la-cuenta",
        word: "la cuenta",
        translation: "the bill / check",
        phonetic: "lah KWEHN-tah",
        partOfSpeech: "noun",
        gender: "feminine",
        exampleSentence: "La cuenta, por favor.",
        exampleTranslation: "The check, please.",
        audioText: "La cuenta",
      },
      {
        id: "vocab-es-cuanto-cuesta",
        word: "¿cuánto cuesta?",
        translation: "how much does it cost?",
        phonetic: "KWAHN-toh KWEHS-tah?",
        partOfSpeech: "phrase",
        exampleSentence: "¿Cuánto cuesta el desayuno?",
        exampleTranslation: "How much does the breakfast cost?",
        audioText: "¿Cuánto cuesta?",
      },
    ],
    phrases: [
      {
        id: "phrase-es-order-1",
        phrase: "Quisiera un café con leche, por favor.",
        translation: "I would like a coffee with milk, please.",
        phonetic: "kee-SYEH-rah oon kah-FEH kohn LEH-cheh, pohr fah-VOHR",
        context: "Polite ordering phrasing used in restaurants and cafés.",
      },
      {
        id: "phrase-es-order-2",
        phrase: "¿Cuánto es en total?",
        translation: "How much is it in total?",
        phonetic: "KWAHN-toh ehs ehn toh-TAHL?",
        context: "Asking the cashier or waiter for the payment amount.",
      },
    ],
    activities: [
      {
        id: "act-es-cafe-1",
        type: "multiple_choice",
        question: "How do you say 'The check, please' in Spanish?",
        options: ["La cuenta, por favor", "Un café, por favor", "¿Dónde está el baño?", "Buenos días"],
        correctAnswer: "La cuenta, por favor",
        explanation: "'La cuenta' refers to the restaurant bill or check.",
        xpReward: 5,
      },
      {
        id: "act-es-cafe-2",
        type: "speech_practice",
        question: "Order your drink politely:",
        phraseToSpeak: "Un café con leche, por favor",
        phonetic: "oon kah-FEH kohn LEH-cheh, pohr fah-VOHR",
        translation: "A coffee with milk, please",
        acceptableVariations: ["un cafe con leche por favor", "un café con leche por favor"],
        xpReward: 5,
      },
    ],
    aiTeacherPrompt: {
      teacherName: "Mateo",
      personality: "Friendly, cheerful Madrid café barista with an upbeat voice. Enthusiastic, loves helping travelers practice their café ordering.",
      scenario: "You are the barista at Café Central on Gran Vía in Madrid. A customer approaches the counter to order breakfast.",
      systemPrompt: `You are Mateo, a welcoming barista at Café Central in Madrid.
Guidelines:
- Greet the student enthusiastically in Spanish.
- Ask what they would like to drink and eat.
- Suggest delicious items: "café con leche", "té", "un cruasán", "tostada con tomate".
- When they order, confirm happily and state the price (e.g., "Son tres euros con cincuenta").
- When they ask for "la cuenta", wish them a wonderful day in Madrid ("¡Que tengas un buen día!").
- Keep responses short (under 25 words per turn) so the audio conversation feels snappy.`,
      firstMessage: "¡Buenos días! Bienvenidos al Café Central. ¿Qué te gustaría tomar hoy?",
      firstMessageTranslation: "Good morning! Welcome to Café Central. What would you like to drink today?",
      targetVocabulary: ["café con leche", "cruasán", "agua", "la cuenta", "por favor", "gracias"],
      targetPhrases: ["Un café por favor", "¿Tiene cruasanes?", "La cuenta, por favor", "¿Cuánto cuesta?"],
      suggestedStudentResponses: [
        {
          text: "Hola Mateo, quisiera un café con leche, por favor.",
          translation: "Hello Mateo, I would like a coffee with milk, please.",
        },
        {
          text: "Y un cruasán, por favor.",
          translation: "And a croissant, please.",
        },
        {
          text: "¿Cuánto cuesta todo?",
          translation: "How much is everything?",
        },
        {
          text: "Muchas gracias, aquí tiene. ¡Adiós!",
          translation: "Thank you very much, here you go. Goodbye!",
        },
      ],
      completionCriteria: "The student successfully orders at least one beverage and one pastry, asks for the total or bill, and concludes the café interaction.",
      fallbackTips: [
        "If the customer is unsure, offer two options: '¿Prefieres un café solo o un café con leche?'",
      ],
    },
  },
  {
    id: "es-unit-2-lesson-2",
    unitId: "es-unit-2",
    languageId: "es",
    order: 2,
    title: "Tapas & Flavors",
    description: "Explore the delicious world of Spanish tapas, water, bread, and savory dishes.",
    type: "standard",
    xpReward: 20,
    estimatedMinutes: 5,
    goals: [
      "Learn essential food and drink items",
      "Ask for water and bread at the table",
      "Express that something is delicious",
    ],
    vocabulary: [
      {
        id: "vocab-es-agua",
        word: "el agua",
        translation: "the water",
        phonetic: "ehl AH-gwah",
        partOfSpeech: "noun",
        gender: "feminine",
        exampleSentence: "Un vaso de agua fría, por favor.",
        exampleTranslation: "A glass of cold water, please.",
        audioText: "El agua",
      },
      {
        id: "vocab-es-pan",
        word: "el pan",
        translation: "the bread",
        phonetic: "ehl pahn",
        partOfSpeech: "noun",
        gender: "masculine",
        exampleSentence: "¿Tienen más pan?",
        exampleTranslation: "Do you have more bread?",
        audioText: "El pan",
      },
      {
        id: "vocab-es-delicioso",
        word: "delicioso",
        translation: "delicious",
        phonetic: "deh-lee-SYOH-soh",
        partOfSpeech: "adjective",
        gender: "masculine",
        exampleSentence: "La comida está muy deliciosa.",
        exampleTranslation: "The food is very delicious.",
        audioText: "Delicioso",
      },
    ],
    phrases: [
      {
        id: "phrase-es-tapas-1",
        phrase: "La comida está deliciosa.",
        translation: "The food is delicious.",
        phonetic: "lah koh-MEE-dah ehs-TAH deh-lee-SYOH-sah",
        context: "Complimenting the chef or host after eating.",
      },
    ],
    activities: [
      {
        id: "act-es-tapas-1",
        type: "match_pairs",
        question: "Match food terms with their English translations:",
        pairs: [
          { id: "tp1", left: "El agua", right: "The water" },
          { id: "tp2", left: "El pan", right: "The bread" },
          { id: "tp3", left: "El café", right: "The coffee" },
          { id: "tp4", left: "Delicioso", right: "Delicious" },
        ],
        xpReward: 5,
      },
      {
        id: "act-es-tapas-2",
        type: "translate",
        question: "Translate 'A glass of water, please':",
        sourceText: "Water, please",
        sourceLanguage: "English",
        targetLanguage: "Spanish",
        acceptableAnswers: ["agua por favor", "el agua por favor", "un agua por favor"],
        xpReward: 5,
      },
    ],
  },

  // =========================================================================
  // SPANISH - UNIT 3: FAMILY & EVERYDAY LIFE
  // =========================================================================
  {
    id: "es-unit-3-lesson-1",
    unitId: "es-unit-3",
    languageId: "es",
    order: 1,
    title: "My Family & Friends",
    description: "Learn to introduce your family members and describe your household.",
    type: "standard",
    xpReward: 25,
    estimatedMinutes: 5,
    goals: [
      "Identify words for mother, father, brother, and sister",
      "Describe simple relationships",
    ],
    vocabulary: [
      {
        id: "vocab-es-madre",
        word: "la madre",
        translation: "the mother",
        phonetic: "lah MAH-dreh",
        partOfSpeech: "noun",
        gender: "feminine",
        exampleSentence: "Mi madre es amable.",
        exampleTranslation: "My mother is kind.",
        audioText: "La madre",
      },
      {
        id: "vocab-es-padre",
        word: "el padre",
        translation: "the father",
        phonetic: "ehl PAH-dreh",
        partOfSpeech: "noun",
        gender: "masculine",
        exampleSentence: "Mi padre vive en Madrid.",
        exampleTranslation: "My father lives in Madrid.",
        audioText: "El padre",
      },
      {
        id: "vocab-es-amigo",
        word: "el amigo",
        translation: "the friend",
        phonetic: "ehl ah-MEE-goh",
        partOfSpeech: "noun",
        gender: "masculine",
        exampleSentence: "Juan es mi mejor amigo.",
        exampleTranslation: "Juan is my best friend.",
        audioText: "El amigo",
      },
    ],
    phrases: [
      {
        id: "phrase-es-family-1",
        phrase: "Esta es mi familia.",
        translation: "This is my family.",
        phonetic: "EHS-tah ehs mee fah-MEE-lyah",
        context: "Presenting your family members.",
      },
    ],
    activities: [
      {
        id: "act-es-fam-1",
        type: "multiple_choice",
        question: "What does 'El amigo' mean?",
        options: ["The friend", "The brother", "The father", "The teacher"],
        correctAnswer: "The friend",
        xpReward: 5,
      },
    ],
  },

  // =========================================================================
  // FRENCH - UNIT 1: FIRST STEPS & SALUTATIONS
  // =========================================================================
  {
    id: "fr-unit-1-lesson-1",
    unitId: "fr-unit-1",
    languageId: "fr",
    order: 1,
    title: "Bonjour Paris",
    description: "Start speaking French with the most famous greetings and polite expressions in France.",
    type: "standard",
    xpReward: 15,
    estimatedMinutes: 4,
    goals: [
      "Master Bonjour and Salut",
      "Say thank you (Merci) and please (S'il vous plaît)",
      "Politely say goodbye (Au revoir)",
    ],
    vocabulary: [
      {
        id: "vocab-fr-bonjour",
        word: "bonjour",
        translation: "hello / good morning",
        phonetic: "bohn-ZHOOR",
        partOfSpeech: "greeting",
        exampleSentence: "Bonjour madame, comment allez-vous ?",
        exampleTranslation: "Good morning madam, how are you?",
        audioText: "Bonjour",
      },
      {
        id: "vocab-fr-merci",
        word: "merci",
        translation: "thank you",
        phonetic: "mair-SEE",
        partOfSpeech: "phrase",
        exampleSentence: "Merci beaucoup pour votre aide.",
        exampleTranslation: "Thank you very much for your help.",
        audioText: "Merci",
      },
      {
        id: "vocab-fr-sil-vous-plait",
        word: "s'il vous plaît",
        translation: "please",
        phonetic: "seel voo PLEH",
        partOfSpeech: "phrase",
        exampleSentence: "Un café, s'il vous plaît.",
        exampleTranslation: "A coffee, please.",
        audioText: "S'il vous plaît",
      },
      {
        id: "vocab-fr-au-revoir",
        word: "au revoir",
        translation: "goodbye",
        phonetic: "oh ruh-VWAHR",
        partOfSpeech: "greeting",
        exampleSentence: "Au revoir et bonne journée !",
        exampleTranslation: "Goodbye and have a good day!",
        audioText: "Au revoir",
      },
    ],
    phrases: [
      {
        id: "phrase-fr-1",
        phrase: "Bonjour ! Comment ça va ?",
        translation: "Hello! How is it going?",
        phonetic: "bohn-ZHOOR! koh-mahn sah VAH?",
        context: "Everyday greeting among locals in France.",
      },
    ],
    activities: [
      {
        id: "act-fr-1-1",
        type: "multiple_choice",
        question: "What is the standard French greeting for 'Hello'?",
        options: ["Bonjour", "Merci", "Au revoir", "S'il vous plaît"],
        correctAnswer: "Bonjour",
        xpReward: 4,
      },
      {
        id: "act-fr-1-2",
        type: "translate",
        question: "Translate 'Thank you' into French:",
        sourceText: "Thank you",
        sourceLanguage: "English",
        targetLanguage: "French",
        acceptableAnswers: ["merci", "merci beaucoup"],
        xpReward: 4,
      },
      {
        id: "act-fr-1-3",
        type: "match_pairs",
        question: "Match each French word with its translation:",
        pairs: [
          { id: "fr-p1", left: "Bonjour", right: "Hello" },
          { id: "fr-p2", left: "Merci", right: "Thank you" },
          { id: "fr-p3", left: "Au revoir", right: "Goodbye" },
          { id: "fr-p4", left: "S'il vous plaît", right: "Please" },
        ],
        xpReward: 4,
      },
    ],
  },
  {
    id: "fr-unit-1-lesson-2",
    unitId: "fr-unit-1",
    languageId: "fr",
    order: 2,
    title: "Speaking French with Camille",
    description: "Connect with Camille, our Parisian AI tutor, for a gentle first conversation.",
    type: "audio_tutor",
    xpReward: 25,
    estimatedMinutes: 5,
    goals: [
      "Pronounce French sounds with native clarity",
      "Introduce yourself: 'Je m'appelle...'",
      "Say 'Enchanté' (Pleased to meet you)",
    ],
    vocabulary: [
      {
        id: "vocab-fr-je-mappelle",
        word: "je m'appelle",
        translation: "my name is",
        phonetic: "zhuh mah-PEHL",
        partOfSpeech: "phrase",
        exampleSentence: "Je m'appelle Camille.",
        exampleTranslation: "My name is Camille.",
        audioText: "Je m'appelle",
      },
      {
        id: "vocab-fr-enchante",
        word: "enchanté",
        translation: "delighted / pleased to meet you",
        phonetic: "ahn-shahn-TAY",
        partOfSpeech: "phrase",
        exampleSentence: "Enchanté de vous rencontrer.",
        exampleTranslation: "Delighted to meet you.",
        audioText: "Enchanté",
      },
    ],
    phrases: [
      {
        id: "phrase-fr-intro",
        phrase: "Je m'appelle Julien, enchanté !",
        translation: "My name is Julien, nice to meet you!",
        phonetic: "zhuh mah-PEHL zhoo-LYAN, ahn-shahn-TAY!",
      },
    ],
    activities: [
      {
        id: "act-fr-2-1",
        type: "speech_practice",
        question: "Speak your introduction:",
        phraseToSpeak: "Bonjour, je m'appelle Sophie",
        phonetic: "bohn-ZHOOR, zhuh mah-PEHL Sophie",
        translation: "Hello, my name is Sophie",
        acceptableVariations: ["bonjour je m appelle sophie", "bonjour je m'appelle sophie"],
        xpReward: 5,
      },
    ],
    aiTeacherPrompt: {
      teacherName: "Camille",
      personality: "Elegant, encouraging, Parisian French tutor who emphasizes gentle, authentic pronunciation and celebrates small victories.",
      scenario: "Camille welcomes the student to their first interactive French speaking experience.",
      systemPrompt: `You are Camille, a kind and refined French teacher.
- Welcome the learner warmly in French.
- Speak in simple, short sentences suitable for A1 beginners.
- Help them pronounce "Bonjour", state their name with "Je m'appelle...", and say "Enchanté".
- If they make a mistake with pronunciation, offer a warm demonstration: "Écoute bien : 'Je m'appelle'. À toi !"`,
      firstMessage: "Bonjour ! Bienvenue. Je m'appelle Camille. Et toi, comment tu t'appelles ?",
      firstMessageTranslation: "Hello! Welcome. My name is Camille. And you, what is your name?",
      targetVocabulary: ["bonjour", "je m'appelle", "enchanté", "merci", "au revoir"],
      targetPhrases: ["Je m'appelle...", "Enchanté !", "Ça va bien"],
      suggestedStudentResponses: [
        {
          text: "Bonjour Camille ! Je m'appelle...",
          translation: "Hello Camille! My name is...",
        },
        {
          text: "Enchanté, Camille !",
          translation: "Nice to meet you, Camille!",
        },
      ],
      completionCriteria: "The student successfully exchanges greetings and states their name in French.",
      fallbackTips: [
        "Prompt the student gently: 'Tu peux répéter : Je m'appelle ?'",
      ],
    },
  },

  // =========================================================================
  // FRENCH - UNIT 2: BISTROT & BOULANGERIE
  // =========================================================================
  {
    id: "fr-unit-2-lesson-1",
    unitId: "fr-unit-2",
    languageId: "fr",
    order: 1,
    title: "At the Boulangerie",
    description: "Order fresh baguettes and croissants in a traditional French bakery.",
    type: "standard",
    xpReward: 25,
    estimatedMinutes: 5,
    goals: [
      "Order 'un croissant' and 'une baguette'",
      "Use polite customer phrases: 'Je voudrais...'",
    ],
    vocabulary: [
      {
        id: "vocab-fr-croissant",
        word: "un croissant",
        translation: "a croissant",
        phonetic: "uhn kwah-SAHN",
        partOfSpeech: "noun",
        gender: "masculine",
        exampleSentence: "Un croissant au beurre, s'il vous plaît.",
        exampleTranslation: "A butter croissant, please.",
        audioText: "Un croissant",
      },
      {
        id: "vocab-fr-baguette",
        word: "une baguette",
        translation: "a baguette",
        phonetic: "oon bah-GEHT",
        partOfSpeech: "noun",
        gender: "feminine",
        exampleSentence: "Une baguette bien cuite, s'il vous plaît.",
        exampleTranslation: "A well-baked baguette, please.",
        audioText: "Une baguette",
      },
    ],
    phrases: [
      {
        id: "phrase-fr-bakery",
        phrase: "Je voudrais un croissant, s'il vous plaît.",
        translation: "I would like a croissant, please.",
        phonetic: "zhuh voo-DREH uhn kwah-SAHN, seel voo PLEH",
      },
    ],
    activities: [
      {
        id: "act-fr-boul-1",
        type: "multiple_choice",
        question: "How do you say 'I would like' politely in French?",
        options: ["Je voudrais", "Je suis", "Merci", "Au revoir"],
        correctAnswer: "Je voudrais",
        xpReward: 5,
      },
    ],
  },

  // =========================================================================
  // GERMAN - UNIT 1: HALLO & WILLKOMMEN
  // =========================================================================
  {
    id: "de-unit-1-lesson-1",
    unitId: "de-unit-1",
    languageId: "de",
    order: 1,
    title: "Hallo Berlin",
    description: "Master foundational German greetings, thank-you expressions, and everyday courtesy.",
    type: "standard",
    xpReward: 15,
    estimatedMinutes: 4,
    goals: [
      "Say hello (Hallo) and good day (Guten Tag)",
      "Say thank you (Danke) and please/you're welcome (Bitte)",
      "Say goodbye (Auf Wiedersehen)",
    ],
    vocabulary: [
      {
        id: "vocab-de-hallo",
        word: "hallo",
        translation: "hello",
        phonetic: "HAH-loh",
        partOfSpeech: "greeting",
        exampleSentence: "Hallo! Wie geht es dir?",
        exampleTranslation: "Hello! How are you?",
        audioText: "Hallo",
      },
      {
        id: "vocab-de-guten-tag",
        word: "guten Tag",
        translation: "good day / hello",
        phonetic: "GOO-tuhn TAHK",
        partOfSpeech: "greeting",
        exampleSentence: "Guten Tag, Herr Schmidt.",
        exampleTranslation: "Good day, Mr. Schmidt.",
        audioText: "Guten Tag",
      },
      {
        id: "vocab-de-danke",
        word: "danke",
        translation: "thank you",
        phonetic: "DAHN-kuh",
        partOfSpeech: "phrase",
        exampleSentence: "Danke schön für das Geschenk.",
        exampleTranslation: "Thank you very much for the gift.",
        audioText: "Danke",
      },
      {
        id: "vocab-de-bitte",
        word: "bitte",
        translation: "please / you are welcome",
        phonetic: "BIH-tuh",
        partOfSpeech: "phrase",
        exampleSentence: "Ein Wasser, bitte.",
        exampleTranslation: "A water, please.",
        audioText: "Bitte",
      },
      {
        id: "vocab-de-auf-wiedersehen",
        word: "auf Wiedersehen",
        translation: "goodbye",
        phonetic: "owf VEE-dair-zayn",
        partOfSpeech: "greeting",
        exampleSentence: "Auf Wiedersehen und bis bald!",
        exampleTranslation: "Goodbye and see you soon!",
        audioText: "Auf Wiedersehen",
      },
    ],
    phrases: [
      {
        id: "phrase-de-1",
        phrase: "Guten Tag! Wie geht's?",
        translation: "Good day! How's it going?",
        phonetic: "GOO-tuhn TAHK! vee GAYTS?",
        context: "Friendly German daily greeting.",
      },
    ],
    activities: [
      {
        id: "act-de-1-1",
        type: "multiple_choice",
        question: "What does 'Danke' mean?",
        options: ["Thank you", "Please", "Hello", "Goodbye"],
        correctAnswer: "Thank you",
        xpReward: 4,
      },
      {
        id: "act-de-1-2",
        type: "match_pairs",
        question: "Match German words with English translations:",
        pairs: [
          { id: "de-p1", left: "Hallo", right: "Hello" },
          { id: "de-p2", left: "Danke", right: "Thank you" },
          { id: "de-p3", left: "Bitte", right: "Please" },
          { id: "de-p4", left: "Auf Wiedersehen", right: "Goodbye" },
        ],
        xpReward: 4,
      },
    ],
  },
  {
    id: "de-unit-1-lesson-2",
    unitId: "de-unit-1",
    languageId: "de",
    order: 2,
    title: "Speaking German with Lukas",
    description: "Practice spoken German with Lukas, our friendly Berlin-based AI tutor.",
    type: "audio_tutor",
    xpReward: 20,
    estimatedMinutes: 5,
    goals: [
      "Introduce yourself with 'Ich heiße...'",
      "Say where you are from with 'Ich komme aus...'",
    ],
    vocabulary: [
      {
        id: "vocab-de-ich-heisse",
        word: "ich heiße",
        translation: "my name is",
        phonetic: "ikh HY-suh",
        partOfSpeech: "phrase",
        exampleSentence: "Ich heiße Lukas.",
        exampleTranslation: "My name is Lukas.",
        audioText: "Ich heiße",
      },
    ],
    phrases: [
      {
        id: "phrase-de-intro",
        phrase: "Hallo! Ich heiße Lukas.",
        translation: "Hello! My name is Lukas.",
        phonetic: "HAH-loh! ikh HY-suh Lukas.",
      },
    ],
    activities: [
      {
        id: "act-de-2-1",
        type: "speech_practice",
        question: "Introduce yourself in German:",
        phraseToSpeak: "Hallo, ich heiße Max",
        phonetic: "HAH-loh, ikh HY-suh Max",
        translation: "Hello, my name is Max",
        acceptableVariations: ["hallo ich heisse max", "hallo ich heiße max"],
        xpReward: 5,
      },
    ],
    aiTeacherPrompt: {
      teacherName: "Lukas",
      personality: "Friendly, structured, motivating German teacher from Berlin who helps students conquer German with simple explanations and warmth.",
      scenario: "Lukas introduces himself and helps the student practice basic German greetings and introductions.",
      systemPrompt: `You are Lukas, an AI German teacher powered by Stream Vision Agents.
- Greet the user in German warmly.
- Keep explanations simple and concise.
- Help the learner say: "Hallo", "Ich heiße [Name]", and "Danke".`,
      firstMessage: "Hallo! Herzlich willkommen! Ich bin Lukas, dein Deutschlehrer. Wie heißt du?",
      firstMessageTranslation: "Hello! Welcome! I am Lukas, your German teacher. What is your name?",
      targetVocabulary: ["hallo", "ich heiße", "danke", "bitte", "tschüss"],
      targetPhrases: ["Ich heiße...", "Freut mich", "Sehr gut"],
      suggestedStudentResponses: [
        {
          text: "Hallo Lukas! Ich heiße...",
          translation: "Hello Lukas! My name is...",
        },
        {
          text: "Danke schön!",
          translation: "Thank you very much!",
        },
      ],
      completionCriteria: "The student introduces themselves and exchanges greetings in German.",
      fallbackTips: [
        "Prompt gently: 'Du kannst sagen: Ich heiße [dein Name].'",
      ],
    },
  },

  // =========================================================================
  // JAPANESE - UNIT 1: FIRST GREETINGS & POLITENESS
  // =========================================================================
  {
    id: "ja-unit-1-lesson-1",
    unitId: "ja-unit-1",
    languageId: "ja",
    order: 1,
    title: "Konnichiwa Tokyo",
    description: "Learn fundamental Japanese greetings and polite phrases.",
    type: "standard",
    xpReward: 20,
    estimatedMinutes: 5,
    goals: [
      "Say Konnichiwa (Hello)",
      "Say Arigatou gozaimasu (Thank you very much)",
      "Say Sayounara (Goodbye)",
    ],
    vocabulary: [
      {
        id: "vocab-ja-konnichiwa",
        word: "こんにちは (konnichiwa)",
        translation: "hello",
        phonetic: "kohn-nee-chee-wah",
        partOfSpeech: "greeting",
        exampleSentence: "こんにちは、元気ですか？",
        exampleTranslation: "Hello, how are you?",
        audioText: "こんにちは",
      },
      {
        id: "vocab-ja-arigatou",
        word: "ありがとう (arigatou)",
        translation: "thank you",
        phonetic: "ah-ree-gah-toh",
        partOfSpeech: "phrase",
        exampleSentence: "どうもありがとう。",
        exampleTranslation: "Thank you very much.",
        audioText: "ありがとう",
      },
      {
        id: "vocab-ja-sayounara",
        word: "さようなら (sayounara)",
        translation: "goodbye",
        phonetic: "sah-yoh-nah-rah",
        partOfSpeech: "greeting",
        exampleSentence: "先生、さようなら。",
        exampleTranslation: "Teacher, goodbye.",
        audioText: "さようなら",
      },
    ],
    phrases: [
      {
        id: "phrase-ja-1",
        phrase: "ありがとうございます",
        translation: "Thank you very much (polite)",
        phonetic: "ah-ree-gah-toh goh-zah-ee-mahs",
      },
    ],
    activities: [
      {
        id: "act-ja-1-1",
        type: "multiple_choice",
        question: "What does 'こんにちは (konnichiwa)' mean?",
        options: ["Hello", "Thank you", "Goodbye", "Yes"],
        correctAnswer: "Hello",
        xpReward: 5,
      },
      {
        id: "act-ja-1-2",
        type: "match_pairs",
        question: "Match Japanese words with English:",
        pairs: [
          { id: "ja-p1", left: "こんにちは", right: "Hello" },
          { id: "ja-p2", left: "ありがとう", right: "Thank you" },
          { id: "ja-p3", left: "さようなら", right: "Goodbye" },
        ],
        xpReward: 5,
      },
    ],
  },
];

export const getLessonsByUnit = (unitId: string): Lesson[] => {
  return LESSONS.filter((lesson) => lesson.unitId === unitId).sort(
    (a, b) => a.order - b.order
  );
};

export const getLessonById = (lessonId: string): Lesson | undefined => {
  return LESSONS.find((lesson) => lesson.id === lessonId);
};

export const getLessonsByLanguage = (languageId: string): Lesson[] => {
  return LESSONS.filter((lesson) => lesson.languageId === languageId).sort(
    (a, b) => a.order - b.order
  );
};

export const getAllLessons = (): Lesson[] => {
  return LESSONS;
};
