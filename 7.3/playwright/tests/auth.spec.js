const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
let user = {};
try {
  user = require('../user');
} catch (error) {
  // user.js is intentionally local and ignored by Git.
}

const loginUrl = '/?modal=sign_in';
const emailInput = 'input[type="email"], input[type="text"], input:not([type]), input[autocomplete="email"]';
const passwordInput = 'input[type="password"]';

async function openLogin(page) {
  await page.goto(loginUrl, { waitUntil: 'commit', timeout: 15000 });

  // Netology first offers Sber ID. Open the alternative sign-in methods
  // and explicitly choose email/password authentication.
  const password = page.locator(passwordInput).first();
  if (!(await password.isVisible().catch(() => false))) {
    await page.getByText(/другие способы входа/i).click({ timeout: 10000 });
  }

  const email = page.locator(emailInput).first();
  if (!(await email.isVisible().catch(() => false))) {
    const emailMethod = page.getByText(/войти по почте|электронной почте|по e-mail|по email|почта/i).first();
    await emailMethod.click({ timeout: 10000 });
  }

  await email.waitFor({ state: 'visible', timeout: 10000 });
  await password.waitFor({ state: 'visible', timeout: 10000 });
}

async function saveScreenshot(page, fileName) {
  const directory = path.join(process.cwd(), 'test-results', 'screenshots');
  fs.mkdirSync(directory, { recursive: true });
  await page.screenshot({ path: path.join(directory, fileName), fullPage: true });
}

test('успешная авторизация', async ({ page }) => {
  test.skip(!user.email || !user.password, 'Создайте локальный user.js с email и password');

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
