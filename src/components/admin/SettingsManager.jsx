import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { handleDocumentUpload, getSafeResumeAnchorProps } from '../../lib/mediaUpload';

const SettingsManager = ({
  vercelToken,
  setVercelToken,
  syncVercelProjects,
  isSyncing,
  resumeUrl,
  updateResumeUrl,
  supabaseConfig,
  isSupabaseReady,
  isSupabaseSyncing,
  supabaseLastSynced,
  updateSupabaseCredentials,
  pushAllLocalDataToSupabase,
  refreshFromSupabase,
  testSupabaseConnection,
  SUPABASE_SCHEMA_SQL
}) => {
  const [tokenInput, setTokenInput] = useState(vercelToken || '');
  const [resumeUrlInput, setResumeUrlInput] = useState(
    resumeUrl || 'https://drive.google.com/file/d/19Hj4HohPt5XfuQLU2XmZPS9IAyOu889y/view?usp=sharing'
  );

  // Supabase Form State
  const [supabaseUrlInput, setSupabaseUrlInput] = useState(supabaseConfig?.url || '');
  const [supabaseKeyInput, setSupabaseKeyInput] = useState(supabaseConfig?.anonKey || '');
  const [isTestingSupabase, setIsTestingSupabase] = useState(false);
  const [showSqlViewer, setShowSqlViewer] = useState(false);

  const handleSaveToken = (e) => {
    e.preventDefault();
    setVercelToken(tokenInput.trim());
    toast.success('Vercel API Token saved in secure local session!');
  };

  const handleTestVercel = async () => {
    const res = await syncVercelProjects(tokenInput.trim());
    if (res.success) {
      toast.success(`Connected! Found ${res.count} live projects in your Vercel cloud account.`);
    } else {
      toast.error(res.error || 'Could not authenticate with Vercel API. Please check your token.');
    }
  };

  const handleSaveResume = (e) => {
    e.preventDefault();
    if (updateResumeUrl) {
      updateResumeUrl(resumeUrlInput.trim());
      toast.success('Resume link updated across the entire portfolio!');
    }
  };

  const handleSaveSupabase = (e) => {
    e.preventDefault();
    if (updateSupabaseCredentials) {
      updateSupabaseCredentials(supabaseUrlInput.trim(), supabaseKeyInput.trim());
      toast.success('Supabase credentials saved successfully!');
    }
  };

  const handleTestSupabase = async () => {
    setIsTestingSupabase(true);
    if (testSupabaseConnection) {
      const res = await testSupabaseConnection(supabaseUrlInput.trim(), supabaseKeyInput.trim());
      setIsTestingSupabase(false);
      if (res.success) {
        if (res.tableWarning) {
          toast.warn(res.message);
        } else {
          toast.success(res.message || 'Connected to Supabase successfully!');
        }
      } else {
        toast.error(res.error || 'Connection failed.');
      }
    } else {
      setIsTestingSupabase(false);
    }
  };

  const handlePushToSupabase = async () => {
    if (!isSupabaseReady) {
      toast.error('Please configure and save your Supabase URL and Anon Key first.');
      return;
    }
    if (window.confirm('Push all local projects, certificates, messages, and resume settings to your Supabase cloud database? This will seed or update your remote database.')) {
      if (pushAllLocalDataToSupabase) {
        const res = await pushAllLocalDataToSupabase();
        if (res.success) {
          toast.success(`Synced ${res.count} items to Supabase cloud database!`);
        } else {
          toast.error(res.error || 'Failed to push to Supabase.');
        }
      }
    }
  };

  const handleCopySql = () => {
    if (SUPABASE_SCHEMA_SQL) {
      navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL);
      toast.success('SQL Setup Script copied! Paste it into your Supabase SQL Editor and click Run.');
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
        {/* Supabase Cloud PostgreSQL Database */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1.5px solid ' + (isSupabaseReady ? '#10b981' : '#e5e7eb'), gridColumn: '1 / -1', boxShadow: isSupabaseReady ? '0 4px 20px rgba(16, 185, 129, 0.08)' : 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '26px' }}>🗄️</span>
              <div>
                <h4 style={{ fontSize: '17px', fontWeight: '800', margin: 0, color: '#111827' }}>
                  Supabase Cloud PostgreSQL Database
                </h4>
                <span style={{ fontSize: '12px', color: isSupabaseReady ? '#16a34a' : '#d97706', fontWeight: '700' }}>
                  {isSupabaseReady ? '● Cloud Database Active & Connected' : '○ Local Mode (Offline Storage Active)'}
                  {supabaseLastSynced && ` • Last synced at ${supabaseLastSynced}`}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleCopySql}
                style={{
                  height: '34px',
                  padding: '0 14px',
                  borderRadius: '18px',
                  background: '#f0fdf4',
                  color: '#15803d',
                  border: '1px solid #bbf7d0',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                📋 Copy SQL Schema Script
              </button>
              <button
                type="button"
                onClick={() => setShowSqlViewer(!showSqlViewer)}
                style={{
                  height: '34px',
                  padding: '0 14px',
                  borderRadius: '18px',
                  background: '#f3f4f6',
                  color: '#374151',
                  border: '1px solid #e5e7eb',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                {showSqlViewer ? 'Hide SQL' : 'View SQL ▾'}
              </button>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 16px 0' }}>
            Connect your free Supabase project to store contact inquiries, project edits, and certificates in a live PostgreSQL database in the cloud. Changes made on any device sync in real-time.
          </p>

          <form onSubmit={handleSaveSupabase}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', marginBottom: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Supabase Project URL</label>
                <input
                  type="url"
                  className="form-input"
                  value={supabaseUrlInput}
                  onChange={(e) => setSupabaseUrlInput(e.target.value)}
                  placeholder="https://xyzcompany.supabase.co"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Supabase Anon / Public Key</label>
                <input
                  type="password"
                  className="form-input"
                  value={supabaseKeyInput}
                  onChange={(e) => setSupabaseKeyInput(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="submit"
                className="contact-submit-btn"
                style={{ height: '38px', fontSize: '13px', minWidth: '130px' }}
              >
                Save Supabase Keys
              </button>

              <button
                type="button"
                onClick={handleTestSupabase}
                disabled={isTestingSupabase}
                className="contact-reset-btn"
                style={{ height: '38px', fontSize: '13px', minWidth: '130px' }}
              >
                {isTestingSupabase ? 'Testing...' : 'Test Connection'}
              </button>

              <button
                type="button"
                onClick={handlePushToSupabase}
                disabled={isSupabaseSyncing}
                style={{
                  height: '38px',
                  padding: '0 16px',
                  borderRadius: '20px',
                  background: '#3b82f6',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: isSupabaseSyncing ? 'not-allowed' : 'pointer'
                }}
              >
                {isSupabaseSyncing ? 'Syncing...' : 'Push Local Portfolio to Cloud ☁️'}
              </button>

              {isSupabaseReady && (
                <button
                  type="button"
                  onClick={async () => {
                    if (refreshFromSupabase) {
                      await refreshFromSupabase();
                      toast.success('Pulled latest data from Supabase!');
                    }
                  }}
                  disabled={isSupabaseSyncing}
                  className="contact-reset-btn"
                  style={{ height: '38px', fontSize: '13px' }}
                >
                  🔄 Pull from Cloud
                </button>
              )}
            </div>
          </form>

          {showSqlViewer && (
            <div style={{ marginTop: '18px', padding: '16px', background: '#0f172a', borderRadius: '12px', color: '#f8fafc' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#93c5fd' }}>SQL Setup Script (PostgreSQL / Supabase RLS)</span>
                <button
                  type="button"
                  onClick={handleCopySql}
                  style={{ background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 10px', fontSize: '11px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Copy Script
                </button>
              </div>
              <pre style={{ margin: 0, fontSize: '11.5px', maxHeight: '200px', overflowY: 'auto', fontFamily: 'monospace', lineHeight: '1.4' }}>
                {SUPABASE_SCHEMA_SQL}
              </pre>
            </div>
          )}

          <div style={{ marginTop: '16px', borderTop: '1px solid #f3f4f6', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '12px', color: '#6b7280' }}>
              Need a database? Create a free project at <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', fontWeight: '600' }}>supabase.com ↗</a>
            </span>
            <span style={{ fontSize: '12px', color: '#10b981', fontWeight: '600' }}>
              ✓ Auto-Fallback Active: Site works offline even without Supabase
            </span>
          </div>
        </div>

        {/* Vercel API Integration */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ fontSize: '22px' }}>⚡</span>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: '700', margin: 0, color: '#111827' }}>Vercel Cloud Integration</h4>
              <span style={{ fontSize: '12px', color: vercelToken ? '#16a34a' : '#d97706', fontWeight: '600' }}>
                {vercelToken ? '● Token Active & Connected' : '○ Token Not Configured (Enter Token Below)'}
              </span>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 16px 0' }}>
            Vercel deployments sync securely through <code>/api/vercel-projects</code> using your server-side <code>VERCEL_TOKEN</code> env var on Vercel, or an optional session override below.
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

        {/* Resume Drive Link & PDF Upload Manager */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span style={{ fontSize: '22px' }}>📄</span>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: '700', margin: 0, color: '#111827' }}>Resume &amp; CV Manager</h4>
              <span style={{ fontSize: '12px', color: '#059669', fontWeight: '600' }}>
                {resumeUrl?.startsWith('data:') ? '● Uploaded PDF Active' : '● Resume Link Active'}
              </span>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 14px 0' }}>
            Upload an updated PDF resume directly or update your Google Drive link. Changes apply immediately across your portfolio.
          </p>

          <div className="form-group" style={{ marginBottom: '14px' }}>
            <label className="form-label">Upload Updated Resume PDF</label>
            <input
              type="file"
              accept=".pdf,application/pdf"
              className="form-input"
              style={{ padding: '8px' }}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const res = await handleDocumentUpload(file, 'resumes');
                if (res.success) {
                  setResumeUrlInput(res.url);
                  if (updateResumeUrl) updateResumeUrl(res.url);
                  toast.success(
                    res.storage === 'supabase'
                      ? `Uploaded "${file.name}" to Supabase Storage & updated resume!`
                      : `Saved "${file.name}" locally & updated resume!`
                  );
                } else {
                  toast.error(res.error);
                }
              }}
            />
          </div>

          <form onSubmit={handleSaveResume}>
            <div className="form-group">
              <label className="form-label">Or Google Drive / External Resume URL</label>
              <input
                type="url"
                className="form-input"
                value={resumeUrlInput?.startsWith('data:') ? '' : resumeUrlInput}
                onChange={(e) => setResumeUrlInput(e.target.value)}
                placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
              <button
                type="submit"
                className="contact-submit-btn"
                style={{ height: '38px', fontSize: '13px', minWidth: '130px' }}
              >
                Update Link
              </button>
              <a
                {...getSafeResumeAnchorProps(resumeUrlInput || resumeUrl)}
                style={{ textDecoration: 'none' }}
              >
                <button
                  type="button"
                  className="contact-reset-btn"
                  style={{ height: '38px', fontSize: '13px' }}
                >
                  Open / Download ↗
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
              <h4 style={{ fontSize: '16px', fontWeight: '700', margin: 0, color: '#111827' }}>Admin Access &amp; Security</h4>
              <span style={{ fontSize: '12px', color: '#059669', fontWeight: '600' }}>● Supabase Auth &amp; RLS Protected</span>
            </div>
          </div>

          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 12px 0' }}>
            Your Admin portal is completely hidden from public visitors and search engine crawlers:
          </p>

          <ul style={{ fontSize: '13px', color: '#374151', paddingLeft: '18px', margin: '0 0 16px 0', lineHeight: '1.8' }}>
            <li>No public "Admin" button or link appears on the website.</li>
            <li>Direct URL access requires active authentication session.</li>
            <li>Admin shortcut: Press <kbd style={{ background: '#f3f4f6', padding: '2px 6px', borderRadius: '4px', border: '1px solid #d1d5db' }}>Ctrl + Shift + A</kbd> from any page to sign in.</li>
            <li>Quick Upload Hub: Press <kbd style={{ background: '#f3f4f6', padding: '2px 6px', borderRadius: '4px', border: '1px solid #d1d5db' }}>Ctrl + U</kbd> anywhere to upload certificates, projects, or resume.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SettingsManager;
