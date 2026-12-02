import { describe, it, expect } from 'vitest';
import { add } from './add.js';

describe('add', () => {
	// right results
	it('adds two positive numbers', () => {
		expect(add(2, 3)).toBe(5);
	});

	it('adds negative numbers', () => {
		expect(add(-4, -6)).toBe(-10);
	});

	it('adds decimals', () => {
		expect(add(0.1, 0.2)).toBeCloseTo(0.3);
	});

	// false results must NOT come out
	it('does not return a wrong result', () => {
		expect(add(2, 3)).not.toBe(6);
	});

	it('does not concatenate like strings', () => {
		expect(add(1, 2)).not.toBe(12);
	});

	// a test that is EXPECTED to fail (shows as passed because it fails)
	it.fails('wrong expectation fails', () => {
		expect(add(2, 2)).toBe(5);
	});
});