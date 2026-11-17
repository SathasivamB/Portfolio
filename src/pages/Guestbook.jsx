import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import { toast, ToastContainer } from 'react-toastify';
import rightArrow from '../assets/arrow-right.png';

const Guestbook = () => {
  const { currentUser } = useAuth();
  const { guestbook, addGuestbookEntry } = usePortfolio();

  const [message, setMessage] = useState('');
  const [badge, setBadge] = useState('Developer Peer');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      toast.error('Please enter a message before posting.');
      return;
    }

    setIsSubmitting(true);
    addGuestbookEntry({
      name: currentUser?.name || 'Anonymous Visitor',
      role: currentUser?.role || 'Visitor',
      avatar: currentUser?.avatar,
      message: message.trim(),
      badge: badge,
    });

    setMessage('');
    setIsSubmitting(false);
    toast.success('Thank you! Your note has been added to the guestbook.');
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

        {/* Input / Sign-in Card */}
        <div style={{ margin: '25px 0 35px 0', padding: '24px', background: '#f9fafb', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          {currentUser ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#ede9fe' }}
                  />
                  <div>
                    <strong style={{ fontSize: '15px' }}>{currentUser.name}</strong>
                    <span style={{ fontSize: '13px', color: '#6b7280', display: 'block' }}>
                      {currentUser.role}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <label style={{ fontSize: '13px', color: '#4b5563', fontWeight: '500' }}>Badge:</label>
                  <select
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d1d5db',
                      fontSize: '13px',
                      background: '#fff',
                      color: '#1f2937'
                    }}
                  >
                    <option value="Recruiter Endorsement">Recruiter Endorsement</option>
                    <option value="Developer Peer">Developer Peer</option>
                    <option value="Collaborator">Collaborator</option>
                    <option value="Visitor Greeting">Visitor Greeting</option>
                  </select>
                </div>
              </div>

              <textarea
                className="form-textarea"
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your thoughts, recommendations, or a quick hello..."
                required
              />

              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={isSubmitting}
                  style={{ height: '42px', minWidth: '160px', fontSize: '14px' }}
                >
                  {isSubmitting ? 'Posting...' : 'Post to Guestbook ✍️'}
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
              <div>
                <h3 style={{ fontSize: '18px', margin: '0 0 6px 0', fontWeight: '600' }}>Want to sign the guestbook?</h3>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                  Sign in with 1-click to leave a permanent message or endorsement.
                </p>
              </div>
              <Link to="/login" state={{ from: { pathname: '/guestbook' } }}>
                <button
                  className="contact-submit-btn"
                  style={{ height: '42px', minWidth: '150px', fontSize: '14px' }}
                >
                  Sign In to Post ✍️
                </button>
              </Link>
            </div>
          )}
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
