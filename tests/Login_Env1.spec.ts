import {expect,test } from "@playwright/test";

import loginPage  from "../Pages/LoginPage1";
import dotenv from "dotenv"
import { env } from "process";
dotenv.config({override: true})

test('Login Test',async({page})=>{

    const login = new loginPage(page)
    await login.loginmethod(env.URL,env.USERNAME,env.PASSWORD)
}
)
