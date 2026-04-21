import { test, expect } from "@playwright/test";


// iframe is present in the webpage, then we need to switch to that frame before performing 
// any action on the elements present inside the frame. 
// In playwright there is no need to switch to the frame, we can directly perform action on 
// the elements present inside the frame by using frame locator.

test("Handling iFrames test", async ({ page }) => {
  await page.goto("https://docs.oracle.com/javase/8/docs/api/");

  const iframe1 = page.frameLocator('[name="packageListFrame"]');
  const iframe2 = page.frameLocator('[name="packageFrame"]');

  // 1st way to click frame element
  // await page.frameLocator('[name="packageListFrame"]').getByRole('link', { name: /java\.applet/i }).click();

  // await page.locator("//a[normalize-space()='java.applet']").click(); // This wont work, before this need to switch to the frames

  // 2nd way to click frame element
  // const iframe = page.frameLocator('[name="packageListFrame"]');
  // await iframe.locator("//a[normalize-space()='java.applet']").click();

  // 3rd way to click frame element
  await iframe1.locator("//a[normalize-space()='java.applet']").click();
  await page.waitForTimeout(5000);
  await iframe2.getByText("AppletContext").click();
  // await page.pause();
});
