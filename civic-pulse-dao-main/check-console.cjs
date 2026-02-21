const puppeteer = require('puppeteer');

(async () => {
    try {
        const browser = await puppeteer.launch({ headless: "new" });
        const page = await browser.newPage();

        page.on('console', msg => {
            if (msg.type() === 'error') {
                console.log('PAGE LOG ERROR:', msg.text());
            }
        });

        page.on('pageerror', error => {
            console.log('PAGE EXCEPTION:', error.message);
        });

        page.on('requestfailed', request => {
            console.log('REQUEST FAILED:', request.url(), request.failure()?.errorText);
        });

        console.log('Navigating to http://localhost:8080...');
        await page.goto('http://localhost:8080', { waitUntil: 'networkidle2', timeout: 30000 });

        console.log('Navigation complete. Waiting a few seconds for React to mount...');
        await new Promise(r => setTimeout(r, 3000));

        const bodyHTML = await page.evaluate(() => document.body.innerHTML);
        if (!bodyHTML || bodyHTML.length < 100) {
            console.log("HTML Body is suspiciously empty (White Screen of Death confirmed).");
        } else {
            console.log("HTML Body has content length:", bodyHTML.length);
        }

        await browser.close();
    } catch (err) {
        console.error("Puppeteer Script Error:", err);
    }
})();
