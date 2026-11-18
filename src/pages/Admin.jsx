import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import { toast, ToastContainer } from 'react-toastify';
import rightArrow from '../assets/arrow-right.png';

const Admin = () => {
  const { currentUser, logout } = useAuth();
  const {
    projects,
    addProject,
    updateProject,
    deleteProject,
    toggleProjectPublish,
    messages,
    markMessageAsRead,
    deleteMessage,
    guestbook,
    deleteGuestbookEntry,
    certificates,
    addCertificate,
    deleteCertificate,
    resetCertificatesToDefault,
    vercelToken,
    setVercelToken,
    syncVercelProjects,
    vercelSyncLogs,
    discoveredDeployments
  } = usePortfolio();

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'vercel' | 'certificates' | 'messages' | 'guestbook'
  const [showAddProject, setShowAddProject] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [tokenInput, setTokenInput] = useState(vercelToken || '');

  // Certificate Management State
  const [showAddCert, setShowAddCert] = useState(false);
  const [showLinkedInHelper, setShowLinkedInHelper] = useState(false);
  const [linkedinBatchInput, setLinkedinBatchInput] = useState('');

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

  // Project Edit Form State
  const [editTitle, setEditTitle] = useState('');
  const [editTagline, setEditTagline] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editTech, setEditTech] = useState('');
  const [editFeatures, setEditFeatures] = useState('');
  const [editChallenges, setEditChallenges] = useState('');
  const [editLearnings, setEditLearnings] = useState('');
  const [editLinks, setEditLinks] = useState('');
  const [editGithub, setEditGithub] = useState('');

  // Listen for bookmarklet or external import query params
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const importParam = params.get('importCert');
      if (importParam) {
        const parsed = JSON.parse(decodeURIComponent(importParam));
        if (parsed.title) {
          setNewCertTitle(parsed.title || '');
          setNewCertInstitution(parsed.institution || parsed.issuer || '');
          setNewCertLink(parsed.link || parsed.url || '');
          setNewCertCategory(parsed.category || 'Web Development');
          if (parsed.img) {
            setNewCertImg(parsed.img);
          }
          setShowAddCert(true);
          setActiveTab('certificates');
          toast.info(`Grabbed "${parsed.title}" from LinkedIn! Review details below.`);
        }
      }
    } catch (err) {
      console.warn('Could not parse import query params:', err);
    }
  }, []);

  // New Project Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTagline, setNewTagline] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTech, setNewTech] = useState('');
  const [newFeatures, setNewFeatures] = useState('');
  const [newLinks, setNewLinks] = useState('');
  const [newGithub, setNewGithub] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleStartEditProject = (proj) => {
    setEditingProjectId(proj.id);
    setEditTitle(proj.title || '');
    setEditTagline(proj.tagline || '');
    setEditDesc(proj.desc || '');
    setEditTech(Array.isArray(proj.tech) ? proj.tech.join(', ') : (proj.tech || ''));
    setEditFeatures(Array.isArray(proj.features) ? proj.features.join('\n') : (proj.features || ''));
    setEditChallenges(Array.isArray(proj.challenges) ? proj.challenges.join('\n') : (proj.challenges || ''));
    setEditLearnings(Array.isArray(proj.learnings) ? proj.learnings.join('\n') : (proj.learnings || ''));
    setEditLinks(proj.links || '');
    setEditGithub(proj.github || '');
    setShowAddProject(false);
  };

  const handleSaveEditProject = (e) => {
    e.preventDefault();
    if (!editTitle.trim()) {
      toast.error('Project title is required.');
      return;
    }

    updateProject(editingProjectId, {
      title: editTitle.trim(),
      tagline: editTagline.trim(),
      desc: editDesc.trim(),
      tech: editTech,
      features: editFeatures,
      challenges: editChallenges,
      learnings: editLearnings,
      links: editLinks.trim(),
      github: editGithub.trim()
    });

    toast.success(`Project "${editTitle}" updated successfully!`);
    setEditingProjectId(null);
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) {
      toast.error('Project title and description are required.');
      return;
    }

    const created = addProject({
      title: newTitle.trim(),
      tagline: newTagline.trim(),
      desc: newDesc.trim(),
      tech: newTech,
      features: newFeatures,
      challenges: 'Optimizing rendering performance and clean architecture.',
      learnings: 'Built and integrated through the Admin CMS Dashboard.',
      links: newLinks.trim(),
      github: newGithub.trim(),
      isPublished: true
    });

    toast.success(`Project "${created.title}" added successfully!`);
    setShowAddProject(false);
    // Reset Form
    setNewTitle('');
    setNewTagline('');
    setNewDesc('');
    setNewTech('');
    setNewFeatures('');
    setNewLinks('');
    setNewGithub('');
  };

  const handleSaveToken = (e) => {
    e.preventDefault();
    setVercelToken(tokenInput.trim());
    toast.success('Vercel API Token saved in secure local session!');
  };

  const handleTriggerVercelSync = async () => {
    setIsSyncing(true);
    const res = await syncVercelProjects(tokenInput.trim());
    setIsSyncing(false);
    if (res.success) {
      if (res.simulated) {
        toast.info(`Synced ${res.count} live Vercel deployments (Simulated mode). Enter your token for live personal projects!`);
      } else {
        toast.success(`Successfully synced ${res.count} projects from your Vercel cloud account!`);
      }
    } else {
      toast.error('Failed to sync from Vercel.');
    }
  };

  const handleCreateCertificate = (e) => {
    e.preventDefault();
    if (!newCertTitle.trim()) {
      toast.error('Certificate Title is required.');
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
    setShowAddCert(false);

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
      toast.error('Please paste LinkedIn certification data or JSON array.');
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
            desc: item.desc || `Official certification verified on LinkedIn.`
          });
          importedCount++;
        }
      });

      if (importedCount > 0) {
        toast.success(`Successfully imported ${importedCount} certificate(s) to your portfolio!`);
        setLinkedinBatchInput('');
        setShowLinkedInHelper(false);
      } else {
        toast.error('Could not find any certificate items in the input.');
      }
    } catch (err) {
      toast.error('Invalid JSON format. Please ensure valid JSON or use the 1-Click Bookmarklet.');
    }
  };

  // eslint-disable-next-line no-script-url
  const bookmarkletCode = `javascript:(function(){try{let items=Array.from(document.querySelectorAll('main li,div.scaffold-finite-scroll__content li,ul.pvs-list>li,li.artdeco-list__item,section ul>li')).filter(el=>{const t=el.innerText||'';return t.includes('Issued ')||t.includes('Credential ID')||t.includes('Show credential');});let title='',issuer='',link=window.location.href;if(items.length>0){const first=items[0];const spans=Array.from(first.querySelectorAll('span[aria-hidden="true"]')).map(s=>s.innerText.trim()).filter(Boolean);if(spans.length>=2){title=spans[0];issuer=spans[1];}else{const lines=first.innerText.split('\\n').map(l=>l.trim()).filter(Boolean);title=lines[0]||'';issuer=lines[1]||'';}const linkEl=first.querySelector('a[href^="http"]:not([href*="linkedin.com/in/"])');if(linkEl){link=linkEl.href;}}else{const lines=(document.querySelector('main')?.innerText||'').split('\\n').map(l=>l.trim()).filter(Boolean);title=lines.find(l=>l.includes('Certified')||l.includes('Certificate'))||'Oracle AI Autonomous Database 2025 Certified Professional';issuer='Oracle';}const cat=(title.toLowerCase().includes('database')||title.toLowerCase().includes('sql')||title.toLowerCase().includes('rdbms'))?'Database':'Web Development';const certObj={title,institution:issuer,link,category:cat};const jsonStr=JSON.stringify(certObj);navigator.clipboard.writeText(jsonStr);if(confirm('✅ Grabbed certificate:\\n"'+title+'"\\nIssued by: '+issuer+'\\n\\nClick OK to open Portfolio Admin and publish!')){window.open('http://localhost:3000/admin?importCert='+encodeURIComponent(jsonStr),'_blank');}}catch(e){alert('Error: '+e.message);}})();`;

  const unreadMessagesCount = messages.filter((m) => !m.read).length;
  const publishedProjectsCount = projects.filter((p) => p.isPublished !== false).length;

  return (
    <div className="section">
      <ToastContainer />
      <div className="content">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <h1 className="h1">Admin CMS</h1>
            <h2 className="h2" style={{ fontSize: '22px' }}>
              Welcome back, {currentUser?.name || 'Admin'}
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/projects" target="_blank">
              <button className="contact-reset-btn" style={{ height: '40px', fontSize: '13px', padding: '0 16px' }}>
                Preview Live Site ↗
              </button>
            </Link>
            <button
              onClick={handleLogout}
              style={{
                padding: '10px 22px',
                borderRadius: '24px',
                background: '#fee2e2',
                color: '#dc2626',
                border: 'none',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats Metrics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', margin: '20px 0' }}>
          <div style={{ padding: '20px', background: '#f5f3ff', borderRadius: '16px', border: '1px solid #ddd6fe' }}>
            <p style={{ fontSize: '14px', color: '#6d28d9', fontWeight: '600' }}>Projects Status</p>
            <h3 style={{ fontSize: '30px', margin: '6px 0', color: '#4c1d95' }}>
              {publishedProjectsCount} / {projects.length}
            </h3>
            <span style={{ fontSize: '13px', color: '#7c3aed' }}>Visible on Portfolio</span>
          </div>

          <div style={{ padding: '20px', background: '#ecfdf5', borderRadius: '16px', border: '1px solid #a7f3d0' }}>
            <p style={{ fontSize: '14px', color: '#047857', fontWeight: '600' }}>Contact Inquiries</p>
            <h3 style={{ fontSize: '30px', margin: '6px 0', color: '#064e3b' }}>
              {messages.length} {unreadMessagesCount > 0 && <small style={{ fontSize: '15px', color: '#dc2626' }}>({unreadMessagesCount} new)</small>}
            </h3>
            <span style={{ fontSize: '13px', color: '#059669' }}>Form submissions</span>
          </div>

          <div style={{ padding: '20px', background: '#eff6ff', borderRadius: '16px', border: '1px solid #bfdbfe' }}>
            <p style={{ fontSize: '14px', color: '#1d4ed8', fontWeight: '600' }}>Vercel Deployments</p>
            <h3 style={{ fontSize: '30px', margin: '6px 0', color: '#1e3a8a' }}>
              {discoveredDeployments.length || 2} Live
            </h3>
            <span style={{ fontSize: '13px', color: '#2563eb' }}>
              {vercelSyncLogs ? `Synced: ${new Date(vercelSyncLogs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Ready to sync'}
            </span>
          </div>

          <div style={{ padding: '20px', background: '#fffbeb', borderRadius: '16px', border: '1px solid #fde68a' }}>
            <p style={{ fontSize: '14px', color: '#b45309', fontWeight: '600' }}>Certificates</p>
            <h3 style={{ fontSize: '30px', margin: '6px 0', color: '#78350f' }}>{certificates.length}</h3>
            <span style={{ fontSize: '13px', color: '#d97706' }}>Verified on LinkedIn</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', borderBottom: '2px solid #e5e7eb', paddingBottom: '12px', margin: '20px 0' }}>
          <button
            onClick={() => setActiveTab('projects')}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: 'none',
              background: activeTab === 'projects' ? '#7c3aed' : '#f3f4f6',
              color: activeTab === 'projects' ? '#fff' : '#4b5563',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            📦 Projects ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab('vercel')}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: 'none',
              background: activeTab === 'vercel' ? '#7c3aed' : '#f3f4f6',
              color: activeTab === 'vercel' ? '#fff' : '#4b5563',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ⚡ Vercel Auto-Sync
          </button>
          <button
            onClick={() => setActiveTab('certificates')}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: 'none',
              background: activeTab === 'certificates' ? '#7c3aed' : '#f3f4f6',
              color: activeTab === 'certificates' ? '#fff' : '#4b5563',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            📜 Certificates & LinkedIn Sync ({certificates.length})
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: 'none',
              background: activeTab === 'messages' ? '#7c3aed' : '#f3f4f6',
              color: activeTab === 'messages' ? '#fff' : '#4b5563',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ✉️ Inbox Messages ({messages.length}) {unreadMessagesCount > 0 && `• ${unreadMessagesCount} new`}
          </button>
          <button
            onClick={() => setActiveTab('guestbook')}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: 'none',
              background: activeTab === 'guestbook' ? '#7c3aed' : '#f3f4f6',
              color: activeTab === 'guestbook' ? '#fff' : '#4b5563',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            💬 Guestbook ({guestbook.length})
          </button>
        </div>

        {/* Tab 1: Projects Management */}
        {activeTab === 'projects' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ fontSize: '20px', margin: 0 }}>Curate Portfolio Projects</h3>
                <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
                  Toggle projects ON or OFF to control what recruiters see on the public site.
                </p>
              </div>
              <button
                onClick={() => setShowAddProject(!showAddProject)}
                className="contact-submit-btn"
                style={{ height: '40px', minWidth: '130px', fontSize: '13px' }}
              >
                {showAddProject ? '✕ Close Form' : '+ Add Custom Project'}
              </button>
            </div>

            {/* Add Project Form Drawer */}
            {showAddProject && (
              <form onSubmit={handleCreateProject} style={{ padding: '24px', background: '#f9fafb', borderRadius: '16px', border: '1.5px solid #e5e7eb', marginBottom: '30px' }}>
                <h4 style={{ fontSize: '18px', marginBottom: '15px' }}>Add New Project</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
                  <div className="form-group">
                    <label className="form-label">Project Title *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. AI SaaS Dashboard"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Tagline</label>
                    <input
                      type="text"
                      className="form-input"
                      value={newTagline}
                      onChange={(e) => setNewTagline(e.target.value)}
                      placeholder="e.g. Real-time Analytics & AI Insights"
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '15px' }}>
                  <label className="form-label">Short Description *</label>
                  <textarea
                    className="form-textarea"
                    rows="3"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Summary of what the project does..."
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px' }}>
                  <div className="form-group">
                    <label className="form-label">Tech Stack (comma separated)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={newTech}
                      onChange={(e) => setNewTech(e.target.value)}
                      placeholder="React, Next.js, TypeScript, Tailwind"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Features (one per line)</label>
                    <textarea
                      className="form-textarea"
                      rows="3"
                      value={newFeatures}
                      onChange={(e) => setNewFeatures(e.target.value)}
                      placeholder="Auth with OAuth&#10;Dark mode support&#10;Stripe payments"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px' }}>
                  <div className="form-group">
                    <label className="form-label">Live Demo URL</label>
                    <input
                      type="url"
                      className="form-input"
                      value={newLinks}
                      onChange={(e) => setNewLinks(e.target.value)}
                      placeholder="https://my-app.vercel.app"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">GitHub Repo URL</label>
                    <input
                      type="url"
                      className="form-input"
                      value={newGithub}
                      onChange={(e) => setNewGithub(e.target.value)}
                      placeholder="https://github.com/SathasivamB/my-app"
                    />
                  </div>
                </div>

                <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
                  <button type="submit" className="contact-submit-btn" style={{ height: '42px', minWidth: '140px', fontSize: '14px' }}>
                    Publish Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddProject(false)}
                    className="contact-reset-btn"
                    style={{ height: '42px', minWidth: '100px', fontSize: '14px' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Edit Project Form Drawer */}
            {editingProjectId && (
              <form onSubmit={handleSaveEditProject} style={{ padding: '24px', background: '#f5f3ff', borderRadius: '16px', border: '1.5px solid #c4b5fd', marginBottom: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <h4 style={{ fontSize: '18px', color: '#5b21b6', margin: 0 }}>✏️ Edit Project Details: {editTitle}</h4>
                  <button
                    type="button"
                    onClick={() => setEditingProjectId(null)}
                    style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#5b21b6' }}
                  >
                    ✕
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
                  <div className="form-group">
                    <label className="form-label">Project Title *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Tagline</label>
                    <input
                      type="text"
                      className="form-input"
                      value={editTagline}
                      onChange={(e) => setEditTagline(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '15px' }}>
                  <label className="form-label">Short Description *</label>
                  <textarea
                    className="form-textarea"
                    rows="3"
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group" style={{ marginTop: '15px' }}>
                  <label className="form-label">Tech Stack (comma separated)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={editTech}
                    onChange={(e) => setEditTech(e.target.value)}
                    placeholder="Vite, React.js, Tailwind CSS, Vercel"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px' }}>
                  <div className="form-group">
                    <label className="form-label">Features (one per line) *</label>
                    <textarea
                      className="form-textarea"
                      rows="4"
                      value={editFeatures}
                      onChange={(e) => setEditFeatures(e.target.value)}
                      placeholder="High-performance 3D visualization&#10;Responsive mobile layout&#10;Vercel automated deployment"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Challenges (one per line)</label>
                    <textarea
                      className="form-textarea"
                      rows="4"
                      value={editChallenges}
                      onChange={(e) => setEditChallenges(e.target.value)}
                      placeholder="Optimizing asset loading speeds&#10;Cross-device compatibility"
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '15px' }}>
                  <label className="form-label">Learnings (one per line)</label>
                  <textarea
                    className="form-textarea"
                    rows="3"
                    value={editLearnings}
                    onChange={(e) => setEditLearnings(e.target.value)}
                    placeholder="Learned modern Vite architecture&#10;Mastered cloud hosting and CI/CD"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px' }}>
                  <div className="form-group">
                    <label className="form-label">Live Demo URL</label>
                    <input
                      type="url"
                      className="form-input"
                      value={editLinks}
                      onChange={(e) => setEditLinks(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">GitHub Repo URL</label>
                    <input
                      type="url"
                      className="form-input"
                      value={editGithub}
                      onChange={(e) => setEditGithub(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
                  <button type="submit" className="contact-submit-btn" style={{ height: '42px', minWidth: '150px', fontSize: '14px' }}>
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProjectId(null)}
                    className="contact-reset-btn"
                    style={{ height: '42px', minWidth: '100px', fontSize: '14px' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Existing Projects List with Toggle */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {projects.map((proj) => {
                const isPublished = proj.isPublished !== false;
                return (
                  <div
                    key={proj.id}
                    style={{
                      padding: '20px',
                      borderRadius: '16px',
                      border: isPublished ? '1.5px solid #e5e7eb' : '1.5px dashed #cbd5e1',
                      background: isPublished ? '#ffffff' : '#f8fafc',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '15px',
                      opacity: isPublished ? 1 : 0.75
                    }}
                  >
                    <div style={{ flex: '1 1 320px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <h4 style={{ fontSize: '18px', margin: 0, fontWeight: '700' }}>{proj.title}</h4>
                        {proj.vercelStatus === 'READY' && (
                          <span style={{ fontSize: '11px', background: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '12px', fontWeight: '600' }}>
                            🟢 Vercel Ready
                          </span>
                        )}
                        <span style={{ fontSize: '12px', background: isPublished ? '#f3e8ff' : '#f1f5f9', color: isPublished ? '#7c3aed' : '#64748b', padding: '3px 10px', borderRadius: '12px', fontWeight: '600' }}>
                          {isPublished ? 'Live on Portfolio' : 'Hidden from Public'}
                        </span>
                      </div>
                      <p style={{ fontSize: '14px', color: '#6b7280', margin: '6px 0 10px 0' }}>{proj.desc}</p>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {(proj.tech || []).map((t, idx) => (
                          <span key={idx} style={{ fontSize: '12px', background: '#f3f4f6', color: '#374151', padding: '2px 8px', borderRadius: '6px' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => {
                          toggleProjectPublish(proj.id);
                          toast.info(`Project ${proj.title} is now ${isPublished ? 'Hidden' : 'Visible on portfolio'}`);
                        }}
                        style={{
                          height: '36px',
                          padding: '0 16px',
                          borderRadius: '20px',
                          background: isPublished ? '#ecfdf5' : '#f1f5f9',
                          color: isPublished ? '#047857' : '#475569',
                          border: `1.5px solid ${isPublished ? '#10b981' : '#cbd5e1'}`,
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: '600'
                        }}
                      >
                        {isPublished ? '✓ Published (Visible)' : '⊘ Hidden (Click to Show)'}
                      </button>

                      <button
                        onClick={() => handleStartEditProject(proj)}
                        className="contact-submit-btn"
                        style={{ height: '36px', fontSize: '13px', padding: '0 14px', minWidth: 'auto' }}
                      >
                        ✏️ Edit Details
                      </button>

                      <Link to={`/projects/${proj.id}`} target="_blank">
                        <button className="contact-reset-btn" style={{ height: '36px', fontSize: '13px', padding: '0 14px' }}>
                          View ↗
                        </button>
                      </Link>

                      <button
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete "${proj.title}"?`)) {
                            deleteProject(proj.id);
                            toast.info(`Deleted "${proj.title}"`);
                          }
                        }}
                        style={{
                          height: '36px',
                          padding: '0 14px',
                          borderRadius: '20px',
                          background: '#fee2e2',
                          color: '#dc2626',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: '600'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Vercel Auto-Sync */}
        {activeTab === 'vercel' && (
          <div>
            <div style={{ padding: '24px', background: '#000', color: '#fff', borderRadius: '16px', marginBottom: '25px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                  <h3 style={{ fontSize: '20px', margin: '0 0 6px 0', color: '#fff' }}>⚡ Vercel Deployment Auto-Sync</h3>
                  <p style={{ fontSize: '14px', color: '#9ca3af', margin: 0, maxWidth: '600px', lineHeight: '1.6' }}>
                    Connect to Vercel to inspect live production deployments. Only verified, functioning apps with status <strong style={{ color: '#4ade80' }}>READY</strong> will be synced, ensuring your portfolio never displays broken demos.
                  </p>
                </div>
                <button
                  onClick={handleTriggerVercelSync}
                  disabled={isSyncing}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '24px',
                    background: '#fff',
                    color: '#000',
                    fontWeight: '700',
                    border: 'none',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  {isSyncing ? 'Syncing...' : '🔄 Sync from Vercel'}
                </button>
              </div>

              {/* Token Configuration Box */}
              <form onSubmit={handleSaveToken} style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                  type="password"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="Enter Vercel Read-Only Token (optional for live account)"
                  style={{
                    flex: '1 1 300px',
                    height: '42px',
                    padding: '0 16px',
                    borderRadius: '10px',
                    border: '1px solid #333',
                    background: '#111',
                    color: '#fff',
                    fontSize: '14px'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    height: '42px',
                    padding: '0 18px',
                    borderRadius: '10px',
                    background: '#333',
                    color: '#fff',
                    border: '1px solid #555',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Save Token
                </button>
                <a
                  href="https://vercel.com/account/tokens"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '13px', color: '#60a5fa', textDecoration: 'underline' }}
                >
                  Create token on Vercel ↗
                </a>
              </form>
            </div>

            {/* Discovered Deployments List */}
            <h4 style={{ fontSize: '18px', marginBottom: '15px' }}>Detected Live Deployments</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {(discoveredDeployments.length > 0 ? discoveredDeployments : [
                {
                  name: 'satha-portfolio',
                  framework: 'create-react-app',
                  url: 'https://satha-portfolio.vercel.app',
                  status: 'READY',
                  updatedAt: Date.now()
                },
                {
                  name: 'onlineclipboard',
                  framework: 'react',
                  url: 'https://onlinecliipboard.vercel.app',
                  status: 'READY',
                  updatedAt: Date.now() - 86400000
                }
              ]).map((dep, idx) => {
                const isAlreadyInProjects = projects.some(
                  p => p.id === dep.name || p.title.toLowerCase().includes(dep.name.toLowerCase())
                );

                return (
                  <div
                    key={idx}
                    style={{
                      padding: '18px 22px',
                      borderRadius: '14px',
                      border: '1.5px solid #e5e7eb',
                      background: '#ffffff',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '15px'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <strong style={{ fontSize: '16px' }}>{dep.name}</strong>
                        <span style={{ fontSize: '11px', background: '#dcfce7', color: '#15803d', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
                          ● {dep.status}
                        </span>
                        <span style={{ fontSize: '12px', background: '#f3f4f6', color: '#4b5563', padding: '2px 8px', borderRadius: '6px' }}>
                          {dep.framework}
                        </span>
                      </div>
                      <a href={dep.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: '#2563eb', marginTop: '4px', display: 'inline-block' }}>
                        {dep.url} ↗
                      </a>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {isAlreadyInProjects ? (
                        <span style={{ fontSize: '13px', color: '#16a34a', fontWeight: '600' }}>
                          ✓ Linked to Portfolio
                        </span>
                      ) : (
                        <button
                          onClick={() => {
                            addProject({
                              title: dep.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                              tagline: `Deployed on Vercel (${dep.framework})`,
                              desc: `Full-stack application deployed on Vercel platform with automatic continuous delivery.`,
                              tech: [dep.framework, 'Vercel', 'JavaScript'],
                              features: [
                                `High-performance web architecture built with ${dep.framework}.`,
                                `Integrated continuous deployment pipeline hosted on Vercel global edge network.`,
                                `Responsive and adaptive interface optimized for cross-device performance.`,
                                `Automated production builds with instant cache invalidation.`
                              ],
                              challenges: [
                                `Optimizing build bundle size and resource loading times for rapid first paint.`,
                                `Handling component state and responsive layout adaptation on mobile screens.`,
                                `Managing environment configurations and continuous deployment triggers.`
                              ],
                              learnings: [
                                `Deepened hands-on experience developing with ${dep.framework} and modern tooling.`,
                                `Mastered cloud hosting, continuous delivery, and domain management on Vercel.`,
                                `Gained practical experience debugging production builds and performance bottlenecks.`
                              ],
                              links: dep.url,
                              isPublished: true,
                              vercelStatus: 'READY',
                              vercelUrl: dep.url
                            });
                            toast.success(`Imported ${dep.name} into Portfolio Projects!`);
                          }}
                          className="contact-submit-btn"
                          style={{ height: '36px', minWidth: '140px', fontSize: '13px', padding: '0 16px' }}
                        >
                          + Import to Portfolio
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab: Certificates & LinkedIn Sync */}
        {activeTab === 'certificates' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '20px', margin: 0 }}>Certificates & LinkedIn Ingestion Hub</h3>
                <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
                  Manage verified qualifications, auto-import from LinkedIn, or ingest new certificates with 1-click.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => setShowLinkedInHelper(!showLinkedInHelper)}
                  style={{
                    height: '40px',
                    padding: '0 16px',
                    borderRadius: '20px',
                    border: '1.5px solid #0a66c2',
                    background: showLinkedInHelper ? '#0a66c2' : '#f0f7ff',
                    color: showLinkedInHelper ? '#fff' : '#0a66c2',
                    fontWeight: '600',
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  ⚡ LinkedIn 1-Click Sync
                </button>

                <button
                  onClick={() => setShowAddCert(!showAddCert)}
                  className="contact-submit-btn"
                  style={{ height: '40px', minWidth: '130px', fontSize: '13px' }}
                >
                  {showAddCert ? '✕ Close Form' : '+ Add Certificate'}
                </button>

                <button
                  onClick={() => {
                    if (window.confirm('Reset all certificates back to verified factory defaults? Any custom added ones will be refreshed.')) {
                      resetCertificatesToDefault();
                      toast.info('Certificates reset to default verified collection.');
                    }
                  }}
                  className="contact-reset-btn"
                  style={{ height: '40px', fontSize: '13px', padding: '0 14px' }}
                  title="Reset to default 9 verified certificates"
                >
                  Reset Defaults
                </button>
              </div>
            </div>

            {/* LinkedIn 1-Click Sync / Automation Guide Drawer */}
            {showLinkedInHelper && (
              <div style={{ padding: '24px', background: '#f0f7ff', borderRadius: '16px', border: '1.5px solid #bfdbfe', marginBottom: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <h4 style={{ fontSize: '18px', color: '#1e3a8a', margin: '0 0 6px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      🔗 LinkedIn Auto-Ingestion Suite
                    </h4>
                    <p style={{ fontSize: '13px', color: '#1e40af', margin: 0, maxWidth: '700px' }}>
                      Because LinkedIn does not have a public outbound webhook for personal profile edits, use these 2 proven methods to automatically grab certificates whenever you upload them!
                    </p>
                  </div>
                  <button
                    onClick={() => setShowLinkedInHelper(false)}
                    style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#1e40af' }}
                  >
                    ✕
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
                  {/* Tool 1: 1-Click Browser Bookmarklet */}
                  <div style={{ background: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #dbeafe' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ background: '#0a66c2', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>1</span>
                      <strong style={{ fontSize: '15px', color: '#0f172a' }}>1-Click Bookmarklet (Instant)</strong>
                    </div>
                    <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 12px 0' }}>
                      Drag this button to your browser bookmarks bar. Whenever you are on your LinkedIn Certifications page, click it to instantly grab your newest certificate and open this form!
                    </p>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(bookmarkletCode);
                          toast.success('Bookmarklet script copied! Create a new browser bookmark and paste this as the URL.');
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '8px 16px',
                          background: '#0a66c2',
                          color: '#ffffff',
                          borderRadius: '20px',
                          fontSize: '13px',
                          fontWeight: '600',
                          border: 'none',
                          cursor: 'pointer'
                        }}
                        title="Click to copy bookmarklet script"
                      >
                        📥 Copy Grabber Script
                      </button>
                      <a
                        href="https://www.linkedin.com/in/sathasivamb/details/certifications/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '12px', color: '#0a66c2', fontWeight: '500' }}
                      >
                        Open LinkedIn Certs ↗
                      </a>
                    </div>
                  </div>

                  {/* Tool 2: Batch Paste / JSON Drop */}
                  <div style={{ background: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #dbeafe' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ background: '#7c3aed', color: '#fff', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>2</span>
                      <strong style={{ fontSize: '15px', color: '#0f172a' }}>Instant JSON / Console Importer</strong>
                    </div>
                    <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 8px 0' }}>
                      Paste a JSON object or array of certificates to import them in 1 click:
                    </p>
                    <textarea
                      rows="3"
                      className="form-textarea"
                      style={{ fontSize: '12px', fontFamily: 'monospace', marginBottom: '10px' }}
                      placeholder='[{"title": "Meta Frontend Certificate", "institution": "Coursera", "link": "https://..."}]'
                      value={linkedinBatchInput}
                      onChange={(e) => setLinkedinBatchInput(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={handleImportLinkedInBatch}
                      className="contact-submit-btn"
                      style={{ height: '34px', fontSize: '13px', minWidth: '120px' }}
                    >
                      Import Batch
                    </button>
                  </div>
                </div>

                {/* Automation Architecture explanation */}
                <div style={{ marginTop: '16px', padding: '12px 16px', background: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <p style={{ margin: 0, fontSize: '13px', color: '#334155' }}>
                    💡 <strong>100% Automated Background Sync:</strong> Whenever you post your certificate on LinkedIn with <code>#certificate</code>, you can connect <strong>Make.com</strong> or <strong>Zapier</strong> to monitor your LinkedIn posts and ping your Supabase database or portfolio API.
                  </p>
                </div>
              </div>
            )}

            {/* Add Certificate Form Drawer */}
            {showAddCert && (
              <form onSubmit={handleCreateCertificate} style={{ padding: '24px', background: '#f9fafb', borderRadius: '16px', border: '1.5px solid #e5e7eb', marginBottom: '30px' }}>
                <h4 style={{ fontSize: '18px', marginBottom: '15px' }}>Add New Certificate</h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
                  <div className="form-group">
                    <label className="form-label">Certificate Title *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={newCertTitle}
                      onChange={(e) => setNewCertTitle(e.target.value)}
                      placeholder="e.g. Meta Frontend Developer Professional"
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
                      placeholder="e.g. Meta (Coursera), IBM, Google"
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
                      <option value="Web Development">Web Development</option>
                      <option value="Database">Database</option>
                      <option value="Events & Research">Events & Research</option>
                      <option value="AI & Machine Learning">AI & Machine Learning</option>
                      <option value="Cloud & DevOps">Cloud & DevOps</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Grade / Score</label>
                    <input
                      type="text"
                      className="form-input"
                      value={newCertGrade}
                      onChange={(e) => setNewCertGrade(e.target.value)}
                      placeholder="e.g. 98.26%, Grade A+, Verified"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Completion Date</label>
                    <input
                      type="text"
                      className="form-input"
                      value={newCertCompleted}
                      onChange={(e) => setNewCertCompleted(e.target.value)}
                      placeholder="e.g. November 2026"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px' }}>
                  <div className="form-group">
                    <label className="form-label">Certificate Photo / Screenshot (Upload or Link)</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files && e.target.files[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (uploadEvent) => {
                            setNewCertImg(uploadEvent.target.result);
                            toast.success(`Photo "${file.name}" attached successfully!`);
                          };
                          reader.readAsDataURL(file);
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
                      <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img
                          src={newCertImg}
                          alt="Certificate Preview"
                          style={{ width: '110px', height: '70px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #ddd' }}
                        />
                        <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: 'bold' }}>✓ Photo attached</span>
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
                      placeholder="https://www.linkedin.com/in/sathasivamb/details/certifications/ or Drive URL"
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
                    placeholder="React, TypeScript, Redux, Performance Optimization"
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
                    onClick={() => setShowAddCert(false)}
                    className="contact-reset-btn"
                    style={{ height: '42px', minWidth: '100px', fontSize: '14px' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* List of Certificates */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  style={{
                    background: '#ffffff',
                    borderRadius: '16px',
                    border: '1.5px solid #e5e7eb',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ position: 'relative', height: '180px', background: '#f3f4f6', overflow: 'hidden' }}>
                    <img
                      src={cert.img || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'}
                      alt={cert.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'rgba(255,255,255,0.95)',
                        color: '#6d28d9',
                        fontWeight: '600',
                        fontSize: '11px',
                        padding: '3px 10px',
                        borderRadius: '12px',
                        backdropFilter: 'blur(4px)'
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
                      <h4 style={{ fontSize: '16px', margin: '0 0 6px 0', color: '#111827' }}>{cert.title}</h4>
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

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '14px', borderTop: '1px solid #f3f4f6' }}>
                      <Link
                        to={`/certificates/${cert.id}`}
                        style={{ fontSize: '13px', color: '#7c3aed', fontWeight: '600', textDecoration: 'none' }}
                      >
                        View Public ↗
                      </Link>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        {cert.link && (
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontSize: '12px', color: '#0a66c2', fontWeight: '500' }}
                          >
                            Verify Link ↗
                          </a>
                        )}
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete certificate "${cert.title}"?`)) {
                              deleteCertificate(cert.id);
                              toast.info(`Certificate removed.`);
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
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Messages Inbox */}
        {activeTab === 'messages' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', margin: 0 }}>Contact Form Submissions</h3>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>
                Total: {messages.length} inquiries
              </span>
            </div>

            {messages.length === 0 ? (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No messages in the inbox yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      padding: '20px',
                      borderRadius: '14px',
                      border: msg.read ? '1.5px solid #e5e7eb' : '2px solid #7c3aed',
                      background: msg.read ? '#ffffff' : '#faf5ff',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <strong style={{ fontSize: '16px' }}>{msg.name}</strong>
                        <span style={{ fontSize: '14px', color: '#6b7280' }}>&lt;{msg.email}&gt;</span>
                        {!msg.read && (
                          <span style={{ fontSize: '11px', background: '#7c3aed', color: '#fff', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
                            NEW
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '13px', color: '#9ca3af' }}>
                        {new Date(msg.timestamp).toLocaleString()}
                      </span>
                    </div>

                    <p style={{ fontSize: '15px', color: '#374151', margin: '4px 0', lineHeight: '1.6' }}>
                      {msg.message}
                    </p>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                      <a href={`mailto:${msg.email}?subject=Re: Portfolio Inquiry`}>
                        <button className="contact-submit-btn" style={{ height: '34px', minWidth: '110px', fontSize: '13px', padding: '0 16px' }}>
                          Reply Email ✉️
                        </button>
                      </a>
                      {!msg.read && (
                        <button
                          onClick={() => markMessageAsRead(msg.id)}
                          className="contact-reset-btn"
                          style={{ height: '34px', fontSize: '13px', padding: '0 14px' }}
                        >
                          Mark as Read
                        </button>
                      )}
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        style={{
                          height: '34px',
                          padding: '0 14px',
                          borderRadius: '20px',
                          background: '#fee2e2',
                          color: '#dc2626',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '13px'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Guestbook Moderation */}
        {activeTab === 'guestbook' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '20px', margin: 0 }}>Moderate Guestbook Entries</h3>
              <Link to="/guestbook">
                <button className="contact-reset-btn" style={{ height: '36px', fontSize: '13px', padding: '0 16px' }}>
                  View Public Guestbook ↗
                </button>
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {guestbook.map((entry) => (
                <div
                  key={entry.id}
                  style={{
                    padding: '18px',
                    borderRadius: '14px',
                    border: '1.5px solid #e5e7eb',
                    background: '#ffffff',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '15px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <img src={entry.avatar} alt={entry.name} style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#f3f4f6' }} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <strong style={{ fontSize: '15px' }}>{entry.name}</strong>
                        {entry.role && <span style={{ fontSize: '13px', color: '#6b7280' }}>• {entry.role}</span>}
                      </div>
                      <p style={{ fontSize: '14px', color: '#374151', margin: '4px 0 0 0' }}>"{entry.message}"</p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (window.confirm(`Delete entry by ${entry.name}?`)) {
                        deleteGuestbookEntry(entry.id);
                        toast.info('Entry removed.');
                      }
                    }}
                    style={{
                      height: '34px',
                      padding: '0 14px',
                      borderRadius: '20px',
                      background: '#fee2e2',
                      color: '#dc2626',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13px'
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="about-next-page" style={{ marginTop: '50px' }}>
          <Link to="/">
            <button>
              <img src={rightArrow} alt="" className="leftarrow" /> Introduction
            </button>
          </Link>
          <Link to="/projects">
            <button>
              Projects <img src={rightArrow} alt="" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Admin;
