import { homePage } from "./03_homePage";


export class AccountsPage extends homePage{
    async clickOnAccounts(){
        await this.page.locator('//a[text()="Accounts"]').click()
    }
}