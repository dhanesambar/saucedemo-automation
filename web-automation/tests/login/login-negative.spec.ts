import { test, expect } from '../../fixtures';
import { invalidUser, users } from '../../test-data/users';

test('User login as standard_user with invalid password', async ({ page, loginPage }) => {

  await test.step('User access login page', async () => {
    await loginPage.goto();
  });

  await test.step('User input username', async () => {
    await loginPage.enterUsername(users.standard.username);
  });

  await test.step('User input password', async () => {
    await loginPage.enterPassword(invalidUser.password);
  });

  await test.step('User click login button', async () => {
    await loginPage.clickLogin();
  });

  await test.step('Error Message Displayed', async () => {
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
  });


});