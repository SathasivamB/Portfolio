import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="section">
      <div className="content">
        <div className="not-found-box">
          <span className="project-card-chip" style={{ marginBottom: '12px', display: 'inline-block' }}>
            404 · Page Not Found
          </span>
          <h1 className="h1" style={{ marginBottom: '10px' }}>
            Lost in the route tree
          </h1>
          <p className="p" style={{ marginBottom: '24px' }}>
            The page you are looking for does not exist or may have moved. You can jump back to the portfolio sections below.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/">
              <button type="button" className="contact-submit-btn" style={{ height: '42px', minWidth: '140px', fontSize: '14px' }}>
                Go Home
              </button>
            </Link>
            <Link to="/projects">
              <button type="button" className="link" style={{ height: '42px' }}>
                Browse Projects
              </button>
            </Link>
            <Link to="/certificates">
              <button type="button" className="link" style={{ height: '42px' }}>
                View Certificates
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
