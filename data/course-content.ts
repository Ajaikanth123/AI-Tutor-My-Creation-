// Course-specific content for each subject

export const courseContent = {
  // Physics Course
  1: {
    title: "Physics",
    chapters: [
      {
        id: 1,
        order: 1,
        title: "Chapter 1: Mechanics",
        description: "Study motion, forces, and energy",
        lessons: [
          { id: 1, order: 1, title: "Motion in One Dimension", completed: false },
          { id: 2, order: 2, title: "Newton's Laws of Motion", completed: false },
          { id: 3, order: 3, title: "Work and Energy", completed: false },
          { id: 4, order: 4, title: "Momentum and Collisions", completed: false },
          { id: 5, order: 5, title: "Rotational Motion", completed: false },
        ],
      },
      {
        id: 2,
        order: 2,
        title: "Chapter 2: Thermodynamics",
        description: "Explore heat, temperature, and energy transfer",
        lessons: [
          { id: 6, order: 1, title: "Temperature and Heat", completed: false },
          { id: 7, order: 2, title: "First Law of Thermodynamics", completed: false },
          { id: 8, order: 3, title: "Second Law of Thermodynamics", completed: false },
          { id: 9, order: 4, title: "Heat Engines", completed: false },
          { id: 10, order: 5, title: "Entropy", completed: false },
        ],
      },
      {
        id: 3,
        order: 3,
        title: "Chapter 3: Waves and Optics",
        description: "Understanding wave phenomena and light",
        lessons: [
          { id: 11, order: 1, title: "Wave Properties", completed: false },
          { id: 12, order: 2, title: "Sound Waves", completed: false },
          { id: 13, order: 3, title: "Light and Reflection", completed: false },
          { id: 14, order: 4, title: "Refraction and Lenses", completed: false },
          { id: 15, order: 5, title: "Interference and Diffraction", completed: false },
        ],
      },
      {
        id: 4,
        order: 4,
        title: "Chapter 4: Electricity and Magnetism",
        description: "Electric and magnetic phenomena",
        lessons: [
          { id: 16, order: 1, title: "Electric Charge and Field", completed: false },
          { id: 17, order: 2, title: "Electric Potential", completed: false },
          { id: 18, order: 3, title: "Current and Resistance", completed: false },
          { id: 19, order: 4, title: "Magnetic Fields", completed: false },
          { id: 20, order: 5, title: "Electromagnetic Induction", completed: false },
        ],
      },
      {
        id: 5,
        order: 5,
        title: "Chapter 5: Modern Physics",
        description: "Quantum mechanics and relativity",
        lessons: [
          { id: 21, order: 1, title: "Quantum Theory", completed: false },
          { id: 22, order: 2, title: "Atomic Structure", completed: false },
          { id: 23, order: 3, title: "Nuclear Physics", completed: false },
          { id: 24, order: 4, title: "Special Relativity", completed: false },
          { id: 25, order: 5, title: "Particle Physics", completed: false },
        ],
      },
    ],
  },

  // Chemistry Course
  2: {
    title: "Chemistry",
    chapters: [
      {
        id: 1,
        order: 1,
        title: "Chapter 1: Atomic Structure",
        description: "Understanding atoms and their components",
        lessons: [
          { id: 1, order: 1, title: "Atomic Theory", completed: false },
          { id: 2, order: 2, title: "Electronic Configuration", completed: false },
          { id: 3, order: 3, title: "Periodic Table", completed: false },
          { id: 4, order: 4, title: "Chemical Bonding", completed: false },
          { id: 5, order: 5, title: "Molecular Geometry", completed: false },
        ],
      },
      {
        id: 2,
        order: 2,
        title: "Chapter 2: Chemical Reactions",
        description: "Types and mechanisms of chemical reactions",
        lessons: [
          { id: 6, order: 1, title: "Types of Reactions", completed: false },
          { id: 7, order: 2, title: "Stoichiometry", completed: false },
          { id: 8, order: 3, title: "Reaction Kinetics", completed: false },
          { id: 9, order: 4, title: "Chemical Equilibrium", completed: false },
          { id: 10, order: 5, title: "Acid-Base Reactions", completed: false },
        ],
      },
      {
        id: 3,
        order: 3,
        title: "Chapter 3: Organic Chemistry",
        description: "Study of carbon compounds",
        lessons: [
          { id: 11, order: 1, title: "Hydrocarbons", completed: false },
          { id: 12, order: 2, title: "Functional Groups", completed: false },
          { id: 13, order: 3, title: "Isomerism", completed: false },
          { id: 14, order: 4, title: "Organic Reactions", completed: false },
          { id: 15, order: 5, title: "Biomolecules", completed: false },
        ],
      },
      {
        id: 4,
        order: 4,
        title: "Chapter 4: Physical Chemistry",
        description: "Physical properties and behavior of matter",
        lessons: [
          { id: 16, order: 1, title: "States of Matter", completed: false },
          { id: 17, order: 2, title: "Solutions", completed: false },
          { id: 18, order: 3, title: "Thermochemistry", completed: false },
          { id: 19, order: 4, title: "Electrochemistry", completed: false },
          { id: 20, order: 5, title: "Surface Chemistry", completed: false },
        ],
      },
      {
        id: 5,
        order: 5,
        title: "Chapter 5: Analytical Chemistry",
        description: "Methods for chemical analysis",
        lessons: [
          { id: 21, order: 1, title: "Qualitative Analysis", completed: false },
          { id: 22, order: 2, title: "Quantitative Analysis", completed: false },
          { id: 23, order: 3, title: "Spectroscopy", completed: false },
          { id: 24, order: 4, title: "Chromatography", completed: false },
          { id: 25, order: 5, title: "Modern Techniques", completed: false },
        ],
      },
    ],
  },

  // English Course
  3: {
    title: "Communicative English",
    chapters: [
      {
        id: 1,
        order: 1,
        title: "Chapter 1: Grammar Fundamentals",
        description: "Essential grammar rules and structures",
        lessons: [
          { id: 1, order: 1, title: "Parts of Speech", completed: false },
          { id: 2, order: 2, title: "Sentence Structure", completed: false },
          { id: 3, order: 3, title: "Tenses", completed: false },
          { id: 4, order: 4, title: "Voice and Mood", completed: false },
          { id: 5, order: 5, title: "Punctuation", completed: false },
        ],
      },
      {
        id: 2,
        order: 2,
        title: "Chapter 2: Vocabulary Building",
        description: "Expand your word power and usage",
        lessons: [
          { id: 6, order: 1, title: "Word Formation", completed: false },
          { id: 7, order: 2, title: "Synonyms and Antonyms", completed: false },
          { id: 8, order: 3, title: "Idioms and Phrases", completed: false },
          { id: 9, order: 4, title: "Technical Vocabulary", completed: false },
          { id: 10, order: 5, title: "Context Clues", completed: false },
        ],
      },
      {
        id: 3,
        order: 3,
        title: "Chapter 3: Reading Comprehension",
        description: "Develop critical reading skills",
        lessons: [
          { id: 11, order: 1, title: "Reading Strategies", completed: false },
          { id: 12, order: 2, title: "Main Ideas and Details", completed: false },
          { id: 13, order: 3, title: "Inference and Analysis", completed: false },
          { id: 14, order: 4, title: "Critical Thinking", completed: false },
          { id: 15, order: 5, title: "Speed Reading", completed: false },
        ],
      },
      {
        id: 4,
        order: 4,
        title: "Chapter 4: Writing Skills",
        description: "Master various forms of writing",
        lessons: [
          { id: 16, order: 1, title: "Essay Writing", completed: false },
          { id: 17, order: 2, title: "Report Writing", completed: false },
          { id: 18, order: 3, title: "Letter Writing", completed: false },
          { id: 19, order: 4, title: "Creative Writing", completed: false },
          { id: 20, order: 5, title: "Technical Writing", completed: false },
        ],
      },
      {
        id: 5,
        order: 5,
        title: "Chapter 5: Communication Skills",
        description: "Effective oral and written communication",
        lessons: [
          { id: 21, order: 1, title: "Presentation Skills", completed: false },
          { id: 22, order: 2, title: "Group Discussion", completed: false },
          { id: 23, order: 3, title: "Interview Skills", completed: false },
          { id: 24, order: 4, title: "Public Speaking", completed: false },
          { id: 25, order: 5, title: "Professional Communication", completed: false },
        ],
      },
    ],
  },

  // C Programming Course
  4: {
    title: "C Programming",
    chapters: [
      {
        id: 1,
        order: 1,
        title: "Chapter 1: Introduction to C",
        description: "Getting started with C programming",
        lessons: [
          { id: 1, order: 1, title: "History and Features of C", completed: false },
          { id: 2, order: 2, title: "Setting up Environment", completed: false },
          { id: 3, order: 3, title: "First C Program", completed: false },
          { id: 4, order: 4, title: "Basic Syntax", completed: false },
          { id: 5, order: 5, title: "Compilation Process", completed: false },
        ],
      },
      {
        id: 2,
        order: 2,
        title: "Chapter 2: Data Types and Variables",
        description: "Understanding data representation in C",
        lessons: [
          { id: 6, order: 1, title: "Basic Data Types", completed: false },
          { id: 7, order: 2, title: "Variables and Constants", completed: false },
          { id: 8, order: 3, title: "Operators", completed: false },
          { id: 9, order: 4, title: "Type Conversion", completed: false },
          { id: 10, order: 5, title: "Input and Output", completed: false },
        ],
      },
      {
        id: 3,
        order: 3,
        title: "Chapter 3: Control Structures",
        description: "Program flow control mechanisms",
        lessons: [
          { id: 11, order: 1, title: "Conditional Statements", completed: false },
          { id: 12, order: 2, title: "Switch Statement", completed: false },
          { id: 13, order: 3, title: "Loops", completed: false },
          { id: 14, order: 4, title: "Break and Continue", completed: false },
          { id: 15, order: 5, title: "Nested Structures", completed: false },
        ],
      },
      {
        id: 4,
        order: 4,
        title: "Chapter 4: Functions and Arrays",
        description: "Modular programming and data structures",
        lessons: [
          { id: 16, order: 1, title: "Function Basics", completed: false },
          { id: 17, order: 2, title: "Function Parameters", completed: false },
          { id: 18, order: 3, title: "Arrays", completed: false },
          { id: 19, order: 4, title: "Strings", completed: false },
          { id: 20, order: 5, title: "Multidimensional Arrays", completed: false },
        ],
      },
      {
        id: 5,
        order: 5,
        title: "Chapter 5: Pointers and Memory",
        description: "Advanced memory management concepts",
        lessons: [
          { id: 21, order: 1, title: "Introduction to Pointers", completed: false },
          { id: 22, order: 2, title: "Pointer Arithmetic", completed: false },
          { id: 23, order: 3, title: "Dynamic Memory Allocation", completed: false },
          { id: 24, order: 4, title: "Structures and Unions", completed: false },
          { id: 25, order: 5, title: "File Handling", completed: false },
        ],
      },
    ],
  },

  // Tamil Course
  5: {
    title: "Tamil",
    chapters: [
      {
        id: 1,
        order: 1,
        title: "Chapter 1: Tamil Script and Phonetics",
        description: "Learn Tamil letters and pronunciation",
        lessons: [
          { id: 1, order: 1, title: "Tamil Alphabet", completed: false },
          { id: 2, order: 2, title: "Vowels and Consonants", completed: false },
          { id: 3, order: 3, title: "Pronunciation Rules", completed: false },
          { id: 4, order: 4, title: "Writing Practice", completed: false },
          { id: 5, order: 5, title: "Reading Exercises", completed: false },
        ],
      },
      {
        id: 2,
        order: 2,
        title: "Chapter 2: Basic Grammar",
        description: "Fundamental grammar concepts",
        lessons: [
          { id: 6, order: 1, title: "Nouns and Pronouns", completed: false },
          { id: 7, order: 2, title: "Verbs and Tenses", completed: false },
          { id: 8, order: 3, title: "Adjectives and Adverbs", completed: false },
          { id: 9, order: 4, title: "Sentence Formation", completed: false },
          { id: 10, order: 5, title: "Question Formation", completed: false },
        ],
      },
      {
        id: 3,
        order: 3,
        title: "Chapter 3: Vocabulary and Phrases",
        description: "Essential words and common expressions",
        lessons: [
          { id: 11, order: 1, title: "Common Words", completed: false },
          { id: 12, order: 2, title: "Family and Relationships", completed: false },
          { id: 13, order: 3, title: "Numbers and Time", completed: false },
          { id: 14, order: 4, title: "Daily Conversations", completed: false },
          { id: 15, order: 5, title: "Greetings and Courtesy", completed: false },
        ],
      },
      {
        id: 4,
        order: 4,
        title: "Chapter 4: Literature and Culture",
        description: "Tamil literary traditions and culture",
        lessons: [
          { id: 16, order: 1, title: "Classical Literature", completed: false },
          { id: 17, order: 2, title: "Modern Poetry", completed: false },
          { id: 18, order: 3, title: "Folk Tales", completed: false },
          { id: 19, order: 4, title: "Cultural Traditions", completed: false },
          { id: 20, order: 5, title: "Festivals and Celebrations", completed: false },
        ],
      },
      {
        id: 5,
        order: 5,
        title: "Chapter 5: Advanced Communication",
        description: "Fluent communication and expression",
        lessons: [
          { id: 21, order: 1, title: "Formal Writing", completed: false },
          { id: 22, order: 2, title: "Public Speaking", completed: false },
          { id: 23, order: 3, title: "Business Tamil", completed: false },
          { id: 24, order: 4, title: "Media and News", completed: false },
          { id: 25, order: 5, title: "Advanced Grammar", completed: false },
        ],
      },
    ],
  },

  // Engineering Mathematics Course
  6: {
    title: "Engineering Mathematics",
    chapters: [
      {
        id: 1,
        order: 1,
        title: "Chapter 1: Differential Calculus",
        description: "Limits, derivatives, and applications",
        lessons: [
          { id: 1, order: 1, title: "Limits and Continuity", completed: false },
          { id: 2, order: 2, title: "Differentiation Rules", completed: false },
          { id: 3, order: 3, title: "Applications of Derivatives", completed: false },
          { id: 4, order: 4, title: "Maxima and Minima", completed: false },
          { id: 5, order: 5, title: "Curve Sketching", completed: false },
        ],
      },
      {
        id: 2,
        order: 2,
        title: "Chapter 2: Integral Calculus",
        description: "Integration techniques and applications",
        lessons: [
          { id: 6, order: 1, title: "Basic Integration", completed: false },
          { id: 7, order: 2, title: "Integration Techniques", completed: false },
          { id: 8, order: 3, title: "Definite Integrals", completed: false },
          { id: 9, order: 4, title: "Applications of Integration", completed: false },
          { id: 10, order: 5, title: "Multiple Integrals", completed: false },
        ],
      },
      {
        id: 3,
        order: 3,
        title: "Chapter 3: Linear Algebra",
        description: "Matrices, vectors, and linear systems",
        lessons: [
          { id: 11, order: 1, title: "Matrices and Determinants", completed: false },
          { id: 12, order: 2, title: "System of Linear Equations", completed: false },
          { id: 13, order: 3, title: "Eigenvalues and Eigenvectors", completed: false },
          { id: 14, order: 4, title: "Vector Spaces", completed: false },
          { id: 15, order: 5, title: "Linear Transformations", completed: false },
        ],
      },
      {
        id: 4,
        order: 4,
        title: "Chapter 4: Differential Equations",
        description: "Ordinary and partial differential equations",
        lessons: [
          { id: 16, order: 1, title: "First Order ODEs", completed: false },
          { id: 17, order: 2, title: "Second Order ODEs", completed: false },
          { id: 18, order: 3, title: "Laplace Transforms", completed: false },
          { id: 19, order: 4, title: "Partial Differential Equations", completed: false },
          { id: 20, order: 5, title: "Applications in Engineering", completed: false },
        ],
      },
      {
        id: 5,
        order: 5,
        title: "Chapter 5: Complex Analysis",
        description: "Functions of complex variables",
        lessons: [
          { id: 21, order: 1, title: "Complex Numbers", completed: false },
          { id: 22, order: 2, title: "Analytic Functions", completed: false },
          { id: 23, order: 3, title: "Complex Integration", completed: false },
          { id: 24, order: 4, title: "Residue Theory", completed: false },
          { id: 25, order: 5, title: "Conformal Mapping", completed: false },
        ],
      },
    ],
  },
};