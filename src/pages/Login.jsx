import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import rightArrow from '../assets/arrow-right.png';

const Login = () => {
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { loginAdmin, currentUser, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from?.pathname || '/admin';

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

  const fillDemoAdmin = () => {
    setAdminEmail('admin@satha.dev');
    setAdminPassword('admin123');
    setError('');
  };

  return (
    <div className="section">
      <div className="content" style={{ maxWidth: '520px', margin: '0 auto' }}>
        <h1 className="h1">Admin Portal</h1>
        <h2 className="h2" style={{ fontSize: '20px', marginBottom: '10px' }}>
          Restricted Portfolio Management
        </h2>

        {currentUser && isAdmin ? (
          <div style={{ padding: '24px', background: '#f9fafb', borderRadius: '16px', border: '1.5px solid #e5e7eb', marginTop: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <img
                src={currentUser.avatar || 'https://github.com/SathasivamB.png'}
                alt={currentUser.name}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&top=shortHairShortFlat';
                }}
                style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#ede9fe', objectFit: 'cover' }}
              />
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600' }}>{currentUser.name}</h3>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>
                  Authenticated as <strong style={{ color: '#7c3aed' }}>Admin</strong>
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/admin">
                <button className="contact-submit-btn" style={{ height: '42px', fontSize: '14px', minWidth: '140px' }}>
                  Go to CMS Dashboard &rarr;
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
            {error && (
              <div style={{ padding: '12px 16px', background: '#fee2e2', color: '#b91c1c', borderRadius: '10px', margin: '20px 0 10px 0', fontSize: '14px', fontWeight: '500' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleAdminSubmit} className="contact-form" style={{ marginTop: '20px' }}>
              <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                Owner login to curate projects, manage Vercel auto-sync, and review contact submissions.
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
          </div>
        )}

        <div className="about-next-page" style={{ marginTop: '50px' }}>
          <Link to="/">
            <button>
              <img src={rightArrow} alt="" className="leftarrow" /> Back to Portfolio
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
