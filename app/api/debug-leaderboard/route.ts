import { NextResponse } from "next/server";
import { getUserId } from "@/lib/firebase-admin";
import { ref, get } from "firebase/database";
import { database } from "@/lib/firebase";

export async function GET() {
    try {
        const userId = await getUserId();

        if (!userId) {
            return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
        }

        // Fetch user data from both paths
        const [usersSnapshot, userProgressSnapshot, allUsersSnapshot] = await Promise.all([
            get(ref(database, `users/${userId}`)),
            get(ref(database, `userProgress/${userId}`)),
            get(ref(database, `users`)),
        ]);

        const userData = usersSnapshot.exists() ? usersSnapshot.val() : null;
        const userProgressData = userProgressSnapshot.exists() ? userProgressSnapshot.val() : null;

        // Get all users' houses for comparison
        const allUsersData = allUsersSnapshot.exists() ? allUsersSnapshot.val() : {};
        const allHouses = Object.entries(allUsersData).map(([id, data]: [string, any]) => ({
            userId: id,
            house: data.house || "NO_HOUSE",
            displayName: data.displayName || data.userName || "Unknown",
        }));

        return NextResponse.json({
            currentUserId: userId,
            userData: {
                house: userData?.house || "NO_HOUSE_IN_USERS",
                displayName: userData?.displayName,
            },
            userProgressData: {
                house: userProgressData?.house || "NO_HOUSE_IN_PROGRESS",
            },
            allUsersHouses: allHouses,
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
