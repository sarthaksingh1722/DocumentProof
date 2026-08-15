import React from 'react';
import { useDocumentContext } from '../../context/DocumentContext';
import { 
  ShieldCheck, 
  FileText, 
  QrCode, 
  Trash2, 
  ExternalLink, 
  AlertTriangle, 
  XCircle,
  Calendar,
  Building,
  Hash
} from 'lucide-react';

export const DocumentCard = ({ doc }) => {
  const { setActiveQrDoc, deleteDocument } = useDocumentContext();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'VALID':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Valid</span>
          </span>
        );
      case 'EXPIRING_SOON':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
            <span>Expiring Soon</span>
          </span>
        );
      case 'EXPIRED':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <XCircle className="w-3.5 h-3.5" />
            <span>Expired</span>
          </span>
        );
      case 'REVOKED':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <XCircle className="w-3.5 h-3.5" />
            <span>Revoked</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col justify-between group relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all pointer-events-none"></div>

      <div>
        {/* Card Header: Category & Status */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
            {doc.category}
          </span>
          {getStatusBadge(doc.status)}
        </div>

        {/* Title */}
        <h3 className="font-bold text-base text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-1 mb-2">
          {doc.title}
        </h3>

        {/* Issuer & Date info */}
        <div className="space-y-1.5 text-xs text-slate-400 mb-4">
          <div className="flex items-center gap-2">
            <Building className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            <span className="truncate">{doc.issuer}</span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            <span>Issued: {doc.issueDate}</span>
            {doc.expiryDate && (
              <span className="text-amber-400 ml-1">· Exp: {doc.expiryDate}</span>
            )}
          </div>

          <div className="flex items-center gap-2 text-indigo-400/90 font-mono text-[11px]">
            <Hash className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="font-semibold">{doc.verificationId}</span>
          </div>
        </div>
      </div>

      {/* Revoked Warning Banner if applicable */}
      {doc.status === 'REVOKED' && (
        <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-2 mb-4 text-[11px] text-purple-300">
          <span className="font-bold block">⚠️ Revoked by Institution:</span>
          <span className="text-purple-300/80">{doc.revokedReason || 'Validation criteria revoked'}</span>
        </div>
      )}

      {/* Card Footer Actions */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
        
        <div className="flex items-center gap-2">
          {/* QR Code Action Button */}
          <button
            onClick={() => setActiveQrDoc(doc)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold transition-all"
            title="View Signed QR Verification Code"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Verify QR</span>
          </button>

          {/* View Document */}
          <a
            href={doc.fileUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all"
            title="Open Document File"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Delete button */}
        <button
          onClick={() => deleteDocument(doc.id)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
          title="Delete Document"
        >
          <Trash2 className="w-4 h-4" />
        </button>

      </div>

    </div>
  );
};
