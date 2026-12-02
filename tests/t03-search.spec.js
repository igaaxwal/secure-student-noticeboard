// T03 search
const { test, expect } = require('@playwright/test');

test('T03 - searching for CHES shows Chess club and excludes Library study group', async ({ page }) => {
  await page.goto('http://127.0.0.1:8000/');
  await page.getByLabel('Username').fill('student1');
  await page.getByLabel('Password').fill('CampusStudentDemo1!');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  const chessClub = page.getByRole('heading', { name: 'Chess club', exact: true });
  const libraryGroup = page.getByRole('heading', { name: 'Library study group', exact: true });

  await expect(chessClub).toBeVisible();
  await expect(libraryGroup).toBeVisible();

  await page.getByLabel('Search by title').fill('CHES');
  await page.getByRole('button', { name: 'Search', exact: true }).click();

  await expect(page).toHaveURL(/[?&]search=CHES(?:&|$)/);
  await expect(chessClub).toBeVisible();
  await expect(libraryGroup).toHaveCount(0);
});