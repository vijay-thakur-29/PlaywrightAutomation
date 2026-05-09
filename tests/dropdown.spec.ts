// Drop Down

// 2 types of DD

//1. Static Drop Down - The value will never changes - Gender/Country
//a. Single select Drop Down
//b. Multi Select Drop Down

//Dynamic Drop Down - The value will keep on chages i,e. E commerce sites
//a. Single select Drop Down
//b. Multi Select Drop Down

//Development of the Drop Down

//1. <select> tag
//2. Non Select tag - div, span, li, ul

//Drop down developed using <select> tag
//step by step procedure to select the value from the drop down

//launch the URL
//Locate the drop down element by writing locator
//Get the value from the drop down using -selectoption("value" or {label or value or index})
//Example : page.locator('#dd').selectOption("saab", {idex: 2} or {label: "opel"} or {value: 'audi'})

// If the Drop down is multi Select - selectOption(["AS","BS","CS"] OR [{label: "India"}])

//========================================================================

//Drop down developed using non <select> tag
//step by step procedure to select the value from the drop down

//launch the URL
//Locate the drop down element by writing locator
//Click on the drop down element identified in step #2.
//Identify and click on the element that you want to select from the drop down.


import{test,expect} from '@playwright/test'
test("Drop Down developed using Select tag handling", async function ({page}) {
    await page.goto("https://practice.expandtesting.com/dropdown")
    const countrydd=await page.locator("#country")
    await countrydd.selectOption("BS")
    await page.waitForTimeout(2000)
    await countrydd.selectOption({value:'CN'})
    await page.waitForTimeout(2000)
    await countrydd.selectOption({label:'New Zealand'})
    await page.waitForTimeout(2000)
    await countrydd.selectOption({index:156})
    await page.waitForTimeout(2000)
})

test("Drop Down developed using multi Select tag handling", async function ({page}) {
    await page.goto("https://demoqa.com/select-menu")
    await page.locator("#cars").selectOption(["volvo","audi"])
    await page.waitForTimeout(2000)
   await page.locator("#cars").selectOption([{label:"Opel"},{index:1}])
   await page.waitForTimeout(2000)
})

test("Drop Down developed using non Select tag handling", async function ({page}) {
    await page.goto("https://demoqa.com/select-menu")
    await page.locator("#withOptGroup").click()
    await page.locator("#react-select-2-option-2").click()
   
})
