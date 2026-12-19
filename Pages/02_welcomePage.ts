import { LoginPage } from "./01_login"


export class welcomePage extends LoginPage {
  async clickOnCRMSFA() {
    await this.page.locator('text=CRM/SFA').click();
  }

  async clickOnLogout() {
    await this.page.locator('.decorativeSubmit').click();
  }
}