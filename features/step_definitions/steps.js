const puppeteer = require("puppeteer");
const { expect } = require("chai");
const { Given, When, Then, Before, After, setDefaultTimeout } = require("@cucumber/cucumber");

const { getText, clickElement, ferstSeance, navNextDay } = require("../../lib/command.js"); 

setDefaultTimeout(50000);

Before(async function () {
  this.browser = await puppeteer.launch({ 
    headless: false, 
    slowMo: 200,
    defaultViewport: null,
    args: ["--start-maximized"]
  });
  this.page = await this.browser.newPage();
});

After(async function () {
  if (this.page) {
    await this.page.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});


Given("пользователь находится на главной странице кинотеатра", async function () {
  await this.page.goto("https://qamid.tmweb.ru/client/index.php");
});

When("пользователь выбирает завтрашний день в календаре", async function () {
  await navNextDay (this.page);
});

When("выбирает первый доступный сеанс", async function () {
  await ferstSeance(this.page);
});

When("выбирает свободное стандартное место", async function () {
  await clickElement(this.page, ".buying-scheme__chair_standart:not(.buying-scheme__chair_taken)");
});

When("нажимает кнопку забронировать", async function () {
  await clickElement(this.page, ".acceptin-button");
});

Then("он видит страницу подтверждения с текстом {string}", async function (expectedText) {
  const actualText = await getText(this.page, ".ticket__check-title");
  expect(actualText).to.include(expectedText);
});

When("выбирает VIP сеанс с ID 225", async function () {
  await clickElement(this.page, "[data-seance-id='225']");
});

When("выбирает свободное VIP место", async function () {
  await clickElement(this.page, ".buying-scheme__chair_vip:not(.buying-scheme__chair_taken)");
});

Then("кнопка бронирования должна быть заблокирована", async function () {
  await this.page.waitForSelector(".buying-scheme__wrapper");
  await this.page.waitForSelector(".acceptin-button");
  const isButtonDisabled = await this.page.$eval(".acceptin-button", (el) => el.hasAttribute("disabled"));
  expect(isButtonDisabled).to.be.true;
});
