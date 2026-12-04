import { Page, Locator } from "@playwright/test";
import Data from "../TestData/Credentials.json"

class DashboardPage {

    page: Page;
    PIMLink: Locator;
    AddEmployeeLink: Locator;
    Employeelistpage: Locator;
    EmployeeName: Locator;
    SearchButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.PIMLink = page.locator('a[href="/web/index.php/pim/viewPimModule"]');
         this.AddEmployeeLink = page.getByText('Add Employee');
         this.Employeelistpage = page.getByText('Employee List');
         this.EmployeeName = page.getByPlaceholder('Type for hints...').first();
         this.SearchButton = page.getByRole('button', { name: 'Search' }).first();

    }
    async PIMMenu() {
        await this.PIMLink.click();
    }
  
   async AddEmployeelink() {
        await this.AddEmployeeLink.click();

    }
//search employee
    async searchEmployee() {
        await this.Employeelistpage.click();
        await this.EmployeeName.fill(Data.FirstName + " " + Data.LastName);
await this.SearchButton.click();
    }   
//Delete employee
async DeleteEmployee() {

    
}
}

export default DashboardPage