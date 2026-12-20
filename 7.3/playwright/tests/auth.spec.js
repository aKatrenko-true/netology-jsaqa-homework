const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

let localUser = {};
try {
  localUser = require('../user');
} catch (error) {
  // user.js is local and intentionally ignored by Git.
}

const user = {
  email: localUser.email || process.env.NETOLOGY_EMAIL,
  password: localUser.password || process.env.NETOLOGY_PASSWORD
};

const loginUrl = '/?modal=sign_in';
const emailInput = 'input[type="email"], input[type="text"], input:not([type]), input[autocomplete="email"]';
const passwordInput = 'input[type="password"]';

async function openLogin(page) {
  await page.goto(loginUrl, { waitUntil: 'commit', timeout: 15000 });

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

async function captchaIsVisible(page) {
  const captchaSelectors = [
    'iframe[src*="captcha" i]',
    'iframe[title*="captcha" i]',
    '[id*="captcha" i]',
    '[class*="captcha" i]',
    '[data-testid*="captcha" i]'
  ];

  for (const selector of captchaSelectors) {
    const challenge = page.locator(selector).first();
    if (await challenge.isVisible().catch(() => false)) return true;
  }

  const bodyText = await page.locator('body').innerText().catch(() => '');
  return /SmartCaptcha|подтвердите, что вы не робот|проверка безопасности|выберите все изображения|нажмите на все изображения/i.test(bodyText);
}

test('успешная авторизация', async ({ page }) => {
  test.skip(!user.email || !user.password, 'Создайте локальный user.js или настройте NETOLOGY_EMAIL и NETOLOGY_PASSWORD');

  await openLogin(page);
  await page.locator(emailInput).first().fill(user.email);
  await page.locator(passwordInput).first().fill(user.password);
  await page.getByRole('button', { name: /^войти$/i }).click();

  if (await captchaIsVisible(page)) {
    await saveScreenshot(page, 'captcha-blocked-success-login.png');
    test.skip(true, 'SmartCaptcha блокирует автоматическую авторизацию; требуется ручная проверка');
  }

  await expect(page).toHaveURL(/\/profile/, { timeout: 15000 });
  await expect(page.locator('h2').first()).toBeVisible();
  await saveScreenshot(page, 'successful-login.png');
});

test('неуспешная авторизация с невалидными данными', async ({ page }) => {
  await openLogin(page);
  await page.locator(emailInput).first().fill('qa.automation.invalid@example.com');
  await page.locator(passwordInput).first().fill('DefinitelyWrongPassword_123!');
  await page.getByRole('button', { name: /^войти$/i }).click();

  if (await captchaIsVisible(page)) {
    await saveScreenshot(page, 'captcha-blocked-invalid-login.png');
    test.skip(true, 'SmartCaptcha появилась вместо результата проверки неверных данных');
  }

  await expect(
    page.getByText(/неверный пароль|неверная почта|не удалось войти|ошибка|проверьте|неверные данные/i).first()
  ).toBeVisible({ timeout: 10000 });

  await saveScreenshot(page, 'failed-login.png');
});
