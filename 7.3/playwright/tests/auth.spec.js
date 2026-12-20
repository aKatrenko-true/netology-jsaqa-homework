const { test, expect } = require('@playwright/test');
const { email, password } = require('../user');

const loginUrl = 'https://netology.ru/?modal=sign_in';

// Открываем форму входа по электронной почте.
async function openEmailLogin(page) {
  await page.goto(loginUrl);

  const emailField = page.locator(
    'input[type="email"], input[type="text"], input[name*="email" i], input[autocomplete="email"]'
  ).first();

  // Сначала проверяем, не открыта ли форма по почте сразу.
  if (!(await emailField.isVisible().catch(() => false))) {
    const otherMethods = page.getByText(/другие способы входа/i).first();

    if (await otherMethods.isVisible().catch(() => false)) {
      await otherMethods.click();
    }
  }

  // На некоторых вариантах окна после раскрытия способов нужно отдельно
  // выбрать вход по почте.
  if (!(await emailField.isVisible().catch(() => false))) {
    const emailLogin = page.getByText(/войти по почте/i).first();

    if (await emailLogin.isVisible().catch(() => false)) {
      await emailLogin.click();
    }
  }

  await expect(emailField).toBeVisible({ timeout: 20000 });

  const passwordField = page.locator('input[type="password"]').first();
  await expect(passwordField).toBeVisible({ timeout: 20000 });

  return { emailField, passwordField };
}

test('Успешная авторизация', async ({ page }) => {
  const { emailField, passwordField } = await openEmailLogin(page);

  await emailField.fill(email);
  await passwordField.fill(password);

  // На странице могут быть ссылки и кнопки с одинаковым текстом.
  await page.locator('button[type="submit"], button').filter({
    hasText: /^Войти$/i
  }).last().click();

  // Проверяем переход в личный кабинет.
  await expect(page).toHaveURL(/https:\/\/netology\.ru\/profile\/?(?:\?.*)?$/, {
    timeout: 30000
  });

  // Проверяем, что профиль действительно загрузился.
  await expect(page.locator('h2').first()).toBeVisible({ timeout: 20000 });
  await expect(page.locator('h2').first()).not.toHaveText('');
});

test('Неуспешная авторизация', async ({ page }) => {
  const { emailField, passwordField } = await openEmailLogin(page);

  await emailField.fill('invalid-user@example.com');
  await passwordField.fill('InvalidPassword123!');

  await page.locator('button[type="submit"], button').filter({
    hasText: /^Войти$/i
  }).last().click();

  // Проверяем сообщение об ошибке авторизации.
  await expect(
    page.getByText(/неверно|неправильно|ошиб|не удалось|проверьте|incorrect|invalid/i).first()
  ).toBeVisible({ timeout: 20000 });
});
