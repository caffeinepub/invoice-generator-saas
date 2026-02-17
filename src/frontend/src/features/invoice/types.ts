export type Currency = 'INR' | 'USD';

export interface LineItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface CompanyDetails {
  name: string;
  logo?: string;
  address: string;
  email: string;
  phone: string;
}

export interface ClientDetails {
  name: string;
  address: string;
  email: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  company: CompanyDetails;
  client: ClientDetails;
  items: LineItem[];
  taxPercent: number;
  currency: Currency;
  createdAt: string;
}

export interface InvoiceTotals {
  subtotal: number;
  taxAmount: number;
  total: number;
}
