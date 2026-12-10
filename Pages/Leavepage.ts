import { Page, Locator, expect } from "@playwright/test";

class LeavePage {

    page: Page;

    Configure: Locator;
    LeaveTypeList: Locator;
    AddButton: Locator; 
    LeaveTypeName: Locator;
    SaveButton: Locator;
   // LeaveTypeText: Locator;
    DeleteIcon: Locator;

    constructor(page: Page) {

        this.page = page;

        this.Configure = page.getByText("Configure");

        this.LeaveTypeList = page.getByText("Leave Types");


this.AddButton = page.locator(
    'button.oxd-button.oxd-button--medium.oxd-button--secondary'
).filter({ hasText: 'Add' });


        this.LeaveTypeName = page.locator('.oxd-form input').first();

        this.SaveButton = page.getByRole('button', { name: 'Save' });

        // Locator to verify created Leave Type
//        this.LeaveTypeText = page.locator('.oxd-table-cell');

        // Delete icon
        this.DeleteIcon = page.locator(".oxd-icon.bi-trash");

    }

 async navigateToLeaveTypes(){

     await this.Configure.click()
    await this.LeaveTypeList.click()
}


    // Add Leave Type
    async addLeaveType(UniqueLeaveTypeName: string) {

         //await this.Configure.click();

        // await this.LeaveTypeList.click();

        await this.AddButton.click();

        await this.LeaveTypeName.fill(UniqueLeaveTypeName); 

        await this.SaveButton.click();

        // // Verify Leave Type is created
        // await expect(
        //     this.page.getByText(UniqueLeaveTypeName, { exact: true })
        // ).toBeVisible();

    }

   

    // Delete Leave Type
    async DeleteLeave(UniqueLeaveTypeName: string) {

        const LeaveRow = this.page.locator('.oxd-table-card')
            .filter({ hasText: UniqueLeaveTypeName });

       // await expect(LeaveRow).toBeVisible();
        await LeaveRow.locator(".oxd-icon.bi-trash").click();

        // Confirmation popup
        await this.page.getByRole(
            'button',
            { name: 'Yes, Delete' }
        ).click();

 

    }

}

export default LeavePage;