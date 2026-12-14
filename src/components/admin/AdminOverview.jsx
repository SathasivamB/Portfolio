import React from 'react';

const AdminOverview = ({
  projects,
  certificates,
  messages,
  discoveredDeployments,
  vercelSyncLogs,
  isSupabaseReady,
  setActiveTab,
  onOpenAddProject,
  onOpenAddCert,
  onTriggerVercelSync,
  isSyncing
}) => {
  const publishedProjectsCount = projects.filter((p) => p.isPublished !== false).length;
  const unreadMessages = messages.filter((m) => !m.read);

  return (
    <div>
      {/* Welcome & Quick Health Banner */}
      <div
        style={{
          padding: '24px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
          color: '#ffffff',
          marginBottom: '28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          boxShadow: '0 4px 20px rgba(124, 58, 237, 0.25)'
        }}
      >
        <div>
          <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '12px', fontWeight: '600' }}>
            PORTFOLIO ENGINE ACTIVE
          </span>
          <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '8px 0 4px 0' }}>
            Welcome back, Sathasivam
          </h2>
          <p style={{ fontSize: '13.5px', opacity: 0.9, margin: 0 }}>
            Manage your live projects, Oracle & Coursera certificates, Vercel deployments, and recruiter inquiries.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={onOpenAddProject}
            style={{
              padding: '10px 18px',
              borderRadius: '20px',
              border: 'none',
              background: '#ffffff',
              color: '#6d28d9',
              fontWeight: '700',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            + New Project
          </button>
          <button
            onClick={onOpenAddCert}
            style={{
              padding: '10px 18px',
              borderRadius: '20px',
              border: '1.5px solid rgba(255,255,255,0.6)',
              background: 'transparent',
              color: '#ffffff',
              fontWeight: '700',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            + Add Certificate
          </button>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px', marginBottom: '28px' }}>
        <div
          onClick={() => setActiveTab('projects')}
          style={{
            padding: '20px',
            background: '#ffffff',
            borderRadius: '16px',
            border: '1.5px solid #e5e7eb',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: '#6d28d9', fontWeight: '700' }}>Projects Curated</span>
            <span style={{ fontSize: '18px' }}>📦</span>
          </div>
          <h3 style={{ fontSize: '30px', fontWeight: '800', margin: '8px 0 2px 0', color: '#111827' }}>
            {publishedProjectsCount} <small style={{ fontSize: '14px', color: '#6b7280', fontWeight: 'normal' }}>/ {projects.length}</small>
          </h3>
          <span style={{ fontSize: '12px', color: '#059669', fontWeight: '600' }}>
            ✓ {publishedProjectsCount} visible to recruiters
          </span>
        </div>

        <div
          onClick={() => setActiveTab('certificates')}
          style={{
            padding: '20px',
            background: '#ffffff',
            borderRadius: '16px',
            border: '1.5px solid #e5e7eb',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: '#0a66c2', fontWeight: '700' }}>Certificates</span>
            <span style={{ fontSize: '18px' }}>📜</span>
          </div>
          <h3 style={{ fontSize: '30px', fontWeight: '800', margin: '8px 0 2px 0', color: '#111827' }}>
            {certificates.length}
          </h3>
          <span style={{ fontSize: '12px', color: '#0284c7', fontWeight: '600' }}>
            Oracle & Coursera verified
          </span>
        </div>

        <div
          onClick={() => setActiveTab('messages')}
          style={{
            padding: '20px',
            background: '#ffffff',
            borderRadius: '16px',
            border: '1.5px solid #e5e7eb',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: '#047857', fontWeight: '700' }}>Inbox Inquiries</span>
            <span style={{ fontSize: '18px' }}>✉️</span>
          </div>
          <h3 style={{ fontSize: '30px', fontWeight: '800', margin: '8px 0 2px 0', color: '#111827' }}>
            {messages.length}
          </h3>
          <span style={{ fontSize: '12px', color: unreadMessages.length > 0 ? '#dc2626' : '#6b7280', fontWeight: '600' }}>
            {unreadMessages.length > 0 ? `● ${unreadMessages.length} unread message(s)` : 'All inquiries reviewed'}
          </span>
        </div>

        <div
          onClick={() => setActiveTab('projects')}
          style={{
            padding: '20px',
            background: '#ffffff',
            borderRadius: '16px',
            border: '1.5px solid #e5e7eb',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: '#d97706', fontWeight: '700' }}>Vercel Deployments</span>
            <span style={{ fontSize: '18px' }}>⚡</span>
          </div>
          <h3 style={{ fontSize: '30px', fontWeight: '800', margin: '8px 0 2px 0', color: '#111827' }}>
            {discoveredDeployments.length > 0 ? discoveredDeployments.length : projects.filter(p => p.isVercelSynced || p.vercelUrl).length}
          </h3>
          <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: '600' }}>
            {discoveredDeployments.length > 0
              ? `● Status: ${discoveredDeployments.length} synced from cloud`
              : '● Status: Production ready'}
          </span>
        </div>
      </div>

      {/* Two Activity Panels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        {/* Recent Inquiries */}
        <div style={{ background: '#ffffff', padding: '22px', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '700', margin: 0 }}>Recent Recruiter Messages</h4>
            <button
              onClick={() => setActiveTab('messages')}
              style={{ fontSize: '12px', color: '#7c3aed', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}
            >
              View All ({messages.length}) ↗
            </button>
          </div>

          {messages.length === 0 ? (
            <div style={{ padding: '24px 16px', textAlign: 'center', color: '#6b7280' }}>
              <span style={{ fontSize: '28px', display: 'block', marginBottom: '8px' }}>📬</span>
              <p style={{ fontSize: '13.5px', fontWeight: '600', color: '#374151', margin: '0 0 4px 0' }}>
                No inquiries received yet
              </p>
              <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0 }}>
                Direct messages submitted via the Contact page will appear here in real-time.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {messages.slice(0, 3).map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    background: msg.read ? '#f9fafb' : '#faf5ff',
                    border: msg.read ? '1px solid #e5e7eb' : '1px solid #ddd6fe',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '13.5px', color: '#111827' }}>{msg.name}</strong>
                    <span style={{ fontSize: '11px', color: '#6b7280' }}>
                      {new Date(msg.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <p style={{ fontSize: '12.5px', color: '#4b5563', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Tools & Cloud Sync */}
        <div style={{ background: '#ffffff', padding: '22px', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <h4 style={{ fontSize: '16px', fontWeight: '700', margin: '0 0 16px 0' }}>Quick Automation Utilities</h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                padding: '14px',
                borderRadius: '12px',
                border: isSupabaseReady ? '1px solid #bbf7d0' : '1px solid #e5e7eb',
                background: isSupabaseReady ? '#f0fdf4' : '#f8fafc',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <strong style={{ fontSize: '13.5px', color: isSupabaseReady ? '#166534' : '#111827' }}>
                  Supabase Cloud Database
                </strong>
                <p style={{ fontSize: '12px', color: isSupabaseReady ? '#15803d' : '#6b7280', margin: '2px 0 0 0' }}>
                  {isSupabaseReady ? '● Cloud Database connected & syncing' : '○ Local mode (Connect to Supabase)'}
                </p>
              </div>
              <button
                onClick={() => setActiveTab('settings')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '16px',
                  background: isSupabaseReady ? '#16a34a' : '#4b5563',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                {isSupabaseReady ? 'Manage' : 'Connect'}
              </button>
            </div>

            <div
              style={{
                padding: '14px',
                borderRadius: '12px',
                border: '1px solid #dbeafe',
                background: '#f0f7ff',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <strong style={{ fontSize: '13.5px', color: '#1e3a8a' }}>Vercel Auto-Sync Engine</strong>
                <p style={{ fontSize: '12px', color: '#3b82f6', margin: '2px 0 0 0' }}>
                  {vercelSyncLogs ? `Last synced: ${new Date(vercelSyncLogs).toLocaleTimeString()}` : 'Sync cloud deployments'}
                </p>
              </div>
              <button
                onClick={onTriggerVercelSync}
                disabled={isSyncing}
                style={{
                  padding: '6px 14px',
                  borderRadius: '16px',
                  background: '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: isSyncing ? 'not-allowed' : 'pointer'
                }}
              >
                {isSyncing ? 'Syncing...' : 'Sync Now'}
              </button>
            </div>

            <div
              style={{
                padding: '14px',
                borderRadius: '12px',
                border: '1px solid #fef3c7',
                background: '#fffbeb',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <strong style={{ fontSize: '13.5px', color: '#92400e' }}>LinkedIn 1-Click Cert Ingestion</strong>
                <p style={{ fontSize: '12px', color: '#b45309', margin: '2px 0 0 0' }}>
                  Capture newly uploaded certificates from LinkedIn in 2 seconds
                </p>
              </div>
              <button
                onClick={() => setActiveTab('certificates')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '16px',
                  background: '#d97706',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Open Studio
              </button>
            </div>

            <div
              style={{
                padding: '14px',
                borderRadius: '12px',
                border: '1px solid #e0e7ff',
                background: '#eef2ff',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <strong style={{ fontSize: '13.5px', color: '#3730a3' }}>Keyboard Shortcuts Active</strong>
                <p style={{ fontSize: '12px', color: '#4f46e5', margin: '2px 0 0 0' }}>
                  <kbd style={{ background: '#fff', padding: '1px 5px', borderRadius: '4px', border: '1px solid #ccc' }}>Ctrl</kbd> + <kbd style={{ background: '#fff', padding: '1px 5px', borderRadius: '4px', border: '1px solid #ccc' }}>U</kbd> for Quick Upload Hub · <kbd style={{ background: '#fff', padding: '1px 5px', borderRadius: '4px', border: '1px solid #ccc' }}>Ctrl</kbd> + <kbd style={{ background: '#fff', padding: '1px 5px', borderRadius: '4px', border: '1px solid #ccc' }}>Shift</kbd> + <kbd style={{ background: '#fff', padding: '1px 5px', borderRadius: '4px', border: '1px solid #ccc' }}>A</kbd> for Admin Login
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
