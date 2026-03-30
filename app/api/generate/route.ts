import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { startsWith, endsWith, style, origin, gender } = body;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API not configured' }, { status: 500 });
    }

    const prompt = `Generate 12 baby names based on these preferences:
- Starts with: ${startsWith || 'any letter'}
- Ends with: ${endsWith || 'any letter'}
- Style: ${style}
- Origin: ${origin}
- Gender: ${gender}

Return as JSON array with: name, origin, meaning, gender (boy/girl/unisex), style. Example:
[{"name": "Eliana", "origin": "Hebrew", "meaning": "God is my Lord", "gender": "girl", "style": "classic"}]`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8
      })
    });

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '[]';
    const names = JSON.parse(content);

    return NextResponse.json({ names });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate names' }, { status: 500 });
  }
}
