import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import { toast, ToastContainer } from 'react-toastify';
import rightArrow from '../assets/arrow-right.png';

const Guestbook = () => {
  const { currentUser, loginVisitor, logout } = useAuth();
  const { guestbook, addGuestbookEntry } = usePortfolio();

  const [visitorName, setVisitorName] = useState(currentUser?.name || '');
  const [visitorRole, setVisitorRole] = useState(currentUser?.role || '');
  const [message, setMessage] = useState('');
  const [badge, setBadge] = useState('Developer Peer');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!visitorName.trim()) {
      toast.error('Please enter your name.');
      return;
    }
    if (!message.trim()) {
      toast.error('Please enter a message before posting.');
      return;
    }

    setIsSubmitting(true);

    // Save visitor profile in local session
    if (!currentUser) {
      loginVisitor('web', visitorName.trim(), visitorRole.trim() || 'Visitor');
    }

    addGuestbookEntry({
      name: visitorName.trim(),
      role: visitorRole.trim() || 'Visitor',
      avatar: currentUser?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(visitorName.trim())}`,
      message: message.trim(),
      badge: badge,
    });

    setMessage('');
    setIsSubmitting(false);
    toast.success('Thank you! Your endorsement has been posted to the guestbook.');
  };

  const handleQuickIdentity = (name, role, defaultBadge) => {
    setVisitorName(name);
    setVisitorRole(role);
    setBadge(defaultBadge);
    loginVisitor('quick', name, role);
    toast.info(`Signed in as ${name} (${role})`);
  };

  return (
    <div className="section">
      <ToastContainer />
      <div className="content">
        <h1 className="h1">Guestbook</h1>
        <h2 className="h2" style={{ marginBottom: '10px' }}>
          Leave a note, peer endorsement, or message!
        </h2>
        <p className="p" style={{ fontSize: '16px', lineHeight: '28px', color: '#4b5563' }}>
          Whether you are a recruiter reviewing my work, an engineering colleague, or a friend stopping by—leave your thoughts, feedback, or a quick greeting in my digital guestbook!
        </p>

        {/* In-Page Guestbook Post Form (No Redirects Needed!) */}
        <div style={{ margin: '25px 0 35px 0', padding: '24px', background: '#f9fafb', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
            <h3 style={{ fontSize: '18px', margin: 0, fontWeight: '600' }}>
              ✍️ Sign the Guestbook
            </h3>

            {currentUser ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '13px', color: '#6b7280' }}>
                  Posting as <strong>{currentUser.name}</strong> ({currentUser.role})
                </span>
                <button
                  type="button"
                  onClick={logout}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    textDecoration: 'underline'
                  }}
                >
                  Change
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: '#6b7280' }}>Quick Fill:</span>
                <button
                  type="button"
                  onClick={() => handleQuickIdentity('Technical Recruiter', 'Hiring Manager', 'Recruiter Endorsement')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '12px',
                    border: '1px solid #d1d5db',
                    background: '#fff',
                    fontSize: '12px',
                    cursor: 'pointer',
                    color: '#374151'
                  }}
                >
                  🏢 Recruiter
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickIdentity('Developer Colleague', 'Software Engineer', 'Developer Peer')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '12px',
                    border: '1px solid #d1d5db',
                    background: '#fff',
                    fontSize: '12px',
                    cursor: 'pointer',
                    color: '#374151'
                  }}
                >
                  💻 Developer Peer
                </button>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {!currentUser && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '14px' }}>
                    Your Name <span className="required-star">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    style={{ height: '44px' }}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '14px' }}>
                    Your Role / Company
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    value={visitorRole}
                    onChange={(e) => setVisitorRole(e.target.value)}
                    placeholder="e.g. Lead Frontend Engineer at Google"
                    style={{ height: '44px' }}
                  />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <label style={{ fontSize: '13px', color: '#4b5563', fontWeight: '500' }}>Endorsement Badge:</label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  border: '1.5px solid #d1d5db',
                  fontSize: '13px',
                  background: '#fff',
                  color: '#1f2937',
                  outline: 'none'
                }}
              >
                <option value="Recruiter Endorsement">🏆 Recruiter Endorsement</option>
                <option value="Developer Peer">💻 Developer Peer</option>
                <option value="Collaborator">🤝 Collaborator</option>
                <option value="Visitor Greeting">👋 Visitor Greeting</option>
              </select>
            </div>

            <textarea
              className="form-textarea"
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your thoughts, recommendations, or say hello..."
              style={{ minHeight: '100px' }}
              required
            />

            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <button
                type="submit"
                className="contact-submit-btn"
                disabled={isSubmitting}
                style={{ height: '42px', minWidth: '170px', fontSize: '14px' }}
              >
                {isSubmitting ? 'Posting...' : 'Post Endorsement ✍️'}
              </button>
            </div>
          </form>
        </div>

        {/* Guestbook Entries Stream */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600' }}>Community Endorsements ({guestbook.length})</h3>

          {guestbook.map((entry) => (
            <div
              key={entry.id}
              style={{
                padding: '22px',
                borderRadius: '16px',
                background: '#ffffff',
                border: '1.5px solid #e5e7eb',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={entry.avatar}
                    alt={entry.name}
                    style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#f3f4f6' }}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '16px', color: '#111827' }}>{entry.name}</strong>
                      {entry.badge && (
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: '600',
                            color: '#7c3aed',
                            background: '#f3e8ff',
                            padding: '2px 8px',
                            borderRadius: '12px'
                          }}
                        >
                          {entry.badge}
                        </span>
                      )}
                    </div>
                    {entry.role && (
                      <span style={{ fontSize: '13px', color: '#6b7280' }}>
                        {entry.role} {entry.company && `at ${entry.company}`}
                      </span>
                    )}
                  </div>
                </div>

                <span style={{ fontSize: '12px', color: '#9ca3af' }}>
                  {new Date(entry.timestamp).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>

              <p style={{ fontSize: '15px', color: '#374151', lineHeight: '1.6', margin: 0 }}>
                "{entry.message}"
              </p>
            </div>
          ))}
        </div>

        <div className="about-next-page">
          <Link to="/projects">
            <button>
              <img src={rightArrow} alt="" className="leftarrow" /> Projects
            </button>
          </Link>
          <Link to="/contact">
            <button>
              Contact <img src={rightArrow} alt="" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Guestbook;
