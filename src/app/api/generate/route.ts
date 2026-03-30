import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const getClient = () => new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { style, origin, vibe, letters, count, avoid } = await req.json();
    const num = Math.min(Math.max(parseInt(count) || 20, 10), 40);
    const client = getClient();
    const prompt = `You are a baby naming expert. Suggest beautiful, meaningful baby names based on:

STYLE: ${style || "Any"}
NAME ORIGIN PREFERENCE: ${origin || "No preference"}
VIBE / FEELING: ${vibe || "Timeless and sweet"}
NAME LENGTH: ${letters || "Any"}
NAMES TO AVOID: ${avoid || "None"}
HOW MANY TO SUGGEST: ${num}

Provide a structured list of ${num} names:

## 👧 Girl Names
${Math.ceil(num / 2)} beautiful girl names. For each: name, origin, meaning, and a brief note on why it's special.

## 👦 Boy Names
${Math.floor(num / 2)} handsome boy names. For each: name, origin, meaning, and a brief note on why it's special.

## 🌟 Unisex / Neutral Names
5 bonus gender-neutral options.

## 💎 Names That Go Well Together
If siblings are planned, suggest 3 sibling name pairings that sound harmonious.

## 🚫 Names to Think Twice About
3 commonly overused names from recent years (and alternatives).

Keep names classic but not overused. Avoid anything that could be a spelling nightmare or invite teasing.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1200,
      temperature: 0.9,
    });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate names." }, { status: 500 });
  }
}