# GBFMacro
This is a simple automated farming tool for the browser game Granblue Fantasy, built with TypeScript and Playwright.

I built this for myself as a fun little personal project. **Using automation tools in GBF can be a bannable offense, use it at your own risk.** The macro stops automatically when it detects a captcha. To prevent getting banned, I recommend setting a timer no longer than 1 hour at a time and not let it run while AFK. 


## Technology used
Typescript, Playwright, Node.js

Playwright is a tool mostly used for end-to-end testing to find UI errors or feature bugs on the frontend of a web application.

However I found out that it is also a great tool for making autoclickers aka macros, since it interacts directly with the DOM of the web browser allowing precise clicks. This idea to make a macro came to me after working on the implementation of an automated end-to-end test suite at my internship.

## Getting Started
Ensure you have Node.js installed, then run:

```npm install```

Open a Chrome instance by using this command in Powershell:

```C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222 --user-data-dir="C:\temp\playwright-profile```

This allows Playwright to communicate with Chrome using the Chrome DevTools Protocol (CDP) and allows for data persistence so you don't have to login again.

From there, use the Chrome instance like normal and login to your GBF account.

### repSandOTK.spec.ts

This macro is for farming low difficulty enemies in Replicard Sandbox where you are able to one turn kill.

Navigate manually to the node of the enemy you want to farm, set the questName to the name of the enemy and use the following command in the macro folder to start.

```npx playwright test macro/repSandOTK.spec.ts --headed```

### repSandBosses.spec.ts

This macro is for farming enemies or bosses you can't OTK in Replicard Sandbox.

Navigate manually to the node of the enemy you want to farm, set the ```questName``` to the name of the enemy and set ```useItem``` boolean to ```true``` or ```false``` depending on if the quest has an item cost (e.g. Sextants) and use the following command in the macro folder to start.

```npx playwright test macro/repSandBosses.spec.ts --headed```

### Example of a node in Replicard Sandbox

![alt text](image.png)

## How this can be improved

The current macro only covers a single gamemode of GBF, so more feature can be added.

The macro could also detect chests and open them (it ignores chests as of right now).

People need a certain understanding of coding to use this macro. To make it more accessible, a GUI could be implemented with React and Electron.