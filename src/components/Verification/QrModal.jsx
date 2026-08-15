import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useDocumentContext } from '../../context/DocumentContext';
import { 
  X, 
  ShieldCheck, 
  Download, 
  Copy, 
  ExternalLink,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const QrModal = () => {
  const { activeQrDoc, setActiveQrDoc, showToast } = useDocumentContext();

  if (!activeQrDoc) return null;

  // Public verification URL
  const verifyUrl = `${window.location.origin}/verify/${activeQrDoc.verificationId}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(verifyUrl);
    showToast('Verification link copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      
      <div className="glass-panel border border-slate-700/80 rounded-3xl w-full max-w-md p-6 sm:p-8 space-y-6 shadow-2xl relative text-center animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setActiveQrDoc(null)}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mx-auto text-indigo-400 mb-2">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-100">{activeQrDoc.title}</h3>
          <p className="text-xs text-slate-400">Scan QR Code to verify certificate authenticity on DocumentProof</p>
        </div>

        {/* QR Code Container */}
        <div className="bg-white p-5 rounded-2xl inline-block shadow-xl shadow-indigo-500/10 border border-slate-200 mx-auto">
          <QRCodeSVG 
            value={verifyUrl} 
            size={180} 
            level="H" 
            includeMargin={true}
          />
        </div>

        {/* Verification Metadata Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 text-left space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Verification ID:</span>
            <span className="font-mono font-bold text-indigo-400">{activeQrDoc.verificationId}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Owner Name:</span>
            <span className="font-bold text-slate-200">{activeQrDoc.ownerName}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Issuer:</span>
            <span className="font-bold text-slate-200">{activeQrDoc.issuer}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Status:</span>
            <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
              activeQrDoc.status === 'VALID'
                ? 'bg-emerald-500/20 text-emerald-400'
                : activeQrDoc.status === 'REVOKED'
                ? 'bg-purple-500/20 text-purple-400'
                : 'bg-amber-500/20 text-amber-400'
            }`}>
              {activeQrDoc.status}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={copyToClipboard}
            className="flex-1 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 py-2.5 rounded-xl text-xs font-bold transition-all"
          >
            <Copy className="w-4 h-4" />
            <span>Copy Link</span>
          </button>

          <a
            href={activeQrDoc.fileUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/30"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View File</span>
          </a>
        </div>

      </div>

    </div>
  );
};
