import { NextRequest, NextResponse } from "next/server";
import { getUnitContent } from "@/lib/notion";

export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url);
    const course = searchParams.get("course");
    const unit = searchParams.get("unit");
    const lesson = searchParams.get("lesson");
    const orderStr = searchParams.get("order");
    const orderNum = orderStr ? parseInt(orderStr, 10) : undefined;

    // Validate required parameters
    if (!course || !unit) {
      return NextResponse.json(
        { error: "Missing required parameters: course and unit" },
        { status: 400 }
      );
    }

    // Validate environment variables
    if (!process.env.NOTION_SECRET_KEY) {
      console.error("NOTION_SECRET_KEY environment variable is not set");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    if (!process.env.NOTION_DATABASE_ID) {
      console.error("NOTION_DATABASE_ID environment variable is not set");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Fetch content from Notion
    const content = await getUnitContent(
      course,
      unit,
      lesson || undefined,
      !isNaN(orderNum!) ? orderNum : undefined
    );

    // OPTIONAL: Override or add quiz data from Google Sheets
    const sheetId = process.env.GOOGLE_SHEET_PUBLISHED_ID || process.env.GOOGLE_SHEET_ID;
    if (sheetId) {
      try {
        console.log(`📊 [Google Sheets] Attempting to fetch quiz for ${course} ${unit}...`);
        const { getUnitQuizFromSheets } = await import("@/lib/google-sheets");
        const sheetData = await getUnitQuizFromSheets(
          course,
          unit,
          lesson || undefined,
          !isNaN(orderNum!) ? orderNum : undefined
        );

        if (sheetData.questions.length > 0) {
          console.log(`✅ [Google Sheets] Found ${sheetData.questions.length} questions. Overriding Notion quiz.`);
          content.questions = sheetData.questions;
          content.quiz = {
            title: lesson || `${unit} Quiz`,
            notionUrl: sheetId.startsWith("2PACX")
              ? `https://docs.google.com/spreadsheets/d/e/${sheetId}/pubhtml`
              : `https://docs.google.com/spreadsheets/d/${sheetId}`
          };
        }
      } catch (sheetError) {
        console.error("⚠️ [Google Sheets] Failed to fetch quiz:", sheetError);
        // Continue with Notion content as fallback
      }
    }

    // Return the structured response
    return NextResponse.json(content);
  } catch (error) {
    console.error("API Error:", error);

    // Return specific error message for validation failures
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch content";

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}