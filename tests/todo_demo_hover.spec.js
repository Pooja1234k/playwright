import { test, expect } from '@playwright/test';

test('hover reveals delete button', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await expect(page.locator('h3')).toBeVisible();

  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('go for walk');
  await page.getByTestId('text-input').press('Enter');

  const addedItem = page.getByRole('listitem').filter({ hasText: 'go for walk' });
  await addedItem.hover();
  await expect(addedItem.getByTestId('todo-item-button')).toBeVisible();
});
