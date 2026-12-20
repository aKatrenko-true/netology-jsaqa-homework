const { test, expect } = require('@playwright/test');
const { email, password } = require('../user');

const loginUrl = 'https://netology.ru/?modal=sign_in';

async function openEmailLogin(page) {
  await page.goto(loginUrl);

  const passwordField = page.locator('input[type="password"]').first();

  if (!(await passwordField.isVisible().catch(() => false))) {
    await page.getByText(/другие способы входа/i).click();
  }

  const emailField = page.locator('input[type="email"], input[autocomplete="email"], input[type="text"]').first();

  if (!(await emailField.isVisible().catch(() => false))) {
    await page.getByText(/войти по почте|электронной почте|по e-mail|по email|почта/i).first().click();
  }

  await expect(emailField).toBeVisible();
  await expect(passwordField).toBeVisible();
}

test('Успешная авторизация', async ({ page }) => {
  await openEmailLogin(page);

  await page.locator('input[type="email"], input[autocomplete="email"], input[type="text"]').first().fill(email);
  await page.locator('input[type="password"]').first().fill(password);
  await page.getByRole('button', { name: /^войти$/i }).click();

  await expect(page).toHaveURL('https://netology.ru/profile', { timeout: 30000 });
  await expect(page.locator('h2').first()).toBeVisible();
  await expect(page.locator('h2').first()).not.toHaveText('');
});

test('Неуспешная авторизация', async ({ page }) => {
  await openEmailLogin(page);

  await page.locator('input[type="email"], input[autocomplete="email"], input[type="text"]').first().fill('invalid-user@example.com');
  await page.locator('input[type="password"]').first().fill('InvalidPassword123!');
  await page.getByRole('button', { name: /^войти$/i }).click();

  await expect(
    page.getByText(/неверн|ошиб|не удалось|проверьте|incorrect|invalid/i).first()
  ).toBeVisible({ timeout: 15000 });
});
