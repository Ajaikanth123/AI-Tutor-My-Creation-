
import { initializeApp } from "firebase/app";
import { getDatabase, ref, get } from "firebase/database";
import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(__dirname, "../.env") });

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

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function checkLessons() {
    console.log("🔍 Scanning Lessons Directory...\n");
    const lessonsRef = ref(db, "lessons");
    const snapshot = await get(lessonsRef);

    if (snapshot.exists()) {
        const lessons = snapshot.val();
        Object.entries(lessons).forEach(([id, lesson]: [string, any]) => {
            console.log(`Lesson ID: ${id}`);
            console.log(`   Title: ${lesson.title}`);
            console.log(`   Unit:  ${lesson.unitName}`);
            console.log(`   Course: ${lesson.courseName}`);
            console.log("-----------------------------------");
        });
    } else {
        console.log("No lessons found.");
    }
    process.exit();
}

checkLessons();
