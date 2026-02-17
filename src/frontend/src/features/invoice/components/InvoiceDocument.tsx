import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { calculateTotals, formatCurrency } from '../utils/calculations';
import type { Invoice } from '../types';

interface InvoiceDocumentProps {
  invoice: Invoice;
}

export default function InvoiceDocument({ invoice }: InvoiceDocumentProps) {
  const totals = calculateTotals(invoice.items, invoice.taxPercent);

  return (
    <div id="invoice-document" className="bg-white shadow-lg rounded-lg p-8 md:p-12 invoice-print">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          {invoice.company.logo && (
            <img src={invoice.company.logo} alt="Company logo" className="h-16 w-auto mb-4" />
          )}
          <h1 className="text-3xl font-bold text-gray-900">{invoice.company.name}</h1>
          <div className="text-sm text-gray-600 mt-2 whitespace-pre-line">
            {invoice.company.address}
          </div>
          {invoice.company.email && (
            <div className="text-sm text-gray-600">{invoice.company.email}</div>
          )}
          {invoice.company.phone && (
            <div className="text-sm text-gray-600">{invoice.company.phone}</div>
          )}
        </div>
        <div className="text-right">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">INVOICE</h2>
          <div className="text-sm space-y-1">
            <div>
              <span className="font-semibold">Invoice #:</span> {invoice.invoiceNumber}
            </div>
            <div>
              <span className="font-semibold">Date:</span> {new Date(invoice.invoiceDate).toLocaleDateString()}
            </div>
            <div>
              <span className="font-semibold">Due Date:</span> {new Date(invoice.dueDate).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>

      <Separator className="my-6" />

      {/* Bill To */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Bill To</h3>
        <div className="text-gray-900">
          <div className="font-semibold text-lg">{invoice.client.name}</div>
          <div className="text-sm text-gray-600 mt-1 whitespace-pre-line">
            {invoice.client.address}
          </div>
          {invoice.client.email && (
            <div className="text-sm text-gray-600">{invoice.client.email}</div>
          )}
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold text-gray-900">Item</TableHead>
              <TableHead className="font-semibold text-gray-900 text-center">Quantity</TableHead>
              <TableHead className="font-semibold text-gray-900 text-right">Price</TableHead>
              <TableHead className="font-semibold text-gray-900 text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoice.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="text-gray-900">{item.name}</TableCell>
                <TableCell className="text-center text-gray-900">{item.quantity}</TableCell>
                <TableCell className="text-right text-gray-900">
                  {formatCurrency(item.price, invoice.currency)}
                </TableCell>
                <TableCell className="text-right text-gray-900 font-medium">
                  {formatCurrency(item.quantity * item.price, invoice.currency)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Totals */}
      <div className="flex justify-end">
        <div className="w-64 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium text-gray-900">{formatCurrency(totals.subtotal, invoice.currency)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax ({invoice.taxPercent}%):</span>
            <span className="font-medium text-gray-900">{formatCurrency(totals.taxAmount, invoice.currency)}</span>
          </div>
          <Separator />
          <div className="flex justify-between text-lg font-bold">
            <span className="text-gray-900">Total:</span>
            <span className="text-blue-600">{formatCurrency(totals.total, invoice.currency)}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
        <p>Thank you for your business!</p>
      </div>
    </div>
  );
}
