
//page -Browser (It will automatically open the browser)
//Fixture - Special type of object which helps in terms of auto setup (Launch the browser) 
// and teardown (Close the Browser). i.e., For open the browser we need to write single line of code


import { test, expect } from '@playwright/test';

test('Page Fixture', async function ({ page })
{
  
})

test('Browser Fixture', async function ({ browser })
{
const context= await browser.newContext() //Created an instance of a browser - context browser
const page=context.newPage() //creates a new page on the browser
})


//Command to run the specific test case
//Command : npx playwright test -g "Browser Fixture"
//-g stand for grep. In Playwright, grep is a filtering mechanism used to run or 
//exclude specific tests by matching their titles against a regular expression