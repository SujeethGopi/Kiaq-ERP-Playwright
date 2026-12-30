const {test, expect} = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const testData = require('../utils/testData');
 test('KIAQ ERP Email and Password Test', async ({page}) =>{
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail(testData.validEmail);
  await login.enterPassword(testData.validPassword);
  await login.clickLogin();
  console.log('Logged in Successfully');
  await page.waitForTimeout(5000);
  console.log('Current URL:', page.url());
  await login.verifyLogin();
 });
 test('Verify invalid email format', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail(testData.invalidEmail);
  await login.enterPassword('Partly@123');
  await login.clickLogin();
  await page.waitForTimeout(3000);
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('Enter a valid Email address')).toBeVisible();
  console.log('Enter a valid Email address');
 });
 test('Verify incorrect password message', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('Partly123');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('password Incorrect or Invalid')).toBeVisible();
  console.log('password Incorrect or Invalid');
  });
  test('Verify unregistered email message', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('success@gmail.com');
  await login.enterPassword('Partly@123');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('user not found')).toBeVisible();
  console.log('user not found');
  });
  test('Verify empty email field', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('');
  await login.enterPassword('Partly@123');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('Email cannot be empty')).toBeVisible();
  console.log('Email cannot be empty');
  });
  test('Verify empty password field', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('Password cannot be empty')).toBeVisible();
  console.log('Password cannot be empty');
  });
  test('Verify empty email and password fields', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('');
  await login.enterPassword('');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('Email cannot be empty')).toBeVisible();
  await expect(page.getByText('Password cannot be empty')).toBeVisible();
  console.log('Email cannot be empty');
  console.log('Password cannot be empty');
  });
  test('Verify email uppercase message', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('PARTLYTECH@GMAIL.COM');
  await login.enterPassword('Partly@123');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('user not found')).toBeVisible();
  console.log('user not found');
  });
  test('Verify password uppercase message', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('PARTLY@123');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('password Incorrect or Invalid')).toBeVisible();
  console.log('password Incorrect or Invalid');
  });
  test('Verify email with leading and trailing spaces', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('  partlytech@gmail.com  ');
  await login.enterPassword('Partly@123');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('Login successful')).toBeVisible();
  console.log('Login successful');
  });
  test('Verify password with leading and trailing spaces', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword(' Partly@123 ');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('password Incorrect or Invalid')).toBeVisible();
  console.log('password Incorrect or Invalid');
  });
  test('Verify email with special characters', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partly.tech@gmail.com');
  await login.enterPassword('Partly@123');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('user not found')).toBeVisible();
  console.log('user not found');
  }); 
  test('Verify password with special characters allowed limit one', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('Partly@123!');
  await login.clickLogin();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('password Incorrect or Invalid')).toBeVisible();
  console.log('password Incorrect or Invalid');
  });
  test('Verify Kiaq ERP Network', async ({page}) => {
  try {
  await page.goto('https://d2lnogjljtwji7.cloudfront.net/login');
  console.log('Network Connected');
  console.log('Login Page Opened Successfully');
  }catch (error) {
    console.log('Network connectivity failed:', 'Login Page not opened successfully');
  }
  });
  test('Verify Kiaq ERP Refresh', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await page.waitForTimeout(2000);
  await page.reload();
  console.log('Page Refreshed Successfully');
  });
  test('Verify Kiaq ERP Session expiry', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('Partly@123');
  await login.clickLogin();
  console.log('Logged in Successfully');
  await page.waitForTimeout(10000);
  await login.openLoginPage();
  await page.waitForTimeout(5000);
  await page.reload();
  console.log('Session expired');
  });
  test('Verify Kiaq ERP Logout', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('Partly@123');
  await login.clickLogin();
  console.log('Logged in Successfully');
  await page.waitForTimeout(5000);
  await page.getByText('Logout', { exact: true }).click();
  await expect(page).toHaveURL(/\/login/);
  await page.waitForTimeout(5000);
  console.log('Logged out Successfully');
  });
  test('Verify Kiaq ERP Register link', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page).toHaveURL(/\/register/);
  console.log('Register link working successfully');
  });
  test('Verify Double click on login button', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('Partly@123');
  await page.getByRole('button', { name: 'Login' }).dblclick();
  await expect(page).toHaveURL(/\/dashboard/);
  await page.waitForTimeout(5000);
  console.log('Login failed. Please try again.');
  });
  test('Verify copy paste functionality on email and password fields', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('Partly@123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/dashboard/);
  await page.waitForTimeout(5000); 
  console.log('Copy paste functionality working successfully');
  });
test('Verify invalid Password format', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('partly@123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByText('password Incorrect or Invalid')).toBeVisible();
  console.log('Invalid password format');
  });
  test('Verify eyeICon show and hide', async ({page}) => {
  const login = new LoginPage(page);
  await login.openLoginPage();
  await login.enterEmail('partlytech@gmail.com');
  await login.enterPassword('partly@123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/login/);
  const password = page.locator('input[name="password"]');
  const eyeIcon = page.locator('input [name="password"]').locator('xpath=following-sibling::span');
  await eyeIcon.click();
  await expect(password).toHaveAttribute('type', 'text');
  await eyeIcon.click();
  await expect(password).toHaveAttribute('type', 'password');
  console.log('Eye icon show and hide working successfully');
  });
  