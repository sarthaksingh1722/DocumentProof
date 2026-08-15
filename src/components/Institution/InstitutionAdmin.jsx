import React, { useState } from 'react';
import { useDocumentContext } from '../../context/DocumentContext';
import { 
  Building2, 
  PlusCircle, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  QrCode, 
  UserCheck, 
  Calendar,
  Sparkles
} from 'lucide-react';

export const InstitutionAdmin = () => {
  const { 
    documents, 
    issueCertificate, 
    revokeCertificate,
    setActiveQrDoc,
    showToast
  } = useDocumentContext();

  const [studentName, setStudentName] = useState('');
  const [documentType, setDocumentType] = useState('Internship Certificate');
  const [title, setTitle] = useState('');
  const [issuerName, setIssuerName] = useState('Delhi Technological University (DTU)');

  // Revoke state
  const [selectedRevokeId, setSelectedRevokeId] = useState('');
  const [revokeReason, setRevokeReason] = useState('Issued in error / Non-fulfillment of criteria');
  const [isRevoking, setIsRevoking] = useState(false);

  const certificatesList = documents.filter(d => d.category === 'Certificates' || d.category === 'Education');

  const handleIssue = async (e) => {
    e.preventDefault();
    if (!studentName || !title) return;

    await issueCertificate({
      studentName,
      documentType,
      title,
      issuerName,
      issueDate: new Date().toISOString().split('T')[0]
    });

    // Reset
    setStudentName('');
    setTitle('');
  };

  const handleRevoke = async (e) => {
    e.preventDefault();
    if (!selectedRevokeId) return;

    setIsRevoking(true);
    await revokeCertificate(selectedRevokeId, revokeReason);
    setIsRevoking(false);
    setSelectedRevokeId('');
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
          <Building2 className="w-7 h-7 text-indigo-400" />
          <span>Institution Certificate & Verification Portal</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Issue tamper-proof certificates with signed Verification IDs or revoke invalid/compromised documents.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Issue New Certificate Form */}
        <div className="lg:col-span-2 glass-panel border border-slate-800 rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-2 font-bold text-slate-100 text-base">
            <PlusCircle className="w-5 h-5 text-indigo-400" />
            <span>Issue Signed Verified Certificate</span>
          </div>

          <form onSubmit={handleIssue} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Student Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarthak Singh"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Document Type
                </label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
                >
                  <option value="Internship Certificate">Internship Certificate</option>
                  <option value="Degree Transcript">Degree Transcript</option>
                  <option value="Course Certificate">Course Certificate</option>
                  <option value="College Student ID">College Student ID</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Certificate Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Full Stack Web Dev Internship"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Issuing Institution / Organization
                </label>
                <input
                  type="text"
                  required
                  value={issuerName}
                  onChange={(e) => setIssuerName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
                />
              </div>

            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Certificate & Signed QR ID</span>
            </button>

          </form>
        </div>

        {/* Revoke Certificate Tool */}
        <div className="glass-panel border border-purple-500/30 rounded-3xl p-6 space-y-4 bg-gradient-to-b from-purple-950/20 to-slate-950">
          <div className="flex items-center gap-2 font-bold text-purple-300 text-base">
            <ShieldAlert className="w-5 h-5 text-purple-400" />
            <span>Revoke Certificate</span>
          </div>

          <p className="text-xs text-slate-400">
            Instantly invalidate a compromised or incorrectly issued certificate across the network.
          </p>

          <form onSubmit={handleRevoke} className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-purple-300 uppercase tracking-wider mb-1">
                Select Verification ID to Revoke
              </label>
              <select
                value={selectedRevokeId}
                onChange={(e) => setSelectedRevokeId(e.target.value)}
                className="w-full bg-slate-900 border border-purple-500/30 focus:border-purple-400 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none font-mono"
              >
                <option value="">-- Choose Certificate ID --</option>
                {certificatesList.map(c => (
                  <option key={c.id} value={c.verificationId}>
                    {c.verificationId} — {c.title} ({c.status})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-purple-300 uppercase tracking-wider mb-1">
                Revocation Reason
              </label>
              <input
                type="text"
                value={revokeReason}
                onChange={(e) => setRevokeReason(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={!selectedRevokeId || isRevoking}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              <span>{isRevoking ? 'Revoking...' : 'Confirm Revocation'}</span>
            </button>
          </form>
        </div>

      </div>

      {/* Issued Certificates List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent Issued Certificates</h3>

        <div className="glass-panel border border-slate-800 rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/90 text-slate-400 uppercase font-bold text-[10px] border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Verification ID</th>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Certificate Title</th>
                  <th className="px-4 py-3">Issue Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">QR Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {certificatesList.map(c => (
                  <tr key={c.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="px-4 py-3 font-mono font-bold text-indigo-400">{c.verificationId}</td>
                    <td className="px-4 py-3 font-semibold text-slate-100">{c.ownerName}</td>
                    <td className="px-4 py-3">{c.title}</td>
                    <td className="px-4 py-3 text-slate-400">{c.issueDate}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        c.status === 'VALID'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-purple-500/20 text-purple-400'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setActiveQrDoc(c)}
                        className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20"
                        title="View QR Code"
                      >
                        <QrCode className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};
