import React, { useState } from 'react';
import { useDocumentContext } from '../../context/DocumentContext';
import { 
  X, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2, 
  FileText, 
  Calendar, 
  Building,
  Tag
} from 'lucide-react';

export const UploadModal = () => {
  const { isUploadOpen, setIsUploadOpen, addDocument } = useDocumentContext();

  const [fileName, setFileName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [ocrData, setOcrData] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Certificates');
  const [documentType, setDocumentType] = useState('Internship Certificate');
  const [issuer, setIssuer] = useState('Authorized Institution');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [expiryDate, setExpiryDate] = useState('');

  if (!isUploadOpen) return null;

  // Handle OCR Extraction Simulation
  const handleSimulateOcr = async (name) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ocr/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: name }),
      });
      const data = await res.json();
      if (data.success && data.extracted) {
        setOcrData(data.extracted);
        setTitle(data.extracted.title);
        setCategory(data.extracted.category);
        setDocumentType(data.extracted.documentType);
        setIssuer(data.extracted.issuer);
        setIssueDate(data.extracted.issueDate);
        if (data.extracted.expiryDate) setExpiryDate(data.extracted.expiryDate);
      }
    } catch (err) {
      // Fallback
      setOcrData({
        confidence: '97.2%',
        title: name.replace(/\.[^/.]+$/, ""),
        category: 'Certificates',
        documentType: 'Course Certificate',
        issuer: 'Verified Online Academy',
        issueDate: new Date().toISOString().split('T')[0]
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      handleSimulateOcr(file.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDocument({
      title,
      category,
      documentType,
      issuer,
      issueDate,
      expiryDate: expiryDate || null,
      fileSize: '1.4 MB'
    });
    setIsUploadOpen(false);
    // Reset
    setFileName('');
    setOcrData(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      
      <div className="glass-panel border border-slate-700/80 rounded-3xl w-full max-w-xl p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setIsUploadOpen(false)}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Upload to Smart Vault</h2>
            <p className="text-xs text-slate-400">Drag PDF or image — OCR auto-analyzes document text.</p>
          </div>
        </div>

        {/* File Dropzone */}
        <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500/60 rounded-2xl p-6 text-center bg-slate-900/60 hover:bg-slate-900/90 transition-all cursor-pointer relative group">
          <input
            type="file"
            onChange={handleFileSelect}
            accept=".pdf,.jpg,.png,.jpeg"
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 group-hover:scale-110 flex items-center justify-center text-indigo-400 transition-all">
              <Sparkles className="w-6 h-6" />
            </div>
            
            {fileName ? (
              <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Selected: {fileName}</span>
              </div>
            ) : (
              <>
                <p className="text-xs font-semibold text-slate-300">
                  Click or drag document file here
                </p>
                <p className="text-[11px] text-slate-500">Supports PDF, JPG, PNG (Max 15MB)</p>
              </>
            )}
          </div>
        </div>

        {/* OCR Result Banner if analyzed */}
        {isAnalyzing && (
          <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-3 flex items-center gap-3 text-xs text-indigo-300 animate-pulse">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Analyzing document text with OCR & extracting metadata...</span>
          </div>
        )}

        {ocrData && !isAnalyzing && (
          <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-3.5 space-y-1 text-xs">
            <div className="flex items-center justify-between text-emerald-400 font-bold">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>OCR Extracted Metadata</span>
              </span>
              <span className="text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">
                Confidence: {ocrData.confidence}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Extracted Title: <strong className="text-slate-200">{ocrData.title}</strong> | Issuer: <strong className="text-slate-200">{ocrData.issuer}</strong>
            </p>
          </div>
        )}

        {/* Upload Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Title */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Document Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 12th Board Marksheet"
                className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
              >
                <option value="Identity">Identity (Aadhaar, PAN, License)</option>
                <option value="Education">Education (Marksheet, College ID)</option>
                <option value="Certificates">Certificates (Internship, Course)</option>
                <option value="Resume">Resume / CV</option>
              </select>
            </div>

            {/* Document Type */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Document Type
              </label>
              <input
                type="text"
                required
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
                placeholder="e.g. Internship Certificate"
                className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>

            {/* Issuer */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Issuing Authority
              </label>
              <input
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g. CBSE Board / Company Name"
                className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>

            {/* Issue Date */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>

            {/* Expiry Date (Optional) */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Expiry Date (Optional)
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsUploadOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
            >
              Add to Smart Vault
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
