import React, { useState, useEffect } from 'react';
import { useDocumentContext } from '../../context/DocumentContext';
import { 
  CheckSquare, 
  CheckCircle2, 
  XCircle, 
  PlusCircle, 
  Briefcase, 
  GraduationCap,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export const ApplicationChecklist = () => {
  const { documents, setIsUploadOpen } = useDocumentContext();
  const [activeChecklistId, setActiveChecklistId] = useState('chk-1');

  const presets = [
    {
      id: 'chk-1',
      title: 'Software Engineer Internship',
      icon: Briefcase,
      description: 'Requirements for top tech company summer/winter internships',
      requiredDocs: [
        { name: 'Resume / CV', category: 'Resume', keyword: 'Resume' },
        { name: '10th Board Marksheet', category: 'Education', keyword: '10th' },
        { name: '12th Board Marksheet', category: 'Education', keyword: '12th' },
        { name: 'Aadhaar / Identity Proof', category: 'Identity', keyword: 'Aadhaar' },
        { name: 'Internship / Experience Certificate', category: 'Certificates', keyword: 'Internship' },
        { name: 'College No-Objection Certificate (NOC)', category: 'Certificates', keyword: 'NOC' },
      ]
    },
    {
      id: 'chk-2',
      title: 'Master’s / Higher Education Admission',
      icon: GraduationCap,
      description: 'Requirements for Indian & International University portals',
      requiredDocs: [
        { name: 'Identity Proof (Aadhaar / Passport)', category: 'Identity', keyword: 'Aadhaar' },
        { name: '10th Marksheet & Passing Certificate', category: 'Education', keyword: '10th' },
        { name: '12th Marksheet & Passing Certificate', category: 'Education', keyword: '12th' },
        { name: 'Graduation Degree / Transcripts', category: 'Education', keyword: 'College' },
        { name: 'Letter of Recommendation (LOR)', category: 'Certificates', keyword: 'Recommendation' },
        { name: 'Statement of Purpose (SOP)', category: 'Resume', keyword: 'Resume' },
      ]
    }
  ];

  const currentPreset = presets.find(p => p.id === activeChecklistId) || presets[0];

  // Evaluate completeness against current vault documents
  const enrichedDocs = currentPreset.requiredDocs.map(rDoc => {
    const matchedDoc = documents.find(d => 
      d.title.toLowerCase().includes(rDoc.keyword.toLowerCase()) ||
      d.documentType.toLowerCase().includes(rDoc.keyword.toLowerCase()) ||
      d.category.toLowerCase() === rDoc.category.toLowerCase()
    );
    return {
      ...rDoc,
      isFulfilled: !!matchedDoc,
      matchedTitle: matchedDoc ? matchedDoc.title : null,
      matchedVerificationId: matchedDoc ? matchedDoc.verificationId : null
    };
  });

  const totalCount = enrichedDocs.length;
  const fulfilledCount = enrichedDocs.filter(d => d.isFulfilled).length;
  const completenessPercentage = Math.round((fulfilledCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
          <CheckSquare className="w-7 h-7 text-indigo-400" />
          <span>Application Document Checklist</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Targeting an internship or university application? Track required documents and missing files.
        </p>
      </div>

      {/* Preset Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {presets.map(preset => {
          const Icon = preset.icon;
          const isSelected = preset.id === activeChecklistId;
          return (
            <div
              key={preset.id}
              onClick={() => setActiveChecklistId(preset.id)}
              className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                isSelected
                  ? 'bg-indigo-950/40 border-indigo-500/50 shadow-lg shadow-indigo-600/20'
                  : 'glass-card border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-base">{preset.title}</h3>
                  <p className="text-xs text-slate-400">{preset.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress & Completeness Banner */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 space-y-4">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Application Completeness</span>
            <h2 className="text-xl font-extrabold text-slate-100 mt-0.5">
              {currentPreset.title} ({fulfilledCount} / {totalCount} Ready)
            </h2>
          </div>

          <div className="text-right">
            <span className={`text-2xl font-extrabold ${
              completenessPercentage >= 80 ? 'text-emerald-400' : 'text-amber-400'
            }`}>
              {completenessPercentage}%
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              completenessPercentage >= 80
                ? 'bg-gradient-to-r from-indigo-500 to-emerald-400'
                : 'bg-gradient-to-r from-amber-500 to-indigo-500'
            }`}
            style={{ width: `${completenessPercentage}%` }}
          ></div>
        </div>

        {completenessPercentage < 100 && (
          <p className="text-xs text-amber-400/90 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>Upload remaining missing documents to hit 100% application readiness!</span>
          </p>
        )}

      </div>

      {/* Required Docs List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Required Documents Breakdown</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enrichedDocs.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                item.isFulfilled
                  ? 'bg-emerald-950/10 border-emerald-500/20'
                  : 'bg-slate-900/60 border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  item.isFulfilled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
                }`}>
                  {item.isFulfilled ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <XCircle className="w-5 h-5" />
                  )}
                </div>

                <div>
                  <h4 className="font-bold text-xs text-slate-200">{item.name}</h4>
                  <p className="text-[11px] text-slate-400">
                    {item.isFulfilled ? (
                      <span className="text-emerald-400">Vault Match: {item.matchedTitle}</span>
                    ) : (
                      <span className="text-rose-400">Missing from Vault</span>
                    )}
                  </p>
                </div>
              </div>

              {!item.isFulfilled && (
                <button
                  onClick={() => setIsUploadOpen(true)}
                  className="flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 transition-all"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Upload</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
