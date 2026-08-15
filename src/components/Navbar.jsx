import React from 'react';
import { useDocumentContext } from '../context/DocumentContext';
import { 
  ShieldCheck, 
  Upload, 
  Bot, 
  Bell, 
  UserCheck, 
  Building2, 
  Briefcase,
  AlertTriangle
} from 'lucide-react';

export const Navbar = () => {
  const { 
    userRole, 
    setUserRole, 
    setIsUploadOpen, 
    isAiOpen, 
    setIsAiOpen,
    documents
  } = useDocumentContext();

  const expiringCount = documents.filter(d => d.status === 'EXPIRING_SOON' || d.status === 'EXPIRED').length;

  return (
    <header className="sticky top-0 z-30 glass-panel border-b border-slate-800 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-indigo-100 to-sky-300 bg-clip-text text-transparent">
                DocumentProof
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Smart Vault
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Secure Document Management & Authenticity Verification
            </p>
          </div>
        </div>

        {/* User Role Switcher */}
        <div className="hidden md:flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setUserRole('student')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              userRole === 'student'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Student</span>
          </button>

          <button
            onClick={() => setUserRole('institution')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              userRole === 'institution'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Institution</span>
          </button>

          <button
            onClick={() => setUserRole('recruiter')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              userRole === 'recruiter'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Verifier / Recruiter</span>
          </button>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          
          {/* Expiry Warning Indicator */}
          {expiringCount > 0 && (
            <div className="relative group">
              <div className="flex items-center gap-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer">
                <AlertTriangle className="w-4 h-4 text-amber-400 animate-pulse" />
                <span className="hidden sm:inline">{expiringCount} Alert</span>
                <span className="w-2 h-2 rounded-full bg-amber-400 sm:hidden"></span>
              </div>
            </div>
          )}

          {/* AI Assistant Drawer Toggle */}
          <button
            onClick={() => setIsAiOpen(!isAiOpen)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
              isAiOpen
                ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-lg shadow-sky-500/20'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
          >
            <Bot className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">AI Assistant</span>
          </button>

          {/* Quick Upload Button (Student Mode) */}
          {userRole === 'student' && (
            <button
              onClick={() => setIsUploadOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Document</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
