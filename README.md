This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


#### FOR ME
## creating the app
step 1 - npx create-next-app@latest ai-code-reviewer
step 2 - cd ai-code-reviewer
step 3 -  Install the Anthropic SDK
->npm install @anthropic-ai/sdk
This is the official library that lets your app talk to Claude. Think of it like axios but specifically for Anthropic's API.
step 4 - Create your environment variables file
-> touch .env.local
Open .env.local and add this:
ANTHROPIC_API_KEY=your_api_key_here

Get your API key from console.anthropic.com → API Keys → Create Key. Then paste it in place of your_api_key_here.
This file is automatically ignored by Next.js and never sent to the browser or GitHub. This is how you keep your key safe.

## step 2
app/api/review/route.ts
route.ts is your AI backend. It's a server-side file that acts as the middleman between your React frontend and Claude.
It does 5 things in order:

Receives a request from the frontend containing the user's code and their chosen review mode
Validates the input — is the code there? Is the mode valid? If not, reject early with a clear error
Picks the right personality for Claude from REVIEW_MODES — quick scanner, deep reviewer, or security auditor — each one is just a different system prompt
Calls Claude with that system prompt + the user's code and waits for the response
Sends the review back to the frontend as JSON — the review text, mode name, and tokens used


The reason this file exists on the server and not in the browser is simple — your API key lives here. The frontend never touches it. The user never sees it.
## step 3 
ai-code-reviewer/app/globals.css
@import "tailwindcss";

## step 4
render CodeReviewer in page.tsx of app folder

## step 5

CodeReviewer.tsx — Main component
The root component of the app. Manages all the state — the code the user types, which mode they selected, the result from the API, loading state, and errors. When the user clicks "Review Code", it calls our /api/review backend, waits for the response, and passes the result down to ReviewResult to display. Think of it as the brain of the frontend.

## step 6
ModeSelector.tsx — Mode picker UI
A pure UI component that renders the three review mode buttons — Quick Scan, Deep Review, and Security Audit. It receives the currently selected mode and an onChange function as props from CodeReviewer. It has no logic of its own — it just displays the options and tells the parent when the user picks one.

## step 7
ReviewResult.tsx — Results display
Receives the review result from CodeReviewer and displays it. Shows the mode name, how many tokens were used, and the full review text from Claude. Currently renders raw text — in the next step we'll upgrade this to render proper markdown so headers, bullet points, and code blocks look clean.

These three files follow a classic React pattern — one smart parent component (CodeReviewer) manages all the state and logic, and two dumb child components (ModeSelector, ReviewResult) just receive props and handle display. This makes the code easy to read, easy to test, and easy to extend.



## Packages 
npm install react-markdown
react-markdown is a popular library that converts markdown text into proper HTML elements. So **bold** becomes actual bold, ## heading becomes a real heading etc.

npm install @tailwindcss/typography
The prose classes above come from Tailwind's typography plugin. Install it:

## Note
ReactMarkdown — takes a plain string and converts markdown syntax into real HTML. So Claude's response goes from raw characters to a properly formatted document.
prose prose-invert — Tailwind Typography classes. prose adds beautiful default styles to all the HTML elements inside. prose-invert switches it to a dark theme since our background is dark.
All the prose-headings: prose-p: etc. — these are overrides to match our dark color scheme exactly.



## Newwww
# AI Code Reviewer

A personal AI-powered code review tool built with Next.js, TypeScript, and Claude (Anthropic).
Paste any code, pick a review mode, and get instant detailed feedback from an AI agent.

Live URL: _add your Vercel URL here after deployment_

---

## What it does

- Paste any code (JavaScript, Python, SQL, anything)
- Choose one of three review modes:
  - **Quick Scan** — fast overview, top 3 issues, quick wins
  - **Deep Review** — thorough analysis, bug detection, improved rewrite
  - **Security Audit** — vulnerability check, attack vectors, secure rewrite
- AI reviews your code and returns formatted markdown feedback
- Copy the review to clipboard with one click
- Protected by a login page so only you can access it

---

## Tech stack

- **Next.js 14** (App Router) — the React framework
- **TypeScript** — type safety across all files
- **Tailwind CSS** — styling
- **Anthropic SDK** — connects to Claude AI
- **react-markdown** — renders Claude's markdown response as formatted HTML
- **@tailwindcss/typography** — makes the markdown output look clean

---

## Project structure

```
ai-code-reviewer/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── route.ts        → login API — checks username & password
│   │   └── review/
│   │       └── route.ts        → AI backend — calls Claude, returns review
│   ├── components/
│   │   ├── CodeReviewer.tsx    → main component, manages all state
│   │   ├── LoginPage.tsx       → login screen UI
│   │   ├── ModeSelector.tsx    → the three mode buttons (quick/deep/security)
│   │   └── ReviewResult.tsx    → displays Claude's review as markdown
│   ├── globals.css             → global styles + tailwind import
│   └── page.tsx                → root page, handles auth check
├── .env.local                  → secret keys (never pushed to GitHub)
├── package.json
└── README.md
```

---

## How it works (the flow)

```
User pastes code + picks a mode
        ↓
Frontend (CodeReviewer.tsx) sends POST to /api/review
        ↓
route.ts on the SERVER receives { code, mode }
        ↓
Validates inputs, picks the right system prompt
        ↓
Calls Claude via Anthropic SDK with that prompt + code
        ↓
Claude returns a detailed review
        ↓
route.ts sends { review, mode, tokensUsed } back
        ↓
ReviewResult.tsx renders it as formatted markdown
```

The API route runs on the **server only** — your API key never reaches the browser.

---

## Key concepts used

**API route (`route.ts`)** — a Next.js server-side file. Runs on the server, never in the browser. This is where the Anthropic API key lives safely. When the frontend calls `/api/review`, this file runs, calls Claude, and sends the result back.

**System prompt** — a secret instruction sent to Claude before the user's message. This is what makes Claude behave like a "quick scanner" vs a "security auditor". Same AI model, completely different behaviour depending on the prompt.

**REVIEW_MODES object** — holds three different system prompts, one per review mode. Selecting a mode just picks the matching prompt from this object and sends it to Claude.

**sessionStorage** — browser storage that lasts until the tab is closed. Used to remember the login state so you don't have to log in on every page refresh.

**react-markdown** — converts Claude's plain markdown text (with `**bold**`, `## headings`, bullet points) into real rendered HTML so it looks clean in the UI.

**prose / prose-invert (Tailwind Typography)** — Tailwind plugin that adds beautiful default styles to markdown-rendered HTML. `prose-invert` switches it to dark mode.

---

## Environment variables

Create a `.env.local` file in the root with these three values:

```
ANTHROPIC_API_KEY=your_anthropic_api_key
AUTH_USERNAME=your_login_email
AUTH_PASSWORD=your_login_password
```

This file is gitignored — it will never be pushed to GitHub.
On Vercel, add these same variables in Project Settings → Environment Variables.

---

## How to run locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/ai-code-reviewer.git

# 2. Go into the project
cd ai-code-reviewer

# 3. Install dependencies
npm install

# 4. Create your .env.local and add your keys
touch .env.local

# 5. Start the dev server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## How to deploy (Vercel)

1. Push code to GitHub
2. Go to vercel.com → New Project → Import your repo
3. Add environment variables in Vercel dashboard:
   - `ANTHROPIC_API_KEY`
   - `AUTH_USERNAME`
   - `AUTH_PASSWORD`
4. Click Deploy — Vercel gives you a live URL instantly

---

## Packages installed

| Package | Why |
|---|---|
| `@anthropic-ai/sdk` | Official SDK to call Claude API |
| `react-markdown` | Renders Claude's markdown as HTML |
| `@tailwindcss/typography` | Styles the rendered markdown beautifully |

---

## What I learned building this

- How LLMs work — they predict the next token, one at a time
- How to call an AI API from a Next.js backend (API routes)
- Why API keys must live on the server, never the browser
- What a system prompt is and how it controls AI behaviour
- How to stream and display AI responses in a React UI
- How to protect a personal tool with server-side auth
- How to deploy a full-stack Next.js app to Vercel

---

