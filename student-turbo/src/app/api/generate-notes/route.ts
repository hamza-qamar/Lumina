import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { content, type } = await req.json();

    let systemPrompt = "You are an expert student tutor.";
    let userPrompt = "";

    if (type === "summarize") {
      systemPrompt += " Format the following text into clean, structured study notes. Use HTML tags for formatting: <h2> for main topics, <h3> for subtopics, <ul>/<li> for lists, and <strong> for key terms.";
      userPrompt = `Please convert this raw material into study notes:\n\n${content}`;
    } else if (type === "youtube") {
      // Note: Real YouTube transcript fetching requires complex scraping or paid APIs. 
      // We will assume the user provides the context or we generate a study plan based on the title/topic for this demo.
      systemPrompt += " The user wants notes on a video topic. Create a comprehensive study outline and key concepts based on this video title or link description.";
      userPrompt = `Video Topic: ${content}`;
    }

    const completion = await openai.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "gpt-3.5-turbo", // Use "gpt-4o" if you have credits, it's better.
    });

    const notes = completion.choices[0].message.content;

    return NextResponse.json({ notes });
  } catch (error) {
    console.error("AI Error:", error);
    return NextResponse.json({ error: "Failed to generate notes" }, { status: 500 });
  }
}