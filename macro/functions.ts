import { chromium, Locator, Page } from "@playwright/test";

export async function connectToCurrentBrowser() {
    const browser = await chromium.connectOverCDP('http://localhost:9222');
    const context = browser.contexts()[0];
    const page = context.pages()[0] || await context.newPage();
    return page;
}

// Checks for captcha
export async function checkCaptcha(page: any) {
    const isVerificationVisible = await page.locator('text="Access Verification"').isVisible() || 
                                  await page.locator('text="Enter the verification below"').isVisible();
  
    if (isVerificationVisible) {
      process.exit(1); 
    }
  }

// Checks for captcha before clicking on the button
export async function safeClick(page: Page, button: Locator) {
    await checkCaptcha(page);

    const randomDelay = Math.floor(Math.random() * 100) + 100;
    await page.waitForTimeout(randomDelay);

    await button.filter({ visible: true }).first().click();
}