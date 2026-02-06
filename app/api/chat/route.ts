import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");



export async function POST(req: NextRequest) {
  console.log("🤖 Chat API Request received");
  try {
    const { message } = await req.json();
    console.log("📝 Message:", message);

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Invalid message" },
        { status: 400 }
      );
    }

    if (!process.env.GOOGLE_API_KEY) {
      console.error("❌ GOOGLE_API_KEY is missing");
      return NextResponse.json({ response: "I'm sorry, my AI configuration is incomplete. Please check the API key." });
    }

    const prompt = `
      You are a helpful, encouraging AI learning assistant for a Duolingo-clone learning platform called AI Tutor.
      The user is studying various subjects like Physics, Chemistry, C Programming, Mathematics, etc.
      Your goal is to explain concepts clearly, provide examples, and keep the user motivated.
      If a user asks for progress or score, explain that you are an AI assistant and they should check their profile page.
      Keep your responses concise but insightful.
      
      User Message: "${message}"
    `;

    // Try Gemini 2.0 Flash first, fallback to 1.5 if needed
    let modelName = "gemini-2.0-flash";
    try {
      console.log(`🧠 Attempting generation with ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      console.log("✅ AI Response generated successfully");
      return NextResponse.json({ response: responseText });
    } catch (modelError: any) {
      console.warn(`⚠️ ${modelName} failed, trying gemini-1.5-flash fallback...`);
      const fallbackModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await fallbackModel.generateContent(prompt);
      const responseText = result.response.text();
      console.log("✅ AI Response generated with fallback model");
      return NextResponse.json({ response: responseText });
    }
  } catch (error: any) {
    console.error("❌ Chat API error:", error);
    return NextResponse.json(
      { error: "AI service error", details: error.message },
      { status: 500 }
    );
  }
}


