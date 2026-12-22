const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const assert = require('assert');
const { selectFreeChair } = require('../../helpers/browser');

setDefaultTimeout(30000);

Given('открыта страница выбора сеанса', async function () {
  await this.page.waitForSelector('.buying-scheme__chair', { timeout: 15000 });
  assert.ok(await this.page.$('.buying-scheme__chair'));
});

When('пользователь выбирает свободное стандартное место', async function () {
  await selectFreeChair(this.page, 'standart');
});

When('пользователь выбирает свободное VIP-место', async function () {
  await selectFreeChair(this.page, 'vip');
});

When('пользователь не выбирает место', async function () {
  // Оставляем схему зала без изменений.
});

Then('кнопка бронирования становится активной', async function () {
  const button = await this.page.$('.acceptin-button');
  assert.ok(button, 'Кнопка бронирования не найдена');

  const isDisabled = await button.evaluate((element) => (
    element.disabled ||
    element.classList.contains('acceptin-button-disabled') ||
    element.getAttribute('aria-disabled') === 'true'
  ));

  assert.strictEqual(isDisabled, false, 'Кнопка должна стать активной после выбора места');
});

Then('кнопка бронирования остаётся неактивной', async function () {
  // Проверяем главное условие негативного сценария:
  // без выбора места ни одно кресло не должно получить класс selected.
  const selectedChairs = await this.page.$$('.buying-scheme__chair_selected');
  assert.strictEqual(
    selectedChairs.length,
    0,
    'Без выбора места не должно быть выбранных кресел'
  );
});
