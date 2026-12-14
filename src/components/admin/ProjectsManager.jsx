import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { isProjectMatchedWithVercel } from '../../context/PortfolioContext';
import { handleImageUpload } from '../../lib/mediaUpload';

const ProjectsManager = ({
  projects,
  addProject,
  updateProject,
  deleteProject,
  toggleProjectPublish,
  discoveredDeployments,
  syncVercelProjects,
  isSyncing,
  showAddDrawer,
  setShowAddDrawer
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'published' | 'hidden'
  const [showVercelSection, setShowVercelSection] = useState(false);

  // New Project Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTagline, setNewTagline] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTech, setNewTech] = useState('');
  const [newFeatures, setNewFeatures] = useState('');
  const [newChallenges, setNewChallenges] = useState('');
  const [newLearnings, setNewLearnings] = useState('');
  const [newLinks, setNewLinks] = useState('');
  const [newGithub, setNewGithub] = useState('');
  const [newImage, setNewImage] = useState('');
  const [newFeatured, setNewFeatured] = useState(false);

  // Edit Project Form State
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editTagline, setEditTagline] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editTech, setEditTech] = useState('');
  const [editFeatures, setEditFeatures] = useState('');
  const [editChallenges, setEditChallenges] = useState('');
  const [editLearnings, setEditLearnings] = useState('');
  const [editLinks, setEditLinks] = useState('');
  const [editGithub, setEditGithub] = useState('');
  const [editImage, setEditImage] = useState('');
  const [editFeatured, setEditFeatured] = useState(false);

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
      challenges: newChallenges || 'Optimizing rendering performance and clean architecture.',
      learnings: newLearnings || 'Built and integrated through the Admin CMS Dashboard.',
      links: newLinks.trim(),
      github: newGithub.trim(),
      image: newImage.trim(),
      featured: newFeatured,
      isPublished: true
    });

    toast.success(`Project "${created.title}" published!`);
    setShowAddDrawer(false);

    // Reset Form
    setNewTitle('');
    setNewTagline('');
    setNewDesc('');
    setNewTech('');
    setNewFeatures('');
    setNewChallenges('');
    setNewLearnings('');
    setNewLinks('');
    setNewGithub('');
    setNewImage('');
    setNewFeatured(false);
  };

  const handleStartEdit = (proj) => {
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
    setEditImage(proj.image || '');
    setEditFeatured(Boolean(proj.featured));
    setShowAddDrawer(false);
  };

  const handleSaveEdit = (e) => {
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
      github: editGithub.trim(),
      image: editImage.trim(),
      featured: editFeatured
    });

    toast.success(`Project "${editTitle}" updated!`);
    setEditingProjectId(null);
  };

  const handleImportVercel = (dep) => {
    const existing = projects.find((p) => isProjectMatchedWithVercel(p, dep));
    if (existing) {
      updateProject(existing.id, {
        vercelUrl: dep.url,
        vercelStatus: 'READY',
        isVercelSynced: true
      });
      toast.info(`Project "${existing.title}" is already in your portfolio (linked to Vercel)!`);
      return;
    }

    const formattedTitle = dep.name.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
    const repoSlug = dep.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    addProject({
      id: dep.name,
      title: formattedTitle,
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
      github: dep.githubUrl || `https://github.com/SathasivamB/${repoSlug}`,
      isPublished: true,
      vercelStatus: 'READY',
      vercelUrl: dep.url
    });
    toast.success(`Imported ${formattedTitle} into Portfolio Projects!`);
  };

  // Filtered List
  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (Array.isArray(p.tech) && p.tech.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())));
    if (filterMode === 'published') return matchesSearch && p.isPublished !== false;
    if (filterMode === 'hidden') return matchesSearch && p.isPublished === false;
    return matchesSearch;
  });

  return (
    <div>
      {/* Header & Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '20px', fontWeight: '800', margin: 0, color: '#111827' }}>Projects Studio</h3>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
            Control projects visible on your portfolio, edit features & challenges, or sync from Vercel.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setShowVercelSection(!showVercelSection)}
            style={{
              height: '40px',
              padding: '0 16px',
              borderRadius: '20px',
              border: '1.5px solid #2563eb',
              background: showVercelSection ? '#2563eb' : '#eff6ff',
              color: showVercelSection ? '#ffffff' : '#2563eb',
              fontWeight: '600',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            ⚡ Vercel Cloud Sync ({discoveredDeployments.length || 2})
          </button>

          <button
            onClick={() => {
              setShowAddDrawer(!showAddDrawer);
              setEditingProjectId(null);
            }}
            className="contact-submit-btn"
            style={{ height: '40px', minWidth: '140px', fontSize: '13px' }}
          >
            {showAddDrawer ? '✕ Close Form' : '+ Add Project'}
          </button>
        </div>
      </div>

      {/* Vercel Cloud Sync Drawer */}
      {showVercelSection && (
        <div style={{ padding: '22px', background: '#eff6ff', borderRadius: '16px', border: '1.5px solid #bfdbfe', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1e3a8a', margin: 0 }}>
                ☁️ Vercel Cloud Deployments
              </h4>
              <p style={{ fontSize: '12.5px', color: '#2563eb', margin: '2px 0 0 0' }}>
                Deployments synced from your connected Vercel account. Click "+ Import" to add any app to your portfolio.
              </p>
            </div>

            <button
              onClick={() => syncVercelProjects()}
              disabled={isSyncing}
              style={{
                padding: '6px 14px',
                borderRadius: '16px',
                background: '#2563eb',
                color: '#fff',
                border: 'none',
                fontSize: '12px',
                fontWeight: '600',
                cursor: isSyncing ? 'not-allowed' : 'pointer'
              }}
            >
              {isSyncing ? 'Syncing...' : '🔄 Refresh Deployments'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {discoveredDeployments.length === 0 ? (
              <div
                style={{
                  padding: '24px',
                  borderRadius: '12px',
                  background: '#ffffff',
                  border: '1px dashed #bfdbfe',
                  textAlign: 'center'
                }}
              >
                <p style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: '600', color: '#1e40af' }}>
                  No live deployments loaded
                </p>
                <p style={{ margin: 0, fontSize: '12.5px', color: '#6b7280' }}>
                  Click <strong>Refresh Deployments</strong> above or configure your Vercel Token in Settings & Integrations to sync live deployments.
                </p>
              </div>
            ) : (
              discoveredDeployments.map((dep, idx) => {
                const isAlreadyLinked = projects.some((p) => isProjectMatchedWithVercel(p, dep));

                return (
                  <div
                    key={idx}
                    style={{
                      padding: '14px 18px',
                      borderRadius: '12px',
                      background: '#ffffff',
                      border: '1px solid #dbeafe',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '12px'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <strong style={{ fontSize: '14.5px', color: '#111827' }}>{dep.name}</strong>
                        <span style={{ fontSize: '10px', background: '#dcfce7', color: '#15803d', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
                          ● READY
                        </span>
                        <span style={{ fontSize: '11px', background: '#f3f4f6', color: '#4b5563', padding: '2px 7px', borderRadius: '6px' }}>
                          {dep.framework}
                        </span>
                      </div>
                      <a href={dep.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '12px', color: '#2563eb', marginTop: '3px', display: 'inline-block' }}>
                        {dep.url} ↗
                      </a>
                    </div>

                    <div>
                      {isAlreadyLinked ? (
                        <span style={{ fontSize: '12.5px', color: '#16a34a', fontWeight: '600' }}>
                          ✓ Added to Portfolio
                        </span>
                      ) : (
                        <button
                          onClick={() => handleImportVercel(dep)}
                          className="contact-submit-btn"
                          style={{ height: '32px', fontSize: '12px', padding: '0 14px', minWidth: 'auto' }}
                        >
                          + Import to Portfolio
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Add Project Form Drawer */}
      {showAddDrawer && (
        <form onSubmit={handleCreateProject} style={{ padding: '24px', background: '#f9fafb', borderRadius: '16px', border: '1.5px solid #e5e7eb', marginBottom: '28px' }}>
          <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '15px' }}>Add New Project</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label">Project Title *</label>
              <input
                type="text"
                className="form-input"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. 3D Architectural Viewer"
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
                placeholder="e.g. WebGL Real-time Rendering Engine"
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

          <div className="form-group" style={{ marginTop: '15px' }}>
            <label className="form-label">Tech Stack (comma separated)</label>
            <input
              type="text"
              className="form-input"
              value={newTech}
              onChange={(e) => setNewTech(e.target.value)}
              placeholder="React.js, Three.js, Vite, Tailwind CSS"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px' }}>
            <div className="form-group">
              <label className="form-label">Features (one per line) *</label>
              <textarea
                className="form-textarea"
                rows="4"
                value={newFeatures}
                onChange={(e) => setNewFeatures(e.target.value)}
                placeholder="Interactive 3D model inspector&#10;Real-time texture lighting adjustments&#10;Fast client-side caching"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Challenges (one per line)</label>
              <textarea
                className="form-textarea"
                rows="4"
                value={newChallenges}
                onChange={(e) => setNewChallenges(e.target.value)}
                placeholder="Handling heavy polygon counts on mobile devices&#10;Optimizing WebGL shader compilation"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '15px' }}>
            <label className="form-label">Learnings (one per line)</label>
            <textarea
              className="form-textarea"
              rows="3"
              value={newLearnings}
              onChange={(e) => setNewLearnings(e.target.value)}
              placeholder="Deepened knowledge in Three.js and Vite packaging&#10;Learned asset compression techniques"
            />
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px', alignItems: 'end' }}>
            <div className="form-group">
              <label className="form-label">Preview Thumbnail (Upload or URL)</label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files && e.target.files[0];
                  if (!file) return;
                  const res = await handleImageUpload(file, 'projects');
                  if (res.success) {
                    setNewImage(res.url);
                    toast.success(
                      res.storage === 'supabase'
                        ? `Uploaded "${file.name}" to Supabase Storage!`
                        : `Thumbnail "${file.name}" attached locally!`
                    );
                  } else {
                    toast.error(res.error || 'Failed to attach thumbnail.');
                  }
                }}
                style={{ fontSize: '13px', marginBottom: '6px' }}
              />
              <input
                type="text"
                className="form-input"
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
                placeholder="https://.../screenshot.png"
              />
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', height: '52px', fontWeight: '600', fontSize: '14.5px', cursor: 'pointer', color: '#111827' }}>
              <input
                type="checkbox"
                checked={newFeatured}
                onChange={(e) => setNewFeatured(e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: '#7c3aed' }}
              />
              ★ Pin as Featured Project
            </label>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
            <button type="submit" className="contact-submit-btn" style={{ height: '42px', minWidth: '150px', fontSize: '14px' }}>
              Publish Project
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

      {/* Edit Project Form Drawer */}
      {editingProjectId && (
        <form onSubmit={handleSaveEdit} style={{ padding: '24px', background: '#f5f3ff', borderRadius: '16px', border: '1.5px solid #c4b5fd', marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#5b21b6', margin: 0 }}>
              ✏️ Edit Project: {editTitle}
            </h4>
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
              />
            </div>
            <div className="form-group">
              <label className="form-label">Challenges (one per line)</label>
              <textarea
                className="form-textarea"
                rows="4"
                value={editChallenges}
                onChange={(e) => setEditChallenges(e.target.value)}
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginTop: '15px', alignItems: 'end' }}>
            <div className="form-group">
              <label className="form-label">Preview Thumbnail (Upload or URL)</label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files && e.target.files[0];
                  if (!file) return;
                  const res = await handleImageUpload(file, 'projects');
                  if (res.success) {
                    setEditImage(res.url);
                    toast.success(
                      res.storage === 'supabase'
                        ? `Uploaded "${file.name}" to Supabase Storage!`
                        : `Thumbnail "${file.name}" attached locally!`
                    );
                  } else {
                    toast.error(res.error || 'Failed to attach thumbnail.');
                  }
                }}
                style={{ fontSize: '13px', marginBottom: '6px' }}
              />
              <input
                type="text"
                className="form-input"
                value={editImage}
                onChange={(e) => setEditImage(e.target.value)}
                placeholder="https://.../screenshot.png"
              />
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', height: '52px', fontWeight: '600', fontSize: '14.5px', cursor: 'pointer', color: '#111827' }}>
              <input
                type="checkbox"
                checked={editFeatured}
                onChange={(e) => setEditFeatured(e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: '#7c3aed' }}
              />
              ★ Pin as Featured Project
            </label>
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

      {/* Filter & Search Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
        <input
          type="text"
          className="form-input"
          placeholder="🔍 Search projects by title or tech stack..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: '360px', height: '40px' }}
        />

        <div style={{ display: 'flex', gap: '8px' }}>
          {['all', 'published', 'hidden'].map((mode) => (
            <button
              key={mode}
              onClick={() => setFilterMode(mode)}
              style={{
                padding: '6px 14px',
                borderRadius: '16px',
                border: '1px solid ' + (filterMode === mode ? '#7c3aed' : '#e5e7eb'),
                background: filterMode === mode ? '#7c3aed' : '#ffffff',
                color: filterMode === mode ? '#ffffff' : '#4b5563',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredProjects.map((proj) => {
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
                opacity: isPublished ? 1 : 0.8
              }}
            >
              <div style={{ flex: '1 1 320px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h4 style={{ fontSize: '18px', margin: 0, fontWeight: '700', color: '#111827' }}>{proj.title}</h4>
                  {proj.vercelStatus === 'READY' && (
                    <span style={{ fontSize: '11px', background: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '12px', fontWeight: '600' }}>
                      🟢 Vercel Ready
                    </span>
                  )}
                  <span style={{ fontSize: '12px', background: isPublished ? '#f3e8ff' : '#f1f5f9', color: isPublished ? '#7c3aed' : '#64748b', padding: '3px 10px', borderRadius: '12px', fontWeight: '600' }}>
                    {isPublished ? 'Live on Portfolio' : 'Hidden from Public'}
                  </span>
                </div>
                <p style={{ fontSize: '13.5px', color: '#6b7280', margin: '6px 0 10px 0' }}>{proj.desc}</p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {(proj.tech || []).map((t, idx) => (
                    <span key={idx} style={{ fontSize: '11.5px', background: '#f3f4f6', color: '#374151', padding: '2px 8px', borderRadius: '6px' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    toggleProjectPublish(proj.id);
                    toast.info(`Project "${proj.title}" is now ${isPublished ? 'Hidden' : 'Visible on portfolio'}`);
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
                  onClick={() => handleStartEdit(proj)}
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

                {proj.github && (
                  <a href={proj.github} target="_blank" rel="noopener noreferrer">
                    <button className="contact-reset-btn" style={{ height: '36px', fontSize: '13px', padding: '0 12px' }}>
                      GitHub ↗
                    </button>
                  </a>
                )}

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
  );
};

export default ProjectsManager;
