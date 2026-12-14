import React, { useEffect } from 'react';
import { getSafeResumeAnchorProps } from '../lib/mediaUpload';

const toEmbedResumeUrl = (url) => {
  if (!url) return '';
  if (url.includes('drive.google.com/file/d/')) {
    return url.replace(/\/view(\?.*)?$/, '/preview');
  }
  return url;
};

const ResumeModal = ({ isOpen, onClose, resumeUrl }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const embedUrl = toEmbedResumeUrl(resumeUrl);

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <div>
            <h3 style={{ margin: 0, fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)' }}>
              Sathasivam B — Resume Preview
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Press Esc to close or open externally to download
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a {...getSafeResumeAnchorProps(resumeUrl)}>
              <button type="button" className="recruiter-pill-btn">
                Open / Download ↗
              </button>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                fontSize: '18px',
                cursor: 'pointer'
              }}
            >
              &times;
            </button>
          </div>
        </div>
        <iframe
          src={embedUrl}
          title="Sathasivam B Resume"
          className="resume-modal-iframe"
          allow="autoplay"
        />
      </div>
    </div>
  );
};

export default ResumeModal;
