import React, { useState } from 'react';
import { useDocumentContext } from '../../context/DocumentContext';
import { 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Calendar, 
  ArrowRight,
  ShieldAlert,
  Bell
} from 'lucide-react';

export const ExpiryTracker = () => {
  const { documents } = useDocumentContext();
  const [filterStatus, setFilterStatus] = useState('ALL');

  // Time-sensitive documents (docs with expiryDate or marked as EXPIRING_SOON/EXPIRED)
  const timeSensitiveDocs = documents.filter(d => d.expiryDate || d.status === 'EXPIRING_SOON' || d.status === 'EXPIRED');

  const filteredDocs = timeSensitiveDocs.filter(d => {
    if (filterStatus === 'ALL') return true;
    return d.status === filterStatus;
  });

  const getDaysRemaining = (expiryDateStr) => {
    if (!expiryDateStr) return null;
    const exp = new Date(expiryDateStr);
    const today = new Date();
    const diffTime = exp - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
          <Clock className="w-7 h-7 text-amber-400" />
          <span>Expiry & Renewal Tracker</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Never miss an important renewal. Track time-sensitive identity, insurance, and license documents.
        </p>
      </div>

      {/* Urgent Warning Hero Banner */}
      <div className="bg-gradient-to-r from-amber-950/50 via-slate-900 to-indigo-950/40 border border-amber-500/30 rounded-3xl p-6 relative overflow-hidden shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 flex-shrink-0">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold tracking-wider text-amber-400">Renewal Alert</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/20 text-amber-300">
                  Action Recommended
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-100 mt-1">
                Driving Licence renewal due in ~27 days
              </h3>
              <p className="text-xs text-slate-400 max-w-lg mt-0.5">
                Expiry Date: 10 September 2026. Apply via Parivahan RTO Portal to avoid penalty fees.
              </p>
            </div>
          </div>

          <a
            href="https://parivahan.gov.in"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all shadow-lg shadow-amber-500/20 whitespace-nowrap"
          >
            <span>Renew Document Online</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilterStatus('ALL')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            filterStatus === 'ALL'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          All Time-Sensitive ({timeSensitiveDocs.length})
        </button>

        <button
          onClick={() => setFilterStatus('EXPIRING_SOON')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            filterStatus === 'EXPIRING_SOON'
              ? 'bg-amber-500 text-slate-950 font-bold'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          Expiring Soon
        </button>

        <button
          onClick={() => setFilterStatus('EXPIRED')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            filterStatus === 'EXPIRED'
              ? 'bg-rose-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          Expired
        </button>
      </div>

      {/* Timeline List */}
      <div className="space-y-4">
        {filteredDocs.length > 0 ? (
          filteredDocs.map(doc => {
            const daysLeft = getDaysRemaining(doc.expiryDate);
            return (
              <div
                key={doc.id}
                className="glass-card rounded-2xl p-5 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${
                    doc.status === 'EXPIRING_SOON'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : doc.status === 'EXPIRED'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {doc.status === 'EXPIRING_SOON' ? (
                      <AlertTriangle className="w-5 h-5" />
                    ) : (
                      <Clock className="w-5 h-5" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-100 text-base">{doc.title}</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                        {doc.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
                      <span>Issuer: <strong className="text-slate-300">{doc.issuer}</strong></span>
                      <span>Expiry: <strong className="text-amber-300">{doc.expiryDate || 'N/A'}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-800">
                  {daysLeft !== null && (
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-amber-400">
                        {daysLeft > 0 ? `${daysLeft} Days Remaining` : 'Expired'}
                      </div>
                      <span className="text-[10px] text-slate-500">Scheduled Alert Active</span>
                    </div>
                  )}

                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all"
                  >
                    View Document
                  </a>
                </div>
              </div>
            );
          })
        ) : (
          <div className="glass-panel p-8 text-center rounded-2xl border border-slate-800">
            <p className="text-xs text-slate-400">No documents matched your selected status filter.</p>
          </div>
        )}
      </div>

    </div>
  );
};
