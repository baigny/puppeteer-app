import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: false }); // false so you can watch it
const page = await browser.newPage();

await page.goto('https://news.ycombinator.com');
await page.waitForSelector('.titleline');

const titles = await page.evaluate(() =>
  [...document.querySelectorAll('.titleline > a')].map(a => a.textContent)
);

console.log(titles);
await browser.close();