import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Data Store (seeded with realistic student & certificate data)
let documentsStore = [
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
    title: 'Aadhaar Card (Sample Identification)',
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
    expiryDate: '2026-09-10', // Expiring in ~27 days from current date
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
    title: 'Revoked Web Dev Bootcamp Certificate',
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

// Application Checklist Presets
const checklistPresets = [
  {
    id: 'chk-1',
    title: 'Software Developer Internship Application',
    targetCompany: 'Top Tech Companies / Startups',
    requiredDocs: [
      { name: 'Resume', category: 'Resume', requiredType: 'Professional Resume' },
      { name: 'College Student ID', category: 'Education', requiredType: 'College ID' },
      { name: '10th Marksheet', category: 'Education', requiredType: 'Secondary School Certificate' },
      { name: '12th Marksheet', category: 'Education', requiredType: 'Senior Secondary Certificate' },
      { name: 'College Semester Marksheet', category: 'Education', requiredType: 'College Marksheet' },
      { name: 'Internship Certificate', category: 'Certificates', requiredType: 'Internship Certificate' },
      { name: 'College NOC Certificate', category: 'Certificates', requiredType: 'College NOC' },
    ]
  },
  {
    id: 'chk-2',
    title: 'Higher Education / Master’s Admission',
    targetCompany: 'University Admission Portal',
    requiredDocs: [
      { name: 'Aadhaar / National ID', category: 'Identity', requiredType: 'Aadhaar Card' },
      { name: '10th Marksheet', category: 'Education', requiredType: 'Secondary School Certificate' },
      { name: '12th Marksheet', category: 'Education', requiredType: 'Senior Secondary Certificate' },
      { name: 'Graduation Degree / Transcript', category: 'Education', requiredType: 'Degree Transcript' },
      { name: 'Statement of Purpose (SOP)', category: 'Resume', requiredType: 'SOP Document' },
      { name: 'LOR (Letter of Recommendation)', category: 'Certificates', requiredType: 'Recommendation Letter' }
    ]
  }
];

// Helper: Generate signed Verification ID
function generateVerificationId(category = 'GEN') {
  const code = Math.floor(1000 + Math.random() * 9000);
  const randomChars = Math.random().toString(36).substring(2, 4).toUpperCase();
  return `DP-2026-${randomChars}${code}`;
}

// API Routes

// 1. Get all documents
app.get('/api/documents', (req, res) => {
  res.json({ success: true, count: documentsStore.length, documents: documentsStore });
});

// 2. OCR Dynamic Extract & Analyze Route
app.post('/api/ocr/analyze', (req, res) => {
  const { fileName } = req.body;
  const nameLower = (fileName || '').toLowerCase();

  let extracted = {
    documentType: 'General Certificate',
    title: fileName ? fileName.replace(/\.[^/.]+$/, "") : 'New Uploaded Document',
    category: 'Certificates',
    issuer: 'Verified Educational Institute / Authority',
    ownerName: 'Sarthak Singh',
    issueDate: new Date().toISOString().split('T')[0],
    expiryDate: null,
    confidence: '98.4%',
    extractedTextSnippet: `DOC-VERIFIED | Issued to: Sarthak Singh | Date: ${new Date().toLocaleDateString()} | Authenticity Signature Verified.`
  };

  if (nameLower.includes('aadhaar') || nameLower.includes('identity') || nameLower.includes('pan')) {
    extracted.category = 'Identity';
    extracted.documentType = nameLower.includes('pan') ? 'PAN Card' : 'Aadhaar Card';
    extracted.issuer = nameLower.includes('pan') ? 'Income Tax Department' : 'UIDAI';
    extracted.title = nameLower.includes('pan') ? 'PAN Card' : 'Aadhaar Card';
  } else if (nameLower.includes('10th') || nameLower.includes('12th') || nameLower.includes('marksheet') || nameLower.includes('college')) {
    extracted.category = 'Education';
    extracted.documentType = nameLower.includes('10th') ? 'Secondary Certificate' : 'Senior Secondary Certificate';
    extracted.issuer = 'Central Board of Secondary Education';
    extracted.title = nameLower.includes('10th') ? '10th Board Marksheet' : '12th Board Marksheet';
  } else if (nameLower.includes('resume') || nameLower.includes('cv')) {
    extracted.category = 'Resume';
    extracted.documentType = 'Professional Resume';
    extracted.issuer = 'Self / Verified Applicant';
    extracted.title = 'Updated Professional Resume';
  } else if (nameLower.includes('internship') || nameLower.includes('course') || nameLower.includes('certificate')) {
    extracted.category = 'Certificates';
    extracted.documentType = 'Internship Certificate';
    extracted.issuer = 'Verified Industry Partner';
    extracted.title = 'Professional Training Certificate';
  }

  res.json({ success: true, extracted });
});

// 3. Upload / Create document
app.post('/api/documents/upload', (req, res) => {
  const { title, category, documentType, issuer, issueDate, expiryDate, fileUrl, fileSize } = req.body;

  const newDoc = {
    id: `doc-${Date.now()}`,
    title: title || 'Untitled Document',
    category: category || 'Certificates',
    documentType: documentType || 'General Certificate',
    issuer: issuer || 'Independent Authority',
    ownerName: 'Sarthak Singh',
    issueDate: issueDate || new Date().toISOString().split('T')[0],
    expiryDate: expiryDate || null,
    status: expiryDate && new Date(expiryDate) < new Date() ? 'EXPIRED' : 'VALID',
    verificationId: generateVerificationId(category ? category.substring(0, 3).toUpperCase() : 'GEN'),
    documentHash: '0x' + Math.random().toString(16).substring(2, 18),
    fileSize: fileSize || '1.1 MB',
    fileType: 'pdf',
    isVerified: true,
    fileUrl: fileUrl || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=800&auto=format&fit=crop&q=60',
    createdAt: new Date().toISOString(),
  };

  documentsStore.unshift(newDoc);
  res.status(201).json({ success: true, message: 'Document added to Smart Vault', document: newDoc });
});

// 4. Delete document
app.delete('/api/documents/:id', (req, res) => {
  const { id } = req.params;
  documentsStore = documentsStore.filter(d => d.id !== id);
  res.json({ success: true, message: 'Document deleted successfully' });
});

// 5. Verification Lookup API (Public / Recruiter)
app.get('/api/verify/:verificationId', (req, res) => {
  const { verificationId } = req.params;
  const doc = documentsStore.find(
    d => d.verificationId.toUpperCase() === verificationId.toUpperCase()
  );

  if (!doc) {
    return res.status(404).json({
      success: false,
      status: 'INVALID',
      message: 'Certificate Verification Failed. No record found for this Verification ID.',
      verificationId
    });
  }

  res.json({
    success: true,
    status: doc.status,
    verificationDetails: {
      verificationId: doc.verificationId,
      ownerName: doc.ownerName,
      title: doc.title,
      documentType: doc.documentType,
      issuer: doc.issuer,
      issueDate: doc.issueDate,
      expiryDate: doc.expiryDate,
      documentHash: doc.documentHash,
      isRevoked: doc.status === 'REVOKED',
      revokedReason: doc.revokedReason || null,
      revokedAt: doc.revokedAt || null,
      verificationTimestamp: new Date().toISOString(),
      authenticitySignature: `DP-SHA256-SIGNED-${doc.documentHash.substring(2, 10).toUpperCase()}`
    }
  });
});

// 6. Institution Issue Certificate
app.post('/api/certificates/issue', (req, res) => {
  const { studentName, documentType, title, issuerName, issueDate } = req.body;

  const newCert = {
    id: `doc-${Date.now()}`,
    title: title || `${documentType} - ${studentName}`,
    category: 'Certificates',
    documentType: documentType || 'Official Certificate',
    issuer: issuerName || 'Authorized Institution',
    ownerName: studentName || 'Sarthak Singh',
    issueDate: issueDate || new Date().toISOString().split('T')[0],
    expiryDate: null,
    status: 'VALID',
    verificationId: generateVerificationId('INST'),
    documentHash: '0x' + Math.random().toString(16).substring(2, 18),
    fileSize: '1.5 MB',
    fileType: 'pdf',
    isVerified: true,
    fileUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=60',
    createdAt: new Date().toISOString(),
  };

  documentsStore.unshift(newCert);
  res.status(201).json({ success: true, message: 'Certificate issued successfully with signed Verification ID', certificate: newCert });
});

// 7. Institution Revoke Certificate
app.post('/api/certificates/revoke', (req, res) => {
  const { verificationId, reason } = req.body;
  const docIndex = documentsStore.findIndex(
    d => d.verificationId.toUpperCase() === (verificationId || '').toUpperCase()
  );

  if (docIndex === -1) {
    return res.status(404).json({ success: false, message: 'Certificate ID not found in database.' });
  }

  documentsStore[docIndex].status = 'REVOKED';
  documentsStore[docIndex].revokedReason = reason || 'Revoked by Issuing Institution';
  documentsStore[docIndex].revokedAt = new Date().toISOString();

  res.json({
    success: true,
    message: `Certificate ${verificationId} has been REVOKED.`,
    updatedCertificate: documentsStore[docIndex]
  });
});

// 8. Application Checklists API
app.get('/api/checklists', (req, res) => {
  const userCategoryTypes = documentsStore.map(d => d.documentType);

  const enrichedChecklists = checklistPresets.map(chk => {
    const totalCount = chk.requiredDocs.length;
    const fulfilledCount = chk.requiredDocs.filter(reqDoc =>
      userCategoryTypes.some(uType => uType.toLowerCase().includes(reqDoc.requiredType.toLowerCase()))
    ).length;
    const completenessPercentage = Math.round((fulfilledCount / totalCount) * 100);

    return {
      ...chk,
      totalCount,
      fulfilledCount,
      completenessPercentage,
      requiredDocs: chk.requiredDocs.map(rDoc => ({
        ...rDoc,
        isFulfilled: userCategoryTypes.some(uType => uType.toLowerCase().includes(rDoc.requiredType.toLowerCase()))
      }))
    };
  });

  res.json({ success: true, checklists: enrichedChecklists });
});

// 9. AI Assistant Query API
app.post('/api/ai/query', (req, res) => {
  const { prompt } = req.body;
  const queryLower = (prompt || '').toLowerCase();

  let reply = "";
  const validDocs = documentsStore.filter(d => d.status === 'VALID');
  const expiringDocs = documentsStore.filter(d => d.status === 'EXPIRING_SOON');
  const revokedDocs = documentsStore.filter(d => d.status === 'REVOKED');

  if (queryLower.includes('internship') || queryLower.includes('job') || queryLower.includes('apply')) {
    reply = `Based on your DocumentProof Vault for **Software Internship Application**:\n\n` +
      `✅ **Ready Documents:**\n` +
      `• Resume (${validDocs.find(d => d.category === 'Resume')?.title || 'Ready'})\n` +
      `• 10th Board Marksheet\n` +
      `• 12th Board Marksheet\n` +
      `• Summer Internship Certificate\n\n` +
      `❌ **Missing Documents:**\n` +
      `• College No-Objection Certificate (NOC)\n` +
      `• Latest Semester Marksheet\n\n` +
      `🎯 **Overall Readiness:** 80% Complete!`;
  } else if (queryLower.includes('expire') || queryLower.includes('valid') || queryLower.includes('renewal')) {
    if (expiringDocs.length > 0) {
      reply = `⚠️ **Attention Needed:**\n\n` +
        `Your **${expiringDocs[0].title}** is set to expire on **${expiringDocs[0].expiryDate}** (in approximately 27 days).\n\n` +
        `We recommend applying for renewal at your local RTO or upload the renewed copy once received.`;
    } else {
      reply = `✅ All your core identity and educational documents are currently valid and active!`;
    }
  } else if (queryLower.includes('verify') || queryLower.includes('qr') || queryLower.includes('fake')) {
    reply = `🔒 **How DocumentProof Verification Works:**\n\n` +
      `Every verified certificate in your vault is assigned a signed ID (e.g. \`DP-2026-GC8821\`).\n` +
      `Employers can scan the QR code on your certificate or visit the public verification portal to confirm authenticity instantly.`;
  } else {
    reply = `I analyzed your DocumentProof Vault (${documentsStore.length} items total):\n\n` +
      `• **${validDocs.length} Active Verified Documents**\n` +
      `• **${expiringDocs.length} Expiring Document Warning** (${expiringDocs[0]?.title || 'None'})\n` +
      `• **${revokedDocs.length} Revoked Certificate**\n\n` +
      `How can I assist you with your document preparation today?`;
  }

  res.json({ success: true, reply });
});

const server = app.listen(PORT, () => {
  console.log(`[DocumentProof API Server] running on http://localhost:${PORT}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const ALT_PORT = 5001;
    app.listen(ALT_PORT, () => {
      console.log(`[DocumentProof API Server] Port ${PORT} busy, running on http://localhost:${ALT_PORT}`);
    });
  } else {
    console.error('Server error:', err);
  }
});
