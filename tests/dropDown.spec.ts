// Dropdown, Checkbox, Radio Buttons, Multiple Selection
// Dropdown: A dropdown is a UI element that allows users to select one option from a list of options. 
// It is typically represented as a button or a text field that, when clicked, displays a list of options for the user to choose from. Dropdowns are commonly used in forms and interfaces to save space and provide a clean way to present multiple choices.
// Checkbox: A checkbox is a UI element that allows users to select one or more options from a list of options. 
// It is typically represented as a small square box that can be checked (selected) or unchecked (deselected). 
// Checkboxes are commonly used in forms and interfaces to allow users to make multiple selections or to indicate a binary choice (e.g., yes/no, true/false).
// Radio Buttons: Radio buttons are UI elements that allow users to select one option from a group of options. 
// They are typically represented as small circular buttons that can be selected (filled) or deselected (empty). Radio buttons are commonly used in forms and interfaces when only one option can be selected from a group of choices.
// Multiple Selection: Multiple selection refers to the ability for users to select more than one option from a list of options. This can be implemented using checkboxes, where users can check multiple boxes, or using a multi-select dropdown, where users can select multiple options from a dropdown

import { test, expect } from "playwright/test";

test.describe("Handle Dropdown, Checkbox, Radio Buttons, Mulitple Selection @smoke", () => {
  test.use({ viewport: { width: 1440, height: 703 } });

  test.beforeEach(async ({ page }) => {
    await page.goto("https://freelance-learn-automation.vercel.app/signup");
  });

  test("Handle Dropdown", async ({ page }) => {
    // 1st way of dropdown selection using label
    await page.locator("#state").selectOption({ label: "Maharashtra" });
    // 2nd way of dropdown selection using value
    await page.locator("#state").selectOption({ value: "Goa" });
    // 3rd way of dropdown selection using index
    await page.locator("#state").selectOption({ index: 2 });
    await page.waitForTimeout(5000);
    const values = await page.locator("#state option").allTextContents();
    for (let i = 0; i < values.length; i++) {
      console.log(values[i]);
      if (values[i] === "Delhi") {
        break;
      }
    }
  });
  test("Handle Checkbox @regression", async ({ page }) => {
    // //div[@class='interests-div']//div/label
    const allCheckboxes = await page
      .locator("//div[@class='interests-div']//div/label")
      .all();
    for (let i = 0; i < allCheckboxes.length; i++) {
      const checkbox = allCheckboxes[i];
      console.log(await checkbox.textContent());
      await checkbox.click();
    }

    for (let i = 0; i < allCheckboxes.length; i++) {
      const checkbox = allCheckboxes[i];
      const text = await checkbox.textContent();
      if (text === "Java" || text === "Python") {
        await checkbox.check();
      } else {
        await checkbox.uncheck();
      }
    }

    await page.waitForTimeout(5000);
  });
  test("Handle Radio Buttons @regression", async ({ page }) => {
    const radioButtonsLocator = page.locator(
      "//div[contains(@class,'genders-div')]//input",
    );
    await radioButtonsLocator.first().waitFor();
    const radioButtonsCount = await radioButtonsLocator.count();
    console.log("Number of radio buttons:", radioButtonsCount);

    const texts = await page
      .locator("//div[contains(@class,'genders-div')]//label")
      .allTextContents();
    texts.forEach((text) => console.log("Radio button text:", text));

    await page.locator("input[value='Female']").check();
    await page.locator("input[value='Male']").check();
    await page.waitForTimeout(2000);
  });
  test("Handle Multiple Selection @regression", async ({ page }) => {
    await page
      .locator("#hobbies")
      .selectOption(["Playing", "Reading", "Swimming"]);
    await page.waitForTimeout(5000);
  });
});
