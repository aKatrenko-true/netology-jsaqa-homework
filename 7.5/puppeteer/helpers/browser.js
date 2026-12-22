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
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('.movie', { timeout: 30000 });
}

async function selectFreeChair(page, chairType = 'standart') {
  const selector = `.buying-scheme__chair_${chairType}:not(.buying-scheme__chair_disabled):not(.buying-scheme__chair_taken)`;
  await page.waitForSelector(selector, { timeout: 20000 });
  const chair = await page.$(selector);
  if (!chair) throw new Error(`Свободное место типа ${chairType} не найдено`);

  await chair.click();
  await page.waitForFunction(
    (element) => element.classList.contains('buying-scheme__chair_selected'),
    { timeout: 10000 },
    chair
  );
}

module.exports = { openBrowser, openCinemaPage, selectFreeChair, BASE_URL };
