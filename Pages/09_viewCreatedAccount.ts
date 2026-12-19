import { CreateAccountPage } from "./08_createAccountPage"


export class ViewCreatedAccount extends CreateAccountPage{
    
    async verifyCreatedAccount(){
        let acName = await this.page.locator('(//td/span[@class="requiredField"]//ancestor::tr/td[2]/span)[1]').innerText()
        console.log(acName)
    }


}