const { Before, After } = require('@cucumber/cucumber');
const { openBrowser, openCinemaPage, BASE_URL } = require('../../helpers/browser');

Before(async function () {
  this.browser = await openBrowser();
  this.page = await this.browser.newPage();

  await openCinemaPage(this.page);

  const sessionSelector = '.movie-seances__time:not(.acceptin-button-disabled)';
  const sessions = await this.page.$$(sessionSelector);

  if (sessions.length === 0) {
    throw new Error('На странице нет доступных сеансов');
  }

  let openedSession = false;

  // Для всех трёх сценариев выбираем сеанс, где есть и стандартные, и VIP-места.
  // Это исключает случайный провал VIP-теста из-за отсутствия свободных VIP-мест
  // на первом попавшемся сеансе.
  for (let index = 0; index < sessions.length; index += 1) {
    await this.page.goto(BASE_URL, { waitUntil: 'networkidle2' });
    await this.page.waitForSelector(sessionSelector);

    const availableSessions = await this.page.$$(sessionSelector);
    if (!availableSessions[index]) continue;

    await availableSessions[index].click();

    try {
      await this.page.waitForSelector('.buying-scheme__chair', { timeout: 10000 });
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
  }

  if (!openedSession) {
    throw new Error('Не найден сеанс со свободными стандартными и VIP-местами');
  }
});

After(async function () {
  if (this.page && !this.page.isClosed()) {
    await this.page.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});
