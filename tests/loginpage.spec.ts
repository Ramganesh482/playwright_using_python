import { test, expect, Locator } from '@playwright/test';

test('Login Test', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    const username: Locator = page.locator('#username');
    const password: Locator = page.locator('#password');
    const submit: Locator = page.locator('#submit');
    const logout:Locator=page.locator('#wp-block-button__link has-text-color has-background has-very-dark-gray-background-color');

    await username.fill('student');
    await password.fill('Password123');

    await submit.click();
    await logout.click();

    await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/");


});