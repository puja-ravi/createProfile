import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://puja-ravi.github.io/createprofileform/');
  await page.getByRole('textbox', { name: 'Full Name' }).click();
  await page.getByRole('textbox', { name: 'Full Name' }).fill('puja');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('puja.kumari@gmail.com');
  await page.getByRole('textbox', { name: 'Phone' }).click();
  await page.getByRole('textbox', { name: 'Phone' }).fill('2987349380');
  await page.getByRole('textbox', { name: 'Address' }).click();
  await page.getByRole('textbox', { name: 'Address' }).fill('delhi');
  await page.getByRole('textbox', { name: 'Education' }).click();
  await page.getByRole('textbox', { name: 'Education' }).fill('MCA');
  await page.getByRole('textbox', { name: 'Experience' }).click();
  await page.getByRole('textbox', { name: 'Experience' }).fill('10');
  await page.getByLabel('Primary Skill').selectOption('JavaScript');
  await page.getByRole('button', { name: 'Upload Resume (PDF)' }).click();
  await page.getByRole('button', { name: 'Upload Resume (PDF)' }).setInputFiles('Resume.pdf');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Submit Profile' }).click();
});