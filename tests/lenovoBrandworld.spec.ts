import { test, expect } from "@playwright/test";
import { LenovoBrandWorldTest } from "../pages/lenovoBrandWorldTest";

test.describe("Lenovo Brand World e2e Tests", () => {
    let lenovoBrandWorldTest: LenovoBrandWorldTest;

    test.beforeEach(async ({ page }) => {
        lenovoBrandWorldTest = new LenovoBrandWorldTest(page);
        await page.goto(lenovoBrandWorldTest.appUrl);
    });
    test('Verify site switching from Rest of the World to China @smoke', async () => {
        await lenovoBrandWorldTest.clickMarketIcon();
        await lenovoBrandWorldTest.selectChinaSite();
        await expect(lenovoBrandWorldTest.page).toHaveURL(/.*lenovo\.com\/ch/);
    });

    test('Verify site switching from China to Rest of the World @smoke', async () => {
        await lenovoBrandWorldTest.clickMarketIcon();
        await lenovoBrandWorldTest.selectRestOfTheWorldSite();
        await expect(lenovoBrandWorldTest.page).toHaveURL(/.*lenovo.com/);
    });

    test('Verify search functionality @smoke', async () => {
        await lenovoBrandWorldTest.searchForItem("Laptop");
        await expect(lenovoBrandWorldTest.page).toHaveURL(/.*lenovo\.com.*\?s=Laptop/);
    });

    test('Verify empty search functionality @smoke', async () => {
        await lenovoBrandWorldTest.emptySearch();
        await expect(lenovoBrandWorldTest.page).toHaveURL(/.*lenovo\.com.*\?s=/);
        await expect(lenovoBrandWorldTest.verifyEmptySearchTxtErr).toBeVisible();
    });

    test('Verify no broken links on the page @smoke', async () => {
        const brokenLinks = await lenovoBrandWorldTest.checkForBrokenLinks();
        
        // All logging is handled in the POM method
        // This assertion ensures no broken links are found
        expect(brokenLinks, "No broken links should be found on the page").toHaveLength(0);
    });
});