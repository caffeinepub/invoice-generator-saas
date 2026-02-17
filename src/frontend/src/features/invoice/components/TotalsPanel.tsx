import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { calculateTotals, formatCurrency } from '../utils/calculations';
import type { LineItem, Currency } from '../types';

interface TotalsPanelProps {
  items: LineItem[];
  taxPercent: number;
  currency: Currency;
  onTaxPercentChange: (percent: number) => void;
}

export default function TotalsPanel({ items, taxPercent, currency, onTaxPercentChange }: TotalsPanelProps) {
  const totals = calculateTotals(items, taxPercent);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Totals</h2>
      <div className="bg-muted/30 rounded-lg p-6 space-y-4 max-w-md ml-auto">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Subtotal:</span>
          <span className="font-semibold">{formatCurrency(totals.subtotal, currency)}</span>
        </div>
        <div className="flex justify-between items-center gap-4">
          <Label htmlFor="tax-percent" className="text-muted-foreground">Tax (%):</Label>
          <div className="flex items-center gap-2">
            <Input
              id="tax-percent"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={taxPercent}
              onChange={(e) => onTaxPercentChange(parseFloat(e.target.value) || 0)}
              className="w-20 text-right"
            />
            <span className="font-semibold w-24 text-right">{formatCurrency(totals.taxAmount, currency)}</span>
          </div>
        </div>
        <Separator />
        <div className="flex justify-between items-center text-lg">
          <span className="font-bold">Total:</span>
          <span className="font-bold text-primary">{formatCurrency(totals.total, currency)}</span>
        </div>
      </div>
    </div>
  );
}
