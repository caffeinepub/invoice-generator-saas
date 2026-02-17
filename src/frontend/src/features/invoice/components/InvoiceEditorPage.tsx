import { useState, useEffect } from 'react';
import { FileText, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import InvoiceForm from './InvoiceForm';
import type { Invoice, CompanyDetails, ClientDetails, LineItem } from '../types';
import { generateInvoiceNumber } from '../utils/invoiceNumber';

interface InvoiceEditorPageProps {
  initialInvoice: Invoice | null;
  mode: 'new' | 'duplicate' | 'view';
  onPreview: (invoice: Invoice) => void;
  onCancel: () => void;
}

export default function InvoiceEditorPage({ initialInvoice, mode, onPreview, onCancel }: InvoiceEditorPageProps) {
  const [company, setCompany] = useState<CompanyDetails>({
    name: '',
    logo: undefined,
    address: '',
    email: '',
    phone: '',
  });
  const [client, setClient] = useState<ClientDetails>({
    name: '',
    address: '',
    email: '',
  });
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoiceDate, setInvoiceDate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [items, setItems] = useState<LineItem[]>([]);
  const [taxPercent, setTaxPercent] = useState(0);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('USD');

  useEffect(() => {
    if (initialInvoice && mode === 'duplicate') {
      setCompany(initialInvoice.company);
      setClient(initialInvoice.client);
      setInvoiceNumber(generateInvoiceNumber());
      setInvoiceDate(new Date().toISOString().split('T')[0]);
      setDueDate('');
      setItems(initialInvoice.items.map(item => ({ ...item, id: crypto.randomUUID() })));
      setTaxPercent(initialInvoice.taxPercent);
      setCurrency(initialInvoice.currency);
    } else if (mode === 'new') {
      setInvoiceNumber(generateInvoiceNumber());
      setInvoiceDate(new Date().toISOString().split('T')[0]);
    }
  }, [initialInvoice, mode]);

  const handlePreview = () => {
    const invoice: Invoice = {
      id: crypto.randomUUID(),
      invoiceNumber,
      invoiceDate,
      dueDate,
      company,
      client,
      items,
      taxPercent,
      currency,
      createdAt: new Date().toISOString(),
    };
    onPreview(invoice);
  };

  const isValid = company.name && client.name && items.length > 0 && invoiceDate && dueDate;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <header className="bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Invoice Generator</h1>
                <p className="text-sm text-muted-foreground">
                  {mode === 'duplicate' ? 'Duplicate Invoice' : 'Create New Invoice'}
                </p>
              </div>
            </div>
            <Button variant="ghost" onClick={onCancel}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Card className="p-6 md:p-8">
          <InvoiceForm
            company={company}
            client={client}
            invoiceNumber={invoiceNumber}
            invoiceDate={invoiceDate}
            dueDate={dueDate}
            items={items}
            taxPercent={taxPercent}
            currency={currency}
            onCompanyChange={setCompany}
            onClientChange={setClient}
            onInvoiceDateChange={setInvoiceDate}
            onDueDateChange={setDueDate}
            onItemsChange={setItems}
            onTaxPercentChange={setTaxPercent}
            onCurrencyChange={setCurrency}
          />

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={handlePreview} disabled={!isValid} size="lg">
              Preview Invoice
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
