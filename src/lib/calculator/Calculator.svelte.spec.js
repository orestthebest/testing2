import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Calculator from './Calculator.svelte';

describe('Calculator.svelte', () => {
	it('shows no result before clicking', async () => {
		render(Calculator);
		await expect.element(page.getByTestId('ergebnis')).not.toBeInTheDocument();
	});

	it('shows the correct sum after clicking Addieren', async () => {
		render(Calculator);

		await page.getByLabelText('Zahl 1').fill('2');
		await page.getByLabelText('Zahl 2').fill('3');
		await page.getByRole('button', { name: 'Addieren' }).click();

		await expect.element(page.getByTestId('ergebnis')).toHaveTextContent('Ergebnis: 5');
	});

	it('does not show a wrong sum', async () => {
		render(Calculator);

		await page.getByLabelText('Zahl 1').fill('2');
		await page.getByLabelText('Zahl 2').fill('3');
		await page.getByRole('button', { name: 'Addieren' }).click();

		await expect.element(page.getByTestId('ergebnis')).not.toHaveTextContent('Ergebnis: 6');
		await expect.element(page.getByTestId('ergebnis')).not.toHaveTextContent('23');
	});
});