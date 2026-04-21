import { test, expect } from "@playwright/test";

test("Handle multiple tabs test", async ({ browser }) => {
  const context = await browser.newContext(); // We need to create a new context to handle multiple tabs in the same test. If we use the same context, then it will not work as expected.
  const page = await context.newPage(); // We need to create a new page to handle multiple tabs in the same test. If we use the same page, then it will not work as expected.
  await page.goto("https://freelance-learn-automation.vercel.app/login");

  const [newPage] = await Promise.all([ // We need to use Promise.all to wait for the new page to open before performing any action on it. If we do not use Promise.all, then it will not work as expected.
    context.waitForEvent("page"), // We need to wait for the new page to open before performing any action on it. If we do not wait for the new page to open, then it will not work as expected.
    page.locator("(//a[contains(@href,'facebook')])[1]").click(),
  ]);
  await newPage.waitForTimeout(3000);

  await newPage.locator("(//input[@name='email'])[2]").fill("admin@admin.com");
  await newPage.locator("(//input[@type='password'])[2]").fill("admin@123");
  await newPage.waitForTimeout(3000);
  await newPage.close();
  await page.locator("//input[@id='email1']").fill("admin@admin.com");
  await page.locator("//input[@id='password1']").fill("admin@123");
  await page.waitForTimeout(3000);
});
