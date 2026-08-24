import { test, expect } from '@playwright/test';
import {
  openLanding,
  expectSuggestionPills,
  clickSuggestion,
  sendFreeText,
  getAgentResponseText,
  assertHealthyAgentResponse,
} from '../helpers/chat';
import { evaluateWhatIsPermission } from '../helpers/semantic-eval';

test.describe('Pre-login chat', () => {
  test.beforeEach(async ({ page }) => {
    await openLanding(page);
  });

  test('landing loads with suggested-topic pills visible', async ({ page }) => {
    await expect(page.getByTestId('agent-chat-input')).toBeVisible();
    await expect(page.getByTestId('ai-page-title')).toContainText('Permission Agent');
    await expectSuggestionPills(page);
  });

  test('clicking What is Permission produces an agent response', async ({ page }) => {
    await clickSuggestion(page, 'What is Permission');
    const response = await getAgentResponseText(page, 'What is Permission');
    assertHealthyAgentResponse(response);
    await evaluateWhatIsPermission(response);
  });

  test('free-text question via ASK input produces an agent response', async ({ page }) => {
    const question = 'How can I earn ASK tokens?';
    await sendFreeText(page, question);
    const response = await getAgentResponseText(page, question);
    assertHealthyAgentResponse(response);
    expect(response.toLowerCase()).toMatch(/ask|earn/);
  });

  test('Shift+Enter creates a new line instead of sending', async ({ page }) => {
    const input = page.getByTestId('agent-chat-input');
    await expect(input).toBeEnabled();
    await input.focus();
    await input.fill('first line');
    await page.keyboard.down('Shift');
    await page.keyboard.press('Enter');
    await page.keyboard.up('Shift');
    await page.keyboard.type('second line');

    const value = await input.inputValue();
    expect(value).toBe('first line\nsecond line');
    await expect(page.getByText('Permission is typing...')).toHaveCount(0);
    await expect(page.getByTestId('agent-chat-input-send-button')).toBeEnabled();
  });

  test('empty and whitespace input cannot submit', async ({ page }) => {
    const send = page.getByTestId('agent-chat-input-send-button');
    const input = page.getByTestId('agent-chat-input');

    await input.fill('');
    await expect(send).toBeDisabled();

    await input.fill('   ');
    await expect(send).toBeDisabled();
  });

  test('user can send a second question after the first response finishes', async ({ page }) => {
    await clickSuggestion(page, 'What is Permission');
    await getAgentResponseText(page, 'What is Permission');

    const followUp = 'How can I earn ASK tokens?';
    await sendFreeText(page, followUp);
    const second = await getAgentResponseText(page, followUp);
    assertHealthyAgentResponse(second);
    expect(second.toLowerCase()).toMatch(/ask|earn/);
  });

  test('pre-login chat works at mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openLanding(page);
    await expectSuggestionPills(page);

    await clickSuggestion(page, 'Permission Wallet');
    const response = await getAgentResponseText(page, 'Permission Wallet');
    assertHealthyAgentResponse(response);
    expect(response.toLowerCase()).toMatch(/wallet/);
  });
});
