"use client";

import { useState } from "react";

interface Subsection {
  h3: string;
  bullets: string[];
}

interface Section {
  h2: string;
  subsections: Subsection[];
}

interface Outline {
  titles: string[];
  introHook: string;
  sections: Section[];
  conclusion: string;
}

function outlineToMarkdown(outline: Outline): string {
  let md = "";
  md += "# Title Options\n\n";
  outline.titles.forEach((t, i) => {
    md += `${i + 1}. ${t}\n`;
  });
  md += "\n---\n\n";
  md += "## Introduction\n\n";
  md += `${outline.introHook}\n\n`;
  outline.sections.forEach((s) => {
    md += `## ${s.h2}\n\n`;
    s.subsections.forEach((sub) => {
      md += `### ${sub.h3}\n\n`;
      sub.bullets.forEach((b) => {
        md += `- ${b}\n`;
      });
      md += "\n";
    });
  });
  md += "## Conclusion\n\n";
  md += `${outline.conclusion}\n`;
  return md;
}

export default function Home() {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [tone, setTone] = useState("professional");
  const [sections, setSections] = useState(5);
  const [outline, setOutline] = useState<Outline | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setOutline(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, audience, tone, sections }),
      });
      if (!res.ok) throw new Error("Failed to generate");
      const data = await res.json();
      setOutline(data);
    } catch {
      setError("Failed to generate outline. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleCopy() {
    if (!outline) return;
    navigator.clipboard.writeText(outlineToMarkdown(outline));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="min-h-screen px-4 py-12 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2 text-zinc-50">
        Blog Outline Generator
      </h1>
      <p className="text-zinc-400 mb-8">
        Enter a topic and get a structured blog post outline powered by AI.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 mb-10">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1">
            Blog Topic *
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. How to start a SaaS business in 2026"
            required
            className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1">
            Target Audience
          </label>
          <input
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g. beginner developers"
            className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500"
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-zinc-300 mb-1">
              Tone
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-500"
            >
              <option value="professional">Professional</option>
              <option value="casual">Casual</option>
              <option value="academic">Academic</option>
              <option value="conversational">Conversational</option>
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-zinc-300 mb-1">
              Sections: {sections}
            </label>
            <input
              type="range"
              min={3}
              max={8}
              value={sections}
              onChange={(e) => setSections(Number(e.target.value))}
              className="w-full accent-zinc-400 mt-2"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !topic.trim()}
          className="w-full py-2.5 bg-zinc-100 text-zinc-900 font-semibold rounded-lg hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Generating..." : "Generate Outline"}
        </button>
      </form>

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      {outline && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-zinc-50">Your Outline</h2>
            <button
              onClick={handleCopy}
              className="px-4 py-1.5 text-sm bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 transition-colors"
            >
              {copied ? "Copied!" : "Copy as Markdown"}
            </button>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-5">
            <div>
              <h3 className="text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wide">
                Title Options
              </h3>
              <ol className="list-decimal list-inside space-y-1">
                {outline.titles.map((t, i) => (
                  <li key={i} className="text-zinc-200 font-medium">
                    {t}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wide">
                Introduction Hook
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                {outline.introHook}
              </p>
            </div>

            {outline.sections.map((section, si) => (
              <div key={si}>
                <h3 className="text-lg font-semibold text-zinc-100 mb-2">
                  {section.h2}
                </h3>
                {section.subsections.map((sub, subi) => (
                  <div key={subi} className="ml-4 mb-3">
                    <h4 className="text-sm font-semibold text-zinc-300 mb-1">
                      {sub.h3}
                    </h4>
                    <ul className="list-disc list-inside text-zinc-400 text-sm space-y-0.5">
                      {sub.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}

            <div>
              <h3 className="text-sm font-medium text-zinc-400 mb-2 uppercase tracking-wide">
                Conclusion
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                {outline.conclusion}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
