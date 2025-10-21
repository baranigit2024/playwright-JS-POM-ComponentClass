//myInfor.spec.js
import { test } from '@playwright/test';
import { setupTestEnvironment } from '../config/browserManager.js';
import { RecruitmentPage } from '../pages/RecruitmentPage.js';

test('recruitment page: verify header and click edit', async () => {
  const { page, context } = await setupTestEnvironment();
  const recruitmentPage = new RecruitmentPage(page);

  await recruitmentPage.navigateTo();
  await recruitmentPage.verifyRecruitmentPageHeader();
  await recruitmentPage.searchCanditate();

  await context.close();
});
