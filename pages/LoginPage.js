const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page){
        this.page = page;  
    this.email = page.locator('input[placeholder="Enter email"]:visible');
    this.password = page.locator('input[placeholder="Enter password"]:visible');
    this.loginButton = page.getByRole('button', {name:/login|sign in/i});
}

async openLoginPage(){
    await this.page.goto('https://d2lnogjljtwji7.cloudfront.net/login');
}
async enterEmail(){
    await this.email.fill('partlytech@gmail.com');
}
async enterPassword(){
    await this.password.fill('Partly@123');
} 
async verifyLogin(){
    await expect(this.page).toHaveURL(/dashboard/i, {timeout:30000});
}
async clickLogin(){
    await this.loginButton.waitFor({state:'visible', timeout: 15000});
    await this.loginButton.click();
} 
} 
module.exports = LoginPage;