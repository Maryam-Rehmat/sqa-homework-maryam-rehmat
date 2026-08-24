# sqa-homework-maryam-rehmat

Playwright tests for the pre-login agent at [ask.permission.ai](https://ask.permission.ai).

You need **Node.js 18+** (tested on Node 20+) and a free **Gemini API key** ([get one here](https://aistudio.google.com/apikey)) for test #2.

## Setup

Clone the repo first, then run every command below from the repo root (the folder that contains `package.json`):

```bash
git clone <repo-url>
cd sqa-homework-maryam-rehmat
```

Cloning alone is not enough. You need Node.js, then steps 1–3 below. `npm install` adds Playwright as a dependency; step 2 downloads the Chromium browser it runs against (required once per machine).

Same steps on Windows and Mac. Only the copy command differs.

**1. Install dependencies**

```bash
npm install
```

**2. Install the browser**

```bash
npx playwright install chromium
```

**3. Add your API key**

Windows:

```powershell
copy .env.example .env
notepad .env
```

macOS:

```bash
cp .env.example .env
open -e .env
```

Set this line in `.env`:

```
GOOGLE_API_KEY=your-key-here
```

**4. Run the suite**

```bash
npm test
```

**5. Open the HTML report**

```bash
npm run test:report
```

Optional — verify Part 2 negative fixtures:

```bash
npm run test:negative-assertions
```

> `.npmrc` sets `ignore-scripts=true` so Windows installs work without extra flags. Promptfoo runs through the programmatic API, not the CLI.

## Test strategy (TL;DR)

Eight pre-login tests on Chromium: landing pills, "What is Permission" + Promptfoo rubric, free-text chat, Shift+Enter, empty send blocked, second question after first reply, mobile viewport (390×844), login/signup navigation.

Skipped post-login flows, exact AI text matching, and repeating the same pill check eight times — those add flake or duplicate coverage without new signal.

Part 2 uses layered checks: wait for stream end, structural health (length + no errors), then Promptfoo for meaning. Details in [artifacts/assertions.md](artifacts/assertions.md).

## Key decisions

- **Locators:** `data-testid` for input, send, and auth buttons; suggestion pills via `getByRole('button', { name })` from API titles — survives CSS/layout refactors better than grid classes.
- **Waiting:** wait for `suggestions-unauthenticated` API + reload in `openLanding()`, then stream end (`Permission is typing...` hidden, send visible), then stable text (3× same content @ 400ms) — no fixed sleep or exact response string.
- **AI answers:** structural checks for health; Promptfoo `llm-rubric` for "does this actually explain Permission?" — catches wrong-but-plausible prose.
- **Serial runs (1 worker):** fewer cookie-banner races than parallel sessions.
- **One helper file (`helpers/chat.ts`):** shared waits and assertions, no page-object sprawl.
- **Mobile:** viewport resize inside one test — same 8 runs, not a separate project.
- **Negative proof:** `npm run test:negative-assertions` with deliberate bad fixtures.
- **Promptfoo via code, not CLI:** same rubric, no native SQLite dependency for reviewers.

## AI disclosure

See [artifacts/ai-workflow.md](artifacts/ai-workflow.md).

## Next steps

- Add `data-testid` on suggestion pills and assistant message bubbles.
- Split CI: structural tests on every PR, Promptfoo eval on a schedule or label (cost/latency).

## Submission checklist

- [x] Repo named sqa-homework-maryam-rehmat and default branch is main
- [x] README includes exact Setup + run commands (verified from a clean clone)
- [x] README word count ≤ 500 (excluding commands/checkboxes)
- [x] Max 8 tests; all 4 required behaviors covered
- [x] artifacts/assertions.md included (≤ 300 words)
- [x] At least one assertion wired into an LLM-evaluation framework and running as part of the suite
- [x] artifacts/ux-review.md included (≤ 400 words, desktop + mobile, post-signup exploration, 3–5 prioritized improvements)
- [x] artifacts/data-checks.md included (≤ 300 words + SQL: expected data, verification queries, one pipeline integrity check)
- [x] artifacts/ai-workflow.md included (≤ 300 words, all 4 questions answered)
- [x] artifacts/report/ included
- [x] artifacts/demo.mp4 included (60–90 sec, narrated)
- [ ] Commit history shows how the work evolved
