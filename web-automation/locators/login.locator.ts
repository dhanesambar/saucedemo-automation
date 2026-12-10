import { type Page } from '@playwright/test';

export const loginLocator = {
  username: (page: Page) => page.getByPlaceholder('Username'),
  password: (page: Page) => page.getByPlaceholder('Password'),
  loginButton: (page: Page) => page.getByRole('button', { name: 'Login' }),

  errorMessage: (page: Page) => page.getByRole('alert'),
};