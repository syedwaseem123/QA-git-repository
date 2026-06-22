import{test, expect, Browser, Page, chromium, Locator} from '@playwright/test';
test ('TC_1 Login with valid credentials', async({page})=>{
const browser : Browser = await chromium.launch({headless:false});

await page.goto("https://practicetestautomation.com/practice-test-login/");

await page.fill('//input[@id="username"]', 'student');
await page.fill('//input[@id="password"]', 'Password123');
await page.click('//button[@id="submit"]');

});

test('TC_02 Verify the page tittle', async({page})=>{
const browser : Browser = await chromium.launch({headless:false});

await page.goto("https://practicetestautomation.com/practice-test-login/");
await page.fill('//input[@id="username"]', 'student');
await page.fill('//input[@id="password"]', 'Password123');
await page.click('//button[@id="submit"]');

const title = await page.title();
expect(title).toContain("Logged In Successfully");

});

test('TC_03 - Verify Logout button is displayed', async ({ page }) => {
    
  await page.goto('https://practicetestautomation.com/practice-test-login/');
await page.fill('#username', 'student');
  await page.fill('#password', 'Password123');
  await page.click('#submit');

  await (expect(page.locator('//a[text()="Log out"]'))).toBeVisible();
});

test('TC_04 - Verify successful login redirects to logged-in page', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.fill('#username', 'student');
  await page.fill('#password', 'Password123');
  await page.click('#submit');

  await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/");
});


