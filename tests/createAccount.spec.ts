import test from "@playwright/test";
import { LoginPage} from "../Pages/01_login";
import { welcomePage } from "../Pages/02_welcomePage";
import { AccountsPage } from "../Pages/07_accountsPage";
import { CreateAccountPage } from "../Pages/08_createAccountPage";
import { ViewCreatedAccount } from "../Pages/09_viewCreatedAccount";


test('create lead using Pom', async ({page}) => {
 let lp = new LoginPage(page)

    await lp.loadUrl('https://leaftaps.com/opentaps/control/login');
    await lp.EnterCreds('democsr', 'crmsfa');
    await lp.loginClick();

    let wp = new welcomePage(page);
    await wp.clickOnCRMSFA();

    let ap = new AccountsPage(page);
    await ap.clickOnAccounts();

    let cap = new CreateAccountPage(page);
    await cap.createAccountTabClick()
    await cap.enterMandatoryFieldsAndClickSubmit()

    let vap = new ViewCreatedAccount(page);
    await vap.verifyCreatedAccount()
  
});