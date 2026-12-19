import { AccountsPage } from "./07_accountsPage";


export class CreateAccountPage extends AccountsPage{
    async createAccountTabClick(){
        await this.page.locator('//a[text()="Create Account"]').click()
    }

    async enterMandatoryFieldsAndClickSubmit(){
        await this.page.locator('#accountName').fill("NewSG")
        await this.page.locator('.smallSubmit').click()
    }
}