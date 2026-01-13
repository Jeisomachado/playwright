const { chromium } = require('playwright');
const { expect } = require('expect');

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Acessa o sistema
  await page.goto('https://www.saucedemo.com/');

  // Valida o título da página
  const title = await page.title();
  expect(title).toBe('Swag Labs');

  // Login
  await page.fill('[data-test="username"]', 'standard_user');
  await page.press('[data-test="username"]', 'Tab');
  await page.type('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  // Valida URL após login
  const url = await page.url();
  expect(url).toContain('inventory');

  // Navegação
  await page.reload();
  await page.waitForTimeout(2000);

  await browser.close();
})();
