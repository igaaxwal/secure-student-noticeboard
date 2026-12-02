// T01 sign in
const { test, expect } = require('@playwright/test');

const accounts = [
  { username: 'student1', password: 'CampusStudentDemo1!', role: 'student' },
  { username: 'moderator1', password: 'CampusModeratorDemo1!', role: 'moderator' },
];

for (const account of accounts) {
  test(`T01 - ${account.username} signs in as ${account.role}`, async ({ page }) => {
    await page.goto('http://127.0.0.1:8000/');
    await page.getByLabel('Username').fill(account.username);
    await page.getByLabel('Password').fill(account.password);
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();

    await expect(page.getByRole('banner')).toContainText(
      `Signed in as ${account.username} (${account.role})`
    );
    await expect(page.getByRole('heading', { name: 'Published notices' })).toBeVisible();
  });
}