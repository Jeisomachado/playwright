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

  // Espera carregar a página de produtos
  await page.waitForTimeout(2000);

  // Pega o nome do **primeiro produto** (igual ao padrão do curso)
  const firstProductName = await page.textContent(
    '[data-test="item-0-title-link"] [data-test="inventory-item-name"]'
  );
  console.log('Primeiro produto: ' + firstProductName);

  // Pega o nome do **segundo produto** (exemplo)
  const secondProductName = await page.textContent(
    '[data-test="item-1-title-link"] [data-test="inventory-item-name"]'
  );
  console.log('Segundo produto: ' + secondProductName);

  // Pega o atributo href do primeiro link do produto
  const firstProductHref = await page.getAttribute(
    '[data-test="item-0-title-link"]',
    'href'
  );
  console.log('Href do primeiro produto: ' + firstProductHref);

  // Pega innerHTML de algum container (exemplo da feed-toggle no curso)
  const inventoryHTML = await page.innerHTML('.inventory_list');
  console.log('HTML da lista de produtos: ' + inventoryHTML.slice(0, 100) + '...');

  await browser.close();
})();
