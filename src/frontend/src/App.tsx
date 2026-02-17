import { useState } from 'react';
import DashboardPage from './features/dashboard/DashboardPage';
import InvoiceEditorPage from './features/invoice/components/InvoiceEditorPage';
import InvoicePreviewPage from './features/invoice/components/InvoicePreviewPage';
import type { Invoice } from './features/invoice/types';

type View = 'dashboard' | 'editor' | 'preview';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [currentInvoice, setCurrentInvoice] = useState<Invoice | null>(null);
  const [editMode, setEditMode] = useState<'new' | 'duplicate' | 'view'>('new');

  const handleCreateNew = () => {
    setCurrentInvoice(null);
    setEditMode('new');
    setCurrentView('editor');
  };

  const handleEditInvoice = (invoice: Invoice, mode: 'duplicate' | 'view') => {
    setCurrentInvoice(invoice);
    setEditMode(mode);
    setCurrentView(mode === 'view' ? 'preview' : 'editor');
  };

  const handlePreview = (invoice: Invoice) => {
    setCurrentInvoice(invoice);
    setCurrentView('preview');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setCurrentInvoice(null);
  };

  const handleBackToEdit = () => {
    setCurrentView('editor');
  };

  return (
    <div className="min-h-screen bg-background">
      {currentView === 'dashboard' && (
        <DashboardPage
          onCreateNew={handleCreateNew}
          onEditInvoice={handleEditInvoice}
        />
      )}
      {currentView === 'editor' && (
        <InvoiceEditorPage
          initialInvoice={currentInvoice}
          mode={editMode}
          onPreview={handlePreview}
          onCancel={handleBackToDashboard}
        />
      )}
      {currentView === 'preview' && currentInvoice && (
        <InvoicePreviewPage
          invoice={currentInvoice}
          onBack={editMode === 'view' ? handleBackToDashboard : handleBackToEdit}
          onBackToDashboard={handleBackToDashboard}
        />
      )}
    </div>
  );
}

export default App;
