import {Page, Locator, expect} from "@playwright/test"

class PIMPage{

page:Page

FirstName: Locator
LastName: Locator
Submit: Locator
EmployeeId: Locator

constructor(page:Page){

    this.page =page
   
        
    this.FirstName = page.locator('input[name="firstName"]')
    this.LastName = page.locator('input[name="lastName"]')
    this.EmployeeId = page.getByRole('textbox').nth(4)
    this.Submit = page.locator('button[type="submit"]').first()
  
}

async enterdetails(FirstName: string, LastName: string, Employeeid:string ){
await this.FirstName.fill(FirstName)
await this.LastName.fill(LastName)
await this.EmployeeId.fill(Employeeid)
await this.Submit.click()
// await expect(this.page.getByRole('heading', { name: 'Personal Details' })).toBeVisible()
}




}


export default PIMPage