import React from 'react';
import { Link } from 'react-router-dom';

const AdminSidebar = ({ activeTab, setActiveTab, unreadMessagesCount, totalProjects, totalCerts, onLogout }) => {
  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: '📊' },
    { id: 'projects', label: 'Projects & Vercel', icon: '📦', badge: totalProjects },
    { id: 'certificates', label: 'Certificates Studio', icon: '📜', badge: totalCerts },
    { id: 'messages', label: 'Inbox Inquiries', icon: '✉️', badge: unreadMessagesCount > 0 ? `${unreadMessagesCount} new` : null, badgeColor: '#dc2626' },
    { id: 'settings', label: 'Settings & Integrations', icon: '⚙️' },
  ];

  return (
    <aside
      style={{
        width: '260px',
        minWidth: '260px',
        background: '#ffffff',
        borderRight: '1.5px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 16px',
        minHeight: '100vh',
        boxSizing: 'border-box'
      }}
    >
      <div>
        {/* Brand Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', padding: '0 8px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '800', margin: 0, color: '#111827', letterSpacing: '-0.5px' }}>
              Satha <span style={{ color: '#7c3aed' }}>CMS</span>
            </h2>
            <span style={{ fontSize: '11px', color: '#6b7280', fontWeight: '500' }}>Developer Control Center</span>
          </div>
          <span
            style={{
              fontSize: '10px',
              fontWeight: '700',
              background: '#f3e8ff',
              color: '#6d28d9',
              padding: '2px 8px',
              borderRadius: '10px'
            }}
          >
            ADMIN
          </span>
        </div>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: isActive ? '#7c3aed' : 'transparent',
                  color: isActive ? '#ffffff' : '#374151',
                  fontWeight: isActive ? '600' : '500',
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '16px' }}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '2px 7px',
                      borderRadius: '10px',
                      background: isActive ? 'rgba(255,255,255,0.25)' : (item.badgeColor ? '#fee2e2' : '#f3f4f6'),
                      color: isActive ? '#ffffff' : (item.badgeColor || '#4b5563')
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Link
          to="/"
          target="_blank"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 14px',
            fontSize: '13px',
            color: '#4b5563',
            textDecoration: 'none',
            borderRadius: '10px',
            fontWeight: '500'
          }}
        >
          <span>🌐</span>
          <span>View Public Site ↗</span>
        </Link>
        <button
          onClick={onLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 14px',
            fontSize: '13px',
            color: '#dc2626',
            background: '#fef2f2',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: '600',
            textAlign: 'left'
          }}
        >
          <span>🚪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
