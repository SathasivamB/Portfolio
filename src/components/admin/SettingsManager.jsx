import React, { useState } from 'react';
import { toast } from 'react-toastify';

const SettingsManager = ({ vercelToken, setVercelToken, syncVercelProjects, isSyncing }) => {
  const [tokenInput, setTokenInput] = useState(vercelToken || '');
  const [resumeUrlInput, setResumeUrlInput] = useState(() => {
    return localStorage.getItem('satha_resume_url') || 'https://drive.google.com/file/d/19Hj4HohPt5XfuQLU2XmZPS9IAyOu889y/view?usp=sharing';
  });

  const handleSaveToken = (e) => {
    e.preventDefault();
    setVercelToken(tokenInput.trim());
    toast.success('Vercel API Token saved in secure local session!');
  };

  const handleTestVercel = async () => {
    const res = await syncVercelProjects(tokenInput.trim());
    if (res.success) {
      if (res.simulated) {
        toast.info(`Connected in simulated mode (${res.count} deployments). Save your personal token for live projects!`);
      } else {
        toast.success(`Connected! Found ${res.count} live projects in your Vercel cloud account.`);
      }
    } else {
      toast.error('Could not authenticate with Vercel API. Please check your token.');
    }
  };

  const handleSaveResume = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem('satha_resume_url', resumeUrlInput.trim());
      toast.success('Resume link updated successfully!');
    } catch {
      toast.error('Failed to save resume link.');
    }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: '800', margin: 0, color: '#111827' }}>
          Settings & Integrations
        </h3>
        <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
          Configure cloud tokens, credentials, and global portfolio parameters.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        {/* Vercel API Integration */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ fontSize: '22px' }}>⚡</span>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: '700', margin: 0, color: '#111827' }}>Vercel Cloud Integration</h4>
              <span style={{ fontSize: '12px', color: vercelToken ? '#16a34a' : '#d97706', fontWeight: '600' }}>
                {vercelToken ? '● Token Active & Connected' : '○ Using Local Simulated Engine'}
              </span>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 16px 0' }}>
            Enter your Vercel Personal Access Token to automatically discover, monitor, and sync projects deployed on your Vercel account.
          </p>

          <form onSubmit={handleSaveToken}>
            <div className="form-group">
              <label className="form-label">Vercel API Token</label>
              <input
                type="password"
                className="form-input"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="Paste token (e.g. vercel_tok_...)"
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
              <button
                type="submit"
                className="contact-submit-btn"
                style={{ height: '38px', fontSize: '13px', minWidth: '120px' }}
              >
                Save Token
              </button>
              <button
                type="button"
                onClick={handleTestVercel}
                disabled={isSyncing}
                className="contact-reset-btn"
                style={{ height: '38px', fontSize: '13px', minWidth: '130px' }}
              >
                {isSyncing ? 'Testing...' : 'Test Connection'}
              </button>
            </div>
          </form>

          <div style={{ marginTop: '16px', borderTop: '1px solid #f3f4f6', paddingTop: '12px' }}>
            <a
              href="https://vercel.com/account/tokens"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '12px', color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}
            >
              Generate a Vercel Token (vercel.com/account/tokens) ↗
            </a>
          </div>
        </div>

        {/* Resume Drive Link Manager */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ fontSize: '22px' }}>📄</span>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: '700', margin: 0, color: '#111827' }}>Resume Link Manager</h4>
              <span style={{ fontSize: '12px', color: '#059669', fontWeight: '600' }}>● Google Drive Connected</span>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 16px 0' }}>
            Update your Google Drive resume link anytime you publish an updated CV. Changes apply across your portfolio navigation and buttons.
          </p>

          <form onSubmit={handleSaveResume}>
            <div className="form-group">
              <label className="form-label">Google Drive Resume URL</label>
              <input
                type="url"
                className="form-input"
                value={resumeUrlInput}
                onChange={(e) => setResumeUrlInput(e.target.value)}
                placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <button
                type="submit"
                className="contact-submit-btn"
                style={{ height: '38px', fontSize: '13px', minWidth: '130px' }}
              >
                Update Link
              </button>
              <a
                href={resumeUrlInput}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <button
                  type="button"
                  className="contact-reset-btn"
                  style={{ height: '38px', fontSize: '13px' }}
                >
                  Test Drive Link ↗
                </button>
              </a>
            </div>
          </form>
        </div>

        {/* Security & Access Info */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ fontSize: '22px' }}>🔒</span>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: '700', margin: 0, color: '#111827' }}>Admin Access & Security</h4>
              <span style={{ fontSize: '12px', color: '#6d28d9', fontWeight: '600' }}>● Client-Side Protected</span>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 12px 0' }}>
            Your Admin portal is completely hidden from public visitors and search engine crawlers:
          </p>

          <ul style={{ fontSize: '13px', color: '#374151', paddingLeft: '18px', margin: '0 0 16px 0', lineHeight: '1.8' }}>
            <li>No public "Admin" button or link appears on the website.</li>
            <li>Direct URL access requires active authentication session.</li>
            <li>Secret shortcut: Press <kbd style={{ background: '#f3f4f6', padding: '2px 6px', borderRadius: '4px', border: '1px solid #d1d5db' }}>Ctrl + Shift + A</kbd> from any page to sign in.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SettingsManager;
