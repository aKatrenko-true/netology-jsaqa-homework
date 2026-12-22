const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { openBrowser, openCinemaPage, BASE_URL } = require('../../helpers/browser');

// Загрузка сайта и запуск браузера иногда занимают больше стандартных 5 секунд.
setDefaultTimeout(60000);

Before(async function () {
  this.browser = await openBrowser();
  this.page = await this.browser.newPage();
  this.page.setDefaultTimeout(20000);
  this.page.setDefaultNavigationTimeout(60000);

  await openCinemaPage(this.page);

  const sessionSelector = '.movie-seances__time:not(.acceptin-button-disabled)';
  const sessions = await this.page.$$(sessionSelector);

  if (sessions.length === 0) {
    throw new Error('На странице нет доступных сеансов');
  }

  let openedSession = false;

  // Ищем сеанс, в котором доступны оба типа мест.
  for (let index = 0; index < sessions.length; index += 1) {
    if (index > 0) {
      await this.page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await this.page.waitForSelector(sessionSelector, { timeout: 20000 });
    }

    const availableSessions = await this.page.$$(sessionSelector);
    const session = availableSessions[index];
    if (!session) continue;

    await session.click();

    try {
      await this.page.waitForSelector('.buying-scheme__chair', { timeout: 20000 });
    } catch (error) {
      continue;
    }

    const hasStandard = await this.page.$(
      '.buying-scheme__chair_standart:not(.buying-scheme__chair_disabled):not(.buying-scheme__chair_taken)'
    );
    const hasVip = await this.page.$(
      '.buying-scheme__chair_vip:not(.buying-scheme__chair_disabled):not(.buying-scheme__chair_taken)'
    );

    if (hasStandard && hasVip) {
      openedSession = true;
      break;
    }

    await this.page.goBack({ waitUntil: 'domcontentloaded' });
  }

  if (!openedSession) {
    throw new Error('Не найден сеанс со свободными стандартными и VIP-местами');
  }
});

After(async function () {
  if (this.page && !this.page.isClosed()) {
    await this.page.close().catch(() => {});
  }
  if (this.browser) {
    await this.browser.close().catch(() => {});
  }
});
