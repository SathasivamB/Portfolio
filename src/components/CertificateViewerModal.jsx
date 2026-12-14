import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FALLBACK_CERT_IMG =
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80';

export const isPdfCertificateUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  const lower = url.toLowerCase();
  return lower.startsWith('data:application/pdf') || /\.pdf(\?|#|$)/i.test(lower);
};

export const getSafeCertAnchorProps = (url, title = 'Certificate') => {
  if (typeof url === 'string' && url.startsWith('data:')) {
    const safeName = (title || 'Certificate').replace(/[^a-zA-Z0-9._-]+/g, '_');
    const ext = url.startsWith('data:application/pdf') ? 'pdf' : 'png';
    return {
      href: url,
      download: `${safeName}.${ext}`
    };
  }
  return {
    href: url,
    target: '_blank',
    rel: 'noopener noreferrer'
  };
};

const CertificateViewerModal = ({ isOpen, onClose, certificate, showDetailsLink = true }) => {
  const navigate = useNavigate();
  const hasPdf = isPdfCertificateUrl(certificate?.link);
  const hasRealImg = Boolean(certificate?.img && !certificate.img.includes('unsplash'));
  const [viewMode, setViewMode] = useState(hasPdf && !hasRealImg ? 'pdf' : 'image');

  useEffect(() => {
    if (!certificate) return;
    const pdfAvailable = isPdfCertificateUrl(certificate.link);
    const realImgAvailable = Boolean(certificate.img && !certificate.img.includes('unsplash'));
    setViewMode(pdfAvailable && !realImgAvailable ? 'pdf' : 'image');
  }, [certificate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, onClose]);

  if (!isOpen || !certificate) return null;

  const imgSrc = certificate.img || FALLBACK_CERT_IMG;
  const credentialLink = certificate.link || certificate.linkedinUrl;
  const activeIsPdf = viewMode === 'pdf' && hasPdf;

  return (
    <div
      className="cert-viewer-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title || 'Certificate Preview'}
      onClick={onClose}
    >
      <div className="cert-viewer-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <div className="cert-viewer-header">
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h3
                style={{
                  margin: 0,
                  fontSize: '17px',
                  fontWeight: '800',
                  color: '#ffffff',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  maxWidth: '52vw'
                }}
              >
                {certificate.title || 'Certificate Preview'}
              </h3>
              {certificate.category && (
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '3px 10px',
                    borderRadius: '12px',
                    background: 'rgba(139, 92, 246, 0.28)',
                    color: '#ddd6fe'
                  }}
                >
                  {certificate.category}
                </span>
              )}
              {certificate.grade && (
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '3px 10px',
                    borderRadius: '12px',
                    background: 'rgba(34, 197, 94, 0.22)',
                    color: '#86efac'
                  }}
                >
                  {certificate.grade}
                </span>
              )}
            </div>
            <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#cbd5e1' }}>
              {certificate.institution || 'Verified Credential'}
              {certificate.completed ? ` · ${certificate.completed}` : ''}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {hasPdf && hasRealImg && (
              <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.08)', borderRadius: '18px', padding: '3px' }}>
                <button
                  type="button"
                  onClick={() => setViewMode('image')}
                  style={{
                    border: 'none',
                    borderRadius: '15px',
                    padding: '5px 12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    background: viewMode === 'image' ? '#7c3aed' : 'transparent',
                    color: '#ffffff'
                  }}
                >
                  🖼️ Image
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('pdf')}
                  style={{
                    border: 'none',
                    borderRadius: '15px',
                    padding: '5px 12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    background: viewMode === 'pdf' ? '#7c3aed' : 'transparent',
                    color: '#ffffff'
                  }}
                >
                  📄 PDF
                </button>
              </div>
            )}

            {showDetailsLink && certificate.id && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/certificates/${certificate.id}`);
                }}
                className="cert-viewer-btn"
              >
                Full Details →
              </button>
            )}

            {credentialLink && (
              <a {...getSafeCertAnchorProps(credentialLink, certificate.title)}>
                <button type="button" className="cert-viewer-btn cert-viewer-btn-primary">
                  {credentialLink.startsWith('data:') ? 'Download File ⬇' : 'Verify / Open ↗'}
                </button>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="cert-viewer-close"
            >
              &times;
            </button>
          </div>
        </div>

        {/* Full-screen Certificate Display */}
        <div className="cert-viewer-stage">
          {activeIsPdf ? (
            <iframe
              src={certificate.link}
              title={certificate.title || 'Certificate PDF'}
              style={{
                width: '100%',
                height: '100%',
                maxWidth: '1100px',
                border: 'none',
                borderRadius: '12px',
                background: '#ffffff'
              }}
            />
          ) : (
            <img
              src={imgSrc}
              alt={certificate.title || 'Certificate'}
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = FALLBACK_CERT_IMG;
              }}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                borderRadius: '12px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.55)',
                background: '#ffffff'
              }}
            />
          )}
        </div>

        {/* Optional Footer Description / Skills Bar */}
        {(certificate.desc || (Array.isArray(certificate.skills) && certificate.skills.length > 0)) && (
          <div className="cert-viewer-footer">
            {certificate.desc && (
              <p style={{ margin: 0, fontSize: '13px', color: '#e2e8f0', lineHeight: '1.5' }}>
                {certificate.desc}
              </p>
            )}
            {Array.isArray(certificate.skills) && certificate.skills.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {certificate.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '11.5px',
                      padding: '3px 10px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#f1f5f9',
                      fontWeight: '600'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificateViewerModal;
