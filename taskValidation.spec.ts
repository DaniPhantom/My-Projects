import { test, expect } from '@playwright/test';

const scenarios = [
  { id: 'TC001', app: 'Main web application development', column: 'To Do', task: 'Implement user authentication', tags: ['Feature', 'High Priority']},
  { id: 'TC002', app: 'Main web application development', column: 'To Do', task: 'Fix navigation bug', tags: ['Bug']},
  { id: 'TC003', app: 'Main web application development', column: 'In Progress', task: 'Design system updates', tags: ['Design']},
  { id: 'TC004', app: 'Mobile Application', column: 'To Do', task: 'Push notification system', tags: ['Feature']},
  { id: 'TC005', app: 'Mobile Application', column: 'In Progress', task: 'Offline mode', tags: ['Feature', 'High Priority']},
  { id: 'TC006', app: 'Mobile Application', column: 'Done', task: 'App icon design', tags: ['Design']},
  // Add more scenarios as needed
];

test.beforeEach(async ({ page }) => {
  // Navigate to the base URL and log in
  await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  await page.getByLabel('Username').fill('admin');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();
 // Optionally wait for a selector that confirms successful login
  await page.waitForSelector('h1 >> text=Projects');
});

for (const scenario of scenarios) {
  test(`${scenario.id} - Verify task "${scenario.task}" in ${scenario.app}`, async ({ page }) => {
    // Navigate to the project board by clicking its name
  
    await page.getByRole('button', { 
  name: new RegExp(scenario.app, 'i') 
}).click();

    // Select the column section by its heading text
    const columnSection = page.locator(`h2:has-text("${scenario.column}")`).locator('..');

    // Find the task card by matching its title within the column
    const taskCard = columnSection.locator(`.bg-white.p-4:has(h3:has-text("${scenario.task}"))`);

    // Assert the task title is correct
    await expect(taskCard.locator('h3')).toHaveText(scenario.task);

    // Assert each expected tag is visible within this task card
    for (const tag of scenario.tags) {
      await expect(taskCard.locator(`span:has-text("${tag}")`)).toBeVisible();
    }
  });
}
