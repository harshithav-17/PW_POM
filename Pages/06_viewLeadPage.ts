import { createLeadsPage } from "./05_createLeadPage";


export class viewLeadPage extends createLeadsPage{

   async verifyLead() {
   let fName = await this.page.locator('#viewLead_firstName_sp').innerText();
}

}