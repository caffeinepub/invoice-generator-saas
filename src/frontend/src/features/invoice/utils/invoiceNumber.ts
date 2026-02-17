const INVOICE_COUNTER_KEY = 'invoice_counter';

export function generateInvoiceNumber(): string {
  const counter = getAndIncrementCounter();
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  
  return `INV-${year}${month}-${String(counter).padStart(4, '0')}`;
}

function getAndIncrementCounter(): number {
  const stored = localStorage.getItem(INVOICE_COUNTER_KEY);
  const current = stored ? parseInt(stored, 10) : 1;
  localStorage.setItem(INVOICE_COUNTER_KEY, String(current + 1));
  return current;
}
