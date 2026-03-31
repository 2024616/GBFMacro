import { test, chromium, Page, Locator } from '@playwright/test';
import { checkCaptcha, connectToCurrentBrowser, safeClick } from './functions';

// This is a simple macro used for auto farming the lower 
// level enemies in Replicard Sandbox notably
// for Chests, Ideans, Astras and Verum Proofs.
// It must be OTKable.
test('Grindblue Replicard Sandbox Macro', async () => {

    // TODO: Set a timer in minutes for how long it should run
    const timer = 60;

    // TODO: Change to the needed quest's name
    const questName = 'Princess of the Horde';

    // Connect to the existing Chromium instance
    const page = await connectToCurrentBrowser();

    // Locates the OK and auto buttons (the macro assumes an OTK FA setup with all skills disabled 
    // or with Orologia sub)
    const startButton = page.locator('.btn-usual-ok.se-quest-start');
    const autoButton = page.locator('.btn-auto');
    const reloadButton = page.locator('.btn-treasure-footer-reload');

    test.setTimeout(timer * 60 * 1000);

    console.log(`Started the macro at ${new Date().toLocaleTimeString()}. It will run for ${timer} minutes.`);

    while (true) {
        await checkCaptcha(page);

        // Finds the quest from the Replicard map (needs to manually navigate to the right node)
        await page.getByText(questName, { exact: true }).click({ delay: 100 });

        await checkCaptcha(page);

        await page.waitForTimeout(3000);

        await startButton.waitFor({ state: 'visible', timeout: 5000 });

        await safeClick(page, startButton);

        //  Decomment these 3 lines and comment the next 3 lines if you prefer to not use the FA button
        //  although this method can fail if the fight loads too slow or too fast

        //  await page.waitForTimeout(2500);
        //  await page.mouse.click(500, 400);
        //  await page.waitForTimeout(4000);

        await autoButton.isVisible();
        await autoButton.click({delay: 100});
        await page.waitForTimeout(1000);

        await safeClick(page, reloadButton);

        await page.waitForTimeout(3000);

        await safeClick(page, reloadButton);

        await page.waitForTimeout(3000);
    }

});