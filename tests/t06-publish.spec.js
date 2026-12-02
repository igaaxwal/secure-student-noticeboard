// T06 Publish
const { test, expect } = require('@playwright/test');

test('T06 - a previewed notice is published once and is visible to the moderator', async ({ page, context }) => {
  const boardUrl = 'http://127.0.0.1:8000/';
  const title = `T06 Playwright ${Date.now()}`;
  const message = 'The study group meets at 3 pm.';

  await page.goto(boardUrl);
  await page.getByLabel('Username').fill('student1');
  await page.getByLabel('Password').fill('CampusStudentDemo1!');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  await page.getByLabel('Title', { exact: true }).fill(title);
  await page.getByLabel('Message', { exact: true }).fill(message);
  await page.getByRole('button', { name: 'Preview notice', exact: true }).click();

 const previewHeading = page.getByRole('heading', { name: 'Notice preview', exact: true });
 await expect(previewHeading).toBeVisible();
 await expect(previewHeading.locator('xpath=following::p[1]')).toHaveText(title);
 await expect(previewHeading.locator('xpath=following::p[2]')).toHaveText(message);

  const secondTab = await context.newPage();
  await secondTab.goto(boardUrl);
  await expect(secondTab.getByRole('heading', { name: 'Published notices' })).toBeVisible();
  await expect(secondTab.getByRole('heading', { name: title, exact: true })).toHaveCount(0);

  await page.getByRole('button', { name: 'Publish this notice', exact: true }).click();
  const publishedNotice = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: title, exact: true }),
  });

  await expect(publishedNotice).toBeVisible();
  await page.reload();
  await expect(publishedNotice).toHaveCount(1);

  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await page.getByLabel('Username').fill('moderator1');
  await page.getByLabel('Password').fill('CampusModeratorDemo1!');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  await expect(page.getByRole('banner')).toContainText('moderator1 (moderator)');
  await expect(publishedNotice).toBeVisible();
  await expect(publishedNotice.getByText(message, { exact: true })).toBeVisible();
});