import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://puja-ravi.github.io/createprofileform/');
  await page.getByRole('textbox', { name: 'Full Name' }).click();
  await page.getByRole('textbox', { name: 'Full Name' }).fill('jhon');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('jhon@email.com');
  await page.getByLabel('Primary Skill').selectOption('SQL');
  await page.getByRole('button', { name: 'Submit Profile' }).click();
  await page.getByText('Address').click();
});