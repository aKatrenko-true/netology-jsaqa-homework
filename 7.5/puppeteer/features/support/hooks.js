const { Before, After } = require('@cucumber/cucumber');
const { openBrowser, openCinemaPage } = require('../../helpers/browser');

Before(async function () {
  this.browser = await openBrowser();
  this.page = await this.browser.newPage();
  await openCinemaPage(this.page);
  const availableSeance = await this.page.$('.movie-seances__time:not(.acceptin-button-disabled)');
  if (!availableSeance) throw new Error('На странице нет доступного сеанса');
  await availableSeance.click();
  await this.page.waitForSelector('.buying-scheme__chair');
});

After(async function () {
  if (this.page) await this.page.close();
  if (this.browser) await this.browser.close();
});
