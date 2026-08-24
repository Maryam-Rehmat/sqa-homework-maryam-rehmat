# AI workflow disclosure

## Tools used

- **Cursor (Claude)** — implementation assistant for selected code changes, iteration, and debugging.

## What I did myself

- **Framework and structure** — Playwright layout, helpers, test strategy, file organization: designed and built by me.
- **QA judgment** — which 8 tests to keep, assertion layers (structural + Promptfoo), locators, and wait strategy.
- **UX findings** — identified and prioritized through manual desktop (1280×800) and mobile (390×844 Chrome responsive mode) exploration, including post-signup flows.
- **Mobile testing** — performed manually in Chrome responsive mode, not by AI.
- **Data reasoning** — based on API routes and signup behavior I observed manually; AI helped review/refine the final SQL.

## Where AI helped

- **Code iteration** — Cursor drafted/refined helpers and tests after I specified the approach.
- **Brainstorming / review** — second opinion on test ideas and assertion wording; I verified against the live app.
- **Promptfoo rubric intent** — AI helped shape what the llm-rubric should pass or fail; I chose Promptfoo and validated it against live responses.
- **Negative assertion script** — AI helped draft `scripts/verify-negative-assertions.ts`; I selected/reviewed the failure cases and ran them to verify the assertions reject broken responses.
- **UX write-up polish** — I supplied observations and priorities; AI helped refine prose in `artifacts/ux-review.md`. Findings and prioritization remain mine.

## One thing AI got wrong

During early analysis, AI incorrectly suggested that suggestion pills were absent pre-login. Live HTML and `suggestions-unauthenticated` proved they load after async render. My fix: wait for the API, then assert named pill buttons — not a fixed sleep.

## What AI did not do

Did not choose framework, repo layout, or test architecture. Did not discover or prioritize UX issues — only helped polish the write-up.
