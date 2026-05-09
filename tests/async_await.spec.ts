import { test, expect } from '@playwright/test';

test('Login', async function ({ page })
{
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

//async ------ Function level
 //await ------step level
 
 //page -------browser fixture

 //Asynchronous ------- To run the code not in sequential order.
 //Synchronous -------- To run the code in Sequential order.  
