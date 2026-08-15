import React, { useState } from 'react';
import { 
  QrCode, 
  Search, 
  ShieldCheck, 
  XCircle, 
  AlertTriangle, 
  CheckCircle2, 
  Building, 
  Calendar, 
  Lock,
  Sparkles,
  UserCheck
} from 'lucide-react';

export const VerificationPortal = () => {
  const [searchId, setSearchId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState(null);

  const sampleIds = [
    { label: 'Google Cloud Certificate (Valid)', id: 'DP-2026-GC8821' },
    { label: 'Aadhaar ID (Valid)', id: 'DP-2026-ID9930' },
    { label: 'Bootcamp Certificate (Revoked)', id: 'DP-2024-REVOKED1' },
    { label: 'Fake Certificate (Invalid)', id: 'DP-FAKE-9999' },
  ];

  const handleVerify = async (queryId) => {
    const idToSearch = queryId || searchId;
    if (!idToSearch.trim()) return;

    setIsSearching(true);
    setResult(null);

    try {
      const res = await fetch(`/api/verify/${idToSearch.trim()}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({
        success: false,
        status: 'INVALID',
        message: 'Unable to connect to verification server.'
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
          <QrCode className="w-7 h-7 text-indigo-400" />
          <span>Public Certificate Verification Portal</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Verify student document authenticity, cryptographic hash, and revocation status in real-time.
        </p>
      </div>

      {/* Search Input Container */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
        
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
          Enter Certificate Verification ID or Scan Code
        </label>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full">
            <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="e.g. DP-2026-GC8821"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
              className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 rounded-2xl pl-12 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 font-mono outline-none shadow-inner"
            />
          </div>

          <button
            onClick={() => handleVerify()}
            disabled={isSearching}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all whitespace-nowrap"
          >
            {isSearching ? 'Verifying Signature...' : 'Verify Authenticity'}
          </button>
        </div>

        {/* Demo Quick Buttons */}
        <div className="pt-2">
          <span className="text-[11px] font-semibold text-slate-500 block mb-2">Try quick demo codes:</span>
          <div className="flex flex-wrap items-center gap-2">
            {sampleIds.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSearchId(item.id);
                  handleVerify(item.id);
                }}
                className="text-[11px] font-mono font-medium px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-slate-800 transition-all"
              >
                {item.id} ({item.label.split(' ')[0]})
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Verification Result Card */}
      {result && (
        <div className="animate-in fade-in zoom-in duration-200">
          {result.success && result.verificationDetails ? (
            <div className={`glass-panel border rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden ${
              result.verificationDetails.isRevoked
                ? 'border-purple-500/40 bg-gradient-to-br from-purple-950/20 via-slate-950 to-slate-950'
                : 'border-emerald-500/40 bg-gradient-to-br from-emerald-950/20 via-slate-950 to-slate-950'
            }`}>
              
              {/* Header Status Badge */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    result.verificationDetails.isRevoked
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  }`}>
                    {result.verificationDetails.isRevoked ? (
                      <XCircle className="w-7 h-7" />
                    ) : (
                      <ShieldCheck className="w-7 h-7" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        result.verificationDetails.isRevoked
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {result.verificationDetails.isRevoked ? 'REVOKED' : 'VERIFIED GENUINE'}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">{result.verificationDetails.verificationId}</span>
                    </div>

                    <h2 className="text-lg font-extrabold text-slate-100 mt-1">
                      {result.verificationDetails.title}
                    </h2>
                  </div>
                </div>

                <div className="text-right text-xs text-slate-400">
                  <span>Checked at: {new Date().toLocaleTimeString()}</span>
                </div>
              </div>

              {/* Revocation Warning Box if Revoked */}
              {result.verificationDetails.isRevoked && (
                <div className="bg-purple-950/50 border border-purple-500/40 rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-2 text-purple-300 font-bold text-xs">
                    <AlertTriangle className="w-4 h-4 text-purple-400" />
                    <span>CERTIFICATE REVOKED BY ISSUING AUTHORITY</span>
                  </div>
                  <p className="text-xs text-purple-200/80">
                    Reason: {result.verificationDetails.revokedReason}
                  </p>
                </div>
              )}

              {/* Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                
                <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 uppercase font-bold tracking-wider text-[10px]">Student / Owner</span>
                  <div className="font-bold text-slate-200 text-sm flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-indigo-400" />
                    <span>{result.verificationDetails.ownerName}</span>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 uppercase font-bold tracking-wider text-[10px]">Issuing Institution</span>
                  <div className="font-bold text-slate-200 text-sm flex items-center gap-2">
                    <Building className="w-4 h-4 text-indigo-400" />
                    <span>{result.verificationDetails.issuer}</span>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 uppercase font-bold tracking-wider text-[10px]">Issue Date</span>
                  <div className="font-bold text-slate-200 text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-400" />
                    <span>{result.verificationDetails.issueDate}</span>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <span className="text-slate-500 uppercase font-bold tracking-wider text-[10px]">Cryptographic Hash</span>
                  <div className="font-mono text-indigo-300 font-bold text-xs truncate">
                    {result.verificationDetails.documentHash}
                  </div>
                </div>

              </div>

              {/* Digital Signature Badge */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Signature: {result.verificationDetails.authenticitySignature}</span>
                </span>
                <span className="text-slate-500">DocumentProof Cryptographic Protocol</span>
              </div>

            </div>
          ) : (
            <div className="glass-panel border border-rose-500/40 rounded-3xl p-8 text-center space-y-3 bg-rose-950/10">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400">
                <XCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-rose-300">Invalid / Unverified Certificate</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                No certificate record was found matching ID "{result.verificationId}". This document may be invalid or unverified.
              </p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
