const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { openBrowser, openCinemaPage } = require('../../helpers/browser');

// Даем браузеру достаточно времени на загрузку страницы и выполнение шагов.
setDefaultTimeout(120000);

Before(async function () {
  this.browser = await openBrowser();
  this.page = await this.browser.newPage();

  this.page.setDefaultTimeout(30000);
  this.page.setDefaultNavigationTimeout(60000);

  // Открываем главную страницу кинотеатра.
  await openCinemaPage(this.page);

  // Используем тот же подход, что и в успешно проходящих Jest-тестах:
  // выбираем первый доступный сеанс.
  const availableSession = await this.page.$(
    '.movie-seances__time:not(.acceptin-button-disabled)'
  );

  if (!availableSession) {
    throw new Error('На странице нет доступного сеанса');
  }

  await availableSession.click();

  // Ждем загрузки схемы зала.
  await this.page.waitForSelector('.buying-scheme__chair', {
    timeout: 30000,
  });

  // Проверяем, что кнопка бронирования изначально заблокирована.
  await this.page.waitForFunction(() => {
    const button = document.querySelector('.acceptin-button');
    return button && button.disabled === true;
  }, { timeout: 15000 });
});

After(async function () {
  if (this.page && !this.page.isClosed()) {
    await this.page.close().catch(() => {});
  }

  if (this.browser) {
    await this.browser.close().catch(() => {});
  }
});
