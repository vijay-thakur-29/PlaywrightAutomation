import{test,expect} from '@playwright/test'
test("Radio button and check box", async function ({page}) {

    await page.goto("https://demoqa.com/automation-practice-form")
    //click() - click on an element
    //check() - It validates if the element is already checked/selected, if it is not selected
    //then it click on the element

    await page.locator("#gender-radio-1").click();
    //tobeChecked() - Which indicates whether the element is checked or not
    await expect (page.locator('#gender-radio-1')).toBeChecked()

    await page.locator("#hobbies-checkbox-3").click();
    await expect (page.locator('#hobbies-checkbox-3')).toBeChecked()
    await page.locator("#hobbies-checkbox-3").click()

    await page.waitForTimeout(2000)

    //count() - Return the total number of matching element with the locator

    let checkbox=page.locator("div.form-check input[type='checkbox']")
    let countofcheckbox=await checkbox.count()
    for(let i=0;i<countofcheckbox;i++)
    {
        await checkbox.nth(i).check()
        await page.waitForTimeout(1000)
    }
})

//======================================================================================

    test("Get the text from an element", async function ({page}) {
    await page.goto("https://testautomationpractice.blogspot.com")

    //alltextContexts() - return the multiple text value from the matching element even if the 
    // element is not visible on page
    //innerText() - return the single text value of an element
    const text=await page.locator("h1.title").innerText()
    console.log(text)

    //Get the text value for multiple element
    const allTexts=await page.locator("h2.title").allTextContents()
    console.log(allTexts)
})