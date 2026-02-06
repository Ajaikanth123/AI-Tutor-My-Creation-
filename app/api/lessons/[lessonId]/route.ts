import { NextRequest, NextResponse } from "next/server";
import { ref, get } from "firebase/database";
import { database } from "@/lib/firebase";

export const GET = async (
  request: NextRequest,
  { params }: { params: { lessonId: number | string } }
) => {
  try {
    const lessonId = String(params.lessonId);
    console.log("📚 Fetching lesson:", lessonId);
    
    const lessonRef = ref(database, `lessons/${lessonId}`);
    const snapshot = await get(lessonRef);
    
    if (!snapshot.exists()) {
      console.log("❌ Lesson not found:", lessonId);
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }
    
    const lessonData = snapshot.val();
    console.log("✅ Lesson data:", lessonData);
    
    return NextResponse.json(lessonData);
  } catch (error) {
    console.error("❌ Error fetching lesson:", error);
    return NextResponse.json({ error: "Failed to fetch lesson" }, { status: 500 });
  }
};
