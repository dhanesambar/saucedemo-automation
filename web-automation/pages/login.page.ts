
import { type Page, type Locator } from '@playwright/test';

import { loginLocator } from '../locators/login.locator';
import { globalLocator } from '../locators/global.locator';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly appLogo: Locator;
  readonly pageTitle: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = loginLocator.username(page);
    this.passwordInput = loginLocator.password(page);
    this.loginButton = loginLocator.loginButton(page);
    this.errorMessage = loginLocator.errorMessage(page);
    this.appLogo = globalLocator.appLogo(page);
    this.pageTitle = globalLocator.pageTitle(page);
  }

  async goto() {
    await this.page.goto('/');
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }
  
}