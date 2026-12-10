import {Page, Locator, expect} from "@playwright/test"

class PIMEditPage{

page:Page

FirstName: Locator
LastName: Locator
//Submit: Locator
Save:Locator
EmployeeId: Locator
Employeelistpage: Locator;
EmployeeName: Locator
SearchButton: Locator;
PencilIcon: Locator;

constructor(page:Page){

    this.page =page
   
        
    this.FirstName = page.locator('input[name="firstName"]')
    this.LastName = page.locator('input[name="lastName"]')
    this.EmployeeId = page.getByRole('textbox').nth(4)
    this.Save = page.getByRole('button',{name:'Save'}).first()

   this.Employeelistpage = page.getByText('Employee List');
    this.EmployeeName = page.getByPlaceholder('Type for hints...').first();
    this.SearchButton = page.getByRole('button', { name: 'Search' }).first();
      this.PencilIcon = page.locator('.oxd-icon.bi-pencil-fill').first();
}

async Editdetails(newname:string ){
await this.PencilIcon.click()
await this.FirstName.fill(newname)
// await this.LastName.fill(LastName
// await this.EmployeeId.fill(Employeeid)
    await expect(this.Save).toBeVisible()

 await this.Save.click()
  await expect(this.Save).toBeVisible()

// await expect(this.page.getByRole('heading', { name: 'Personal Details' })).toBeVisible()

}


 async searchEmployee1(newname:string) {
      
await this.Employeelistpage.click();
       await this.EmployeeName.fill(newname);
        await this.SearchButton.click();
    }




}  


export default PIMEditPage