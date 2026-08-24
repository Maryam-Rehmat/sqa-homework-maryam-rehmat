import { assertions } from 'promptfoo';

const RUBRIC = `The text is an AI assistant answer to the question "What is Permission?"
Pass if it meaningfully explains Permission as a product, platform, or service
related to data ownership, earning ASK tokens, or user-controlled data.
Fail if empty, an error message, off-topic, or unrelated to Permission.`;

async function runRubric(response: string) {
  if (!process.env.GOOGLE_API_KEY) {
    throw new Error(
      'GOOGLE_API_KEY is required for Promptfoo eval. Add a free key from https://aistudio.google.com/apikey to .env',
    );
  }

  return assertions.matchesLlmRubric(RUBRIC, response, {
    provider: 'google:gemini-3.6-flash',
  });
}

export async function evaluateWhatIsPermission(response: string): Promise<void> {
  const result = await runRubric(response);
  if (!result.pass) {
    throw new Error(`Promptfoo rubric failed: ${result.reason ?? 'unknown reason'}`);
  }
}

export async function evaluateWhatIsPermissionRubric(response: string) {
  return runRubric(response);
}
