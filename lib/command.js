module.exports = {
    clickElement: async function (page, selector) {
        try {
            await page.waitForSelector(selector);
            await page.click(selector);
        }catch (error) {
            throw new Error(`Not possible to click on selector: ${selector}`);
        }
        
    }, 
    getText: async function (page, selector) {
        try {
            await page.waitForSelector(selector);
            return await page.$eval(selector, (el) => el.textContent);
        }catch (error) {
            throw new Error(`Not possible to get text from selector: ${selector}`);
        }
    },
    navNextDay: async function (page) {
        try {
            await page.waitForSelector(".page-nav");
            await page.click(".page-nav__day:nth-child(2)");
        }catch (error) {
            throw new Error(`Not possible to click next day calendar: ${selector}`);
        }
    },
    ferstSeance: async function (page) {
        try {
            await page.waitForSelector(".movie-seances__time");
            await page.click(".movie-seances__time");
        }catch (error) {
            throw new Error(`Not possible to click first seance: ${selector}`);
        }
    }
}