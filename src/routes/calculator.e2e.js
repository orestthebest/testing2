import { expect, test } from '@playwright/test';

test.describe('Rechner: right tests', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/');
	});

	test('page shows heading, two inputs and button', async ({ page }) => {
		await expect(page.getByRole('heading', { name: 'Rechner' })).toBeVisible();
		await expect(page.getByLabel('Zahl 1')).toBeVisible();
		await expect(page.getByLabel('Zahl 2')).toBeVisible();
		await expect(page.getByRole('button', { name: 'Addieren' })).toBeVisible();
	});

	test('no result before clicking', async ({ page }) => {
		await expect(page.getByTestId('ergebnis')).toHaveCount(0);
	});

	test('adds two positive numbers', async ({ page }) => {
		await page.getByLabel('Zahl 1').fill('7');
		await page.getByLabel('Zahl 2').fill('8');
		await page.getByRole('button', { name: 'Addieren' }).click();
		await expect(page.getByTestId('ergebnis')).toHaveText('Ergebnis: 15');
	});

	test('adds negative numbers', async ({ page }) => {
		await page.getByLabel('Zahl 1').fill('-5');
		await page.getByLabel('Zahl 2').fill('3');
		await page.getByRole('button', { name: 'Addieren' }).click();
		await expect(page.getByTestId('ergebnis')).toHaveText('Ergebnis: -2');
	});

	test('empty boxes count as 0', async ({ page }) => {
		await page.getByLabel('Zahl 1').fill('');
		await page.getByLabel('Zahl 2').fill('4');
		await page.getByRole('button', { name: 'Addieren' }).click();
		await expect(page.getByTestId('ergebnis')).toHaveText('Ergebnis: 4');
	});

	test('result updates on second calculation', async ({ page }) => {
		await page.getByLabel('Zahl 1').fill('1');
		await page.getByLabel('Zahl 2').fill('1');
		await page.getByRole('button', { name: 'Addieren' }).click();
		await expect(page.getByTestId('ergebnis')).toHaveText('Ergebnis: 2');

		await page.getByLabel('Zahl 1').fill('10');
		await page.getByRole('button', { name: 'Addieren' }).click();
		await expect(page.getByTestId('ergebnis')).toHaveText('Ergebnis: 11');
	});

	// false results must NOT appear
	test('does not concatenate like text', async ({ page }) => {
		await page.getByLabel('Zahl 1').fill('7');
		await page.getByLabel('Zahl 2').fill('8');
		await page.getByRole('button', { name: 'Addieren' }).click();
		await expect(page.getByTestId('ergebnis')).not.toHaveText('Ergebnis: 78');
	});

	// expected to fail, so it counts as passed
	test.fail('wrong expectation fails', async ({ page }) => {
		await page.getByLabel('Zahl 1').fill('2');
		await page.getByLabel('Zahl 2').fill('2');
		await page.getByRole('button', { name: 'Addieren' }).click();
		await expect(page.getByTestId('ergebnis')).toHaveText('Ergebnis: 5', { timeout: 1000 });
	});
});