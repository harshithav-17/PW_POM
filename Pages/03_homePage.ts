import {welcomePage} from "./02_welcomePage"

export class homePage extends welcomePage{
    async clickOnLeads() {
        await this.page.locator("//a[text()='Leads']").click()
    }
    async clickOnContacts() {
  await this.page.locator("//a[text()='Contacts']").click();
}

async clickOnAccounts() {
  await this.page.locator("//a[text()='Accounts']").click()
}
}