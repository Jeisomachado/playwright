const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://cgi-lib.berkeley.edu/ex/fup.html');

  // Upload do arquivo
  await page.setInputFiles(
    'input[type="file"]',
    path.resolve(__dirname, 'SignIn.png')
  );

  // Submit + espera navegação
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'load' }),
    page.click('input[type="submit"]')
  ]);

  // Evidência visual (melhor prática aqui)
  await page.screenshot({
    path: 'upload_result.png',
    fullPage: true
  });

  console.log('✅ Upload executado (evidência salva)');

  await page.waitForTimeout(3000);
  await browser.close();
})();
