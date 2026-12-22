const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const assert = require('assert');
const { selectFreeChair } = require('../../helpers/browser');

setDefaultTimeout(120000);

Given('открыта страница выбора сеанса', async function () {
  const chair = await this.page.$('.buying-scheme__chair');
  assert.ok(chair, 'Схема зала не загрузилась');
});

When('пользователь выбирает свободное стандартное место', async function () {
  await selectFreeChair(this.page, 'standart');
});

When('пользователь выбирает свободное VIP-место', async function () {
  await selectFreeChair(this.page, 'vip');
});

When('пользователь не выбирает место', async function () {
  // Ничего не нажимаем: место остается невыбранным.
});

Then('кнопка бронирования становится активной', async function () {
  const button = await this.page.$('.acceptin-button');
  assert.ok(button, 'Кнопка бронирования не найдена');

  await this.page.waitForFunction(() => {
    const bookingButton = document.querySelector('.acceptin-button');
    return bookingButton && bookingButton.disabled === false;
  }, { timeout: 15000 });

  assert.strictEqual(
    await button.evaluate((element) => element.disabled),
    false,
    'После выбора места кнопка бронирования должна быть активной'
  );
});

Then('кнопка бронирования остаётся неактивной', async function () {
  const selectedChairs = await this.page.$$('.buying-scheme__chair_selected');
  assert.strictEqual(
    selectedChairs.length,
    0,
    'Без выбора места не должно быть выбранных кресел'
  );

  const button = await this.page.$('.acceptin-button');
  assert.ok(button, 'Кнопка бронирования не найдена');

  assert.strictEqual(
    await button.evaluate((element) => element.disabled),
    true,
    'Без выбора места кнопка бронирования должна оставаться неактивной'
  );
});
