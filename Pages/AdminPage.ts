import { Page, Locator, expect } from "@playwright/test";

class AdminPage {

    page: Page;

   Job: Locator;
    JobTitles: Locator;
    AddButton: Locator;
     AddJobTitle: Locator;
   SaveButton: Locator;

    DeleteIcon: Locator;

    constructor(page: Page) {

        this.page = page;

        this.Job = page.getByText('Job', { exact: true });

        this.JobTitles = page.getByText("Job Titles", { exact: true });

        this.AddButton = page.locator(".oxd-button.oxd-button--medium.oxd-button--secondary").first();

        this.AddJobTitle = page.getByRole('textbox').nth(1)

        this.SaveButton = page.getByRole('button', { name: 'Save' });

              // Delete icon
        this.DeleteIcon = page.locator('.oxd-icon.bi-trash');
    }

    // Add Leave Type
    async addJob(JobTypeName: string) {

        await this.Job.click()

        await this.JobTitles.click();
        
        
        await this.AddButton.click();
        const FinalJobtype = JobTypeName+Date.now()

        await this.AddJobTitle.fill(FinalJobtype)
        

        await this.SaveButton.click();
    
    }

    


    //Deltet

    async DeleteJob(FinalJobType: string) {

        const JobtitleRow = this.page.locator('.oxd-table-card')
            .filter({ hasText: FinalJobType });


        await JobtitleRow.locator('.oxd-icon.bi-trash').click();

        await this.page.getByRole(
            'button', { name: 'Yes, Delete' }
        ).click();

        //  await expect(
        //     this.page.getByText(LeaveTypeName, { exact: true })
        // ).toHaveCount(0);

    }}

export default AdminPage;