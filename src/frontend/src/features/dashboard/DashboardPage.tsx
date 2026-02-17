import { FileText, Plus, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import InvoiceHistoryList from './InvoiceHistoryList';
import type { Invoice } from '../invoice/types';

interface DashboardPageProps {
  onCreateNew: () => void;
  onEditInvoice: (invoice: Invoice, mode: 'duplicate' | 'view') => void;
}

export default function DashboardPage({ onCreateNew, onEditInvoice }: DashboardPageProps) {
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'invoice-generator'
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <FileText className="h-10 w-10 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">Invoice Generator</h1>
              <p className="text-muted-foreground">Create professional invoices in minutes</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Free Invoice Generator
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create, preview, and download professional invoices instantly. No login required, completely free to use.
          </p>
          <Button size="lg" onClick={onCreateNew} className="text-lg px-8 py-6 h-auto">
            <Plus className="h-6 w-6 mr-2" />
            Create New Invoice
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Easy to Use
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Simple, intuitive interface to create professional invoices in minutes
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                PDF Export
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Download your invoices as high-quality PDF files ready to send
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Local History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Save invoices locally in your browser for quick access anytime
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Invoice History */}
        <InvoiceHistoryList onEditInvoice={onEditInvoice} />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1">
            © {new Date().getFullYear()} Invoice Generator. Built with{' '}
            <Heart className="h-4 w-4 text-red-500 fill-red-500" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
