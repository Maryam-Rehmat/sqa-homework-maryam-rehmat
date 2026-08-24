# Response assertions — "What is Permission?"

Implemented in `helpers/chat.ts` (`assertHealthyAgentResponse`) and `tests/chat.spec.ts` (test #2), with Promptfoo in `helpers/semantic-eval.ts`.

## What we assert

1. **Stream finished** — `Permission is typing...` hidden; send button back (`waitForStreamingComplete`).
2. **Stable text** — same non-empty text 3× at 400ms intervals (`waitForStableText`). No exact text match and no single blind sleep for the full response.
3. **Structural** — minimum useful length (> 40 chars) and no known error phrases (including "ran into an issue"). No domain keywords — semantic correctness is Promptfoo's job. Logic in `analyzeAgentResponseHealth`; test #2 calls `assertHealthyAgentResponse`.
4. **Semantic (Promptfoo llm-rubric)** — response meaningfully explains Permission as a product/service. Rubric in `evals/promptfooconfig.yaml`; runtime via `assertions.matchesLlmRubric` in `helpers/semantic-eval.ts`.

## How we prove broken answers fail

Run `npm run test:negative-assertions` (`scripts/verify-negative-assertions.ts`). Structural fixtures must fail on empty, short, and error text; healthy samples pass even without brand keywords. With `GOOGLE_API_KEY`, Promptfoo rejects off-domain prose and dictionary-definition answers that pass structural checks.

## What we deliberately do NOT assert

- Exact wording or full text match (non-deterministic streaming).
- Response time thresholds (network/model variance).
- Specific marketing claims, token amounts, or required brand keywords at the structural layer.
- Exact pill count (suggestions list can change); we assert key named pills exist instead.

## Promptfoo choice

**Promptfoo + Gemini** over DeepEval/Ragas: integrates with the Node/TS stack. I use `assertions.matchesLlmRubric` programmatically, avoiding an unnecessary CLI/native dependency. Grader: `google:gemini-3.6-flash` via `GOOGLE_API_KEY` (verified in this repo).

**What rubric catches that plain asserts miss:** a fluent but wrong answer (e.g. dictionary definition of "permission", or off-topic prose). Structural checks validate response health; the rubric validates meaning.

## Code pointers

- Wait/stabilize: `helpers/chat.ts` → `waitForStreamingComplete`, `waitForStableText`, `getAgentResponseText`
- Structural: `helpers/chat.ts` → `analyzeAgentResponseHealth`, `assertHealthyAgentResponse`
- Promptfoo: `helpers/semantic-eval.ts` → `evaluateWhatIsPermission`
- Negative proof: `scripts/verify-negative-assertions.ts` → uses `analyzeAgentResponseHealth` and `evaluateWhatIsPermissionRubric`
