import { expect, test } from "@playwright/test";
import { CommonUI } from "./CommonUI";

test.describe("Start Application Page Test group @group1", () => {
  test.beforeEach(async ({ page }) => {
    await CommonUI.login(page);
  });

  test("Verify that clicking the Terms & Conditions link opens a new Terms & Conditions tab", async ({
    page,
  }) => {
    let windowPopupEventListener = page.waitForEvent("popup");

    let termsAndConditionsLink = page.locator(
      "//a[@href='https://cydeo.com/terms-conditions/']"
    );

    await expect(termsAndConditionsLink).toBeVisible();
    await expect(termsAndConditionsLink).toBeEnabled();

    await termsAndConditionsLink.click();

    let newPage = await windowPopupEventListener;

    let termsAndConditionsPageHeader = newPage.locator(
      "//bdt[@class='question']/strong[text()='TERMS AND CONDITIONS']"
    );

    await expect(termsAndConditionsPageHeader).toBeVisible();
  });

  test("Verify that the first stepper is blue initially and changes to green once Step 1 is completed.", async ({
    page,
  }) => {
    let step1StepperCircle = page.locator(
      "//div[@class='step-circle'][span='1']"
    );

    await expect(step1StepperCircle).toHaveCSS(
      "background-color",
      "rgb(1, 201, 255)"
    ); // initially: blue

    await CommonUI.completeStartApplicationStep(page);

    await page.waitForTimeout(5000);

    await expect(step1StepperCircle).toHaveCSS(
      "background-color",
      "rgb(172, 245, 138)"
    ); // after completion: green
  });

  test("Verify that personal input fields are enabled and accept user input", async ({
    page,
  }) => {
    await CommonUI.enterPersonalDetails(
      page,
      "Muhtar",
      "Mahmut",
      "muhtar@example.com",
      "1234567890"
    );

    let firstNameInputBox = page.locator("mat-label.ng-tns-c1798928316-0");

    let lastNameInputBox = page.locator("//input[@formcontrolname='lastName']");

    let emailInputBox = page.locator("//input[@formcontrolname='email']");

    let phoneNumberInputBox = page.locator(
      "//input[@formcontrolname='phoneNumber']"
    );

    await expect(firstNameInputBox).toHaveValue("Muhtar");
    await expect(lastNameInputBox).toHaveValue("Mahmut");
    await expect(emailInputBox).toHaveValue("muhtar@example.com");
    await expect(phoneNumberInputBox).toHaveValue("1234567890");
  });
});
