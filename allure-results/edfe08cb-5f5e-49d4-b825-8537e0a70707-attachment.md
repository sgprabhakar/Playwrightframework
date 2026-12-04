# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: E2ETestcase1.spec.ts >> E2E_Employee_Create
- Location: tests\E2ETestcase1.spec.ts:12:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#username')

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [active] [ref=e23]
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.9
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1  | import {expect,test } from "@playwright/test";
  2  | 
  3  | import loginPage  from "../Pages/loginPage";
  4  | 
  5  | import Data from "../TestData/Credentials.json"
  6  | import PIMPage from "../Pages/PIMPage";
  7  | 
  8  | import DashboardPage from "../Pages/DashBoardPage";
  9  | 
  10 | 
  11 | 
  12 | test('E2E_Employee_Create',async({page})=>{
  13 | 
  14 |     const login = new loginPage(page)
  15 |     const dashboard = new DashboardPage(page)
  16 |     const pim = new PIMPage(page)   
  17 | 
  18 | 
  19 | //await login.loginmethod(Data.url,Data.username,Data.password,login.loginbutton)
  20 | await login.page.goto(Data.url)
> 21 | await login.username.fill(Data.username)
     |                      ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  22 | await login.password.fill(Data.password)    
  23 | await login.loginbutton.click()
  24 | 
  25 | }
  26 | 
  27 | 
  28 | )
  29 | 
```