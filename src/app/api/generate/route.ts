import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(request: Request) {
  try {
    const { topic, audience, tone, sections } = await request.json();

    if (!topic) {
      return Response.json({ error: "Topic is required" }, { status: 400 });
    }

    const prompt = `You are a blog content strategist. Generate a structured blog post outline for the following:

Topic: ${topic}
Target Audience: ${audience || "general readers"}
Tone: ${tone || "professional"}
Number of main sections: ${sections || 5}

Respond in this exact JSON format (no markdown, just raw JSON):
{
  "titles": ["Title Option 1", "Title Option 2", "Title Option 3"],
  "introHook": "A compelling opening hook paragraph",
  "sections": [
    {
      "h2": "Main Section Heading",
      "subsections": [
        {
          "h3": "Subsection Heading",
          "bullets": ["Key point 1", "Key point 2", "Key point 3"]
        }
      ]
    }
  ],
  "conclusion": "A summary paragraph wrapping up the key takeaways"
}

Each main section should have 1-2 subsections. Each subsection should have 2-4 bullet points. Make the outline actionable and specific to the topic.`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 2000,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return Response.json({ error: "No response from AI" }, { status: 500 });
    }

    const outline = JSON.parse(content);
    return Response.json(outline);
  } catch (error) {
    console.error("Generate error:", error);
    return Response.json(
      { error: "Failed to generate outline" },
      { status: 500 }
    );
  }
}
