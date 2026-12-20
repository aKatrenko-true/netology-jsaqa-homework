const { test, expect } = require('@playwright/test');
const { email, password } = require('../user');

const loginUrl = 'https://netology.ru/?modal=sign_in';

// На странице Netology сначала выбираем другой способ входа,
// затем авторизацию по почте.
async function openEmailLogin(page) {
  await page.goto(loginUrl);

  await page.getByText(/другой метод входа|другими способами входа|другой способ входа/i).first().click();

  await page.getByText(/^почта$/i).first().click();

  const emailField = page.locator(
    'input[type="email"], input[autocomplete="email"], input[name*="email" i]'
  ).first();
  const passwordField = page.locator('input[type="password"]').first();

  await expect(emailField).toBeVisible({ timeout: 10000 });
  await expect(passwordField).toBeVisible({ timeout: 10000 });
}

test('Успешная авторизация', async ({ page }) => {
  await openEmailLogin(page);

  const emailField = page.locator(
    'input[type="email"], input[autocomplete="email"], input[name*="email" i]'
  ).first();

  await emailField.fill(email);
  await page.locator('input[type="password"]').first().fill(password);
  await page.getByRole('button', { name: /^войти$/i }).click();

  await expect(page).toHaveURL(/https:\/\/netology\.ru\/profile\/?$/, { timeout: 30000 });
  await expect(page.locator('h2').first()).toBeVisible();
  await expect(page.locator('h2').first()).not.toHaveText('');
});

test('Неуспешная авторизация', async ({ page }) => {
  await openEmailLogin(page);

  const emailField = page.locator(
    'input[type="email"], input[autocomplete="email"], input[name*="email" i]'
  ).first();

  await emailField.fill('invalid-user@example.com');
  await page.locator('input[type="password"]').first().fill('InvalidPassword123!');
  await page.getByRole('button', { name: /^войти$/i }).click();

  await expect(
    page.getByText(/неверн|ошиб|не удалось|проверьте|incorrect|invalid/i).first()
  ).toBeVisible({ timeout: 15000 });
});
