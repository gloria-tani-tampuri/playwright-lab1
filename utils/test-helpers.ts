import { SummaryPrices } from '../types';

export class TestHelpers {
  static verifySorting(array: number[], order: 'asc' | 'desc' = 'asc'): boolean {
    for (let i = 0; i < array.length - 1; i++) {
      if (order === 'asc') {
        if (array[i] > array[i + 1]) return false;
      } else {
        if (array[i] < array[i + 1]) return false;
      }
    }
    return true;
  }

  static calculateExpectedTotal(items: number[]): SummaryPrices {
    const subtotal = items.reduce((sum, price) => sum + price, 0);
    const tax = parseFloat((subtotal * 0.08).toFixed(2));
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }

  static async verifyPricesMatch(actual: SummaryPrices, expected: SummaryPrices): Promise<void> {
    const expect = (await import('@playwright/test')).expect;
    expect(actual.subtotal).toBe(expected.subtotal);
    expect(actual.tax).toBe(expected.tax);
    expect(actual.total).toBe(expected.total);
  }
}