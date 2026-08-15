import React from 'react';
import { DocumentProvider, useDocumentContext } from './context/DocumentContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DocumentVault } from './components/Vault/DocumentVault';
import { UploadModal } from './components/Vault/UploadModal';
import { ExpiryTracker } from './components/Expiry/ExpiryTracker';
import { ApplicationChecklist } from './components/Checklist/ApplicationChecklist';
import { VerificationPortal } from './components/Verification/VerificationPortal';
import { QrModal } from './components/Verification/QrModal';
import { InstitutionAdmin } from './components/Institution/InstitutionAdmin';
import { AiAssistant } from './components/AI/AiAssistant';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const MainContent = () => {
  const { activeTab, userRole, toastMessage } = useDocumentContext();

  const renderActiveView = () => {
    // If role switched to institution or recruiter, prioritize relevant views if needed
    if (userRole === 'institution' && activeTab === 'institution') {
      return <InstitutionAdmin />;
    }
    if (userRole === 'recruiter' && activeTab === 'verify') {
      return <VerificationPortal />;
    }

    switch (activeTab) {
      case 'vault':
        return <DocumentVault />;
      case 'expiry':
        return <ExpiryTracker />;
      case 'checklist':
        return <ApplicationChecklist />;
      case 'verify':
        return <VerificationPortal />;
      case 'institution':
        return <InstitutionAdmin />;
      default:
        return <DocumentVault />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom duration-200">
          <div className={`glass-panel border px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-semibold ${
            toastMessage.type === 'error'
              ? 'border-rose-500/40 text-rose-300 bg-rose-950/60'
              : toastMessage.type === 'info'
              ? 'border-indigo-500/40 text-indigo-300 bg-indigo-950/60'
              : 'border-emerald-500/40 text-emerald-300 bg-emerald-950/60'
          }`}>
            {toastMessage.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400" />
            ) : toastMessage.type === 'info' ? (
              <Info className="w-4 h-4 text-indigo-400" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            )}
            <span>{toastMessage.msg}</span>
          </div>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar />

      {/* Main Layout Grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row">
        {/* Sidebar */}
        <Sidebar />

        {/* Main View Area */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {renderActiveView()}
        </main>
      </div>

      {/* Modals & Drawers */}
      <UploadModal />
      <QrModal />
      <AiAssistant />

    </div>
  );
};

export default function App() {
  return (
    <DocumentProvider>
      <MainContent />
    </DocumentProvider>
  );
}
