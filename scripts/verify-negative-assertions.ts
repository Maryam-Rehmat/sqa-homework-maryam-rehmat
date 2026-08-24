import dotenv from 'dotenv';
import { analyzeAgentResponseHealth } from '../helpers/chat';
import { evaluateWhatIsPermissionRubric } from '../helpers/semantic-eval';

dotenv.config();

const badSamples: Array<[string, string]> = [
  ['empty', ''],
  ['error bubble', 'I ran into an issue.'],
  ['too short', 'Permission is cool.'],
  ['explicit error', 'Something went wrong. Please try again later.'],
];

const goodSamples = [
  'Permission is your personalized data broker. It helps you earn ASK tokens from your data.',
  "It's a platform that helps individuals control how their information is used and receive value from it.",
];

function check(name: string, text: string, shouldFail: boolean) {
  const issue = analyzeAgentResponseHealth(text);
  const failed = Boolean(issue);
  if (failed !== shouldFail) {
    throw new Error(`${name}: expected ${shouldFail ? 'fail' : 'pass'}, got ${failed ? issue : 'pass'}`);
  }
  console.log(`  OK  ${name}`);
}

async function checkRubric(name: string, text: string, shouldPass: boolean) {
  const result = await evaluateWhatIsPermissionRubric(text);
  if (result.pass !== shouldPass) {
    throw new Error(`${name}: expected rubric ${shouldPass ? 'pass' : 'fail'}`);
  }
  console.log(`  OK  ${name}`);
}

async function main() {
  console.log('Structural checks...');
  for (const [name, text] of badSamples) check(name, text, true);
  for (const text of goodSamples) check('healthy sample', text, false);

  if (!process.env.GOOGLE_API_KEY) {
    console.log('SKIP Promptfoo checks (no GOOGLE_API_KEY)');
    return;
  }

  console.log('Promptfoo checks...');
  await checkRubric(
    'off-domain fails rubric',
    'Paris is the capital of France and a wonderful tourist destination with museums, cafes, and historic landmarks.',
    false,
  );
  await checkRubric(
    'dictionary answer fails rubric',
    'Permission is a common English word meaning authorization to do something. In daily life, you need permission from parents, teachers, or managers before taking certain actions.',
    false,
  );

  console.log('All negative assertion checks passed.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
