let page;
const {getText, clickElement, navNextDay, ferstSeance} = require("./lib/command");

jest.setTimeout(50000);

beforeEach(async () => {
  page = await browser.newPage();
  await page.goto("https://qamid.tmweb.ru/client/index.php");
});

afterEach(() => {
  page.close();
});

describe("Cinema booking tests", () => {
  test("Standard seat booking", async () => {
    const expected = "Вы выбрали билеты:";
    await navNextDay(page);
    await ferstSeance(page);
    await clickElement(page, ".buying-scheme__chair_standart:not(.buying-scheme__chair_taken)");
    await clickElement(page, ".acceptin-button");
    const actual = await getText(page, ".ticket__check-title");
    expect(actual).toContain(expected);
  });

  test("VIP seat booking", async () => {
    const expected = "Вы выбрали билеты:";
    await navNextDay(page);
    await clickElement(page, "[data-seance-id='225']");
    await clickElement(page, ".buying-scheme__chair_vip:not(.buying-scheme__chair_taken)");
    await clickElement(page, ".acceptin-button");
    const actual = await getText(page, ".ticket__check-title");
    expect(actual).toContain(expected);
  });

  test("Booking button is disabled", async () => {
    const expectedDisabled = true;
    await navNextDay(page);
    await ferstSeance(page);
    await page.waitForSelector(".buying-scheme__wrapper");
    await page.waitForSelector(".acceptin-button");
    const actualDisabled = await page.$eval(".acceptin-button", (el) =>
      el.hasAttribute("disabled"),
    );
    expect(actualDisabled).toBe(expectedDisabled);
  });
});
