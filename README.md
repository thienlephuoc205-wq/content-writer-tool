# Content Writer Studio

This project automates long-form SEO article production by chaining Perplexity Sonar for up-to-date research and Claude 4.5 Thinking for human-style copywriting. It targets travel, education, and event content teams who need to turn structured outlines into engaging Markdown in a single run.

## Highlights
- Clean dashboard: enter keyword, title, outline, language, and word count in one place.
- Automated pipeline: Perplexity collects fresh bullet insights → Claude rewrites them with a natural tone → intro, outro, and meta description are polished automatically.
- Strict SEO and formatting guardrails: keeps the original outline, numbers H2/H3 headings, and filters characters such as “–”, “—”, “...”. Keyword placement is enforced in opening, body, and conclusion.
- Multi-post queue: add several articles in a session, monitor per-step logs, and cancel the active task via AbortController.
- Export options: copy Markdown, copy meta description, download `.md`, or export raw JSON.
- Vitest coverage for critical helpers (language detection, outline parsing, sanitizer, Markdown formatter) and ESLint with `next/core-web-vitals` rules.

## Structure
```
app/                 # Next.js App Router entry point
  (dashboard)/       # Main dashboard UI
  api/generate/      # Server route orchestrating Perplexity → Claude
components/          # Form, queue, preview, progress widgets
hooks/               # useContentWriter manages job queue
lib/                 # Helpers: detect language, parse outline, sanitize, format Markdown
services/            # Perplexity and Claude client wrappers
tests/               # Vitest suites for helpers
```

## Prerequisites
- Node.js 18+ (20 recommended).
- Package manager: `pnpm` (enable with `corepack enable pnpm` if needed).
- API keys:
  - `PPLX_API_KEY` for Perplexity Sonar.
  - `CLAUDE_API_KEY` for Claude 4.5 (endpoint `https://gpt1.shupremium.com/v1`).

Copy the sample environment file and fill in your keys:
```bash
cp .env.example .env.local
```

## Getting Started
```bash
pnpm install
pnpm dev
```
The web UI runs on http://localhost:3000.

Production build and start:
```bash
pnpm build
pnpm start
```

## Quality Checks
- Lint: `pnpm lint`
- Tests: `pnpm test`

Unit tests verify language detection, outline parsing, sanitizing forbidden characters, and Markdown numbering logic.

## Pipeline Overview
1. User submits keyword, title, outline, language preference, and minimum words.
2. Server route validates input, detects language (auto mode prefers Vietnamese when diacritics are present).
3. Outline is parsed into H2/H3 structure; invalid headings trigger a validation error.
4. For each heading: Perplexity returns bullet facts → Claude rewrites them as vivid paragraphs in the requested language.
5. Claude generates the introduction, conclusion, and ~155-character meta description, inserting the keyword naturally.
6. Word count is checked; if the target is not met, Claude expands thin sections with new insights.
7. Markdown is assembled with numbered headings and a concluding block labelled “Kết luận” as required.
8. Response returns Markdown, meta description, logs, and raw section data for the UI to display and export.

## Implementation Notes
- API keys are only used server-side inside `app/api/generate/route.ts`; the client never receives them.
- `sanitizeText` removes forbidden characters (`–`, `—`, `...`) before content is merged.
- `useContentWriter` queues jobs, triggers them sequentially, and allows cancellation through `AbortController`.
- Preview uses `react-markdown` with `remark-gfm`, while a raw Markdown textarea aids manual edits or copy-paste.
- Tailwind CSS, Inter, and Playfair Display deliver a responsive, editorial look without extra UI frameworks.

## Next Ideas
1. Add stronger outline validation (limit heading count, enforce max depth).
2. Stream progress logs to the client in real time via Server-Sent Events.
3. Persist article history in a database (Supabase, Prisma, etc.).
