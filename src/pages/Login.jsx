import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import rightArrow from '../assets/arrow-right.png';

const Login = () => {
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { loginAdmin, currentUser, isAdmin, logout, syncSession } = useAuth();
  const { isSupabaseReady, supabaseConfig, updateSupabaseCredentials } = usePortfolio();

  const [showSupabaseSetup, setShowSupabaseSetup] = useState(!isSupabaseReady);
  const [sbUrl, setSbUrl] = useState(supabaseConfig?.url || '');
  const [sbKey, setSbKey] = useState(supabaseConfig?.anonKey || '');
  const [setupSavedMsg, setSetupSavedMsg] = useState('');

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
      if (result.needsSupabaseSetup) {
        setShowSupabaseSetup(true);
      }
    }
  };

  const handleSaveSupabaseSetup = async (e) => {
    e.preventDefault();
    updateSupabaseCredentials(sbUrl.trim(), sbKey.trim());
    await syncSession();
    setSetupSavedMsg('Supabase credentials saved. You can now sign in with your Supabase Auth account.');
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
          <div className="surface-card" style={{ padding: '24px', borderRadius: '16px', marginTop: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <img
                src={currentUser.avatar || 'https://github.com/SathasivamB.png'}
                alt={currentUser.name}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://github.com/SathasivamB.png';
                }}
                style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-soft)', objectFit: 'cover' }}
              />
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>{currentUser.name}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
                  Authenticated via Supabase Auth ({currentUser.email})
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

            {setupSavedMsg && (
              <div style={{ padding: '12px 16px', background: '#dcfce7', color: '#15803d', borderRadius: '10px', margin: '20px 0 10px 0', fontSize: '14px', fontWeight: '500' }}>
                {setupSavedMsg}
              </div>
            )}

            <form onSubmit={handleAdminSubmit} className="contact-form" style={{ marginTop: '20px' }}>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>
                Sign in with your Supabase Auth admin account to manage projects, certificates, site content, and messages.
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
                  placeholder="you@example.com"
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
                <button type="submit" className="contact-submit-btn" disabled={isLoading} style={{ width: '100%' }}>
                  {isLoading ? 'Verifying...' : 'Sign In via Supabase Auth'}
                </button>
              </div>
            </form>

            <div style={{ marginTop: '20px' }}>
              <button
                type="button"
                onClick={() => setShowSupabaseSetup((prev) => !prev)}
                className="recruiter-pill-btn"
              >
                {showSupabaseSetup ? 'Hide Supabase Connection' : '⚙️ Configure Supabase Connection'}
              </button>

              {showSupabaseSetup && (
                <form onSubmit={handleSaveSupabaseSetup} className="surface-card" style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5' }}>
                    Connect your Supabase project here (or set <code>REACT_APP_SUPABASE_URL</code> &amp; <code>REACT_APP_SUPABASE_ANON_KEY</code> in <code>.env</code>), then create your admin account under <strong>Authentication &rarr; Users</strong> in Supabase.
                  </p>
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
                  <button type="submit" className="contact-reset-btn" style={{ height: '40px', width: 'fit-content' }}>
                    Save Supabase Credentials
                  </button>
                </form>
              )}
            </div>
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
