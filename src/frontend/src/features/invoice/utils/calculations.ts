import type { LineItem, InvoiceTotals, Currency } from '../types';

export function calculateTotals(items: LineItem[], taxPercent: number): InvoiceTotals {
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const taxAmount = (subtotal * taxPercent) / 100;
  const total = subtotal + taxAmount;

  return {
    subtotal: roundToTwo(subtotal),
    taxAmount: roundToTwo(taxAmount),
    total: roundToTwo(total),
  };
}

export function formatCurrency(amount: number, currency: Currency): string {
  const symbol = currency === 'INR' ? '₹' : '$';
  return `${symbol}${amount.toFixed(2)}`;
}

function roundToTwo(num: number): number {
  return Math.round(num * 100) / 100;
}
