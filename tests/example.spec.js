const {test, expect} = require('@playwright/test');

   //test ("First Test", async ({page}) => {
    // test.setTimeout(60000);
    //Writing the test code here
  // await page.goto("https://playwright.dev/");
   // const title  = page.locator('.navbar_inner .navbar_title');
   // await expect(title).toHaveText('Playwright');
  //})

//
 test ("Simple Test Click", async({page}) => {
     test.setTimeout(60000);
    await page.goto("https://the-internet.herokuapp.com/");
   
    await page.locator("text=Add/Remove Elements").click();
    await page.locator("text=Add Element").click()
})

