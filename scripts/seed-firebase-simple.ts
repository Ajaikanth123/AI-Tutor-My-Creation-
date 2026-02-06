import { config } from "dotenv";
import { resolve } from "path";

// Load environment variables
config({ path: resolve(__dirname, "../.env") });
config({ path: resolve(__dirname, "../.env.local") });

import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, push } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

console.log("Firebase Config:", {
  databaseURL: firebaseConfig.databaseURL,
  projectId: firebaseConfig.projectId,
});

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const generateId = () => push(ref(database)).key!;

async function seed() {
  console.log("🌱 Seeding Firebase Realtime Database...");

  try {
    // Create courses
    console.log("Creating courses...");
    
    const physicsId = generateId();
    await set(ref(database, `courses/${physicsId}`), {
      id: physicsId,
      title: "Physics",
      imageSrc: "/physics.svg",
    });
    console.log("✅ Created Physics course");

    const chemistryId = generateId();
    await set(ref(database, `courses/${chemistryId}`), {
      id: chemistryId,
      title: "Chemistry",
      imageSrc: "/chemistry.svg",
    });
    console.log("✅ Created Chemistry course");

    const englishId = generateId();
    await set(ref(database, `courses/${englishId}`), {
      id: englishId,
      title: "Communicative English",
      imageSrc: "/english.svg",
    });
    console.log("✅ Created English course");

    const cProgrammingId = generateId();
    await set(ref(database, `courses/${cProgrammingId}`), {
      id: cProgrammingId,
      title: "C Programming",
      imageSrc: "/programming.svg",
    });
    console.log("✅ Created C Programming course");

    const tamilId = generateId();
    await set(ref(database, `courses/${tamilId}`), {
      id: tamilId,
      title: "Tamil",
      imageSrc: "/tamil.svg",
    });
    console.log("✅ Created Tamil course");

    const mathId = generateId();
    await set(ref(database, `courses/${mathId}`), {
      id: mathId,
      title: "Engineering Mathematics",
      imageSrc: "/mathematics.svg",
    });
    console.log("✅ Created Mathematics course");

    // Create units for C Programming
    console.log("\nCreating units for C Programming...");
    
    const unit1Id = generateId();
    await set(ref(database, `units/${unit1Id}`), {
      id: unit1Id,
      title: "Unit 1",
      description: "Introduction to C Programming",
      courseId: cProgrammingId,
      order: 1,
    });
    console.log("✅ Created Unit 1");

    const unit2Id = generateId();
    await set(ref(database, `units/${unit2Id}`), {
      id: unit2Id,
      title: "Unit 2",
      description: "Control Structures",
      courseId: cProgrammingId,
      order: 2,
    });
    console.log("✅ Created Unit 2");

    const unit3Id = generateId();
    await set(ref(database, `units/${unit3Id}`), {
      id: unit3Id,
      title: "Unit 3",
      description: "Functions and Arrays",
      courseId: cProgrammingId,
      order: 3,
    });
    console.log("✅ Created Unit 3");

    // Create lessons for Unit 1
    console.log("\nCreating lessons for Unit 1...");
    
    const lesson1Id = generateId();
    await set(ref(database, `lessons/${lesson1Id}`), {
      id: lesson1Id,
      title: "Variables and Data Types",
      unitId: unit1Id,
      courseName: "C Programming",
      unitName: "Unit 1",
      order: 1,
      xpReward: 10,
    });
    console.log("✅ Created Lesson 1");

    const lesson2Id = generateId();
    await set(ref(database, `lessons/${lesson2Id}`), {
      id: lesson2Id,
      title: "Operators",
      unitId: unit1Id,
      courseName: "C Programming",
      unitName: "Unit 1",
      order: 2,
      xpReward: 10,
    });
    console.log("✅ Created Lesson 2");

    const lesson3Id = generateId();
    await set(ref(database, `lessons/${lesson3Id}`), {
      id: lesson3Id,
      title: "Input and Output",
      unitId: unit1Id,
      courseName: "C Programming",
      unitName: "Unit 1",
      order: 3,
      xpReward: 10,
    });
    console.log("✅ Created Lesson 3");

    // Create a sample challenge for Lesson 1
    console.log("\nCreating sample challenge...");
    
    const challenge1Id = generateId();
    await set(ref(database, `challenges/${challenge1Id}`), {
      id: challenge1Id,
      lessonId: lesson1Id,
      type: "SELECT",
      question: "What is the correct syntax to declare an integer variable in C?",
      order: 1,
    });
    console.log("✅ Created Challenge 1");

    // Create challenge options
    console.log("Creating challenge options...");
    
    const option1Id = generateId();
    await set(ref(database, `challengeOptions/${option1Id}`), {
      id: option1Id,
      challengeId: challenge1Id,
      text: "int x;",
      correct: true,
    });

    const option2Id = generateId();
    await set(ref(database, `challengeOptions/${option2Id}`), {
      id: option2Id,
      challengeId: challenge1Id,
      text: "integer x;",
      correct: false,
    });

    const option3Id = generateId();
    await set(ref(database, `challengeOptions/${option3Id}`), {
      id: option3Id,
      challengeId: challenge1Id,
      text: "var x;",
      correct: false,
    });

    const option4Id = generateId();
    await set(ref(database, `challengeOptions/${option4Id}`), {
      id: option4Id,
      challengeId: challenge1Id,
      text: "number x;",
      correct: false,
    });
    console.log("✅ Created challenge options");

    console.log("\n🎉 Firebase database seeded successfully!");
    console.log("\nCreated:");
    console.log("- 6 courses");
    console.log("- 3 units");
    console.log("- 3 lessons");
    console.log("- 1 challenge with 4 options");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
