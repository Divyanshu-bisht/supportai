import connectDb from "@/lib/db";
import Settings from "@/model/settings.model";
import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, ownerId } = await req.json();
    if (!message || !ownerId) {
      return NextResponse.json(
        { message: "message and owner id is required" },
        { status: 400 },
      );
    }

    await connectDb();

    const setting = await Settings.findOne({ ownerId });
    if (!setting) {
      return NextResponse.json(
        { message: "ChatBot is not configured yet." },
        { status: 400 },
      );
    }

    const knowledge = `
        business name= ${setting.businessName || "not provided"}
        support email= ${setting.supportEmail || "not provided"}
        knowledge=${setting.knowledge || "not provided"}`;

    const prompt = `
        You are a professional custome support assistant  for this business.
        
        Use only  the information provided below to anser the customer's question.
        You may rephrase, summarize or interpret the information if needed.
        Do not invent new policies, prices or promises.
        
        If the customr's question is completely unrelated to teh information or cannot be reasonably answered from it, reply exactly this : "Please contact support."
        
        BUSINESS INFORMATION:${knowledge}
        CUSTOMER QUESTION: ${message}
        
        ANSWER:`;

    const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEMINI_API });
    const interaction = await ai.interactions.create({
      model: "gemini-2.5-flash",
      input: prompt,
    });
    const response = NextResponse.json(interaction.output_text);
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
    return response;
  } catch (error) {
    const response = NextResponse.json(
      { message: `chat error ${error}` },
      { status: 500 },
    );
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
    return response;
  }
}
export const OPTIONS = async () => {
  return NextResponse.json(null, {
    status: 201,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};
