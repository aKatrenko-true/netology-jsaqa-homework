const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const { selectFreeChair } = require('../../helpers/browser');

const STEP_TIMEOUT = 120000;

Given('открыта страница выбора сеанса', async function () {
  const chair = await this.page.waitForSelector('.buying-scheme__chair', {
    timeout: 30000,
  });
  assert.ok(chair, 'Схема зала не загрузилась');
}, { timeout: STEP_TIMEOUT });

When('пользователь выбирает свободное стандартное место', async function () {
  await selectFreeChair(this.page, 'standart');
}, { timeout: STEP_TIMEOUT });

When('пользователь выбирает свободное VIP-место', async function () {
  await selectFreeChair(this.page, 'vip');
}, { timeout: STEP_TIMEOUT });

When('пользователь не выбирает место', async function () {
  // Ничего не нажимаем: место остается невыбранным.
}, { timeout: STEP_TIMEOUT });

Then('кнопка бронирования становится активной', async function () {
  await this.page.waitForFunction(() => {
    const button = document.querySelector('.acceptin-button');
    return button &&
      !button.disabled &&
      !button.classList.contains('acceptin-button-disabled');
  }, { timeout: 20000 });

  const isDisabled = await this.page.$eval('.acceptin-button', (button) =>
    button.disabled || button.classList.contains('acceptin-button-disabled')
  );
  assert.strictEqual(isDisabled, false,
    'После выбора места кнопка бронирования должна быть активной');
}, { timeout: STEP_TIMEOUT });

Then('кнопка бронирования остаётся неактивной', async function () {
  const selectedChairs = await this.page.$$('.buying-scheme__chair_selected');
  assert.strictEqual(selectedChairs.length, 0,
    'Без выбора места не должно быть выбранных кресел');

  const isDisabled = await this.page.$eval('.acceptin-button', (button) =>
    button.disabled || button.classList.contains('acceptin-button-disabled')
  );
  assert.strictEqual(isDisabled, true,
    'Без выбора места кнопка бронирования должна оставаться неактивной');
}, { timeout: STEP_TIMEOUT });
