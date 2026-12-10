import { Page, Locator } from "@playwright/test";
import Data from "../TestData/Credentials.json"
import { link } from "node:fs";

class DashboardPage {

    page: Page;
    PIMLink: Locator;
    AddEmployeeLink: Locator;
    Employeelistpage: Locator;
    EmployeeName: Locator;
    SearchButton: Locator;
    Employeecheckbox: Locator;
    Deleteicon: Locator;
    MenuLink: Locator;
    LogoutLink: Locator;
    LeaveLink: Locator;
    AdminLink:Locator;

    constructor(page: Page) {

        this.page = page;

        this.PIMLink = page.locator('a[href="/web/index.php/pim/viewPimModule"]');
         this.AddEmployeeLink = page.getByText('Add Employee');
         this.Employeelistpage = page.getByText('Employee List');
         this.EmployeeName = page.getByPlaceholder('Type for hints...').first();
         this.SearchButton = page.getByRole('button', { name: 'Search' }).first();
         this.Employeecheckbox = page.locator('.oxd-table-card input[type="checkbox"]').first();
            this.Deleteicon = page.locator(".oxd-icon.bi-trash").first();
            this.MenuLink = page.locator(".oxd-userdropdown-tab").first();
            this.LogoutLink = page.getByText('Logout', { exact: true });
            this.LeaveLink = page.locator('a[href="/web/index.php/leave/viewLeaveModule"]');
          this.AdminLink = page.locator('a[href="/web/index.php/admin/viewAdminModule"]')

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
//await this.Employeecheckbox.click();
await this.Deleteicon.click();
await this.page.getByRole('button', { name: 'Yes, Delete' }).click();

}

async logout() {
    await this.MenuLink.click();
    await this.LogoutLink.click();

}

async LeaveMenu() {
    await this.LeaveLink.click();}

    async Adminlink() {
    await this.AdminLink.click();}


}

export default DashboardPage