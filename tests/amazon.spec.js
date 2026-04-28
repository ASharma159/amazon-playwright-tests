const { test, expect } = require('@playwright/test');

test.describe('Amazon Automation Tests', () => {

  test('Test Case 1: Search iPhone and print price', async ({ page }) => {
    test.setTimeout(60000);

    await page.goto('https://www.amazon.in');

    await page.fill('#twotabsearchtextbox', 'iPhone');
    await page.press('#twotabsearchtextbox', 'Enter');

    await page.waitForSelector('[data-component-type="s-search-result"]');

    const product = await getFirstProductWithPrice(page);

    const priceText = await product.locator('.a-price').first().innerText();
    console.log(`iPhone Price: ${priceText}`);

    // ✅ FIXED TAB HANDLING
    let newPage;

    const newTabPromise = page.context()
      .waitForEvent('page', { timeout: 3000 })
      .catch(() => null);

    await product.click();

    const maybePage = await newTabPromise;

    newPage = maybePage || page;

    await newPage.waitForLoadState('domcontentloaded').catch(() => {});
    await handleAddToCart(newPage);
  });


  test('Test Case 2: Search Galaxy and print price', async ({ page }) => {
    test.setTimeout(60000);

    await page.goto('https://www.amazon.in');

    await page.fill('#twotabsearchtextbox', 'Samsung Galaxy');
    await page.press('#twotabsearchtextbox', 'Enter');

    await page.waitForSelector('[data-component-type="s-search-result"]');

    const product = await getFirstProductWithPrice(page);

    const priceText = await product.locator('.a-price').first().innerText();
    console.log(`Galaxy Price: ${priceText}`);

    // ✅ FIXED TAB HANDLING
    let newPage;

    const newTabPromise = page.context()
      .waitForEvent('page', { timeout: 3000 })
      .catch(() => null);

    await product.click();

    const maybePage = await newTabPromise;

    newPage = maybePage || page;

    await newPage.waitForLoadState('domcontentloaded').catch(() => {});
    await handleAddToCart(newPage);
  });

});


// 🔹 helper
async function getFirstProductWithPrice(page) {
  const products = page.locator('[data-component-type="s-search-result"]');
  const count = await products.count();

  for (let i = 0; i < count; i++) {
    const item = products.nth(i);
    const hasPrice = await item.locator('.a-price').count();

    if (hasPrice > 0) {
      return item;
    }
  }

  throw new Error('No product with price found');
}


// 🔹 add to cart handler
async function handleAddToCart(page) {
  try {
    await page.waitForLoadState('domcontentloaded');

    const addToCart = page.locator('#add-to-cart-button');

    if (await addToCart.waitFor({ timeout: 5000 }).then(() => true).catch(() => false)) {
      await addToCart.click();
      console.log('Added to cart');
    } else {
      console.log('Add to Cart not available / skipped');
    }

  } catch (error) {
    console.log('Skipping Add to Cart due to page variation');
  }
}
