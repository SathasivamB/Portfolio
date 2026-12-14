import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { handleImageUpload } from '../../lib/mediaUpload';
import { CERTIFICATE_CATEGORIES } from '../../data/certificatesData';
import CertificateViewerModal from '../CertificateViewerModal';

const CertificatesManager = ({
  certificates,
  addCertificate,
  updateCertificate,
  deleteCertificate,
  deleteCertificates,
  cleanCertificateDuplicates,
  resetCertificatesToDefault,
  showAddDrawer,
  setShowAddDrawer
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = useMemo(() => {
    const extra = (certificates || [])
      .map((c) => c.category)
      .filter((c) => c && !CERTIFICATE_CATEGORIES.includes(c));
    return ['All', ...CERTIFICATE_CATEGORIES, ...Array.from(new Set(extra))];
  }, [certificates]);
  const [certSearchTerm, setCertSearchTerm] = useState('');
  const [showLinkedInSuite, setShowLinkedInSuite] = useState(false);
  const [linkedinBatchInput, setLinkedinBatchInput] = useState('');
  const [viewingCertificate, setViewingCertificate] = useState(null);

  // Bulk Selection State
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedCertIds, setSelectedCertIds] = useState([]);

  // Certificate Form Fields
  const [newCertTitle, setNewCertTitle] = useState('');
  const [newCertInstitution, setNewCertInstitution] = useState('');
  const [newCertCategory, setNewCertCategory] = useState('Web Development');
  const [newCertGrade, setNewCertGrade] = useState('');
  const [newCertCompleted, setNewCertCompleted] = useState('');
  const [newCertImg, setNewCertImg] = useState('');
  const [newCertLink, setNewCertLink] = useState('');
  const [newCertSkills, setNewCertSkills] = useState('');
  const [newCertDesc, setNewCertDesc] = useState('');

  // Edit Certificate State
  const [editingCertId, setEditingCertId] = useState(null);
  const [editCertTitle, setEditCertTitle] = useState('');
  const [editCertInstitution, setEditCertInstitution] = useState('');
  const [editCertCategory, setEditCertCategory] = useState('Web Development');
  const [editCertGrade, setEditCertGrade] = useState('');
  const [editCertCompleted, setEditCertCompleted] = useState('');
  const [editCertImg, setEditCertImg] = useState('');
  const [editCertLink, setEditCertLink] = useState('');
  const [editCertSkills, setEditCertSkills] = useState('');
  const [editCertDesc, setEditCertDesc] = useState('');

  const appOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  // eslint-disable-next-line no-script-url
  const bookmarkletCode = `javascript:(function(){try{let title='',issuer='',link=window.location.href,imgUrl='';const modal=document.querySelector('div[role="dialog"],div.artdeco-modal,.media-viewer,div[data-view-name*="media-viewer"],.feed-shared-media-viewer');if(modal){const mImg=modal.querySelector('img.media-viewer-element,img[src*="licdn.com"],img[src*="media.licdn.com"],img');if(mImg&&mImg.src&&!mImg.src.startsWith('data:')){imgUrl=mImg.src;}const mTitle=modal.querySelector('h1,h2,h3,.artdeco-modal__header,[class*="title"],[class*="headline"]');if(mTitle){title=mTitle.innerText.trim();}}if(!title||!imgUrl){const items=Array.from(document.querySelectorAll('main li,div.scaffold-finite-scroll__content li,ul.pvs-list>li,li.artdeco-list__item,section ul>li')).filter(el=>{const t=el.innerText||'';return t.includes('Issued ')||t.includes('Credential ID')||t.includes('Show credential')||t.includes('Certified');});if(items.length>0){const first=items[0];if(!title){const spans=Array.from(first.querySelectorAll('span[aria-hidden="true"]')).map(s=>s.innerText.trim()).filter(Boolean);if(spans.length>=2){title=spans[0];issuer=spans[1];}else{const lines=first.innerText.split('\\n').map(l=>l.trim()).filter(Boolean);title=lines[0]||'';issuer=lines[1]||'';}}const linkEl=first.querySelector('a[href^="http"]:not([href*="linkedin.com/in/"])');if(linkEl){link=linkEl.href;}if(!imgUrl){const mediaImg=first.querySelector('div.pvs-entity__sub-components img,li.profile-treasury-media-item img,a[href*="media"] img,button img,div[class*="media"] img');const logoImg=first.querySelector('img[src*="licdn.com/dms/image"],img[src*="media.licdn.com"],img');const picked=mediaImg||logoImg;if(picked&&picked.src){imgUrl=picked.src;}}}}if(!title){const lines=(document.querySelector('main')?.innerText||'').split('\\n').map(l=>l.trim()).filter(Boolean);title=lines.find(l=>l.includes('Certified')||l.includes('Certificate'))||'Oracle AI Autonomous Database 2025 Certified Professional';issuer='Oracle';}if(!issuer)issuer='Oracle';const cat=(title.toLowerCase().includes('database')||title.toLowerCase().includes('sql')||title.toLowerCase().includes('rdbms'))?'Database':'Web Development';const certObj={title,institution:issuer,link,img:imgUrl,category:cat};const jsonStr=JSON.stringify(certObj);navigator.clipboard.writeText(jsonStr);const infoMsg='✅ Grabbed certificate:\\n"'+title+'"\\nIssued by: '+issuer+(imgUrl?'\\n🖼️ Thumbnail image captured!':'\\n(No thumbnail attached on LinkedIn)')+'\\n\\nClick OK to open Portfolio Admin and save!';if(confirm(infoMsg)){window.open('${appOrigin}/admin?importCert='+encodeURIComponent(jsonStr),'_blank');}}catch(e){alert('Error: '+e.message);}})();`;

  const handleCreateCertificate = (e) => {
    e.preventDefault();
    if (!newCertTitle.trim()) {
      toast.error('Certificate title is required.');
      return;
    }

    const created = addCertificate({
      title: newCertTitle.trim(),
      institution: newCertInstitution.trim() || 'Verified Issuer',
      category: newCertCategory,
      grade: newCertGrade.trim() || 'Verified',
      completed: newCertCompleted.trim() || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      img: newCertImg.trim() || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
      link: newCertLink.trim() || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
      linkedinUrl: newCertLink.trim() || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
      skills: newCertSkills,
      desc: newCertDesc.trim() || `Verified technical qualification awarded by ${newCertInstitution.trim() || 'issuing authority'}.`
    });

    toast.success(`Certificate "${created.title}" added to your portfolio!`);
    setShowAddDrawer(false);

    // Reset Form
    setNewCertTitle('');
    setNewCertInstitution('');
    setNewCertGrade('');
    setNewCertCompleted('');
    setNewCertImg('');
    setNewCertLink('');
    setNewCertSkills('');
    setNewCertDesc('');
  };

  const handleImportLinkedInBatch = () => {
    if (!linkedinBatchInput.trim()) {
      toast.error('Please paste LinkedIn certification data or JSON.');
      return;
    }

    try {
      const parsed = JSON.parse(linkedinBatchInput.trim());
      const certArray = Array.isArray(parsed) ? parsed : [parsed];
      let importedCount = 0;

      certArray.forEach((item) => {
        if (item.title || item.name) {
          addCertificate({
            title: item.title || item.name,
            institution: item.institution || item.issuer || item.authority || 'LinkedIn Verified',
            category: item.category || 'Web Development',
            grade: item.grade || 'Verified',
            completed: item.completed || item.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            img: item.img || item.image || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
            link: item.link || item.url || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
            linkedinUrl: item.link || item.url || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
            skills: item.skills || 'Technical Competency',
            desc: item.desc || 'Official certification verified on LinkedIn.'
          });
          importedCount++;
        }
      });

      if (importedCount > 0) {
        toast.success(`Imported ${importedCount} certificate(s)!`);
        setLinkedinBatchInput('');
        setShowLinkedInSuite(false);
      } else {
        toast.error('Could not find valid certificate items in input.');
      }
    } catch {
      toast.error('Invalid JSON format.');
    }
  };

  const handleStartEdit = (cert) => {
    setEditingCertId(cert.id || cert.slug);
    setEditCertTitle(cert.title || '');
    setEditCertInstitution(cert.institution || '');
    setEditCertCategory(cert.category || 'Web Development');
    setEditCertGrade(cert.grade || '');
    setEditCertCompleted(cert.completed || '');
    setEditCertImg(cert.img || '');
    setEditCertLink(cert.link || cert.linkedinUrl || '');
    setEditCertSkills(Array.isArray(cert.skills) ? cert.skills.join(', ') : (cert.skills || ''));
    setEditCertDesc(cert.desc || '');
    setShowAddDrawer(false);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editCertTitle.trim()) {
      toast.error('Certificate title is required.');
      return;
    }

    if (updateCertificate) {
      updateCertificate(editingCertId, {
        title: editCertTitle.trim(),
        institution: editCertInstitution.trim() || 'Verified Issuer',
        category: editCertCategory,
        grade: editCertGrade.trim() || 'Verified',
        completed: editCertCompleted.trim() || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        img: editCertImg.trim() || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
        link: editCertLink.trim(),
        linkedinUrl: editCertLink.trim(),
        skills: editCertSkills,
        desc: editCertDesc.trim()
      });
      toast.success(`Certificate "${editCertTitle}" updated!`);
      setEditingCertId(null);
    }
  };

  const filteredCerts = certificates.filter((c) => {
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch = !certSearchTerm.trim() ||
      c.title?.toLowerCase().includes(certSearchTerm.toLowerCase()) ||
      c.institution?.toLowerCase().includes(certSearchTerm.toLowerCase()) ||
      (Array.isArray(c.skills) ? c.skills.join(' ') : (c.skills || '')).toLowerCase().includes(certSearchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleSelectCert = (id) => {
    setSelectedCertIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    if (filteredCerts.length > 0 && selectedCertIds.length === filteredCerts.length) {
      setSelectedCertIds([]);
    } else {
      setSelectedCertIds(filteredCerts.map(c => c.id));
    }
  };

  const handleDeleteSelected = () => {
    if (selectedCertIds.length === 0) return;
    const count = selectedCertIds.length;
    if (window.confirm(`Are you sure you want to permanently delete ${count} selected certificate${count > 1 ? 's' : ''}?`)) {
      if (typeof deleteCertificates === 'function') {
        deleteCertificates(selectedCertIds);
      } else {
        selectedCertIds.forEach(id => deleteCertificate(id));
      }
      toast.success(`Deleted ${count} certificate${count > 1 ? 's' : ''}!`);
      setSelectedCertIds([]);
      setIsSelectMode(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '20px', fontWeight: '800', margin: 0, color: '#111827' }}>Certificates Studio</h3>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
            Manage verified qualifications, auto-import from LinkedIn, or upload certificate screenshots.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setShowLinkedInSuite(!showLinkedInSuite)}
            style={{
              height: '40px',
              padding: '0 16px',
              borderRadius: '20px',
              border: '1.5px solid #0a66c2',
              background: showLinkedInSuite ? '#0a66c2' : '#f0f7ff',
              color: showLinkedInSuite ? '#ffffff' : '#0a66c2',
              fontWeight: '600',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            ⚡ LinkedIn Ingestion Suite
          </button>

          <button
            onClick={() => setShowAddDrawer(!showAddDrawer)}
            className="contact-submit-btn"
            style={{ height: '40px', minWidth: '140px', fontSize: '13px' }}
          >
            {showAddDrawer ? '✕ Close Form' : '+ Add Certificate'}
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !isSelectMode;
              setIsSelectMode(next);
              if (!next) setSelectedCertIds([]);
            }}
            style={{
              height: '40px',
              padding: '0 16px',
              borderRadius: '20px',
              border: isSelectMode ? '1.5px solid #e11d48' : '1px solid #e5e7eb',
              background: isSelectMode ? '#ffe4e6' : '#ffffff',
              color: isSelectMode ? '#e11d48' : '#374151',
              fontWeight: '600',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
            title="Select multiple certificates to delete"
          >
            {isSelectMode ? '✕ Exit Selection' : '☑️ Select to Delete'}
          </button>

          <button
            onClick={() => {
              const removed = cleanCertificateDuplicates ? cleanCertificateDuplicates() : 0;
              if (removed > 0) {
                toast.success(`Removed ${removed} duplicate certificates! Clean total: ${certificates.length - removed}`);
              } else {
                toast.info('No duplicates found. Your collection is completely clean!');
              }
            }}
            className="contact-reset-btn"
            style={{ height: '40px', fontSize: '13px', padding: '0 14px', background: '#ecfdf5', borderColor: '#a7f3d0', color: '#065f46' }}
            title="Deduplicate certificates"
          >
            🧹 Clean Duplicates
          </button>

          <button
            onClick={() => {
              if (window.confirm('Reset all certificates back to verified factory defaults (10 certificates)?')) {
                resetCertificatesToDefault();
                toast.info('Certificates reset to default verified collection (10 certificates).');
              }
            }}
            className="contact-reset-btn"
            style={{ height: '40px', fontSize: '13px', padding: '0 14px' }}
            title="Reset to verified factory defaults"
          >
            Reset Defaults (10)
          </button>
        </div>
      </div>

      {/* LinkedIn Ingestion Suite Drawer */}
      {showLinkedInSuite && (
        <div style={{ padding: '24px', background: '#f0f7ff', borderRadius: '16px', border: '1.5px solid #bfdbfe', marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <h4 style={{ fontSize: '17px', color: '#1e3a8a', margin: '0 0 4px 0', fontWeight: '700' }}>
                🔗 LinkedIn Auto-Ingestion Suite
              </h4>
              <p style={{ fontSize: '13px', color: '#1e40af', margin: 0, maxWidth: '750px' }}>
                Because LinkedIn restricts automated backend crawling on personal accounts, use these 2 high-speed tools to grab certificates whenever you upload them!
              </p>
            </div>
            <button
              onClick={() => setShowLinkedInSuite(false)}
              style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#1e40af' }}
            >
              ✕
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px', marginTop: '18px' }}>
            {/* Tool 1: 1-Click Bookmarklet */}
            <div style={{ background: '#ffffff', padding: '18px', borderRadius: '14px', border: '1px solid #dbeafe' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ background: '#0a66c2', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 'bold' }}>1</span>
                <strong style={{ fontSize: '14.5px', color: '#0f172a' }}>1-Click Bookmarklet (Instant)</strong>
              </div>
              <p style={{ fontSize: '12.5px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 12px 0' }}>
                Right-click your browser bookmarks bar, add a bookmark with this script, and click it whenever you are on LinkedIn to grab your certificate in 1 second!
              </p>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(bookmarkletCode);
                    toast.success('Bookmarklet script copied! Paste this as the URL in your browser bookmark.');
                  }}
                  style={{
                    padding: '8px 16px',
                    background: '#0a66c2',
                    color: '#ffffff',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  📥 Copy Grabber Script
                </button>
                <a
                  href="https://www.linkedin.com/in/sathasivamb/details/certifications/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', color: '#0a66c2', fontWeight: '600' }}
                >
                  Open LinkedIn Certs ↗
                </a>
              </div>
            </div>

            {/* Tool 2: Batch Paste / JSON Drop */}
            <div style={{ background: '#ffffff', padding: '18px', borderRadius: '14px', border: '1px solid #dbeafe' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ background: '#7c3aed', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 'bold' }}>2</span>
                <strong style={{ fontSize: '14.5px', color: '#0f172a' }}>JSON / Console Batch Importer</strong>
              </div>
              <p style={{ fontSize: '12.5px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 8px 0' }}>
                Paste JSON data or browser console output to import certificates instantly:
              </p>
              <textarea
                rows="3"
                className="form-textarea"
                style={{ fontSize: '12px', fontFamily: 'monospace', marginBottom: '8px' }}
                placeholder='[{"title": "Meta Frontend Professional", "institution": "Coursera", "link": "https://..."}]'
                value={linkedinBatchInput}
                onChange={(e) => setLinkedinBatchInput(e.target.value)}
              />
              <button
                type="button"
                onClick={handleImportLinkedInBatch}
                className="contact-submit-btn"
                style={{ height: '32px', fontSize: '12px', minWidth: '110px' }}
              >
                Import Batch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Certificate Form Drawer */}
      {showAddDrawer && (
        <form onSubmit={handleCreateCertificate} style={{ padding: '24px', background: '#f9fafb', borderRadius: '16px', border: '1.5px solid #e5e7eb', marginBottom: '28px' }}>
          <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '15px' }}>Add New Certificate</h4>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label">Certificate Title *</label>
              <input
                type="text"
                className="form-input"
                value={newCertTitle}
                onChange={(e) => setNewCertTitle(e.target.value)}
                placeholder="e.g. Oracle AI Autonomous Database 2025"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Issuing Authority / Institution *</label>
              <input
                type="text"
                className="form-input"
                value={newCertInstitution}
                onChange={(e) => setNewCertInstitution(e.target.value)}
                placeholder="e.g. Oracle University, Coursera, IBM"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-input"
                value={newCertCategory}
                onChange={(e) => setNewCertCategory(e.target.value)}
              >
                {CERTIFICATE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Grade / Score</label>
              <input
                type="text"
                className="form-input"
                value={newCertGrade}
                onChange={(e) => setNewCertGrade(e.target.value)}
                placeholder="e.g. Certified Professional, 98.26%"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Completion Date</label>
              <input
                type="text"
                className="form-input"
                value={newCertCompleted}
                onChange={(e) => setNewCertCompleted(e.target.value)}
                placeholder="e.g. May 2026"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px' }}>
            {/* Direct File Upload with Preview */}
            <div className="form-group">
              <label className="form-label">Certificate Photo / Screenshot (Upload File or Link)</label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files && e.target.files[0];
                  if (!file) return;
                  const res = await handleImageUpload(file, 'certificates');
                  if (res.success) {
                    setNewCertImg(res.url);
                    toast.success(
                      res.storage === 'supabase'
                        ? `Uploaded "${file.name}" to Supabase Storage!`
                        : `Photo "${file.name}" compressed and attached locally!`
                    );
                  } else {
                    toast.error(res.error || 'Failed to upload image.');
                  }
                }}
                style={{ fontSize: '13px', marginBottom: '8px' }}
              />
              <input
                type="text"
                className="form-input"
                value={newCertImg}
                onChange={(e) => setNewCertImg(e.target.value)}
                placeholder="Or paste image link (e.g. LinkedIn / Cloudinary / Drive)"
              />
              {newCertImg && (
                <div
                  style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                  onClick={() =>
                    setViewingCertificate({
                      title: newCertTitle || 'Uploaded Certificate Preview',
                      institution: newCertInstitution || 'Preview',
                      category: newCertCategory,
                      img: newCertImg,
                      link: newCertLink
                    })
                  }
                  title="Click to view full screen"
                >
                  <img
                    src={newCertImg}
                    alt="Certificate Preview"
                    style={{ width: '110px', height: '70px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #ddd' }}
                  />
                  <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: 'bold' }}>✓ Photo attached (Click to view 🔍)</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Verification / Credential Link</label>
              <input
                type="url"
                className="form-input"
                value={newCertLink}
                onChange={(e) => setNewCertLink(e.target.value)}
                placeholder="https://www.linkedin.com/in/sathasivamb/details/certifications/ or Drive link"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '15px' }}>
            <label className="form-label">Key Skills (comma separated)</label>
            <input
              type="text"
              className="form-input"
              value={newCertSkills}
              onChange={(e) => setNewCertSkills(e.target.value)}
              placeholder="Oracle Cloud, Autonomous Database, AI Vector Search, SQL"
            />
          </div>

          <div className="form-group" style={{ marginTop: '15px' }}>
            <label className="form-label">Description / Summary</label>
            <textarea
              className="form-textarea"
              rows="3"
              value={newCertDesc}
              onChange={(e) => setNewCertDesc(e.target.value)}
              placeholder="Brief description of the skills and concepts mastered in this certification..."
            />
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
            <button type="submit" className="contact-submit-btn" style={{ height: '42px', minWidth: '160px', fontSize: '14px' }}>
              Publish Certificate
            </button>
            <button
              type="button"
              onClick={() => setShowAddDrawer(false)}
              className="contact-reset-btn"
              style={{ height: '42px', minWidth: '100px', fontSize: '14px' }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Edit Certificate Form Drawer */}
      {editingCertId && (
        <form
          onSubmit={handleSaveEdit}
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            border: '2px solid #7c3aed',
            padding: '28px',
            marginBottom: '28px',
            boxShadow: '0 8px 30px rgba(124, 58, 237, 0.12)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#111827', margin: 0 }}>
                ✏️ Edit Certificate Details
              </h3>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>
                Update title, issuing organization, photo attachment, verification link, and key skills.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setEditingCertId(null)}
              style={{ background: 'transparent', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#6b7280' }}
            >
              ✕
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label">Certificate Title *</label>
              <input
                type="text"
                className="form-input"
                value={editCertTitle}
                onChange={(e) => setEditCertTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Issuing Institution</label>
              <input
                type="text"
                className="form-input"
                value={editCertInstitution}
                onChange={(e) => setEditCertInstitution(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-input"
                value={editCertCategory}
                onChange={(e) => setEditCertCategory(e.target.value)}
              >
                {CERTIFICATE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
                {editCertCategory && !CERTIFICATE_CATEGORIES.includes(editCertCategory) && (
                  <option value={editCertCategory}>{editCertCategory}</option>
                )}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Grade / Score</label>
              <input
                type="text"
                className="form-input"
                value={editCertGrade}
                onChange={(e) => setEditCertGrade(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Completion Date</label>
              <input
                type="text"
                className="form-input"
                value={editCertCompleted}
                onChange={(e) => setEditCertCompleted(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px' }}>
            {/* Direct File Upload with Preview */}
            <div className="form-group">
              <label className="form-label">Certificate Photo / Screenshot (Upload File or Link)</label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files && e.target.files[0];
                  if (!file) return;
                  const res = await handleImageUpload(file, 'certificates');
                  if (res.success) {
                    setEditCertImg(res.url);
                    toast.success(
                      res.storage === 'supabase'
                        ? `Uploaded "${file.name}" to Supabase Storage!`
                        : `Photo "${file.name}" compressed and attached locally!`
                    );
                  } else {
                    toast.error(res.error || 'Failed to upload image.');
                  }
                }}
                style={{ fontSize: '13px', marginBottom: '8px' }}
              />
              <input
                type="text"
                className="form-input"
                value={editCertImg}
                onChange={(e) => setEditCertImg(e.target.value)}
                placeholder="Or paste image link"
              />
              {editCertImg && (
                <div
                  style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                  onClick={() =>
                    setViewingCertificate({
                      title: editCertTitle || 'Certificate Preview',
                      institution: editCertInstitution || 'Preview',
                      category: editCertCategory,
                      img: editCertImg,
                      link: editCertLink
                    })
                  }
                  title="Click to view full screen"
                >
                  <img
                    src={editCertImg}
                    alt="Certificate Preview"
                    style={{ width: '110px', height: '70px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #ddd' }}
                  />
                  <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: 'bold' }}>✓ Photo attached (Click to view 🔍)</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Verification / Credential Link</label>
              <input
                type="url"
                className="form-input"
                value={editCertLink}
                onChange={(e) => setEditCertLink(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '15px' }}>
            <label className="form-label">Key Skills (comma separated)</label>
            <input
              type="text"
              className="form-input"
              value={editCertSkills}
              onChange={(e) => setEditCertSkills(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginTop: '15px' }}>
            <label className="form-label">Certificate Summary / Description</label>
            <textarea
              rows="3"
              className="form-textarea"
              value={editCertDesc}
              onChange={(e) => setEditCertDesc(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button
              type="submit"
              className="contact-submit-btn"
              style={{ height: '42px', minWidth: '150px', fontSize: '14px' }}
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setEditingCertId(null)}
              className="contact-reset-btn"
              style={{ height: '42px', minWidth: '100px', fontSize: '14px' }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Bulk Selection Actions Bar */}
      {isSelectMode && (
        <div
          style={{
            background: '#fff1f2',
            border: '1.5px solid #fecdd3',
            borderRadius: '14px',
            padding: '14px 20px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            boxShadow: '0 2px 8px rgba(225, 29, 72, 0.08)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="checkbox"
              id="selectAllCertsCheckbox"
              checked={filteredCerts.length > 0 && selectedCertIds.length === filteredCerts.length}
              onChange={handleToggleSelectAll}
              style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#e11d48' }}
            />
            <label
              htmlFor="selectAllCertsCheckbox"
              style={{ fontWeight: '700', fontSize: '13.5px', color: '#9f1239', cursor: 'pointer' }}
            >
              Select All ({filteredCerts.length})
            </label>
            <span style={{ fontSize: '13px', color: '#be123c', fontWeight: '600', marginLeft: '6px' }}>
              • {selectedCertIds.length} certificate{selectedCertIds.length === 1 ? '' : 's'} selected
            </span>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            {selectedCertIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCertIds([])}
                style={{
                  background: '#ffffff',
                  border: '1px solid #fda4af',
                  color: '#9f1239',
                  padding: '6px 14px',
                  borderRadius: '16px',
                  fontSize: '12.5px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Clear Selection
              </button>
            )}

            <button
              type="button"
              onClick={handleDeleteSelected}
              disabled={selectedCertIds.length === 0}
              style={{
                background: selectedCertIds.length === 0 ? '#fda4af' : '#e11d48',
                color: '#ffffff',
                border: 'none',
                padding: '8px 20px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: '700',
                cursor: selectedCertIds.length === 0 ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: selectedCertIds.length > 0 ? '0 2px 8px rgba(225, 29, 72, 0.35)' : 'none'
              }}
            >
              🗑️ Delete Selected ({selectedCertIds.length})
            </button>

            <button
              type="button"
              onClick={() => {
                setIsSelectMode(false);
                setSelectedCertIds([]);
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#6b7280',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '6px 10px',
                fontWeight: '500'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="🔍 Search certificates by title, issuing organization, or skill..."
          value={certSearchTerm}
          onChange={(e) => setCertSearchTerm(e.target.value)}
          className="form-input"
          style={{ maxWidth: '440px', height: '38px', fontSize: '13px' }}
        />
        {certSearchTerm && (
          <button
            onClick={() => setCertSearchTerm('')}
            style={{
              background: '#f3f4f6',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '16px',
              fontSize: '12px',
              cursor: 'pointer',
              color: '#4b5563'
            }}
          >
            Clear Search ✕
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '6px 16px',
              borderRadius: '20px',
              border: '1px solid ' + (selectedCategory === cat ? '#7c3aed' : '#e5e7eb'),
              background: selectedCategory === cat ? '#7c3aed' : '#ffffff',
              color: selectedCategory === cat ? '#ffffff' : '#374151',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Certificates Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {filteredCerts.map((cert) => {
          const isSelected = selectedCertIds.includes(cert.id);
          return (
            <div
              key={cert.id}
              onClick={() => {
                if (isSelectMode) toggleSelectCert(cert.id);
              }}
              style={{
                background: isSelected ? '#fff5f5' : '#ffffff',
                borderRadius: '16px',
                border: isSelected
                  ? '2px solid #e11d48'
                  : isSelectMode
                  ? '1.5px dashed #fda4af'
                  : '1.5px solid #e5e7eb',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isSelected
                  ? '0 0 0 3px rgba(225, 29, 72, 0.15), 0 4px 12px rgba(0,0,0,0.08)'
                  : '0 2px 8px rgba(0,0,0,0.04)',
                cursor: isSelectMode ? 'pointer' : 'default',
                transition: 'all 0.15s ease',
                position: 'relative'
              }}
            >
              <div style={{ position: 'relative', height: '180px', background: '#f3f4f6', overflow: 'hidden' }}>
                {/* Floating Checkbox when in Select Mode */}
                {isSelectMode && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSelectCert(cert.id);
                    }}
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      zIndex: 10,
                      background: isSelected ? '#e11d48' : 'rgba(255,255,255,0.95)',
                      color: isSelected ? '#ffffff' : '#374151',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 10px',
                      borderRadius: '20px',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                      cursor: 'pointer',
                      fontWeight: '700',
                      fontSize: '11px'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelectCert(cert.id)}
                      style={{ width: '15px', height: '15px', cursor: 'pointer', accentColor: '#e11d48' }}
                    />
                    <span>{isSelected ? 'Selected' : 'Select'}</span>
                  </div>
                )}

                <img
                  src={cert.img || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'}
                  alt={cert.title}
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onClick={(e) => {
                    if (!isSelectMode) {
                      e.stopPropagation();
                      setViewingCertificate(cert);
                    }
                  }}
                  title={isSelectMode ? undefined : 'Click to view certificate full screen'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: isSelectMode ? 'pointer' : 'zoom-in' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: isSelectMode ? '106px' : '12px',
                    background: 'rgba(255,255,255,0.95)',
                    color: '#6d28d9',
                    fontWeight: '600',
                    fontSize: '11px',
                    padding: '3px 10px',
                    borderRadius: '12px',
                    backdropFilter: 'blur(4px)',
                    transition: 'left 0.2s ease'
                  }}
                >
                  {cert.category}
                </span>
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: '#0a66c2',
                    color: '#ffffff',
                    fontWeight: '600',
                    fontSize: '10px',
                    padding: '3px 8px',
                    borderRadius: '12px'
                  }}
                >
                  LinkedIn Verified ✓
                </span>
              </div>

              <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h4 style={{ fontSize: '15.5px', margin: '0 0 6px 0', color: '#111827', fontWeight: '700' }}>{cert.title}</h4>
                  <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 8px 0' }}>{cert.institution}</p>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '11px', background: '#f3f4f6', color: '#374151', padding: '2px 8px', borderRadius: '6px' }}>
                      📅 {cert.completed}
                    </span>
                    {cert.grade && (
                      <span style={{ fontSize: '11px', background: '#ecfdf5', color: '#047857', padding: '2px 8px', borderRadius: '6px', fontWeight: 'bold' }}>
                        Grade: {cert.grade}
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid #f3f4f6' }}>
                  <Link
                    to={`/certificates/${cert.id}`}
                    target="_blank"
                    onClick={(e) => e.stopPropagation()}
                    style={{ fontSize: '12.5px', color: '#7c3aed', fontWeight: '600', textDecoration: 'none' }}
                  >
                    View Public ↗
                  </Link>

                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isSelectMode) setIsSelectMode(true);
                        toggleSelectCert(cert.id);
                      }}
                      style={{
                        background: isSelected ? '#ffe4e6' : '#f3f4f6',
                        color: isSelected ? '#e11d48' : '#374151',
                        border: isSelected ? '1px solid #fecdd3' : '1px solid #e5e7eb',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}
                      title="Select certificate to delete"
                    >
                      {isSelected ? '✓ Selected' : 'Select'}
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartEdit(cert);
                      }}
                      style={{
                        background: '#f5f3ff',
                        color: '#7c3aed',
                        border: '1px solid #ddd6fe',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}
                    >
                      ✏️ Edit
                    </button>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{ fontSize: '12px', color: '#0a66c2', fontWeight: '500' }}
                      >
                        Verify ↗
                      </a>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm(`Delete certificate "${cert.title}"?`)) {
                          deleteCertificate(cert.id);
                          toast.info('Certificate removed.');
                        }
                      }}
                      style={{
                        background: '#fee2e2',
                        color: '#dc2626',
                        border: 'none',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CertificateViewerModal
        isOpen={Boolean(viewingCertificate)}
        onClose={() => setViewingCertificate(null)}
        certificate={viewingCertificate}
      />
    </div>
  );
};

export default CertificatesManager;
