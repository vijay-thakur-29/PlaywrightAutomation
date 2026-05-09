//Alerts : "dialog" events appear on the webpage

//Simple alert : Only one button
//Confirm Alert : Yes/No, Submit/Cancel
//Prompt Alert : Along with yes/No - Input box as well

//dialog - alerts
//popup - child windows
//download - file doanload

import{test,expect} from '@playwright/test'
test("Handling alerts", async function ({page}) {

    await page.goto("https://demoqa.com/alerts")

    //Before you click on an element which is responsible for generation of an alert, we need to
    //wait for dialog event to appear on the page. Because playwright handles the dialog event byself
    //or there might be chances of missing the event as well

    //page.on("dialog", function(dialog){....})
    //"dialog" refers an object of "dialog" class

    //dialog.accept(argument) - To click on submit/ok/yes
    //dialog.dismiss() - To click on Cancel/No
    //dialog.message() - To get the text displayed on the alert

    //waitForEvent()

   /* await page.on("dialog",async (dialog)=>
    {
      // Simple alert
      await console.log(dialog.message())
      await dialog.accept("Testing")
    })
    await page.locator("#alertButton").click()
    
})*/

await page.on("dialog",async (dialog)=>
    {
      // Simple alert
      await console.log(dialog.message())
      await dialog.dismiss()
    })
    await page.locator("#alertButton").click()
    await page.locator("#confirmButton").click()
    await expect(page.locator("#confirmResult")).toHaveText("You selected Cancel")
})