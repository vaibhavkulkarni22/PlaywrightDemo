import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';
import { GreenKart } from '../../pages/greenkart';

interface World {
  browser?: Browser;
  page?: Page;
  greenKart?: GreenKart;
}

Before(async function (this: World) {
  this.browser = await chromium.launch({ headless: true });
  const context = await this.browser.newContext();
  this.page = await context.newPage();
  this.greenKart = new GreenKart(this.page);
});

After(async function (this: World) {
  if (this.browser) await this.browser.close();
});

Given('I open the GreenKart application', async function (this: World) {
  if (!this.greenKart || !this.page) throw new Error('Test context not initialized');
  await this.page.goto(this.greenKart.appUrl);
});

When('I add items to the cart', async function (this: World) {
  if (!this.greenKart) throw new Error('GreenKart page object not available');
  await this.greenKart.addItemsToCart();
});

When('I select items from the search results', async function (this: World) {
  if (!this.greenKart) throw new Error('GreenKart page object not available');
  await this.greenKart.selectItemsFromSearchResults();
});

When('I verify items are present in the cart', async function (this: World) {
  if (!this.greenKart) throw new Error('GreenKart page object not available');
  await this.greenKart.verifyItemsInCart();
});

When('I proceed to checkout', async function (this: World) {
  if (!this.greenKart) throw new Error('GreenKart page object not available');
  await this.greenKart.proceedToCheckout();
});

When('I place the order', async function (this: World) {
  if (!this.greenKart) throw new Error('GreenKart page object not available');
  await this.greenKart.placeOrder();
});

When('I select country and accept terms', async function (this: World) {
  if (!this.greenKart) throw new Error('GreenKart page object not available');
  await this.greenKart.selectCountryAndAcceptTerms();
});

Then('I should complete the checkout process', async function (this: World) {
  // A lightweight assertion: ensure page contains a success/confirmation text or reached a known URL.
  if (!this.page) throw new Error('Page not available');
  const content = await this.page.content();
  if (!/thank you|order placed|order confirmation/i.test(content)) {
    // Not strict: just log and continue so step failure is visible in cucumber output
    throw new Error('Confirmation text not found on page after checkout');
  }
});
