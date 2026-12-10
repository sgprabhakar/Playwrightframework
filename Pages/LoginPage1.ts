import {Page, Locator} from "@playwright/test"
//import LoginPage from "./loginPage"



class LoginPage1{

page:Page
username:Locator
password: Locator
loginbutton: Locator


constructor(page:Page){
this.page = page
 this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[name="password"]');
        this.loginbutton = page.locator('button[type="submit"]');



}
async loginmethod(url:string, username:string, password:string){
await this.page.goto(url)

await this.username.fill(username)
await  this.password.fill(password)
await this.loginbutton.click()
}




}

export  default LoginPage1
