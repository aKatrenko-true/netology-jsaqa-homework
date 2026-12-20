const { test, expect } = require('@playwright/test');
const { email, password } = require('../user');

const loginUrl = 'https://netology.ru/?modal=sign_in';

async function openEmailLogin(page) {
  await page.goto(loginUrl);

  const emailField = page.locator('input[name="email"]');
  const passwordField = page.locator('input[name="password"], input[type="password"]').first();

  // Если форма входа по почте ещё не открыта, раскрываем дополнительные способы.
  if (!(await emailField.isVisible().catch(() => false))) {
    const otherMethods = page.getByText('Другие способы входа', { exact: false }).first();
    await otherMethods.waitFor({ state: 'visible', timeout: 15000 });
    await otherMethods.click();
  }

  // На странице может потребоваться выбрать вход по почте.
  if (!(await emailField.isVisible().catch(() => false))) {
    await page.getByText('Войти по почте', { exact: true }).click();
  }

  await expect(emailField).toBeVisible({ timeout: 20000 });
  await expect(passwordField).toBeVisible({ timeout: 20000 });

  return { emailField, passwordField };
}

test('Успешная авторизация', async ({ page }) => {
  const { emailField, passwordField } = await openEmailLogin(page);

  await emailField.fill(email);
  await passwordField.fill(password);

  await page.getByRole('button', { name: 'Войти', exact: true }).click();

  // Netology открывает персональный профиль с ID в URL.
  await expect(page).toHaveURL(/https:\/\/netology\.ru\/profile\//, {
    timeout: 30000
  });

  // Проверяем, что страница профиля загрузилась.
  await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 20000 });
});

test('Неуспешная авторизация', async ({ page }) => {
  const { emailField, passwordField } = await openEmailLogin(page);

  await emailField.fill('invalid-user@example.com');
  await passwordField.fill('InvalidPassword123!');

  await page.getByRole('button', { name: 'Войти', exact: true }).click();

  await expect(
    page.getByText(/вы ввели неправильно логин или пароль/i)
  ).toBeVisible({ timeout: 20000 });
});
