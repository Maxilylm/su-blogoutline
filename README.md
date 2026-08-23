# Blog Outline Generator

> Give it a topic, audience, and tone, and get a structured blog post outline you can copy as markdown.

**[Live demo](https://blogoutline-mlx.vercel.app)**

Drafting is easier once the skeleton exists. This tool takes a topic plus an optional target audience, a tone, and a section count, then asks Llama 3.3 on Groq — in JSON mode — for a complete outline. What comes back is three alternative titles, an opening hook paragraph, the requested number of H2 sections each with H3 subsections and bullet points beneath them, and a closing summary paragraph.

## Features

- Four inputs: topic, target audience, tone, and number of main sections
- Tone selector with professional, casual, academic, and conversational options
- Returns three alternative title options for the same topic
- Full hierarchy — intro hook, H2 sections, H3 subsections with 2–4 bullets each, and a conclusion
- Copies the entire outline as formatted markdown with real heading levels
- JSON-mode response so the nested structure parses reliably

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Tailwind CSS v4
- `groq-sdk` — Groq API with `llama-3.3-70b-versatile`, `response_format: json_object`

## Running locally

```bash
npm install
npm run dev
```

Requires `GROQ_API_KEY` in `.env.local` (see `.env.example`).

---

Part of a series of 91 small web apps. [Browse them all](https://lorenzoylosada.vercel.app).
