import React, { useState } from 'react';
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
    deleteProject,
    toggleProjectPublish,
    messages,
    markMessageAsRead,
    deleteMessage,
    guestbook,
    deleteGuestbookEntry,
    certificates,
    vercelToken,
    setVercelToken,
    syncVercelProjects,
    vercelSyncLogs,
    discoveredDeployments
  } = usePortfolio();

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'vercel' | 'messages' | 'guestbook'
  const [showAddProject, setShowAddProject] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [tokenInput, setTokenInput] = useState(vercelToken || '');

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

        {/* Tab 3: Messages Inbox */}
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
