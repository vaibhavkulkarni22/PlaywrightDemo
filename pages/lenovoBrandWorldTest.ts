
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
            const brokenLinks: { url: string; status: number; linkText: string }[] = [];
            const handles = await this.allLinks.elementHandles();
            const total = handles.length;
            let validCount = 0;
            let skippedCount = 0;

            console.log("\n========== LINK ANALYSIS REPORT ==========");
            console.log(`Total links found on page: ${total}\n`);

            for (let i = 0; i < total; i++) {
                const handle = handles[i];
                const { href, text, parent } = await handle.evaluate((el: HTMLElement) => ({
                    href: el.getAttribute('href'),
                    text: el.textContent?.trim() || '',
                    parent: el.parentElement?.tagName || 'UNKNOWN'
                })) as { href: string | null; text: string; parent: string };

                if (!href) {
                    skippedCount++;
                    console.log(`[SKIPPED ${i}] No href | Parent: ${parent} | Text: "${text}"`);
                    continue;
                }

                const normalized = href.trim();
                if (normalized.startsWith('#') || normalized.startsWith('javascript:') || !/^https?:\/\//i.test(normalized)) {
                    skippedCount++;
                    console.log(`[SKIPPED ${i}] ${normalized} | Parent: ${parent} | Text: "${text}"`);
                    continue;
                }

                try {
                    console.log(`[CHECKING ${i}] ${normalized}`);
                    let response = await this.page.request.head(normalized);
                    // Some servers disallow HEAD; fallback to GET if 405
                    if (response.status() === 405) {
                        response = await this.page.request.get(normalized);
                    }
                    const status = response.status();
                    if (status < 400) {
                        validCount++;
                        console.log(`[VALID ${i}] ${status} | "${text}" | ${parent}`);
                    } else {
                        console.log(`[BROKEN ${i}] ${status} | "${text}" | ${parent}`);
                        brokenLinks.push({ url: normalized, status, linkText: text || 'No text' });
                    }
                } catch (err) {
                    console.log(`[ERROR ${i}] ${normalized} | ${String(err)}`);
                    brokenLinks.push({ url: normalized, status: 0, linkText: text || 'No text' });
                }
            }

            console.log("\n========== SUMMARY ==========");
            console.log(`Analyzed: ${total - skippedCount}`);
            console.log(`Valid: ${validCount}`);
            console.log(`Broken: ${brokenLinks.length}`);
            console.log(`Skipped: ${skippedCount}`);
            console.log("========== END ==========\n");

            return brokenLinks;
        }
    }