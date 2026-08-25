const {test, expect} = require('@playwright/test');

test ("First Test", async ({page}) => {
     test.setTimeout(60000);
    //Writing the test code here
    await page.goto("https://playwright.dev/");
    
})

//