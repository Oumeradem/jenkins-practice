import { expect, test } from "@playwright/test";
import { CommonUI } from "./CommonUI";

test.describe("Start Application Page Test group @group1", () => {
  test.beforeEach(async ({ page }) => {
    await CommonUI.login(page);
    await CommonUI.completeStartApplicationStep(page);
  });

  test("Verify that Step 2 stepper is blue and Step 1 stepper is green", async ({
    page,
  }) => {
    let step1StepperCircle = page.locator(
      "//div[@class='step-circle'][span='1']"
    );
    let step2StepperCircle = page.locator(
      "//div[@class='step-circle'][span='2']"
    );

    await expect(step1StepperCircle).toHaveCSS(
      "background-color",
      "rgb(172, 245, 138)"
    );
    await expect(step2StepperCircle).toHaveCSS(
      "background-color",
      "rgb(1, 201, 255)"
    );
  });

  test("Verify that the Next button is disabled by default", async ({
    page,
  }) => {
    let inactiveNextButton = page.locator(
      "//button[@class='next-button disabledButton']"
    );
    await expect(inactiveNextButton).toBeDisabled();
    // await expect(inactiveNextButton).not.toBeEnabled()

    await CommonUI.selectPaymentPlan(page, "upfront");

    let activeNextButton = page.locator("(//button[@class='next-button'])[2]");
    await expect(activeNextButton).toBeEnabled();
  });
});
