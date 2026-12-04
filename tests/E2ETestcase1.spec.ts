import {expect,test } from "@playwright/test";
import Data from "../TestData/Credentials.json"
import loginPage  from "../Pages/loginPage";


import PIMPage from "../Pages/PIMPage";

import DashboardPage from "../Pages/DashBoardPage";



test('E2E_Employee_Create',async({page})=>{

    const login = new loginPage(page)
    const dashboard = new DashboardPage(page)
    const pim = new PIMPage(page)  


await login.loginmethod(Data.url,Data.username,Data.password)
 
   await expect(page).toHaveURL(/dashboard/);

    //Cick on PIM Menu
    await dashboard.PIMMenu()

    //wait expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList")
     await dashboard.AddEmployeelink()
    //wait expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee")
     await pim.enterdetails(Data.FirstName,Data.LastName,Data.Employeeid)
   //wait  dashboard.Employeelistlink()
   await dashboard.searchEmployee()
   await dashboard.DeleteEmployee()

}
)

test('E2E_Employee_Create_update_Delete',async({page})=>{

    const login = new loginPage(page)
    const dashboard = new DashboardPage(page)
    const pim = new PIMPage(page)  


await login.loginmethod(Data.url,Data.username,Data.password)
 
   await expect(page).toHaveURL(/dashboard/);

    //Cick on PIM Menu
    await dashboard.PIMMenu()

    //wait expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList")
     await dashboard.AddEmployeelink()
    //wait expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee")
     await pim.enterdetails(Data.FirstName,Data.LastName,Data.Employeeid)
   //wait  dashboard.Employeelistlink()
   await dashboard.searchEmployee()
   

}
)
