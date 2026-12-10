import {expect,test } from "@playwright/test";
import Data from "../TestData/Credentials.json"
import loginPage  from "../Pages/loginPage";


import PIMPage from "../Pages/PIMPage";

import DashboardPage from "../Pages/DashBoardPage";
import PIMEditPage from "../Pages/PIMEditpage";
import LeavePage from "../Pages/Leavepage";
import Leavepage from "../Pages/Leavepage";
import Page from "../Pages/AdminPage"
import AdminPage from "../Pages/AdminPage";


//1st Test case for Create/delete Employee
test ('E2E_Employee_Create',async({page})=>{

    const login = new loginPage(page)
    const dashboard = new DashboardPage(page)
    const pim = new PIMPage(page)  
const pimEdit = new PIMEditPage(page)

await login.loginmethod(Data.url,Data.username,Data.password)
 
   await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");

    //Cick on PIM Menu
    await dashboard.PIMMenu()

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList")
     await dashboard.AddEmployeelink()
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee")
     await pim.enterdetails(Data.FirstName,Data.LastName,Data.Employeeid)
    
          await dashboard.searchEmployee()
          //
         // await expect(page.getByText("(1) Record Found")).toBeVisible();
        await dashboard.DeleteEmployee()
//        await expect(page.getByText("No Records Found")).toBeVisible();
        
    await dashboard.logout()

}
)

//2nd Test case for Edit/Delete Employee

test ('E2E_Employee_Create_Edit_Delete',async({page})=>{
 test.setTimeout(60_000)
 const login = new loginPage(page)
    const dashboard = new DashboardPage(page)
    const pim = new PIMPage(page)  
const pimEdit = new PIMEditPage(page) 


await login.loginmethod(Data.url,Data.username,Data.password)
 
   await expect(page).toHaveURL(/dashboard/);

    //Cick on PIM Menu
    await dashboard.PIMMenu()

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList")
     await dashboard.AddEmployeelink()
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee")
     await pim.enterdetails(Data.FirstName,Data.LastName,Data.Employeeid)
    
          await dashboard.searchEmployee()

          //await expect(page.getByText("(1) Record Found")).toBeVisible();
           const newname = "Janet"+Date.now()
                   console.log(newname)

         //await expect(page.getByText("(1) Record Found")).toBeVisible();
         await pimEdit.Editdetails(newname)
        await expect(page.getByRole('button',{ name: 'Save' }).first()).toBeVisible()
      
        // await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible()
         await pimEdit.searchEmployee1(newname)
         
          //await expect(page.getByText("(1) Record Found")).toBeVisible();

        await dashboard.DeleteEmployee()
    // await expect(page.getByText("No Records Found")).toBeVisible();
        
    await dashboard.logout()

}
)
//leave TC 1

test ('Leave_TC_1', async ({ page }) => {

    const login = new loginPage(page);
    const dashboard = new DashboardPage(page);
    const leave = new LeavePage(page);

    // Generate unique Leave Type
    const UniqueLeaveTypeName =
        Data.LeaveTypeName + Date.now();

    // Login
    await login.loginmethod(
        Data.url,
        Data.username,
        Data.password
    );

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");

    // Click Leave menu
    await dashboard.LeaveMenu();
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList");


    // Navigate to Leave Types
    await leave.navigateToLeaveTypes();

    // Add Leave Type
    await leave.addLeaveType(UniqueLeaveTypeName);


    // Delete Leave Type
    await leave.DeleteLeave(UniqueLeaveTypeName);

    // Logout
    await dashboard.logout();

});
//Admin_TC_4

test ('Admin_TC_1', async ({ page }) => {

    const login = new loginPage(page);
    const dashboard = new DashboardPage(page);
    const admin = new AdminPage(page)

    // Login
    await login.loginmethod(
        Data.url,
        Data.username,
        Data.password
    );

    await expect(page).toHaveURL(/dashboard/);

    // Click Leave menu
    await dashboard.Adminlink()

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers")
    
  await admin.addJob(Data.JobTypeName)
  
  await admin.DeleteJob(Data.JobTypeName)


})