import { type Page } from '@playwright/test';

export const globalLocator = {
  appLogo: (page: Page) => page.getByText('Swag Labs', { exact: true }),
  pageTitle: (page: Page) => page.getByTestId('title'),
};