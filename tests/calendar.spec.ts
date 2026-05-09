
//https://www.linkedin.com/posts/shivam00777_playwright-automationtesting-qa-activity-7415460117925564416-RtLj/

import { test, expect } from '@playwright/test';

test('Flight search on Cleartrip', async ({ page }) => {
  // 1. Navigate to the site
  await page.goto('https://www.cleartrip.com');

  // 2. Click on Close button
  const closeButton = page.getByTestId("closeIcon")
  if(await closeButton.isVisible)
  {
    await closeButton.click();
  }
  
  // 3. Search for flights 
  await page.getByPlaceholder('Where from?').fill('Bangalore');
  await page.getByText('Bengaluru, IN - Kempegowda International Airport (BLR)').first().click();
 

  await page.getByPlaceholder('Where to?').fill('Del');
  await page.getByText('New Delhi, IN - Indira Gandhi Airport (DEL)').first().click();
})
  test('Flight search on Cleartrip1', async ({ page }) => {

await page.goto('https://www.cleartrip.com');
// 2. Click on Close button
  const closeButton = page.getByTestId("closeIcon")
  if(await closeButton.isVisible)
  {
    await closeButton.click();
  }
await page.getByTestId("dateSelectOnward").click()

const targetMonth = "August 2026"
const targetDay = "24"

// Loop until target month is visible
while (true) 
    {
    
    const currentMonthText = await page.locator('.DayPicker-Caption').first().textContent();
    if (currentMonthText===targetMonth)
    {break;}
      await page.getByTestId("rightArrow").click();
    }
   //await page.locator('.p-1 day-gridContent fs-14 fw-500 flex flex-middle flex-column flex-center flex-top"${targetDay}"]').first().click();
   await page.getByText(targetDay).first().click()
  }

)

