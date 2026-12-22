const { openBrowser, openCinemaPage, selectFreeChair } = require('./helpers/browser');

async function isBookingDisabled(page) {
  return page.$eval('.acceptin-button', (button) =>
    button.disabled || button.classList.contains('acceptin-button-disabled')
  );
}

describe('Бронирование билетов в кинотеатре', () => {
  let browser;
  let page;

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

    // Важно: дождаться исходного состояния зала, как в Cucumber Before hook.
    // Проверяем именно HTML disabled, который использует приложение при загрузке.
    await page.waitForFunction(() => {
      const button = document.querySelector('.acceptin-button');
      return button && button.disabled === true;
    }, { timeout: 15000 });
  });

  afterEach(async () => {
    if (page && !page.isClosed()) await page.close().catch(() => {});
    if (browser) await browser.close().catch(() => {});
    browser = null;
    page = null;
  });

  test('Негативный сценарий: нельзя забронировать билет без выбора места', async () => {
    // Arrange: beforeEach уже открыл зал и дождался исходного состояния.
    // Act: намеренно не нажимаем ни на одно свободное место.
    // Assert
    // Проверяем главное бизнес-условие: без действий пользователя
    // кнопка бронирования должна оставаться заблокированной.
    expect(await isBookingDisabled(page)).toBe(true);
  });
  test('Успешный сценарий: выбор стандартного места активирует бронирование', async () => {
    // Arrange
    expect(await isBookingDisabled(page)).toBe(true);

    // Act
    await selectFreeChair(page, 'standart');

    // Assert
    expect(await isBookingDisabled(page)).toBe(false);
    expect(await page.$('.buying-scheme__chair_standart.buying-scheme__chair_selected'))
      .not.toBeNull();
  });

  test('Успешный сценарий: выбор VIP-места активирует бронирование', async () => {
    // Arrange
    expect(await isBookingDisabled(page)).toBe(true);

    // Act
    await selectFreeChair(page, 'vip');

    // Assert
    expect(await isBookingDisabled(page)).toBe(false);
    expect(await page.$('.buying-scheme__chair_vip.buying-scheme__chair_selected'))
      .not.toBeNull();
  });


});
