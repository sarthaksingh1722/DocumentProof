import React from 'react';
import { useDocumentContext } from '../context/DocumentContext';
import { 
  FolderLock, 
  Clock, 
  CheckSquare, 
  QrCode, 
  Building2, 
  ShieldCheck,
  Zap
} from 'lucide-react';

export const Sidebar = () => {
  const { 
    activeTab, 
    setActiveTab, 
    userRole,
    documents
  } = useDocumentContext();

  const expiringCount = documents.filter(d => d.status === 'EXPIRING_SOON' || d.status === 'EXPIRED').length;

  const navItems = [
    {
      id: 'vault',
      label: 'Smart Vault',
      icon: FolderLock,
      badge: documents.length,
      visibleFor: ['student', 'recruiter', 'institution']
    },
    {
      id: 'expiry',
      label: 'Expiry Alerts',
      icon: Clock,
      badge: expiringCount > 0 ? expiringCount : null,
      badgeColor: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      visibleFor: ['student']
    },
    {
      id: 'checklist',
      label: 'Application Checklist',
      icon: CheckSquare,
      visibleFor: ['student']
    },
    {
      id: 'verify',
      label: 'Public Verifier & QR',
      icon: QrCode,
      visibleFor: ['student', 'recruiter', 'institution']
    },
    {
      id: 'institution',
      label: 'Institution Portal',
      icon: Building2,
      visibleFor: ['institution', 'student']
    }
  ];

  return (
    <aside className="w-full md:w-64 glass-panel border-b md:border-b-0 md:border-r border-slate-800 p-4 flex md:flex-col justify-between gap-4">
      <div className="w-full">
        
        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 hidden md:block">
          Navigation Menu
        </div>

        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
          {navItems
            .filter(item => item.visibleFor.includes(userRole))
            .map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md shadow-indigo-600/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && item.badge !== null && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      item.badgeColor || 'bg-slate-800 text-slate-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
        </nav>

      </div>

      {/* Footer Banner */}
      <div className="hidden md:block bg-gradient-to-br from-indigo-950/40 to-slate-900/60 border border-indigo-500/20 rounded-2xl p-3 text-xs">
        <div className="flex items-center gap-2 text-indigo-400 font-bold mb-1">
          <Zap className="w-4 h-4" />
          <span>OCR Auto Extraction</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Upload any PDF or image — OCR automatically parses metadata & dates.
        </p>
      </div>

    </aside>
  );
};
