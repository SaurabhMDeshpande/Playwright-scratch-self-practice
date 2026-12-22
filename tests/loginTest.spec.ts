 import { test, expect, BrowserContext } from '@playwright/test';


  import { customTest } from '../utils/test-base';


 import  dataset from '../utils/login.json';
 

 let webContext: any;

 //test.describe.configure({ mode: 'serial' });

 for(const data of dataset)
{
 test(`@Web Login test - ${data.username}`, async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByRole('textbox', { name: 'Email' }).fill(data.username);
    await page.getByRole('textbox', { name: 'Password' }).fill(data.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForLoadState('networkidle');
    await context.storageState({ path: 'state.json' });
    // all data from application is stored here in state.json file and we can use this state.json file in API test cases to get the token and use that token in API test cases
    webContext = await browser.newContext({ storageState: 'state.json' });
    console.log(await page.title());
  
 })
}

 customTest('Homepage test', async ({testDataForOrder}) => {
    const page = await webContext.newPage();
    await page.goto('https://eventhub.rahulshettyacademy.com/');
    await page.getByRole('link', { name: 'Browse Events' }).first().click();
    const cards=await page.getByTestId('event-card');
    await cards.first().waitFor();

for (const card of await cards.all()) {
  const title = await card.locator('h3').textContent();
  if (title?.includes(testDataForOrder.productName)) {
    await card.getByTestId('book-now-btn').click();
    break;
  }
}
 
    
    await page.pause();

 })