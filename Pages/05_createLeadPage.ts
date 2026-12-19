import { leadPage } from "./04_leadPage";


export class createLeadsPage extends leadPage{
    async enterMandatoryData(){
        await this.page.locator('#createLeadForm_companyName').fill("SG")
        await this.page.locator('#createLeadForm_firstName').fill("Priya")
        await this.page.locator('#createLeadForm_lastName').fill('Nagaraj');
    }
    async clickOnCreateLeadButton() {
        await this.page.locator('.smallSubmit').click();
} 
}