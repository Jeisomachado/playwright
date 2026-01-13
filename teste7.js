const { chromium } = require('playwright');
const assert = require('assert');

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://react-redux.realworld.io/#/login');

  // Validação simples (igual curso)
  const title = await page.title();
  assert.strictEqual(title, 'Conduit');

  // Preenche login
  await page.fill('input[type="email"]', 'alanvoigt@yahoo.com');
  await page.fill('input[type="password"]', 'test123');

  // Apenas clica (SEM esperar nada)
  await page.click('form >> text=Sign in');

  // Espera fixa (curso usa isso)
  await page.waitForTimeout(3000);

  console.log('Exercício executado');

  await browser.close();
})();
