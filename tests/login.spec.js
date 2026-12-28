const {test, expect} = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
test('KIAQ ERP Email and Password Test', async ({page}) =>{

  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail();
  await login.enterPassword();
  console.log('Email and password entered');
  await login.clickLogin();
  await page.waitForTimeout(5000);
  console.log('Current URL:', page.url());
  await login.verifyLogin();
 });
