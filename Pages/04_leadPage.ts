import { homePage } from "./03_homePage";


export class leadPage extends homePage{
   
    async clickOnCreateLeadTab(){
        await this.page.locator("//a[text()='Create Lead']").click()
    }

}