import {test,expect}from '@playwright/test';

test('My Test',async({page})=>{
await page.goto('https://google.com');
await page.locator('input[name="q"]').fill('playwright');
await page.keyboard.press('Enter');
await page.waitForTimeout(2000);

});