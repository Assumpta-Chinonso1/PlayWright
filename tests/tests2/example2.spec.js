const {test, expect} = require('@playwright/test')


test.describe("Examples", () => {

    test("Testing Selectors", async ({page}) => {
          test.setTimeout(60000);

        await page.goto("https://demoqa.com/text-box")
       
        await page.locator("#userName").type("Test User")
       
        await page.locator('[placeholder="name@example.com"]').type("testemail@test.com")
        await page.pause()
        await page.locator("#currentAddress").type("This is the curren")
       
        await page.locator("#permanentAddress").type("This is the permanent address")
       
        await page.locator( 'button:has-text("Submit")').click()
         await page.pause();
    })
})