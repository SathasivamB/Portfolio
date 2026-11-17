import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import rightArrow from '../assets/arrow-right.png';

const Login = () => {
  const [activeTab, setActiveTab] = useState('admin'); // 'admin' | 'visitor'
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [visitorName, setVisitorName] = useState('');
  const [visitorRole, setVisitorRole] = useState('Frontend Developer');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { loginAdmin, loginVisitor, currentUser, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from?.pathname || (activeTab === 'admin' ? '/admin' : '/guestbook');

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await loginAdmin(adminEmail, adminPassword);
    setIsLoading(false);

    if (result.success) {
      navigate(redirectPath);
    } else {
      setError(result.error);
    }
  };

  const handleVisitorSubmit = async (e) => {
    e.preventDefault();
    if (!visitorName.trim()) {
      setError('Please provide your name to sign in.');
      return;
    }
    setIsLoading(true);
    await loginVisitor('github', visitorName.trim(), visitorRole);
    setIsLoading(false);
    navigate(redirectPath);
  };

  const fillDemoAdmin = () => {
    setAdminEmail('admin@satha.dev');
    setAdminPassword('admin123');
    setError('');
  };

  return (
    <div className="section">
      <div className="content" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 className="h1">Authentication</h1>
        <h2 className="h2" style={{ fontSize: '24px', marginBottom: '10px' }}>
          Portfolio Access & Sign-In
        </h2>

        {currentUser ? (
          <div style={{ padding: '24px', background: '#f9fafb', borderRadius: '16px', border: '1.5px solid #e5e7eb', marginTop: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <img src={currentUser.avatar} alt={currentUser.name} style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#ede9fe' }} />
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600' }}>{currentUser.name}</h3>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>
                  Signed in as <strong style={{ color: '#7c3aed' }}>{currentUser.role}</strong>
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {isAdmin && (
                <Link to="/admin">
                  <button className="contact-submit-btn" style={{ height: '42px', fontSize: '14px', minWidth: '140px' }}>
                    Open Admin Dashboard &rarr;
                  </button>
                </Link>
              )}
              <Link to="/guestbook">
                <button className="contact-reset-btn" style={{ height: '42px', fontSize: '14px' }}>
                  View Guestbook
                </button>
              </Link>
              <button
                type="button"
                onClick={logout}
                style={{
                  height: '42px',
                  padding: '0 20px',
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
        ) : (
          <div>
            {/* Tabs */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px', borderBottom: '2px solid #e5e7eb', paddingBottom: '10px' }}>
              <button
                onClick={() => { setActiveTab('admin'); setError(''); }}
                style={{
                  padding: '8px 18px',
                  borderRadius: '20px',
                  border: 'none',
                  background: activeTab === 'admin' ? '#7c3aed' : '#f3f4f6',
                  color: activeTab === 'admin' ? '#fff' : '#4b5563',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                🔐 Admin CMS Login
              </button>
              <button
                onClick={() => { setActiveTab('visitor'); setError(''); }}
                style={{
                  padding: '8px 18px',
                  borderRadius: '20px',
                  border: 'none',
                  background: activeTab === 'visitor' ? '#7c3aed' : '#f3f4f6',
                  color: activeTab === 'visitor' ? '#fff' : '#4b5563',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                ✍️ Guestbook Sign-In
              </button>
            </div>

            {error && (
              <div style={{ padding: '12px 16px', background: '#fee2e2', color: '#b91c1c', borderRadius: '10px', margin: '20px 0 10px 0', fontSize: '14px', fontWeight: '500' }}>
                {error}
              </div>
            )}

            {activeTab === 'admin' ? (
              <form onSubmit={handleAdminSubmit} className="contact-form" style={{ marginTop: '20px' }}>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                  Log in to manage live projects, view contact inbox messages, and update portfolio content.
                </p>

                <div className="form-group">
                  <label className="form-label" htmlFor="adminEmail">
                    Admin Email <span className="required-star">*</span>
                  </label>
                  <input
                    id="adminEmail"
                    type="email"
                    className="form-input"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@satha.dev"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="adminPassword">
                    Password <span className="required-star">*</span>
                  </label>
                  <input
                    id="adminPassword"
                    type="password"
                    className="form-input"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="contact-submit-btn" disabled={isLoading}>
                    {isLoading ? 'Verifying...' : 'Sign In as Admin'}
                  </button>
                  <button
                    type="button"
                    onClick={fillDemoAdmin}
                    className="contact-reset-btn"
                    title="Autofill recruiter evaluation credentials"
                  >
                    Demo Admin Autofill
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleVisitorSubmit} className="contact-form" style={{ marginTop: '20px' }}>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                  Sign in to leave a public endorsement or note on Sathasivam's interactive Guestbook.
                </p>

                <div className="form-group">
                  <label className="form-label" htmlFor="visitorName">
                    Your Full Name <span className="required-star">*</span>
                  </label>
                  <input
                    id="visitorName"
                    type="text"
                    className="form-input"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="e.g. John Doe"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="visitorRole">
                    Your Role / Title
                  </label>
                  <input
                    id="visitorRole"
                    type="text"
                    className="form-input"
                    value={visitorRole}
                    onChange={(e) => setVisitorRole(e.target.value)}
                    placeholder="e.g. Technical Recruiter / Engineering Lead"
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="contact-submit-btn" disabled={isLoading}>
                    Continue to Guestbook &rarr;
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <div className="about-next-page" style={{ marginTop: '50px' }}>
          <Link to="/">
            <button>
              <img src={rightArrow} alt="" className="leftarrow" /> Introduction
            </button>
          </Link>
          <Link to="/guestbook">
            <button>
              Guestbook <img src={rightArrow} alt="" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
