import {
  createCourse,
  createUnit,
  createLesson,
  createChallenge,
  createChallengeOption,
} from "../lib/firebase-db";

async function seed() {
  console.log("🌱 Seeding Firebase Realtime Database...");

  try {
    // Create courses
    console.log("Creating courses...");
    
    const physics = await createCourse({
      title: "Physics",
      imageSrc: "/physics.svg",
    });
    console.log("✅ Created Physics course");

    const chemistry = await createCourse({
      title: "Chemistry",
      imageSrc: "/chemistry.svg",
    });
    console.log("✅ Created Chemistry course");

    const english = await createCourse({
      title: "Communicative English",
      imageSrc: "/english.svg",
    });
    console.log("✅ Created English course");

    const cProgramming = await createCourse({
      title: "C Programming",
      imageSrc: "/programming.svg",
    });
    console.log("✅ Created C Programming course");

    const tamil = await createCourse({
      title: "Tamil",
      imageSrc: "/tamil.svg",
    });
    console.log("✅ Created Tamil course");

    const math = await createCourse({
      title: "Engineering Mathematics",
      imageSrc: "/mathematics.svg",
    });
    console.log("✅ Created Mathematics course");

    // Create units for C Programming
    console.log("\nCreating units for C Programming...");
    
    const unit1 = await createUnit({
      title: "Unit 1",
      description: "Introduction to C Programming",
      courseId: cProgramming.id,
      order: 1,
    });
    console.log("✅ Created Unit 1");

    const unit2 = await createUnit({
      title: "Unit 2",
      description: "Control Structures",
      courseId: cProgramming.id,
      order: 2,
    });
    console.log("✅ Created Unit 2");

    const unit3 = await createUnit({
      title: "Unit 3",
      description: "Functions and Arrays",
      courseId: cProgramming.id,
      order: 3,
    });
    console.log("✅ Created Unit 3");

    // Create lessons for Unit 1
    console.log("\nCreating lessons for Unit 1...");
    
    const lesson1 = await createLesson({
      title: "Variables and Data Types",
      unitId: unit1.id,
      order: 1,
      xpReward: 10,
    });
    console.log("✅ Created Lesson 1");

    const lesson2 = await createLesson({
      title: "Operators",
      unitId: unit1.id,
      order: 2,
      xpReward: 10,
    });
    console.log("✅ Created Lesson 2");

    const lesson3 = await createLesson({
      title: "Input and Output",
      unitId: unit1.id,
      order: 3,
      xpReward: 10,
    });
    console.log("✅ Created Lesson 3");

    // Create a sample challenge for Lesson 1
    console.log("\nCreating sample challenge...");
    
    const challenge1 = await createChallenge({
      lessonId: lesson1.id,
      type: "SELECT",
      question: "What is the correct syntax to declare an integer variable in C?",
      order: 1,
    });
    console.log("✅ Created Challenge 1");

    // Create challenge options
    console.log("Creating challenge options...");
    
    await createChallengeOption({
      challengeId: challenge1.id,
      text: "int x;",
      correct: true,
    });

    await createChallengeOption({
      challengeId: challenge1.id,
      text: "integer x;",
      correct: false,
    });

    await createChallengeOption({
      challengeId: challenge1.id,
      text: "var x;",
      correct: false,
    });

    await createChallengeOption({
      challengeId: challenge1.id,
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
    
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

seed();
