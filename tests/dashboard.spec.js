//dashboard.spec.js
import { test } from '@playwright/test';
import { setupTestEnvironment } from '../config/browserManager.js';
import { DashboardPage } from '../pages/DashboardPage.js';

test('Dashboard: verify header and click detail', async () => {
  const { page, context } = await setupTestEnvironment();
  const dashboardPage = new DashboardPage(page);

  await dashboardPage.navigateTo();
  await dashboardPage.verifyDashboardHeader();
  await dashboardPage.clickDetailButton();

  await context.close();
});
