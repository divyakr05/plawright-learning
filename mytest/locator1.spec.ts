import {test, expect, Browser, Page, Locator} from '@playwright/test'
import {chromium} from 'playwright'

test('locator test', async() => {
    const browser: Browser = await chromium.launch({headless: false});
    const page: Page =  await browser.newPage();
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

    //1. Id : unique
    const firstName: Locator = await page.locator('id = input-firstname');
    const lastName: Locator =  await page.locator('id = input-lastname');

    await firstName.fill('dkrtest@opencart.com');
    await lastName.fill('playwright@123');

    //2. className
    const logo: Locator = await page.locator('.img-responsive'); 
    const logoExist = await logo.isEnabled();
    console.log(logoExist);

    //3. text
    const header: Locator = await page.locator('text = Register Account');
    const headerExist = await header.isEnabled();
    console.log(headerExist);

    const continueBtn: Locator = await page.locator('text=Continue');
    const continueBtnExist = await continueBtn.isEnabled();
    console.log(continueBtnExist);

    const forgotBtn: Locator = await page.locator('text=Forgotten Password');
    const forgotBtnExist = await forgotBtn.isEnabled();
    console.log(forgotBtnExist);


})