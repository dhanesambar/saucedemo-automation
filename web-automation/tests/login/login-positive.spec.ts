import { test, expect } from '../../fixtures';
import { users } from '../../test-data/users';

test('User login as standard_user with valid password', async ({ page, loginPage }) => {

  await test.step('User access login page', async () => {
    await loginPage.goto();
  });

  await test.step('User input username', async () => {
    await loginPage.enterUsername(users.standard.username);
  });

  await test.step('User input password', async () => {
    await loginPage.enterPassword(users.standard.password);
  });

  await test.step('User click login button', async () => {
    await loginPage.clickLogin();
  });

  await test.step('User redirect to Inventory Page', async () => {
    await expect(page).toHaveURL(/inventory/);
    await expect(loginPage.appLogo).toHaveText('Swag Labs');
    await expect(loginPage.pageTitle).toHaveText('Products');
  });
  
});