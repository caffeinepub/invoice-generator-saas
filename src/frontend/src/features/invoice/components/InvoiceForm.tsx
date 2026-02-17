import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import LogoUploader from './LogoUploader';
import LineItemsEditor from './LineItemsEditor';
import TotalsPanel from './TotalsPanel';
import type { CompanyDetails, ClientDetails, LineItem, Currency } from '../types';

interface InvoiceFormProps {
  company: CompanyDetails;
  client: ClientDetails;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  items: LineItem[];
  taxPercent: number;
  currency: Currency;
  onCompanyChange: (company: CompanyDetails) => void;
  onClientChange: (client: ClientDetails) => void;
  onInvoiceDateChange: (date: string) => void;
  onDueDateChange: (date: string) => void;
  onItemsChange: (items: LineItem[]) => void;
  onTaxPercentChange: (percent: number) => void;
  onCurrencyChange: (currency: Currency) => void;
}

export default function InvoiceForm({
  company,
  client,
  invoiceNumber,
  invoiceDate,
  dueDate,
  items,
  taxPercent,
  currency,
  onCompanyChange,
  onClientChange,
  onInvoiceDateChange,
  onDueDateChange,
  onItemsChange,
  onTaxPercentChange,
  onCurrencyChange,
}: InvoiceFormProps) {
  return (
    <div className="space-y-8">
      {/* Company Details */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Company Details</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="company-name">Company Name *</Label>
            <Input
              id="company-name"
              value={company.name}
              onChange={(e) => onCompanyChange({ ...company, name: e.target.value })}
              placeholder="Your Company Name"
            />
          </div>
          <div className="md:col-span-2">
            <Label>Company Logo</Label>
            <LogoUploader
              logo={company.logo}
              onLogoChange={(logo) => onCompanyChange({ ...company, logo })}
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="company-address">Address</Label>
            <Textarea
              id="company-address"
              value={company.address}
              onChange={(e) => onCompanyChange({ ...company, address: e.target.value })}
              placeholder="Street, City, State, ZIP"
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="company-email">Email</Label>
            <Input
              id="company-email"
              type="email"
              value={company.email}
              onChange={(e) => onCompanyChange({ ...company, email: e.target.value })}
              placeholder="company@example.com"
            />
          </div>
          <div>
            <Label htmlFor="company-phone">Phone</Label>
            <Input
              id="company-phone"
              type="tel"
              value={company.phone}
              onChange={(e) => onCompanyChange({ ...company, phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Client Details */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Client Details</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="client-name">Client Name *</Label>
            <Input
              id="client-name"
              value={client.name}
              onChange={(e) => onClientChange({ ...client, name: e.target.value })}
              placeholder="Client Company Name"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="client-address">Address</Label>
            <Textarea
              id="client-address"
              value={client.address}
              onChange={(e) => onClientChange({ ...client, address: e.target.value })}
              placeholder="Street, City, State, ZIP"
              rows={3}
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="client-email">Email</Label>
            <Input
              id="client-email"
              type="email"
              value={client.email}
              onChange={(e) => onClientChange({ ...client, email: e.target.value })}
              placeholder="client@example.com"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Invoice Details */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Invoice Details</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="invoice-number">Invoice Number</Label>
            <Input
              id="invoice-number"
              value={invoiceNumber}
              disabled
              className="bg-muted"
            />
          </div>
          <div>
            <Label htmlFor="currency">Currency</Label>
            <Select value={currency} onValueChange={(val) => onCurrencyChange(val as Currency)}>
              <SelectTrigger id="currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD ($)</SelectItem>
                <SelectItem value="INR">INR (₹)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="invoice-date">Invoice Date *</Label>
            <Input
              id="invoice-date"
              type="date"
              value={invoiceDate}
              onChange={(e) => onInvoiceDateChange(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="due-date">Due Date *</Label>
            <Input
              id="due-date"
              type="date"
              value={dueDate}
              onChange={(e) => onDueDateChange(e.target.value)}
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Line Items */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Items</h2>
        <LineItemsEditor items={items} onItemsChange={onItemsChange} />
      </div>

      <Separator />

      {/* Totals */}
      <TotalsPanel
        items={items}
        taxPercent={taxPercent}
        currency={currency}
        onTaxPercentChange={onTaxPercentChange}
      />
    </div>
  );
}
