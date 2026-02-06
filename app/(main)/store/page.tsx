import { Suspense } from "react";
import { getUserProgress } from "@/db/queries-firebase";
import { Items } from "./items";
import { Loader } from "lucide-react";

const StorePage = async () => {
    const userProgressData = getUserProgress();
    const [userProgress] = await Promise.all([userProgressData]);

    if (!userProgress) {
        // Handle unauthorized or no progress
        return null;
    }

    return (
        <Suspense fallback={<div className="flex justify-center mt-20"><Loader className="animate-spin text-muted-foreground" /></div>}>
            <Items userProgress={userProgress} />
        </Suspense>
    );
};

export default StorePage;
