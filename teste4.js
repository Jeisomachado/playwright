const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 300 });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.saucedemo.com/');

  // Username
  await page.fill('[data-test="username"]', 'standard_user');

  // Password
  await page.fill('[data-test="password"]', 'secret_sauce');

  // Login
  await page.click('[data-test="login-button"]');

 const content = await page.textContent('[data-test="inventory-item-name"]');
  console.log('content: ' + content);


  const puta = await page.textContent('[data-test="item-0-title-link"] [data-test="inventory-item-name"]');
    console.log('content: ' + puta);




})();