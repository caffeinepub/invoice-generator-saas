import type { Invoice } from '../invoice/types';

const STORAGE_KEY = 'invoice_history';

export function getInvoiceHistory(): Invoice[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to load invoice history:', error);
    return [];
  }
}

export function saveInvoice(invoice: Invoice): void {
  try {
    const history = getInvoiceHistory();
    const existingIndex = history.findIndex(inv => inv.id === invoice.id);
    
    if (existingIndex >= 0) {
      history[existingIndex] = invoice;
    } else {
      history.unshift(invoice);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to save invoice:', error);
    throw new Error('Failed to save invoice to history');
  }
}

export function deleteInvoice(id: string): void {
  try {
    const history = getInvoiceHistory();
    const filtered = history.filter(inv => inv.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete invoice:', error);
    throw new Error('Failed to delete invoice');
  }
}
