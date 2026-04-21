
import { Locator, expect } from "@playwright/test";

export class LenovoBrandWorldTest {
    page: any;
    appUrl: string;
    // Search functionality locators
    readonly searchItem: Locator;
    readonly searchButton: Locator;
    readonly searchResultsTxt: Locator;
    readonly verifyEmptySearchTxtErr: Locator;
    //Header locators
    readonly marketIcon: Locator;
    readonly marketDropdown: Locator;
    readonly chinaSite: Locator;
    readonly restOfTheWorldSite: Locator;
    // Broken link test locators
    readonly allLinks: Locator;

    constructor(page: any) {
        this.page = page;
        this.appUrl = "https://brandworld.lenovo.com/";
        // Search functionality locators
        this.searchItem = page.locator("//input[@class='search-field']"); 
        this.searchButton = page.locator("//button[@aria-label='Search']"); 
        this.searchResultsTxt = page.locator("//h3[text()='Search Results']"); 
        this.verifyEmptySearchTxtErr = page.locator("//div[@class='search-results-wrapper']/em");
        //Header locators
        this.marketIcon = page.locator("//a[@id='language']//*[name()='svg']");
        this.marketDropdown = page.locator("//b[@role='presentation']");
        this.chinaSite = page.locator("//li[text()='China']");
        this.restOfTheWorldSite = page.locator("//span[@class='select2-results']/ul[@role='listbox']/li[contains(@id, '-row')]");
        // Broken link test locators
        this.allLinks = page.locator("a[href]");
    }

        async clickMarketIcon() {
            await expect(this.marketIcon).toBeVisible();
            await this.marketIcon.click();
            await this.page.waitForTimeout(3000);
            await this.marketDropdown.click();
        }

        async selectChinaSite() {
            await expect(this.chinaSite).toBeVisible();
            await this.chinaSite.click();
            await this.page.waitForTimeout(3000);
        }

        async selectRestOfTheWorldSite() {
            await expect(this.restOfTheWorldSite).toBeVisible();
            await this.restOfTheWorldSite.click();
            await this.page.waitForTimeout(3000);
        }

        async searchForItem(itemName: string) {
            await expect(this.searchItem).toBeVisible();
            await this.searchItem.fill(itemName);
            await expect(this.searchButton).toBeVisible();
            await this.searchButton.click();
            await this.page.waitForTimeout(3000);
        }
        async emptySearch() {
            await expect(this.searchItem).toBeVisible();
            await this.searchItem.fill("");
            await expect(this.searchButton).toBeVisible();
            await this.searchButton.click();
            await this.page.waitForTimeout(3000);
        }

        async checkForBrokenLinks() {
            const allLinksData: { 
                url: string; 
                status: number; 
                isValid: boolean; 
                linkText: string; 
                parentSelector: string }[] = [];
            const brokenLinks: { 
                url: string; 
                status: number; 
                linkText: string }[] = [];
            const linkCount = await this.allLinks.count();
            
            console.log("\n========== LINK ANALYSIS REPORT ==========");
            console.log(`Total links found on page: ${linkCount}\n`);
            console.log("========== CHECKING ALL LINKS ==========\n");

            let validCount = 0;
            let skippedCount = 0;

            for (let i = 0; i < linkCount; i++) {
                const href = await this.allLinks.nth(i).getAttribute("href");
                const linkText = await this.allLinks.nth(i).textContent();
                const parentElement = await this.allLinks.nth(i).evaluate((el: any) => el.parentElement?.tagName || "Unknown");
                
                // Skip empty, hash, and javascript links
                if (!href || href.startsWith("#") || href.startsWith("javascript:")) {
                    skippedCount++;
                    console.log(`[SKIPPED] Index: ${i} | Parent: ${parentElement} | Text: "${linkText?.trim()}" | URL: ${href}`);
                    continue;
                }

                // Skip relative links that don't start with http
                if (!href.startsWith("http")) {
                    skippedCount++;
                    console.log(`[SKIPPED] Index: ${i} | Parent: ${parentElement} | Text: "${linkText?.trim()}" | URL: ${href} (relative link)`);
                    continue;
                }

                try {
                    console.log(`[CHECKING] Index: ${i} | URL: ${href}`);
                    const response = await this.page.request.head(href);
                    const status = response.status();
                    const isValid = status < 400;

                    const linkData = {
                        url: href,
                        status: status,
                        isValid: isValid,
                        linkText: linkText?.trim() || "No text",
                        parentSelector: parentElement
                    };

                    allLinksData.push(linkData);

                    if (isValid) {
                        validCount++;
                        console.log(`✓ [VALID] Status: ${status} | Text: "${linkData.linkText}" | Parent: ${parentElement}\n`);
                    } else {
                        console.log(`✗ [BROKEN] Status: ${status} | Text: "${linkData.linkText}" | Parent: ${parentElement}\n`);
                        brokenLinks.push({ url: href, status: status, linkText: linkData.linkText });
                    }
                } catch (error) {
                    console.log(`✗ [ERROR] URL: ${href} | Error: ${error}\n`);
                    allLinksData.push({
                        url: href,
                        status: 0,
                        isValid: false,
                        linkText: linkText?.trim() || "No text",
                        parentSelector: parentElement
                    });
                    brokenLinks.push({ url: href, status: 0, linkText: linkText?.trim() || "No text" });
                }
            }

            // Print Summary Report
            console.log("\n========== SUMMARY REPORT ==========");
            console.log(`Total Links Analyzed: ${allLinksData.length}`);
            console.log(`Valid Links: ${validCount}`);
            console.log(`Broken Links: ${brokenLinks.length}`);
            console.log(`Skipped Links (hash, javascript, relative): ${skippedCount}`);
            console.log(`Total Links on Page: ${linkCount}\n`);

            if (brokenLinks.length > 0) {
                console.log("========== BROKEN LINKS DETAIL ==========");
                brokenLinks.forEach((link, index) => {
                    console.log(`${index + 1}. URL: ${link.url}`);
                    console.log(`   Status Code: ${link.status || "Connection Error"}`);
                    console.log(`   Link Text: ${link.linkText}`);
                    console.log("");
                });
            } else {
                console.log("========== NO BROKEN LINKS FOUND ==========\n");
            }

            console.log("========== END OF REPORT ==========\n");

            return brokenLinks;
        }
    }