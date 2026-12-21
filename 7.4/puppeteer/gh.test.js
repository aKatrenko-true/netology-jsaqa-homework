
let page;

const createPage = async () => browser.newPage();

const closePage = async () => {
  if (page && !page.isClosed()) {
    await page.close();
    page = null;
  }
};

describe('Github page tests', () => {
  beforeEach(async () => {
    page = await createPage();
    await page.goto('https://github.com/team');
  });

  afterEach(async () => {
    await closePage();
  });

  test('The h1 header content', async () => {
    const title = await page.title();

    expect(title).toEqual(
      'GitHub for teams · Build like the best teams on the planet · GitHub'
    );
  }, 60000);

  test('The first link attribute', async () => {
    const actual = await page.$eval(
      'header div div a',
      link => link.getAttribute('href')
    );

    expect(actual).toEqual('/');
  }, 60000);

  test('The page contains Sign up button', async () => {
    const buttonSelector = 'a[href*="/signup"]';

    await page.waitForSelector(buttonSelector, {
      visible: true,
    });

    const actual = await page.$eval(
      buttonSelector,
      link => link.textContent.trim()
    );

    expect(actual).toContain('Sign up');
  }, 60000);
});

describe('GitHub pages headings', () => {
  beforeEach(async () => {
    page = await createPage();
  });

  afterEach(async () => {
    await closePage();
  });

  test('About page has a heading', async () => {
    await page.goto('https://github.com/about');
    await page.waitForSelector('h1', { visible: true });

    const heading = await page.$eval(
      'h1',
      element => element.textContent.trim()
    );

    expect(heading.length).toBeGreaterThan(0);
  }, 60000);

  test('Pricing page has a heading', async () => {
    await page.goto('https://github.com/pricing');
    await page.waitForSelector('h1', { visible: true });

    const heading = await page.$eval(
      'h1',
      element => element.textContent.trim()
    );

    expect(heading.length).toBeGreaterThan(0);
  }, 60000);

  test('Features page has a heading', async () => {
    await page.goto('https://github.com/features');
    await page.waitForSelector('h1', { visible: true });

    const heading = await page.$eval(
      'h1',
      element => element.textContent.trim()
    );

    expect(heading.length).toBeGreaterThan(0);
  }, 60000);
});
