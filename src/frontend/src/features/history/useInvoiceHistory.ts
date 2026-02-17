import { useState, useEffect } from 'react';
import { getInvoiceHistory, deleteInvoice as deleteInvoiceFromStorage } from './storage';
import type { Invoice } from '../invoice/types';

export function useInvoiceHistory() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadInvoices = () => {
    setIsLoading(true);
    const history = getInvoiceHistory();
    setInvoices(history);
    setIsLoading(false);
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  const deleteInvoice = (id: string) => {
    deleteInvoiceFromStorage(id);
    loadInvoices();
  };

  const refresh = () => {
    loadInvoices();
  };

  return {
    invoices,
    isLoading,
    deleteInvoice,
    refresh,
  };
}
