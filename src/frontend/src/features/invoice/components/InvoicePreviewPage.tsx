import { useState } from 'react';
import { ArrowLeft, Download, Save, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import InvoiceDocument from './InvoiceDocument';
import { generatePDF } from '../utils/pdf';
import { saveInvoice } from '../../history/storage';
import type { Invoice } from '../types';

interface InvoicePreviewPageProps {
  invoice: Invoice;
  onBack: () => void;
  onBackToDashboard: () => void;
}

export default function InvoicePreviewPage({ invoice, onBack, onBackToDashboard }: InvoicePreviewPageProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await generatePDF('invoice-document', `${invoice.invoiceNumber}.pdf`);
      
      // Auto-save to history on download
      if (!isSaved) {
        saveInvoice(invoice);
        setIsSaved(true);
      }
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      alert('Failed to open print dialog. Please try again or check your browser settings.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSave = () => {
    saveInvoice(invoice);
    setIsSaved(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <header className="bg-white border-b border-border shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Edit
            </Button>
            <div className="flex gap-2">
              {!isSaved && (
                <Button variant="outline" onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Save to History
                </Button>
              )}
              <Button onClick={handleDownload} disabled={isDownloading}>
                <Printer className="h-4 w-4 mr-2" />
                {isDownloading ? 'Opening...' : 'Print / Save as PDF'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <Alert>
            <Download className="h-4 w-4" />
            <AlertDescription>
              Click "Print / Save as PDF" to open your browser's print dialog. 
              From there, you can save the invoice as a PDF or print it directly.
            </AlertDescription>
          </Alert>

          <InvoiceDocument invoice={invoice} />
          
          {isSaved && (
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Invoice saved to history! You can view it anytime from the dashboard.
              </p>
              <Button variant="outline" onClick={onBackToDashboard}>
                Go to Dashboard
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
