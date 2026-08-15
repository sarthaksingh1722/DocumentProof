import React, { createContext, useContext, useState, useEffect } from 'react';

const DocumentContext = createContext();

export const useDocumentContext = () => useContext(DocumentContext);

// Initial fallback mock data in case server is starting up
const initialMockDocs = [
  {
    id: 'doc-1',
    title: 'Summer Internship Certificate',
    category: 'Certificates',
    documentType: 'Internship Certificate',
    issuer: 'Google Cloud Academic Program',
    ownerName: 'Sarthak Singh',
    issueDate: '2025-06-15',
    expiryDate: null,
    status: 'VALID',
    verificationId: 'DP-2026-GC8821',
    documentHash: '0x8f4b23c91d8a4e12b70f',
    fileSize: '1.2 MB',
    fileType: 'pdf',
    isVerified: true,
    fileUrl: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&auto=format&fit=crop&q=60',
    createdAt: '2025-06-16T10:00:00Z',
  },
  {
    id: 'doc-2',
    title: 'Aadhaar Card (National Identification)',
    category: 'Identity',
    documentType: 'Aadhaar Card',
    issuer: 'UIDAI',
    ownerName: 'Sarthak Singh',
    issueDate: '2020-01-10',
    expiryDate: null,
    status: 'VALID',
    verificationId: 'DP-2026-ID9930',
    documentHash: '0x3a7e91d0f8c2b512',
    fileSize: '840 KB',
    fileType: 'jpg',
    isVerified: true,
    fileUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=60',
    createdAt: '2025-01-10T12:30:00Z',
  },
  {
    id: 'doc-3',
    title: 'Driving Licence',
    category: 'Identity',
    documentType: 'Driving Licence',
    issuer: 'Regional Transport Office (RTO)',
    ownerName: 'Sarthak Singh',
    issueDate: '2021-09-10',
    expiryDate: '2026-09-10',
    status: 'EXPIRING_SOON',
    verificationId: 'DP-2026-DL4401',
    documentHash: '0x77b1029c4e5109f',
    fileSize: '650 KB',
    fileType: 'pdf',
    isVerified: true,
    fileUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=60',
    createdAt: '2025-02-01T09:15:00Z',
  },
  {
    id: 'doc-4',
    title: '10th Class Marksheet & Certificate',
    category: 'Education',
    documentType: 'Secondary School Certificate',
    issuer: 'CBSE Board',
    ownerName: 'Sarthak Singh',
    issueDate: '2020-05-25',
    expiryDate: null,
    status: 'VALID',
    verificationId: 'DP-2026-ED1001',
    documentHash: '0x12e9b04f32c918a',
    fileSize: '2.1 MB',
    fileType: 'pdf',
    isVerified: true,
    fileUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=60',
    createdAt: '2025-01-12T14:20:00Z',
  },
  {
    id: 'doc-5',
    title: '12th Class Marksheet & Certificate',
    category: 'Education',
    documentType: 'Senior Secondary Certificate',
    issuer: 'CBSE Board',
    ownerName: 'Sarthak Singh',
    issueDate: '2022-06-10',
    expiryDate: null,
    status: 'VALID',
    verificationId: 'DP-2026-ED1202',
    documentHash: '0x99a14b301c872d3',
    fileSize: '1.9 MB',
    fileType: 'pdf',
    isVerified: true,
    fileUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=60',
    createdAt: '2025-01-12T14:25:00Z',
  },
  {
    id: 'doc-6',
    title: 'Full Stack Software Engineer Resume',
    category: 'Resume',
    documentType: 'Professional Resume',
    issuer: 'Self / Verified',
    ownerName: 'Sarthak Singh',
    issueDate: '2026-08-01',
    expiryDate: null,
    status: 'VALID',
    verificationId: 'DP-2026-RS5512',
    documentHash: '0x5512bc90014a8',
    fileSize: '420 KB',
    fileType: 'pdf',
    isVerified: true,
    fileUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=60',
    createdAt: '2026-08-01T11:00:00Z',
  },
  {
    id: 'doc-7',
    title: 'Revoked Web Dev Certificate',
    category: 'Certificates',
    documentType: 'Course Certificate',
    issuer: 'TechSkills Academy (Revoked)',
    ownerName: 'Sarthak Singh',
    issueDate: '2024-03-01',
    expiryDate: null,
    status: 'REVOKED',
    verificationId: 'DP-2024-REVOKED1',
    documentHash: '0x000111222333444',
    fileSize: '1.1 MB',
    fileType: 'pdf',
    isVerified: false,
    revokedReason: 'Issued in error due to non-fulfillment of course criteria',
    revokedAt: '2025-10-12T16:00:00Z',
    fileUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60',
    createdAt: '2024-03-01T10:00:00Z',
  }
];

export const DocumentProvider = ({ children }) => {
  const [userRole, setUserRole] = useState('student'); // 'student', 'institution', 'recruiter'
  const [activeTab, setActiveTab] = useState('vault'); // 'vault', 'expiry', 'checklist', 'verify', 'institution'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [documents, setDocuments] = useState(initialMockDocs);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [activeQrDoc, setActiveQrDoc] = useState(null); // Document object for QR modal
  const [isAiOpen, setIsAiOpen] = useState(false);
  
  // Notification Toast
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Fetch documents from backend server
  const fetchDocuments = async () => {
    try {
      const res = await fetch('/api/documents');
      const data = await res.json();
      if (data.success && data.documents) {
        setDocuments(data.documents);
      }
    } catch (err) {
      console.log('Backend sync offline, using local state.');
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Upload Document with auto OCR
  const addDocument = async (docData) => {
    try {
      const res = await fetch('/api/documents/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(docData),
      });
      const data = await res.json();
      if (data.success && data.document) {
        setDocuments(prev => [data.document, ...prev]);
        showToast(`Document "${data.document.title}" uploaded & verified!`);
        return data.document;
      }
    } catch (err) {
      // Local fallback creation
      const newDoc = {
        id: `doc-${Date.now()}`,
        title: docData.title || 'Uploaded Document',
        category: docData.category || 'Certificates',
        documentType: docData.documentType || 'General Certificate',
        issuer: docData.issuer || 'Independent Authority',
        ownerName: 'Sarthak Singh',
        issueDate: docData.issueDate || new Date().toISOString().split('T')[0],
        expiryDate: docData.expiryDate || null,
        status: docData.expiryDate && new Date(docData.expiryDate) < new Date() ? 'EXPIRED' : 'VALID',
        verificationId: `DP-2026-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
        documentHash: '0x' + Math.random().toString(16).substring(2, 18),
        fileSize: docData.fileSize || '1.2 MB',
        fileType: 'pdf',
        isVerified: true,
        fileUrl: docData.fileUrl || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=800&auto=format&fit=crop&q=60',
        createdAt: new Date().toISOString(),
      };
      setDocuments(prev => [newDoc, ...prev]);
      showToast(`Document "${newDoc.title}" added to Smart Vault!`);
      return newDoc;
    }
  };

  // Delete Document
  const deleteDocument = async (id) => {
    try {
      await fetch(`/api/documents/${id}`, { method: 'DELETE' });
    } catch (err) {}
    setDocuments(prev => prev.filter(d => d.id !== id));
    showToast('Document removed from vault.', 'info');
  };

  // Revoke Certificate
  const revokeCertificate = async (verificationId, reason) => {
    try {
      const res = await fetch('/api/certificates/revoke', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verificationId, reason }),
      });
      const data = await res.json();
      if (data.success) {
        setDocuments(prev =>
          prev.map(d =>
            d.verificationId.toUpperCase() === verificationId.toUpperCase()
              ? { ...d, status: 'REVOKED', revokedReason: reason, revokedAt: new Date().toISOString() }
              : d
          )
        );
        showToast(`Certificate ${verificationId} has been REVOKED.`, 'error');
        return true;
      }
    } catch (err) {
      setDocuments(prev =>
        prev.map(d =>
          d.verificationId.toUpperCase() === verificationId.toUpperCase()
            ? { ...d, status: 'REVOKED', revokedReason: reason, revokedAt: new Date().toISOString() }
            : d
        )
      );
      showToast(`Certificate ${verificationId} set to REVOKED.`, 'error');
      return true;
    }
    return false;
  };

  // Issue Certificate (Institution Mode)
  const issueCertificate = async (certData) => {
    try {
      const res = await fetch('/api/certificates/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(certData),
      });
      const data = await res.json();
      if (data.success && data.certificate) {
        setDocuments(prev => [data.certificate, ...prev]);
        showToast(`Issued Verified Certificate: ${data.certificate.verificationId}`);
        return data.certificate;
      }
    } catch (err) {
      const newCert = {
        id: `doc-${Date.now()}`,
        title: certData.title,
        category: 'Certificates',
        documentType: certData.documentType,
        issuer: certData.issuerName || 'Authorized Institution',
        ownerName: certData.studentName || 'Sarthak Singh',
        issueDate: certData.issueDate || new Date().toISOString().split('T')[0],
        expiryDate: null,
        status: 'VALID',
        verificationId: `DP-2026-INST${Math.floor(1000 + Math.random() * 9000)}`,
        documentHash: '0x' + Math.random().toString(16).substring(2, 18),
        fileSize: '1.4 MB',
        fileType: 'pdf',
        isVerified: true,
        fileUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=60',
        createdAt: new Date().toISOString(),
      };
      setDocuments(prev => [newCert, ...prev]);
      showToast(`Issued Certificate ID: ${newCert.verificationId}`);
      return newCert;
    }
  };

  return (
    <DocumentContext.Provider
      value={{
        userRole,
        setUserRole,
        activeTab,
        setActiveTab,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        documents,
        addDocument,
        deleteDocument,
        revokeCertificate,
        issueCertificate,
        isUploadOpen,
        setIsUploadOpen,
        activeQrDoc,
        setActiveQrDoc,
        isAiOpen,
        setIsAiOpen,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </DocumentContext.Provider>
  );
};
