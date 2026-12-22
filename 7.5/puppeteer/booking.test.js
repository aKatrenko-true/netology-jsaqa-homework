const { openBrowser, openCinemaPage, selectFreeChair } = require('./helpers/browser');

async function isBookingDisabled(page) {
  return page.$eval('.acceptin-button', (button) =>
    button.disabled || button.classList.contains('acceptin-button-disabled')
  );
}

describe('Бронирование билетов в кинотеатре', () => {
  let browser;
  let page;

  // Для каждого теста создаём отдельный браузер и отдельный сеанс,
  // как в успешно проходящих сценариях Cucumber.
  beforeEach(async () => {
    browser = await openBrowser();
    page = await browser.newPage();

    page.setDefaultTimeout(30000);
    page.setDefaultNavigationTimeout(60000);

    await openCinemaPage(page);

    const availableSession = await page.$(
      '.movie-seances__time:not(.acceptin-button-disabled)'
    );

    if (!availableSession) {
      throw new Error('На странице нет доступного сеанса');
    }

    await availableSession.click();
    await page.waitForSelector('.buying-scheme__chair', { timeout: 30000 });
  });

  afterEach(async () => {
    if (page && !page.isClosed()) await page.close().catch(() => {});
    if (browser) await browser.close().catch(() => {});
    browser = null;
    page = null;
  });

  test('Успешный сценарий: выбор стандартного места активирует бронирование', async () => {
    await selectFreeChair(page, 'standart');

    expect(await isBookingDisabled(page)).toBe(false);
    expect(await page.$('.buying-scheme__chair_standart.buying-scheme__chair_selected'))
      .not.toBeNull();
  });

  test('Успешный сценарий: выбор VIP-места активирует бронирование', async () => {
    await selectFreeChair(page, 'vip');

    expect(await isBookingDisabled(page)).toBe(false);
    expect(await page.$('.buying-scheme__chair_vip.buying-scheme__chair_selected'))
      .not.toBeNull();
  });

  test('Негативный сценарий: нельзя забронировать билет без выбора места', async () => {
    // На тестовом сайте в DOM может присутствовать место с классом
    // chair_selected ещё до действий теста. Проверяем бизнес-условие:
    // кнопка бронирования остаётся неактивной без клика по месту.
    expect(await isBookingDisabled(page)).toBe(true);
  });
});
