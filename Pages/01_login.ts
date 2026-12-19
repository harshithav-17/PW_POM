/**Actions for login screen
 * load url
 * enter creds
 */
import { Page } from "@playwright/test";

export class LoginPage{

    page:Page // global property - Page is an interface assigning to a page reference

    constructor(lpage : Page){//parameterised constructor
        this.page = lpage // assiging global property to a reference
    }
    
    async loadUrl(url:string){//creating a method to load a url
        await this.page.goto(url)
    }
 
    async EnterCreds(username:string,password:string){
        await this.page.locator('#username').fill(username)
        await this.page.locator('#password').fill(password)
    }

    async loginClick(){
        await this.page.locator('.decorativesubmit').click()
    }

}