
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

async function checkUser(uid: string) {
    const progressRef = ref(database, 'userProgress/' + uid);
    const snapshot = await get(progressRef);
    console.log('Progress for ' + uid + ':', snapshot.val());
    process.exit(0);
}

checkUser("2HYVf69DVHYKpPlTpWMTrzdxPfP2");
