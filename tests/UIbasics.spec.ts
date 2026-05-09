//File declaration with the below names under tests folder

//testcase.spec.ts
//testcase.test.ts


import{test,expect} from '@playwright/test'
test("Login into Application using valid credentials", async function ({page}) {

    //Launch the URL
    //Fill the UserName
    //validate if the username is entered successfully
    //Fill the Password
    //Click on login button
    //validate if the login is successful

    //goto("url") - It launches the URL on the given browser. URL should consists of http/https.

    await page.goto("https://practicetestautomation.com/practice-test-login/")

    //fill ("string") - Set the value inside the text box.
    //await page.locator("#username").fill("student")
    await page.getByLabel("Username").fill("student")
    //assertion method - toHaveValue("value") - Check if an INPUT filed is having the value as "value"
    await expect (page.getByLabel("Username")).toHaveValue("student")
    await page.getByLabel("Password").fill("Password123")
    // click()
    await page.getByRole("button",{name:"Submit"}).click()

    //Visibility of an element of page
    //toBeVisible() - Element is visible on the page
    await expect(page.locator(".wp-block-group a")).toBeVisible()

    //An Element on the page should have text value as "Logged In Successfully"
   //toHaveText("Text") - Validate if an element have the text as "Text"

   await expect(page.locator("h1.post-title")).toHaveText("Logged In Successfully",{timeout : 120000})

   // The page should have a "Specific" URL
   //url() to get the URL of the current page
   await expect (page.url()).toContain("logged-in-successfully")
})