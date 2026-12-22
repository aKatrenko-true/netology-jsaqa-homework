const { openBrowser, openCinemaPage, selectFreeChair } = require('./helpers/browser');

// На сайте состояние кнопки определяется CSS-классом,
// а не только HTML-свойством disabled.
async function isBookingDisabled(button) {
  return button.evaluate((element) =>
    element.disabled || element.classList.contains('acceptin-button-disabled')
  );
}

describe('Бронирование билетов в кинотеатре', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await openBrowser();
  });

  beforeEach(async () => {
    page = await browser.newPage();
    await openCinemaPage(page);
    const seance = await page.$('.movie__title');
    const availableSeance = await page.$('.movie-seances__time:not(.acceptin-button-disabled)');
    if (!availableSeance) throw new Error('На странице нет доступного сеанса');
    await availableSeance.click();
    await page.waitForSelector('.buying-scheme__chair');
    // Дожидаемся исходного состояния кнопки, как в Cucumber Before hook.
    await page.waitForFunction(() => {
      const button = document.querySelector('.acceptin-button');
      return button && button.disabled === true;
    }, { timeout: 15000 });
  });

  afterEach(async () => {
    if (page) await page.close();
  });

  afterAll(async () => {
    if (browser) await browser.close();
  });

  test('Успешный сценарий: выбор стандартного места активирует бронирование', async () => {
    // Arrange
    const bookingButton = await page.$('.acceptin-button');
    expect(await isBookingDisabled(bookingButton)).toBe(true);

    // Act
    await selectFreeChair(page, 'standart');

    // Assert
    expect(await isBookingDisabled(bookingButton)).toBe(false);
    expect(await page.$('.buying-scheme__chair_selected')).not.toBeNull();
  });

  test('Успешный сценарий: выбор VIP-места активирует бронирование', async () => {
    // Arrange
    const bookingButton = await page.$('.acceptin-button');

    // Act
    await selectFreeChair(page, 'vip');

    // Assert
    expect(await isBookingDisabled(bookingButton)).toBe(false);
    const selectedVip = await page.$('.buying-scheme__chair_vip.buying-scheme__chair_selected');
    expect(selectedVip).not.toBeNull();
  });

  test('Негативный сценарий: нельзя забронировать билет без выбора места', async () => {
    // Arrange
    const bookingButton = await page.$('.acceptin-button');
    const disabledChair = await page.$('.buying-scheme__chair_disabled');

    // Act
    if (disabledChair) await disabledChair.click();

    // Assert
    expect(await isBookingDisabled(bookingButton)).toBe(true);
    expect(await page.$('.buying-scheme__chair_selected')).toBeNull();
  });
});
