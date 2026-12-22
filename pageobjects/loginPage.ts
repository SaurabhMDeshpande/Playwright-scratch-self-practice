import {test,expect,Locator,Page} from '@playwright/test';

export class LoginPage{
     page: Page;
     username: Locator;
     password: Locator;
     loginButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#log-in');
    }

    async login(username: string, password: string){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}