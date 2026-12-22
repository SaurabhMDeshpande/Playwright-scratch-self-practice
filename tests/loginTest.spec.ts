 import {test, expect} from '@playwright/test';


 test.beforeAll('@Web Login test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByRole('textbox', { name: 'Email' }).fill("saurPractice@gmail.com");
    await page.getByRole('textbox', { name: 'Password' }).fill("Mouse1998@");
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForLoadState('networkidle');
    await context.storageState({ path: 'state.json' });
    console.log(await page.title());
    //await page.pause();
 })

 test('Homepage test', async ({ page }) => {

 })