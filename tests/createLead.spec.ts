import test from "@playwright/test";
import { LoginPage} from "../Pages/01_login";
import { welcomePage } from "../Pages/02_welcomePage";
import { homePage } from "../Pages/03_homePage";
import { leadPage } from "../Pages/04_leadPage";
import {createLeadsPage} from "../Pages/05_createLeadPage"
import {viewLeadPage} from "../Pages/06_viewLeadPage"

test('create lead using Pom', async ({page}) => {
 let lp = new LoginPage(page)

    await lp.loadUrl('https://leaftaps.com/opentaps/control/login');
    await lp.EnterCreds('democsr', 'crmsfa');
    await lp.loginClick();

    let wp = new welcomePage(page);
    await wp.clickOnCRMSFA();

    let hp = new homePage(page)
    await hp.clickOnLeads()

   let lep = new leadPage(page);
   await lep.clickOnCreateLeadTab();

  let cl = new createLeadsPage(page);
  await cl.enterMandatoryData();
  await cl.clickOnCreateLeadButton();

  let vp = new viewLeadPage(page);
  await vp.verifyLead();
});