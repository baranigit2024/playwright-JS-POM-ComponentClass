//myInfor.spec.js
import { test } from '@playwright/test';
import { setupTestEnvironment } from '../config/browserManager.js';
import { InfoPage } from '../pages/InfoPage.js';

test('Info page: verify header and click edit', async () => {
  const { page, context } = await setupTestEnvironment();
  const infoPage = new InfoPage(page);

  await infoPage.navigateTo();
  await infoPage.verifyInfoHeader();
  await infoPage.clickEditButton();

  await context.close();
});
