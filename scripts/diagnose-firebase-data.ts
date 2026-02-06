/**
 * Firebase Data Diagnostic Script
 * Run this to check and fix NaN values in your database
 */

import { ref, get, update } from "firebase/database";
import { database } from "../shared/lib/firebase";

async function diagnoseAndFixUserData(userId: string) {
    console.log("🔍 Diagnosing user data for:", userId);

    const userRef = ref(database, `users/${userId}`);
    const userProgressRef = ref(database, `userProgress/${userId}`);

    // Check users path
    const userSnapshot = await get(userRef);
    if (userSnapshot.exists()) {
        const userData = userSnapshot.val();
        console.log("\n📊 Data in /users path:");
        console.log("  Points:", userData.points, "Type:", typeof userData.points);
        console.log("  Coins:", userData.coins, "Type:", typeof userData.coins);
        console.log("  Hearts:", userData.hearts, "Type:", typeof userData.hearts);

        // Fix any NaN or string values
        const fixes: any = {};
        let needsFix = false;

        if (isNaN(Number(userData.points)) || typeof userData.points === 'string') {
            fixes.points = 0;
            needsFix = true;
            console.log("  ⚠️ Points needs fixing!");
        }

        if (isNaN(Number(userData.coins)) || typeof userData.coins === 'string') {
            fixes.coins = 0;
            needsFix = true;
            console.log("  ⚠️ Coins needs fixing!");
        }

        if (isNaN(Number(userData.hearts)) || typeof userData.hearts === 'string') {
            fixes.hearts = 5;
            needsFix = true;
            console.log("  ⚠️ Hearts needs fixing!");
        }

        if (needsFix) {
            console.log("\n🔧 Applying fixes to /users...");
            await update(userRef, fixes);
            console.log("✅ Fixed!");
        } else {
            console.log("✅ /users data looks good!");
        }
    }

    // Check userProgress path
    const progressSnapshot = await get(userProgressRef);
    if (progressSnapshot.exists()) {
        const progressData = progressSnapshot.val();
        console.log("\n📊 Data in /userProgress path:");
        console.log("  Points:", progressData.points, "Type:", typeof progressData.points);
        console.log("  Coins:", progressData.coins, "Type:", typeof progressData.coins);
        console.log("  Hearts:", progressData.hearts, "Type:", typeof progressData.hearts);

        // Fix any NaN or string values
        const fixes: any = {};
        let needsFix = false;

        if (isNaN(Number(progressData.points)) || typeof progressData.points === 'string') {
            fixes.points = 0;
            needsFix = true;
            console.log("  ⚠️ Points needs fixing!");
        }

        if (isNaN(Number(progressData.coins)) || typeof progressData.coins === 'string') {
            fixes.coins = 0;
            needsFix = true;
            console.log("  ⚠️ Coins needs fixing!");
        }

        if (isNaN(Number(progressData.hearts)) || typeof progressData.hearts === 'string') {
            fixes.hearts = 5;
            needsFix = true;
            console.log("  ⚠️ Hearts needs fixing!");
        }

        if (needsFix) {
            console.log("\n🔧 Applying fixes to /userProgress...");
            await update(userProgressRef, fixes);
            console.log("✅ Fixed!");
        } else {
            console.log("✅ /userProgress data looks good!");
        }
    }

    console.log("\n✅ Diagnosis complete!");
}

// Export for use in other scripts
export { diagnoseAndFixUserData };
