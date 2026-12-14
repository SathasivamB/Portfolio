import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import { handleImageUpload, handleDocumentUpload, getSafeResumeAnchorProps } from '../lib/mediaUpload';
import { CERTIFICATE_CATEGORIES } from '../data/certificatesData';
import ResumeModal from './ResumeModal';
import CertificateViewerModal, { isPdfCertificateUrl } from './CertificateViewerModal';

const FALLBACK_CERT_IMG =
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80';

const TABS = [
  { id: 'certificate', label: 'Certificates', icon: '📜' },
  { id: 'project', label: 'Projects', icon: '📦' },
  { id: 'resume', label: 'Updated Resume', icon: '📄' },
  { id: 'more', label: 'Skills & More', icon: '✨' }
];

const QuickUploadModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { isAdmin, currentUser, loginAdmin, syncSession } = useAuth();
  const {
    certificates,
    projects,
    addCertificate,
    addProject,
    resumeUrl,
    updateResumeUrl,
    skillGroups,
    updateSkillGroups,
    educationItems,
    updateEducationItems,
    isSupabaseReady,
    supabaseConfig,
    updateSupabaseCredentials
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState('certificate');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [isResumePreviewOpen, setIsResumePreviewOpen] = useState(false);
  const [viewingCertificate, setViewingCertificate] = useState(null);
  const [certSideSearch, setCertSideSearch] = useState('');

  // Inline Admin Sign-in state (when !isAdmin)
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [showSupabaseSetup, setShowSupabaseSetup] = useState(!isSupabaseReady);
  const [sbUrl, setSbUrl] = useState(supabaseConfig?.url || '');
  const [sbKey, setSbKey] = useState(supabaseConfig?.anonKey || '');

  // Certificate Upload State
  const certFileInputRef = useRef(null);
  const [certTitle, setCertTitle] = useState('');
  const [certInstitution, setCertInstitution] = useState('');
  const [certCategory, setCertCategory] = useState('Web Development');
  const [certCustomCategory, setCertCustomCategory] = useState('');
  const [certCompleted, setCertCompleted] = useState('');
  const [certGrade, setCertGrade] = useState('');
  const [certImg, setCertImg] = useState('');
  const [certLink, setCertLink] = useState('');
  const [certSkills, setCertSkills] = useState('');
  const [certDesc, setCertDesc] = useState('');
  const [certPdfName, setCertPdfName] = useState('');
  const [lastCertAdded, setLastCertAdded] = useState(null);

  // Project Upload State
  const projFileInputRef = useRef(null);
  const [projTitle, setProjTitle] = useState('');
  const [projTagline, setProjTagline] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projTech, setProjTech] = useState('');
  const [projImage, setProjImage] = useState('');
  const [projLinks, setProjLinks] = useState('');
  const [projGithub, setProjGithub] = useState('');
  const [projFeatures, setProjFeatures] = useState('');
  const [projFeatured, setProjFeatured] = useState(false);
  const [lastProjAdded, setLastProjAdded] = useState(null);

  // Resume Upload State
  const resumeFileInputRef = useRef(null);
  const [resumeLinkInput, setResumeLinkInput] = useState(
    resumeUrl && !resumeUrl.startsWith('data:') ? resumeUrl : ''
  );
  const [uploadedResumeName, setUploadedResumeName] = useState('');

  // Skills & More State
  const [selectedSkillGroupId, setSelectedSkillGroupId] = useState(
    skillGroups?.[0]?.id || '__new__'
  );
  const [newSkillCategoryName, setNewSkillCategoryName] = useState('');
  const [newSkillsInput, setNewSkillsInput] = useState('');

  const [eduTitle, setEduTitle] = useState('');
  const [eduInstitution, setEduInstitution] = useState('');
  const [eduPeriod, setEduPeriod] = useState('');
  const [eduLocation, setEduLocation] = useState('');
  const [eduIcon, setEduIcon] = useState('🎓');
  const [eduDesc, setEduDesc] = useState('');

  useEffect(() => {
    if (resumeUrl && !resumeUrl.startsWith('data:')) {
      setResumeLinkInput(resumeUrl);
    } else if (resumeUrl?.startsWith('data:')) {
      setResumeLinkInput('');
    }
  }, [resumeUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isResumePreviewOpen && !viewingCertificate) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isResumePreviewOpen, viewingCertificate, onClose]);

  if (!isOpen) return null;

  const goTo = (path) => {
    setViewingCertificate(null);
    onClose();
    navigate(path);
  };

  // --- Auth Gate Handlers ---
  const handleInlineLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsSigningIn(true);
    const res = await loginAdmin(loginEmail, loginPassword);
    setIsSigningIn(false);

    if (res.success) {
      toast.success('Authenticated! Quick Upload Hub unlocked.');
      setLoginPassword('');
    } else {
      setLoginError(res.error || 'Authentication failed.');
      if (res.needsSupabaseSetup) {
        setShowSupabaseSetup(true);
      }
    }
  };

  const handleSaveSupabaseSetup = async (e) => {
    e.preventDefault();
    updateSupabaseCredentials(sbUrl.trim(), sbKey.trim());
    await syncSession();
    toast.success('Supabase credentials saved. You can sign in now.');
    setLoginError('');
  };

  // --- Certificate Handlers ---
  const processCertFile = async (file) => {
    if (!file) return;
    setIsUploadingFile(true);

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (isPdf) {
      const res = await handleDocumentUpload(file, 'certificates');
      setIsUploadingFile(false);
      if (res.success) {
        setCertLink(res.url);
        setCertPdfName(file.name);
        if (!certTitle.trim()) {
          setCertTitle(file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' '));
        }
        toast.success(
          res.storage === 'supabase'
            ? `Uploaded PDF "${file.name}" to Supabase Storage!`
            : `Attached PDF "${file.name}" locally!`
        );
      } else {
        toast.error(res.error);
      }
      return;
    }

    if (!file.type.startsWith('image/')) {
      setIsUploadingFile(false);
      toast.error('Please upload an image (.png, .jpg, .webp) or PDF file.');
      return;
    }

    const res = await handleImageUpload(file, 'certificates');
    setIsUploadingFile(false);
    if (res.success) {
      setCertImg(res.url);
      if (!certTitle.trim()) {
        setCertTitle(file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '));
      }
      toast.success(
        res.storage === 'supabase'
          ? `Uploaded "${file.name}" to Supabase Storage!`
          : `Loaded "${file.name}" preview!`
      );
    } else {
      toast.error(res.error);
    }
  };

  const resolvedCertCategory =
    certCategory === '__custom__' ? (certCustomCategory.trim() || 'Participation & Challenges') : certCategory;

  const handleOpenPendingCertPreview = () => {
    setViewingCertificate({
      title: certTitle.trim() || certPdfName || 'Uploaded Certificate Preview',
      institution: certInstitution.trim() || 'Preview (Not yet published)',
      category: resolvedCertCategory,
      completed: certCompleted.trim(),
      grade: certGrade.trim() || 'Preview',
      img: certImg.trim(),
      link: certLink.trim(),
      skills: certSkills
        ? certSkills.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
      desc: certDesc.trim()
    });
  };

  const handlePublishCertificate = (e) => {
    e.preventDefault();
    if (!certTitle.trim()) {
      toast.error('Certificate title is required.');
      return;
    }

    const created = addCertificate({
      title: certTitle.trim(),
      institution: certInstitution.trim() || 'Verified Issuer',
      category: resolvedCertCategory,
      completed:
        certCompleted.trim() ||
        new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      grade: certGrade.trim() || 'Verified',
      img: certImg.trim() || FALLBACK_CERT_IMG,
      link: certLink.trim() || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
      linkedinUrl: certLink.trim() || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
      skills: certSkills,
      desc:
        certDesc.trim() ||
        `Verified qualification awarded by ${certInstitution.trim() || 'issuing organization'}.`
    });

    setLastCertAdded(created);
    toast.success(`Certificate "${created.title}" uploaded & live!`);
    setCertTitle('');
    setCertInstitution('');
    setCertCustomCategory('');
    setCertCompleted('');
    setCertGrade('');
    setCertImg('');
    setCertLink('');
    setCertSkills('');
    setCertDesc('');
    setCertPdfName('');
  };

  // --- Project Handlers ---
  const processProjectImage = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image screenshot (.png, .jpg, .webp) for the project preview.');
      return;
    }

    setIsUploadingFile(true);
    const res = await handleImageUpload(file, 'projects');
    setIsUploadingFile(false);

    if (res.success) {
      setProjImage(res.url);
      toast.success(
        res.storage === 'supabase'
          ? `Uploaded "${file.name}" to Supabase Storage!`
          : `Loaded screenshot "${file.name}"!`
      );
    } else {
      toast.error(res.error);
    }
  };

  const handlePublishProject = (e) => {
    e.preventDefault();
    if (!projTitle.trim() || !projDesc.trim()) {
      toast.error('Project title and description are required.');
      return;
    }

    const created = addProject({
      title: projTitle.trim(),
      tagline: projTagline.trim() || 'Modern Web Application',
      desc: projDesc.trim(),
      tech: projTech || 'React.js, JavaScript, CSS3',
      image: projImage.trim(),
      links: projLinks.trim(),
      github: projGithub.trim(),
      features: projFeatures,
      featured: projFeatured,
      isPublished: true
    });

    setLastProjAdded(created);
    toast.success(`Project "${created.title}" published to portfolio!`);
    setProjTitle('');
    setProjTagline('');
    setProjDesc('');
    setProjTech('');
    setProjImage('');
    setProjLinks('');
    setProjGithub('');
    setProjFeatures('');
    setProjFeatured(false);
  };

  // --- Resume Handlers ---
  const processResumeFile = async (file) => {
    if (!file) return;
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      toast.error('Please upload a PDF file (.pdf) for your resume.');
      return;
    }

    setIsUploadingFile(true);
    const res = await handleDocumentUpload(file, 'resumes');
    setIsUploadingFile(false);

    if (res.success) {
      updateResumeUrl(res.url);
      setUploadedResumeName(file.name);
      toast.success(
        res.storage === 'supabase'
          ? `Resume "${file.name}" uploaded to Supabase & updated live!`
          : `Resume "${file.name}" saved & updated across portfolio!`
      );
    } else {
      toast.error(res.error);
    }
  };

  const handleSaveResumeLink = (e) => {
    e.preventDefault();
    if (!resumeLinkInput.trim()) {
      toast.error('Please enter a valid Resume URL or upload a PDF.');
      return;
    }
    updateResumeUrl(resumeLinkInput.trim());
    setUploadedResumeName('');
    toast.success('Updated Resume link is now live across your portfolio!');
  };

  // --- Skills & Education Handlers ---
  const handleQuickAddSkills = (e) => {
    e.preventDefault();
    const parsedSkills = newSkillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (parsedSkills.length === 0) {
      toast.error('Enter at least one skill (comma-separated).');
      return;
    }

    if (selectedSkillGroupId === '__new__') {
      if (!newSkillCategoryName.trim()) {
        toast.error('Please enter a category name.');
        return;
      }
      const nextGroup = {
        id: 'skill_' + Date.now(),
        category: newSkillCategoryName.trim(),
        skills: parsedSkills
      };
      updateSkillGroups([...skillGroups, nextGroup]);
      toast.success(`Created "${nextGroup.category}" with ${parsedSkills.length} skill(s)!`);
      setNewSkillCategoryName('');
      setNewSkillsInput('');
      return;
    }

    const updated = skillGroups.map((grp) => {
      if (grp.id === selectedSkillGroupId) {
        const existingLower = new Set((grp.skills || []).map((s) => s.toLowerCase()));
        const uniqueAdditions = parsedSkills.filter((s) => !existingLower.has(s.toLowerCase()));
        return {
          ...grp,
          skills: [...(grp.skills || []), ...uniqueAdditions]
        };
      }
      return grp;
    });

    updateSkillGroups(updated);
    toast.success(`Added skills to your portfolio!`);
    setNewSkillsInput('');
  };

  const handleQuickAddEducation = (e) => {
    e.preventDefault();
    if (!eduTitle.trim()) {
      toast.error('Title is required.');
      return;
    }

    const nextItem = {
      id: 'edu_' + Date.now(),
      icon: eduIcon || '🎓',
      title: eduTitle.trim(),
      institution: eduInstitution.trim(),
      period: eduPeriod.trim(),
      location: eduLocation.trim(),
      description: eduDesc.trim()
    };

    updateEducationItems([nextItem, ...educationItems]);
    toast.success(`Added "${nextItem.title}" to Education & Milestones!`);
    setEduTitle('');
    setEduInstitution('');
    setEduPeriod('');
    setEduLocation('');
    setEduDesc('');
  };

  const isLocalResume = typeof resumeUrl === 'string' && resumeUrl.startsWith('data:');

  const sidePanelCerts = (certificates || []).filter((c) => {
    if (!certSideSearch.trim()) return true;
    const q = certSideSearch.toLowerCase();
    return (
      c.title?.toLowerCase().includes(q) ||
      c.institution?.toLowerCase().includes(q) ||
      c.category?.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="modal-overlay quick-upload-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Upload Hub"
      onClick={onClose}
    >
      <div className="quick-upload-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="quick-upload-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '800', color: 'var(--text-primary)' }}>
                ⚡ Quick Upload Hub
              </h3>
              <span className="quick-upload-kbd">Ctrl + U</span>
              {isAdmin && (
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  Signed in as <strong>{currentUser?.name || 'Sathasivam B'}</strong>
                </span>
              )}
            </div>
            <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: 'var(--text-muted)' }}>
              Full-screen upload workspace for certificates, projects, updated resume, skills, and milestones.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {isAdmin && (
              <>
                <button
                  type="button"
                  className="recruiter-pill-btn"
                  onClick={() => goTo('/certificates')}
                >
                  Public Certificates ↗
                </button>
                <button
                  type="button"
                  className="recruiter-pill-btn"
                  onClick={() => goTo('/admin')}
                  title="Open full Admin CMS Studio"
                >
                  Full CMS ↗
                </button>
              </>
            )}
            <button
              type="button"
              className="quick-upload-close"
              onClick={onClose}
              aria-label="Close Quick Upload Hub"
            >
              &times;
            </button>
          </div>
        </div>

        {/* Auth Gate when not signed in */}
        {!isAdmin ? (
          <div
            className="quick-upload-body"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <div className="surface-card" style={{ padding: '26px', borderRadius: '18px', width: '100%', maxWidth: '480px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <span style={{ fontSize: '24px' }}>🔒</span>
                <div>
                  <h4 style={{ margin: 0, fontSize: '17px', fontWeight: '700' }}>
                    Owner Authentication Required
                  </h4>
                  <p style={{ margin: '2px 0 0 0', fontSize: '12.5px', color: 'var(--text-muted)' }}>
                    Sign in once to unlock direct uploads from any page.
                  </p>
                </div>
              </div>

              {loginError && (
                <div
                  style={{
                    padding: '10px 14px',
                    background: '#fee2e2',
                    color: '#b91c1c',
                    borderRadius: '10px',
                    fontSize: '13px',
                    marginBottom: '14px'
                  }}
                >
                  {loginError}
                </div>
              )}

              <form onSubmit={handleInlineLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="qu-email">Admin Email</label>
                  <input
                    id="qu-email"
                    type="email"
                    className="form-input"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="sathasivamb@gmail.com"
                    required
                    autoFocus
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="qu-password">Password</label>
                  <input
                    id="qu-password"
                    type="password"
                    className="form-input"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
                  <button
                    type="submit"
                    className="contact-submit-btn"
                    disabled={isSigningIn}
                    style={{ height: '42px', fontSize: '14px', flex: '1 1 180px' }}
                  >
                    {isSigningIn ? 'Verifying...' : 'Unlock Quick Upload Hub'}
                  </button>
                  <button
                    type="button"
                    className="recruiter-pill-btn"
                    onClick={() => goTo('/login')}
                  >
                    Open Login Page ↗
                  </button>
                </div>
              </form>

              <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--border-color)' }}>
                <button
                  type="button"
                  className="recruiter-pill-btn"
                  onClick={() => setShowSupabaseSetup((prev) => !prev)}
                >
                  {showSupabaseSetup ? 'Hide Supabase Setup' : '⚙️ Configure Supabase Connection'}
                </button>

                {showSupabaseSetup && (
                  <form
                    onSubmit={handleSaveSupabaseSetup}
                    style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                  >
                    <input
                      type="url"
                      className="form-input"
                      value={sbUrl}
                      onChange={(e) => setSbUrl(e.target.value)}
                      placeholder="https://your-project.supabase.co"
                      required
                    />
                    <input
                      type="password"
                      className="form-input"
                      value={sbKey}
                      onChange={(e) => setSbKey(e.target.value)}
                      placeholder="Supabase Anon Public Key"
                      required
                    />
                    <button type="submit" className="contact-reset-btn" style={{ height: '38px', width: 'fit-content' }}>
                      Save Supabase Keys
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="quick-upload-workspace">
            {/* LEFT SIDE PANEL NAVIGATION */}
            <aside className="quick-upload-sidebar">
              <div className="quick-upload-nav-list">
                {TABS.map((tab) => {
                  const badge =
                    tab.id === 'certificate'
                      ? certificates.length
                      : tab.id === 'project'
                      ? projects.length
                      : null;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      className={`quick-upload-nav-btn ${activeTab === tab.id ? 'active' : ''}`}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setIsDragging(false);
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                        <span>{tab.icon}</span>
                        <span>{tab.label}</span>
                      </span>
                      {badge !== null && (
                        <span className="quick-upload-nav-badge">{badge}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                className="quick-upload-sidebar-footer"
                style={{
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Click any uploaded certificate in the right panel or preview box to inspect it full screen.
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  <kbd style={{ padding: '1px 5px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>Esc</kbd> to close
                </div>
              </div>
            </aside>

            {/* CENTER UPLOAD FORM WORKSPACE */}
            <div className="quick-upload-body">
              {/* TAB 1: CERTIFICATE */}
              {activeTab === 'certificate' && (
                <form onSubmit={handlePublishCertificate} style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '820px' }}>
                  {lastCertAdded && (
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: '12px',
                        background: '#dcfce7',
                        color: '#166534',
                        fontSize: '13px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '8px'
                      }}
                    >
                      <span>✓ Added <strong>{lastCertAdded.title}</strong> to your portfolio!</span>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          type="button"
                          onClick={() => setViewingCertificate(lastCertAdded)}
                          style={{
                            background: '#166534',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '14px',
                            padding: '4px 12px',
                            fontSize: '12px',
                            fontWeight: '600',
                            cursor: 'pointer'
                          }}
                        >
                          👁️ View Certificate
                        </button>
                        <button
                          type="button"
                          onClick={() => goTo('/certificates')}
                          style={{
                            background: '#15803d',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '14px',
                            padding: '4px 12px',
                            fontSize: '12px',
                            fontWeight: '600',
                            cursor: 'pointer'
                          }}
                        >
                          Public Page ↗
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Dropzone */}
                  <div
                    className={`quick-upload-dropzone ${isDragging ? 'dragging' : ''}`}
                    onClick={() => certFileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      const file = e.dataTransfer.files?.[0];
                      processCertFile(file);
                    }}
                  >
                    <input
                      ref={certFileInputRef}
                      type="file"
                      accept="image/*,.pdf,application/pdf"
                      style={{ display: 'none' }}
                      onChange={(e) => processCertFile(e.target.files?.[0])}
                    />
                    <span style={{ fontSize: '28px' }}>{isUploadingFile ? '⏳' : '📜'}</span>
                    <strong style={{ fontSize: '14.5px' }}>
                      {isUploadingFile
                        ? 'Uploading certificate file...'
                        : 'Drop Certificate Image or PDF here, or click to browse'}
                    </strong>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      Supports PNG, JPG, WEBP thumbnails and PDF certificates
                    </span>
                  </div>

                  {/* Clickable Uploaded Certificate Preview Card */}
                  {(certImg || certPdfName) && (
                    <div
                      className="uploaded-cert-preview-card"
                      role="button"
                      tabIndex={0}
                      onClick={handleOpenPendingCertPreview}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenPendingCertPreview();
                        }
                      }}
                      title="Click to view uploaded certificate full screen"
                    >
                      {certImg ? (
                        <img
                          src={certImg}
                          alt="Uploaded certificate preview"
                          referrerPolicy="no-referrer"
                          style={{
                            width: '150px',
                            height: '96px',
                            objectFit: 'cover',
                            borderRadius: '10px',
                            border: '1.5px solid var(--border-color)',
                            background: '#ffffff'
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '96px',
                            height: '72px',
                            borderRadius: '10px',
                            background: 'var(--accent-soft)',
                            color: 'var(--accent-text)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '26px',
                            fontWeight: '700'
                          }}
                        >
                          📄
                        </div>
                      )}

                      <div style={{ flex: 1, minWidth: '180px' }}>
                        <strong style={{ fontSize: '14px', display: 'block', color: 'var(--text-primary)' }}>
                          {certTitle.trim() || certPdfName || 'Uploaded Certificate Ready'}
                        </strong>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginTop: '3px' }}>
                          {certPdfName ? `PDF attached: ${certPdfName}` : 'Image attached'} · Click to inspect full screen 🔍
                        </span>
                      </div>

                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span className="recruiter-pill-btn" style={{ padding: '6px 12px', fontSize: '12px' }}>
                          🔍 View Full Screen
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCertImg('');
                            setCertPdfName('');
                            if (isPdfCertificateUrl(certLink)) setCertLink('');
                          }}
                          style={{
                            background: '#fee2e2',
                            color: '#dc2626',
                            border: 'none',
                            borderRadius: '14px',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: '600',
                            cursor: 'pointer'
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="quick-upload-grid">
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Certificate Title <span className="required-star">*</span></label>
                      <input
                        type="text"
                        className="form-input"
                        value={certTitle}
                        onChange={(e) => setCertTitle(e.target.value)}
                        placeholder="e.g. AWS Certified Cloud Practitioner"
                        required
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Issuing Organization</label>
                      <input
                        type="text"
                        className="form-input"
                        value={certInstitution}
                        onChange={(e) => setCertInstitution(e.target.value)}
                        placeholder="e.g. Oracle, Coursera, Google Cloud"
                      />
                    </div>
                  </div>

                  <div className="quick-upload-grid">
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Category</label>
                      <select
                        className="form-input"
                        value={certCategory}
                        onChange={(e) => setCertCategory(e.target.value)}
                      >
                        {CERTIFICATE_CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                        <option value="__custom__">➕ Custom Category...</option>
                      </select>
                      {certCategory === '__custom__' && (
                        <input
                          type="text"
                          className="form-input"
                          style={{ marginTop: '8px' }}
                          value={certCustomCategory}
                          onChange={(e) => setCertCustomCategory(e.target.value)}
                          placeholder="Enter custom category (e.g. Hackathons)"
                          required
                        />
                      )}
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Completion Date</label>
                      <input
                        type="text"
                        className="form-input"
                        value={certCompleted}
                        onChange={(e) => setCertCompleted(e.target.value)}
                        placeholder="e.g. December 2026"
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Grade / Score</label>
                      <input
                        type="text"
                        className="form-input"
                        value={certGrade}
                        onChange={(e) => setCertGrade(e.target.value)}
                        placeholder="e.g. 98.5% or Verified"
                      />
                    </div>
                  </div>

                  <div className="quick-upload-grid">
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Image URL (optional)</label>
                      <input
                        type="text"
                        className="form-input"
                        value={certImg}
                        onChange={(e) => setCertImg(e.target.value)}
                        placeholder="Paste image URL or upload above"
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Credential Verification Link</label>
                      <input
                        type="text"
                        className="form-input"
                        value={certLink}
                        onChange={(e) => setCertLink(e.target.value)}
                        placeholder="https://coursera.org/verify/... or Drive link"
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Skills Covered (comma-separated)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={certSkills}
                      onChange={(e) => setCertSkills(e.target.value)}
                      placeholder="React.js, Cloud Architecture, SQL"
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-textarea"
                      rows="2"
                      value={certDesc}
                      onChange={(e) => setCertDesc(e.target.value)}
                      placeholder="Brief summary of competencies validated by this certificate..."
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                    <button
                      type="submit"
                      className="contact-submit-btn"
                      disabled={isUploadingFile}
                      style={{ height: '42px', fontSize: '14px', padding: '0 24px' }}
                    >
                      Publish Certificate
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 2: PROJECT */}
              {activeTab === 'project' && (
                <form onSubmit={handlePublishProject} style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '820px' }}>
                  {lastProjAdded && (
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: '12px',
                        background: '#dcfce7',
                        color: '#166534',
                        fontSize: '13px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '8px'
                      }}
                    >
                      <span>✓ Published <strong>{lastProjAdded.title}</strong> to your Projects page!</span>
                      <button
                        type="button"
                        onClick={() => goTo('/projects')}
                        style={{
                          background: '#15803d',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '14px',
                          padding: '4px 12px',
                          fontSize: '12px',
                          fontWeight: '600',
                          cursor: 'pointer'
                        }}
                      >
                        View Projects ↗
                      </button>
                    </div>
                  )}

                  {/* Dropzone */}
                  <div
                    className={`quick-upload-dropzone ${isDragging ? 'dragging' : ''}`}
                    onClick={() => projFileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      processProjectImage(e.dataTransfer.files?.[0]);
                    }}
                  >
                    <input
                      ref={projFileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => processProjectImage(e.target.files?.[0])}
                    />
                    <span style={{ fontSize: '26px' }}>{isUploadingFile ? '⏳' : '🖼️'}</span>
                    <strong style={{ fontSize: '14px' }}>
                      {isUploadingFile
                        ? 'Uploading project screenshot...'
                        : 'Drop Project Screenshot / Cover Image here, or click to browse'}
                    </strong>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      Recommended 16:9 PNG, JPG, or WEBP preview image
                    </span>
                  </div>

                  {projImage && (
                    <div>
                      <img
                        src={projImage}
                        alt="Project preview"
                        style={{
                          width: '180px',
                          height: '104px',
                          objectFit: 'cover',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)'
                        }}
                      />
                    </div>
                  )}

                  <div className="quick-upload-grid">
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Project Title <span className="required-star">*</span></label>
                      <input
                        type="text"
                        className="form-input"
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="e.g. AI Resume Analyzer"
                        required
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Tagline</label>
                      <input
                        type="text"
                        className="form-input"
                        value={projTagline}
                        onChange={(e) => setProjTagline(e.target.value)}
                        placeholder="e.g. Real-time ATS Scoring Engine"
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Description <span className="required-star">*</span></label>
                    <textarea
                      className="form-textarea"
                      rows="2"
                      value={projDesc}
                      onChange={(e) => setProjDesc(e.target.value)}
                      placeholder="Describe what the project does and the problem it solves..."
                      required
                    />
                  </div>

                  <div className="quick-upload-grid">
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Tech Stack (comma-separated)</label>
                      <input
                        type="text"
                        className="form-input"
                        value={projTech}
                        onChange={(e) => setProjTech(e.target.value)}
                        placeholder="React.js, TypeScript, Supabase, Vercel"
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Cover Image URL (optional)</label>
                      <input
                        type="text"
                        className="form-input"
                        value={projImage}
                        onChange={(e) => setProjImage(e.target.value)}
                        placeholder="Paste image URL or upload above"
                      />
                    </div>
                  </div>

                  <div className="quick-upload-grid">
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Live Demo URL</label>
                      <input
                        type="url"
                        className="form-input"
                        value={projLinks}
                        onChange={(e) => setProjLinks(e.target.value)}
                        placeholder="https://my-project.vercel.app"
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">GitHub Repository URL</label>
                      <input
                        type="url"
                        className="form-input"
                        value={projGithub}
                        onChange={(e) => setProjGithub(e.target.value)}
                        placeholder="https://github.com/SathasivamB/my-project"
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Key Features (one per line)</label>
                    <textarea
                      className="form-textarea"
                      rows="2"
                      value={projFeatures}
                      onChange={(e) => setProjFeatures(e.target.value)}
                      placeholder="Responsive UI across mobile and desktop&#10;Real-time cloud persistence"
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', fontWeight: '600', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={projFeatured}
                        onChange={(e) => setProjFeatured(e.target.checked)}
                      />
                      ★ Mark as Featured Project
                    </label>

                    <button
                      type="submit"
                      className="contact-submit-btn"
                      disabled={isUploadingFile}
                      style={{ height: '42px', fontSize: '14px', padding: '0 24px' }}
                    >
                      Publish Project
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 3: UPDATED RESUME */}
              {activeTab === 'resume' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '820px' }}>
                  <div
                    className={`quick-upload-dropzone ${isDragging ? 'dragging' : ''}`}
                    onClick={() => resumeFileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      processResumeFile(e.dataTransfer.files?.[0]);
                    }}
                  >
                    <input
                      ref={resumeFileInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      style={{ display: 'none' }}
                      onChange={(e) => processResumeFile(e.target.files?.[0])}
                    />
                    <span style={{ fontSize: '30px' }}>{isUploadingFile ? '⏳' : '📄'}</span>
                    <strong style={{ fontSize: '15px' }}>
                      {isUploadingFile
                        ? 'Uploading updated resume PDF...'
                        : 'Drop your Updated Resume PDF here, or click to browse'}
                    </strong>
                    <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                      Updates "Get Resume", Navbar, Sidebar, and Resume Preview immediately
                    </span>
                  </div>

                  {(uploadedResumeName || isLocalResume) && (
                    <div className="surface-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600' }}>
                        ✓ Active Uploaded PDF: {uploadedResumeName || 'Custom Uploaded Resume.pdf'}
                      </span>
                      <span className="status-live-pill">Live on Portfolio</span>
                    </div>
                  )}

                  <form onSubmit={handleSaveResumeLink} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Or Paste Google Drive / External Resume URL</label>
                      <input
                        type="url"
                        className="form-input"
                        value={resumeLinkInput}
                        onChange={(e) => setResumeLinkInput(e.target.value)}
                        placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
                      />
                    </div>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <button
                        type="submit"
                        className="contact-submit-btn"
                        style={{ height: '40px', fontSize: '13.5px', padding: '0 20px' }}
                      >
                        Update Resume Link
                      </button>
                      <button
                        type="button"
                        className="recruiter-pill-btn"
                        onClick={() => setIsResumePreviewOpen(true)}
                      >
                        👁️ Preview Active Resume
                      </button>
                      <a {...getSafeResumeAnchorProps(resumeUrl)}>
                        <button type="button" className="recruiter-pill-btn">
                          Open / Download ↗
                        </button>
                      </a>
                    </div>
                  </form>
                </div>
              )}

              {/* TAB 4: SKILLS & MORE */}
              {activeTab === 'more' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '820px' }}>
                  {/* Quick Add Skills */}
                  <form onSubmit={handleQuickAddSkills} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <h4 style={{ margin: 0, fontSize: '15.5px', fontWeight: '700' }}>
                      🛠️ Quick Add Skills & Tools
                    </h4>
                    <div className="quick-upload-grid">
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Skill Category</label>
                        <select
                          className="form-input"
                          value={selectedSkillGroupId}
                          onChange={(e) => setSelectedSkillGroupId(e.target.value)}
                        >
                          {skillGroups.map((g) => (
                            <option key={g.id} value={g.id}>{g.category}</option>
                          ))}
                          <option value="__new__">➕ Create New Category...</option>
                        </select>
                      </div>
                      {selectedSkillGroupId === '__new__' && (
                        <div className="form-group" style={{ margin: 0 }}>
                          <label className="form-label">New Category Name</label>
                          <input
                            type="text"
                            className="form-input"
                            value={newSkillCategoryName}
                            onChange={(e) => setNewSkillCategoryName(e.target.value)}
                            placeholder="e.g. Cloud & DevOps"
                          />
                        </div>
                      )}
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Skills to Add (comma-separated)</label>
                      <input
                        type="text"
                        className="form-input"
                        value={newSkillsInput}
                        onChange={(e) => setNewSkillsInput(e.target.value)}
                        placeholder="Next.js, TypeScript, Docker, GraphQL"
                      />
                    </div>
                    <div>
                      <button
                        type="submit"
                        className="contact-submit-btn"
                        style={{ height: '38px', fontSize: '13px', padding: '0 20px' }}
                      >
                        Add Skills Live
                      </button>
                    </div>
                  </form>

                  {/* Quick Add Education / Milestone */}
                  <form onSubmit={handleQuickAddEducation} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <h4 style={{ margin: 0, fontSize: '15.5px', fontWeight: '700' }}>
                      🎓 Add Education or Career Milestone
                    </h4>
                    <div className="quick-upload-grid">
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Title / Degree / Role <span className="required-star">*</span></label>
                        <input
                          type="text"
                          className="form-input"
                          value={eduTitle}
                          onChange={(e) => setEduTitle(e.target.value)}
                          placeholder="e.g. Frontend Developer Intern"
                          required
                        />
                      </div>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Institution / Company</label>
                        <input
                          type="text"
                          className="form-input"
                          value={eduInstitution}
                          onChange={(e) => setEduInstitution(e.target.value)}
                          placeholder="e.g. Tech Studio"
                        />
                      </div>
                    </div>
                    <div className="quick-upload-grid">
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Period</label>
                        <input
                          type="text"
                          className="form-input"
                          value={eduPeriod}
                          onChange={(e) => setEduPeriod(e.target.value)}
                          placeholder="e.g. 2026 - Present"
                        />
                      </div>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Location</label>
                        <input
                          type="text"
                          className="form-input"
                          value={eduLocation}
                          onChange={(e) => setEduLocation(e.target.value)}
                          placeholder="e.g. Coimbatore, India"
                        />
                      </div>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Icon</label>
                        <select
                          className="form-input"
                          value={eduIcon}
                          onChange={(e) => setEduIcon(e.target.value)}
                        >
                          <option value="🎓">🎓 Education</option>
                          <option value="💼">💼 Experience</option>
                          <option value="🏆">🏆 Achievement</option>
                          <option value="📜">📜 Program</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Highlights / Description</label>
                      <textarea
                        className="form-textarea"
                        rows="2"
                        value={eduDesc}
                        onChange={(e) => setEduDesc(e.target.value)}
                        placeholder="Key outcomes, coursework, or responsibilities..."
                      />
                    </div>
                    <div>
                      <button
                        type="submit"
                        className="contact-submit-btn"
                        style={{ height: '38px', fontSize: '13px', padding: '0 20px' }}
                      >
                        Add to Timeline
                      </button>
                    </div>
                  </form>

                  {/* Shortcut to full CMS */}
                  <div className="surface-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <strong style={{ fontSize: '14px' }}>Need Bio, Vercel Sync, or LinkedIn Bookmarklet?</strong>
                      <p style={{ margin: '2px 0 0 0', fontSize: '12.5px', color: 'var(--text-muted)' }}>
                        Open the complete CMS Studio to manage all settings, messages, and bulk actions.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="contact-submit-btn"
                      onClick={() => goTo('/admin')}
                      style={{ height: '38px', fontSize: '13px', padding: '0 18px' }}
                    >
                      Open Full CMS Studio →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDE PANEL: UPLOADED CERTIFICATES */}
            {activeTab === 'certificate' && (
              <aside className="quick-upload-cert-panel">
                <div className="quick-upload-cert-panel-header">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '800' }}>
                      📜 Uploaded Certificates ({certificates.length})
                    </h4>
                    <button
                      type="button"
                      className="recruiter-pill-btn"
                      style={{ padding: '4px 10px', fontSize: '11.5px' }}
                      onClick={() => goTo('/certificates')}
                    >
                      All ↗
                    </button>
                  </div>
                  <input
                    type="text"
                    className="form-input"
                    value={certSideSearch}
                    onChange={(e) => setCertSideSearch(e.target.value)}
                    placeholder="🔍 Filter certificates..."
                    style={{ height: '36px', fontSize: '12.5px' }}
                  />
                </div>

                <div className="quick-upload-cert-panel-list">
                  {sidePanelCerts.length === 0 ? (
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '20px' }}>
                      No matching certificates found.
                    </p>
                  ) : (
                    sidePanelCerts.map((cert) => {
                      const hasPdf = isPdfCertificateUrl(cert.link);
                      return (
                        <button
                          key={cert.id}
                          type="button"
                          className="quick-upload-cert-item"
                          onClick={() => setViewingCertificate(cert)}
                          title="Click to view certificate full screen"
                        >
                          <img
                            src={cert.img || FALLBACK_CERT_IMG}
                            alt={cert.title}
                            referrerPolicy="no-referrer"
                            crossOrigin="anonymous"
                            className="quick-upload-cert-thumb"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = FALLBACK_CERT_IMG;
                            }}
                          />
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <strong
                              style={{
                                display: 'block',
                                fontSize: '13px',
                                color: 'var(--text-primary)',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                              }}
                            >
                              {cert.title}
                            </strong>
                            <span
                              style={{
                                display: 'block',
                                fontSize: '11.5px',
                                color: 'var(--text-muted)',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                marginTop: '2px'
                              }}
                            >
                              {cert.institution}
                            </span>
                            <div style={{ display: 'flex', gap: '6px', marginTop: '5px', alignItems: 'center', flexWrap: 'wrap' }}>
                              <span className="project-card-chip" style={{ fontSize: '10px', padding: '2px 7px' }}>
                                {cert.category}
                              </span>
                              {hasPdf && (
                                <span style={{ fontSize: '10px', color: 'var(--accent-text)', fontWeight: '700' }}>
                                  📄 PDF
                                </span>
                              )}
                              <span style={{ fontSize: '10.5px', color: 'var(--accent-text)', fontWeight: '600', marginLeft: 'auto' }}>
                                View 🔍
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>
            )}
          </div>
        )}
      </div>

      <ResumeModal
        isOpen={isResumePreviewOpen}
        onClose={() => setIsResumePreviewOpen(false)}
        resumeUrl={resumeUrl}
      />

      <CertificateViewerModal
        isOpen={Boolean(viewingCertificate)}
        onClose={() => setViewingCertificate(null)}
        certificate={viewingCertificate}
      />
    </div>
  );
};

export default QuickUploadModal;
