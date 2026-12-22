const puppeteer = require('puppeteer');

const BASE_URL = 'http://qamid.tmweb.ru/client/index.php';

async function openBrowser() {
  const options = {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  };

  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    options.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
  }

  return puppeteer.launch(options);
}

async function openCinemaPage(page) {
  await page.goto(BASE_URL, {
    waitUntil: 'domcontentloaded',
    timeout: 30000,
  });

  await page.waitForSelector('.movie-seances__time', {
    timeout: 20000,
  });
}

async function openFirstAvailableSeance(page) {
  await page.waitForSelector('.movie-seances__time');

  const seances = await page.$$('.movie-seances__time');
  let availableSeance = null;

  for (const seance of seances) {
    const disabled = await seance.evaluate(element =>
      element.classList.contains('acceptin-button-disabled') ||
      element.closest('.acceptin-button-disabled') !== null
    );

    if (!disabled) {
      availableSeance = seance;
      break;
    }
  }

  if (!availableSeance) {
    throw new Error('Не найден доступный сеанс');
  }

  await availableSeance.evaluate(element => {
    element.scrollIntoView({ block: 'center' });
  });

  await availableSeance.click();

  await page.waitForSelector(
    '.buying-scheme__row, .buying-scheme__wrapper',
    { timeout: 20000 }
  );

  await page.waitForSelector('.acceptin-button');
}

async function selectFreeChair(page, chairType = 'standart') {
  const selector = chairType === 'vip'
    ? '.buying-scheme__chair_vip:not(.buying-scheme__chair_disabled)'
    : '.buying-scheme__chair_standart:not(.buying-scheme__chair_disabled)';

  await page.waitForSelector(selector, { timeout: 20000 });

  const chairs = await page.$$(selector);

  if (chairs.length === 0) {
    throw new Error(`Свободное место типа ${chairType} не найдено`);
  }

  // Первое свободное место может не реагировать на клик.
  // Поэтому перебираем места, пока одно из них не станет выбранным.
  for (const chair of chairs) {
    await chair.evaluate(element => {
      element.scrollIntoView({ block: 'center' });
    });

    await chair.click();
    await page.waitForTimeout(300);

    const isSelected = await chair.evaluate(element =>
      element.classList.contains('buying-scheme__chair_selected')
    );

    if (isSelected) {
      return;
    }
  }

  throw new Error(`Не удалось выбрать свободное место типа ${chairType}`);
}

module.exports = {
  openBrowser,
  openCinemaPage,
  openFirstAvailableSeance,
  selectFreeChair,
  BASE_URL,
};
