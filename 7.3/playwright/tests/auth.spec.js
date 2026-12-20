const { test, expect } = require('@playwright/test');
const user = require('../user');

const loginPath = /\/profile|\/users\/sign_in|\/login/;

test('успешная авторизация', async ({ page }) => {
  test.skip(
    !user.email || !user.password,
    'Для успешной авторизации задайте NETOLOGY_EMAIL и NETOLOGY_PASSWORD в локальном .env'
  );

  await page.goto('/');

  // Селекторы могут потребовать обновления при изменении интерфейса Netology.
  await page.getByRole('link', { name: /войти|личный кабинет/i }).first().click();
  await page.locator('input[type="email"]').fill(user.email);
  await page.locator('input[type="password"]').fill(user.password);
  await page.getByRole('button', { name: /войти/i }).click();

  await expect(page).toHaveURL(loginPath);
  await expect(page.locator('body')).not.toContainText(/неверный пароль|ошибка авторизации/i);

  await page.screenshot({
    path: 'test-results/screenshots/successful-login.png',
    fullPage: true
  });
});

test('неуспешная авторизация с неверным паролем', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: /войти|личный кабинет/i }).first().click();
  await page.locator('input[type="email"]').fill('qa.automation.invalid@example.com');
  await page.locator('input[type="password"]').fill('DefinitelyWrongPassword_123!');
  await page.getByRole('button', { name: /войти/i }).click();

  await expect(
    page.getByText(/неверный пароль|неверная почта|не удалось войти|ошибка|проверьте/i).first()
  ).toBeVisible();

  await page.screenshot({
    path: 'test-results/screenshots/failed-login.png',
    fullPage: true
  });
});
