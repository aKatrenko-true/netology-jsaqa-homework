const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const { selectFreeChair } = require('../../helpers/browser');

Given('открыта страница выбора сеанса', async function () {
  assert.ok(await this.page.$('.buying-scheme__chair'));
});

When('пользователь выбирает свободное стандартное место', async function () {
  await selectFreeChair(this.page, 'standart');
});

When('пользователь выбирает свободное VIP-место', async function () {
  await selectFreeChair(this.page, 'vip');
});

When('пользователь не выбирает место', async function () {
  // Намеренно оставляем схему зала без изменений.
});

Then('кнопка бронирования становится активной', async function () {
  const button = await this.page.$('.acceptin-button');
  assert.strictEqual(await button.evaluate((element) => element.disabled), false);
});

Then('кнопка бронирования остаётся неактивной', async function () {
  const button = await this.page.$('.acceptin-button');
  assert.strictEqual(await button.evaluate((element) => element.disabled), true);
});
