
import { config } from "dotenv";
import { resolve } from "path";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, get } from "firebase/database";

// Load environment variables
config({ path: resolve(__dirname, "../.env") });

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

async function listUsers() {
    console.log("🔍 Fetching all users from:", firebaseConfig.databaseURL);
    const usersRef = ref(database, "users");
    const snapshot = await get(usersRef);

    if (snapshot.exists()) {
        const users = snapshot.val();
        console.log("✅ Found users:", Object.keys(users).length);
        console.log("Entries:", Object.entries(users).slice(0, 3).map(([id, u]: [string, any]) => ({ id, name: u.displayName || u.userName })));
    } else {

        console.log("❌ No users found in /users node.");
    }

    const progressRef = ref(database, "userProgress");
    const progressSnapshot = await get(progressRef);
    if (progressSnapshot.exists()) {
        console.log("✅ Found userProgress:", Object.keys(progressSnapshot.val()).length);
    } else {
        console.log("❌ No data in /userProgress node.");
    }

    process.exit(0);
}

listUsers();
