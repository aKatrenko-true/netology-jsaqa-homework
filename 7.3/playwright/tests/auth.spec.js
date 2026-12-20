
const { test, expect } = require('@playwright/test');
const { email, password } = require('../user');

const loginUrl = 'https://netology.ru/?modal=sign_in';

// Открываем форму авторизации по электронной почте.
async function openEmailLogin(page) {
  await page.goto(loginUrl);

  const emailField = page.locator('input[name="email"]');
  const passwordField = page.locator('input[type="password"]').first();

  if (!(await emailField.isVisible().catch(() => false))) {
    await page.getByText('Другие способы входа').click();
  }

  if (!(await emailField.isVisible().catch(() => false))) {
    await page.getByText('Войти по почте', { exact: true }).click();
  }

  await expect(emailField).toBeVisible({ timeout: 20000 });
  await expect(passwordField).toBeVisible({ timeout: 20000 });

  return { emailField, passwordField };
}

// Тест 1. Успешная авторизация.
test('Успешная авторизация', async ({ page }) => {
  const { emailField, passwordField } = await openEmailLogin(page);

  await emailField.fill(email);
  await passwordField.fill(password);

  await page.getByRole('button', { name: 'Войти', exact: true }).click();

  // Проверяем переход в личный кабинет.
  await expect(page).toHaveURL(/netology\.ru\/profile\/\d+/);

  // Проверяем приветствие в личном кабинете.
  await expect(
    page.getByText('Здравствуйте, Анастасия', { exact: true })
  ).toBeVisible({ timeout: 20000 });
});

// Тест 2. Неуспешная авторизация.
test('Неуспешная авторизация', async ({ page }) => {
  const { emailField, passwordField } = await openEmailLogin(page);

  await emailField.fill('invalid-user@example.com');
  await passwordField.fill('InvalidPassword123!');

  await page.getByRole('button', { name: 'Войти', exact: true }).click();

  // Проверяем сообщение об ошибке авторизации.
  await expect(
    page.getByText(/вы ввели неправильно логин или пароль/i)
  ).toBeVisible({ timeout: 20000 });
});
