export class CommonUI {
  static async login(page) {
    const encoded_credential = Buffer.from(
      `${process.env.SEP_USERNAME}:${process.env.SEP_PASSWORD}`
    ).toString("base64");

    await page.setExtraHTTPHeaders({
      Authorization: `Basic ${encoded_credential}`,
    });

    await page.goto(process.env.SEP_QA_URL);
    await page.waitForLoadState("networkidle"); // network to be stabalized
  }

  static async enterPersonalDetails(
    page,
    firstName = "John",
    lastName = "Conor",
    email = "example@gmail.com",
    phoneNumber = "123456789",
    howDidYouHear = "Email"
  ) {

    let firstNameInputBox = page.locator("mat-label.ng-tns-c1798928316-0");

    let lastNameInputBox = page.locator("//input[@formcontrolname='lastName']");

    let emailInputBox = page.locator("//input[@formcontrolname='email']");

    let phoneNumberInputBox = page.locator(
      "//input[@formcontrolname='phoneNumber']"
    );

    await firstNameInputBox.fill(firstName);
    await lastNameInputBox.fill(lastName);
    await emailInputBox.fill(email);
    await phoneNumberInputBox.fill(phoneNumber);

    let howDidYouHearDropDown = page.locator(
      "//mat-label[text()='How did you hear about us?']"
    );
    //await howDidYouHearDropDown.click();
    //await page.click(`//span[text()='${howDidYouHear}']`);
  }

  static async completeStartApplicationStep(
    page,
    firstName = "John",
    lastName = "Conor",
    email = "example@gmail.com",
    phoneNumber = "123456789",
    howDidYouHear = "Email"
  ) {
    await this.enterPersonalDetails(
      page,
      firstName,
      lastName,
      email,
      phoneNumber,
      howDidYouHear
    );

    let nextButton = page.locator("//button[@class='next-button']");
    await nextButton.click();
  }

  static async selectPaymentPlan(page, paymentPlan = "Upfront") {
    let upfrontpaymentPlan = page.locator(
      "//mat-expansion-panel[@class='mat-expansion-panel ng-tns-c1859850774-6 ng-star-inserted']"
    );
    let installmentPaymentPlan = page.locator(
      "//mat-expansion-panel[.//span[@class='payment-type' and normalize-space(text())='5 Installments']]"
    );

    paymentPlan = paymentPlan.toLowerCase();

    if (paymentPlan === "upfront") {
      await upfrontpaymentPlan.click();
    } else {
      await installmentPaymentPlan.click();
    }
  }

  static async completePaymentPlanStep(page, paymentPlan = "Upfront") {
    await this.selectPaymentPlan(page, paymentPlan);

    let activeNextButton = page.locator("(//button[@class='next-button'])[2]");
    await activeNextButton.click();
  }
}
