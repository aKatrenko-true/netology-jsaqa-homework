const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const user = require('../user');

const loginUrl = '/?modal=sign_in';
const emailInput = 'input[type="email"], input[type="text"], input:not([type]), input[autocomplete="email"]';
const passwordInput = 'input[type="password"]';

async function openLogin(page) {
  // "commit" does not wait for third-party resources that may keep navigation pending.
  await page.goto(loginUrl, { waitUntil: 'commit', timeout: 15000 });
  await page.locator(passwordInput).first().waitFor({ state: 'visible', timeout: 15000 });
  await page.locator(emailInput).first().waitFor({ state: 'visible', timeout: 5000 });
}

async function saveScreenshot(page, fileName) {
  const directory = path.join(process.cwd(), 'test-results', 'screenshots');
  fs.mkdirSync(directory, { recursive: true });
  await page.screenshot({ path: path.join(directory, fileName), fullPage: true });
}

test('успешная авторизация', async ({ page }) => {
  test.skip(!user.email || !user.password, 'Задайте NETOLOGY_EMAIL и NETOLOGY_PASSWORD в локальном .env');

  await openLogin(page);
  await page.locator(emailInput).first().fill(user.email);
  await page.locator(passwordInput).first().fill(user.password);
  await page.getByRole('button', { name: /^войти$/i }).click();

  await expect(page).toHaveURL(/\/profile/, { timeout: 15000 });
  await saveScreenshot(page, 'successful-login.png');
});

test('неуспешная авторизация с неверным паролем', async ({ page }) => {
  await openLogin(page);
  await page.locator(emailInput).first().fill('qa.automation.invalid@example.com');
  await page.locator(passwordInput).first().fill('DefinitelyWrongPassword_123!');
  await page.getByRole('button', { name: /^войти$/i }).click();

  await expect(
    page.getByText(/неверный пароль|неверная почта|не удалось войти|ошибка|проверьте|неверные данные/i).first()
  ).toBeVisible({ timeout: 10000 });

  await saveScreenshot(page, 'failed-login.png');
});
