import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';


type MyFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  
  context: async ({ context, browserName }, use) => {
    if (browserName === 'chromium') {
      await context.grantPermissions(['local-network-access']);
    }
    await use(context);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

});

export { expect } from '@playwright/test';