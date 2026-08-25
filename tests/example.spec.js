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

    const element = page.locator("text=Add/Remove Elements");
    const addElement = page.locator("text=Add Element");
    await element.click();
    await addElement.click()
   
   // await page.click("text=Add/Remove Elements")
   
    //await page.click("text=Add Element")
})

