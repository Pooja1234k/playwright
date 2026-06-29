import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await expect(page.locator('h3')).toBeVisible();

  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('buy groceries');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('go for walk');
  await page.getByTestId('text-input').press('Enter');
  const addedItem = page.getByRole('listitem').filter({ hasText: 'go for walk' });
  await expect(addedItem).toBeVisible();
  await addedItem.hover();
  await expect(addedItem.getByTestId('todo-item-button')).toBeVisible();

  await addedItem.getByTestId('todo-item-label').click();
  await addedItem.getByTestId('todo-item-toggle').check();
  await expect(page.getByRole('button', { name: 'Clear completed' })).toBeVisible();

  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('play');
  await page.getByTestId('text-input').press('Enter');
  const playItem = page.getByRole('listitem').filter({ hasText: 'play' });
  await playItem.hover();
  await expect(playItem.getByRole('button', { name: 'Delete todo' })).toBeVisible();

  await playItem.getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page.getByTestId('todo-list')).toContainText('go for walk');
  await page.getByRole('button', { name: 'Clear completed' }).click();
});