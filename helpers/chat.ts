import { expect, Page } from '@playwright/test';

const ERROR_PHRASES = /error|something went wrong|try again later|failed to|ran into an issue/i;

export async function dismissCookies(page: Page): Promise<void> {
  const accept = page.getByRole('button', { name: /accept all|allow all/i }).first();
  if (await accept.isVisible({ timeout: 5000 }).catch(() => false)) {
    await accept.click({ force: true });
  }
}

export async function openLanding(page: Page): Promise<void> {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await dismissCookies(page);

  const suggestionsPromise = page.waitForResponse(
    (r) => r.url().includes('suggestions-unauthenticated') && r.status() === 200,
    { timeout: 30_000 },
  );
  await page.reload({ waitUntil: 'domcontentloaded' });
  await dismissCookies(page);
  await suggestionsPromise;

  await page.getByRole('button', { name: 'What is Permission' }).waitFor({ state: 'visible', timeout: 30_000 });
}

export async function expectSuggestionPills(page: Page): Promise<void> {
  await expect(page.getByRole('button', { name: 'What is Permission' })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole('button', { name: 'Best way to earn ASK' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Permission Wallet' })).toBeVisible();
}

export async function waitForStreamingComplete(page: Page): Promise<void> {
  const typing = page.getByText('Permission is typing...');
  if (await typing.isVisible({ timeout: 5000 }).catch(() => false)) {
    await expect(typing).toBeHidden({ timeout: 90_000 });
  }
  await expect(page.getByTestId('agent-chat-input-send-button')).toBeVisible({ timeout: 90_000 });
}

export async function waitForStableText(page: Page, getText: () => Promise<string>): Promise<string> {
  let last = '';
  let stable = 0;

  for (let i = 0; i < 225; i += 1) {
    const current = (await getText()).trim();
    if (current.length > 0 && current === last) {
      stable += 1;
      if (stable >= 3) return current;
    } else {
      stable = 0;
      last = current;
    }
    await page.waitForTimeout(400);
  }

  throw new Error(`Text did not stabilize. Last seen: "${last.slice(0, 120)}"`);
}

export async function getAgentResponseText(page: Page, userText: string): Promise<string> {
  await waitForStreamingComplete(page);

  return waitForStableText(page, async () => {
    const body = await page.locator('body').innerText();
    const idx = body.lastIndexOf(userText);
    if (idx === -1) return '';

    return body
      .slice(idx + userText.length)
      .split('Press Shift')[0]
      .replace(/Permission is typing\.\.\./g, '')
      .replace(/\d{1,2}:\d{2}\s*(am|pm)?/gi, '')
      .trim();
  });
}

export async function clickSuggestion(page: Page, name: string): Promise<void> {
  await page.getByRole('button', { name }).click();
}

export async function sendFreeText(page: Page, text: string): Promise<void> {
  const input = page.getByTestId('agent-chat-input');
  await input.fill(text);
  await page.getByTestId('agent-chat-input-send-button').click();
}

export function analyzeAgentResponseHealth(text: string): string | null {
  if (text.length <= 40) return `too short (${text.length} chars)`;
  if (ERROR_PHRASES.test(text.toLowerCase())) return 'contains error phrase';
  return null;
}

export function assertHealthyAgentResponse(text: string): void {
  const issue = analyzeAgentResponseHealth(text);
  expect(issue, issue ? `Unhealthy response (${issue}): "${text.slice(0, 120)}"` : '').toBeNull();
}
