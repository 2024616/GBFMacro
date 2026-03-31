import { test, chromium, Page, Locator } from '@playwright/test';
import { checkCaptcha, connectToCurrentBrowser, safeClick } from './functions';


// This is a simple macro used for auto farming the bosses in Here Be Swords
test('Grindblue Replicard Sandbox Long Fight Macro', async () => {

    // TODO: Set a timer in minutes for how long it should run
    const timer = 60;

    // TODO: Change to the needed quest's name
    const questName = 'Lady of Redemption';
    // TODO: Specify if you are fighting the xeno boss which requires Sextants (true) or any other bosses (false)
    const useItem = false;

    // Connect to the existing Chromium instance
    const page = await connectToCurrentBrowser();

    // Locates the OK, Auto, Reload and Play buttons
    const startButton = page.locator('.btn-usual-ok.se-quest-start');
    const autoButton = page.locator('.btn-auto');
    const reloadButton = page.locator('.btn-treasure-footer-reload');
    const playButton = page.locator('.btn-offer');

    test.setTimeout(timer * 60 * 1000);

    console.log(`Started the macro at ${new Date().toLocaleTimeString()}. It will run for ${timer} minutes.`);

    while (true) {
        await checkCaptcha(page);

        // Finds the quest from the Replicard map (needs to manually navigate to the right node)
        await page.getByText(questName, { exact: true }).click({ delay: 100 });

        await page.waitForTimeout(3000);

        if (useItem) {
            await safeClick(page, playButton);
            await page.waitForTimeout(3000);
        }

        await startButton.waitFor({ state: 'visible', timeout: 5000 });

        await safeClick(page, startButton);

        await autoButton.isVisible();
        await autoButton.click({delay: 100});

        // Waits for the Result page before proceeding and looping again
        await page.waitForURL('**/#result/**');

        await page.waitForTimeout(3000);

        await safeClick(page, reloadButton);

        await page.waitForTimeout(3000);

    }

});