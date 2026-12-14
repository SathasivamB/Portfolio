import React, { useState } from 'react';

const getDomainLabel = (url) => {
  if (!url) return 'github.com/SathasivamB';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0];
  }
};

const ProjectPreview = ({ project, tall = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!project) return null;

  const hasValidImage = Boolean(project.image && project.image.trim() && !imgFailed);
  const gradientIndex = (project.title || '').length % 4;
  const primaryTech = Array.isArray(project.tech) && project.tech.length > 0 ? project.tech[0] : 'React';
  const liveDomain = getDomainLabel(project.links || project.vercelUrl);

  return (
    <div
      className="project-preview"
      data-variant={hasValidImage ? undefined : gradientIndex}
      style={{ height: tall ? '240px' : '158px' }}
    >
      {hasValidImage ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project-preview-img"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="project-preview-mockup">
          <div className="project-preview-topbar">
            <span className="preview-dots" aria-hidden="true">
              <span className="preview-dot" style={{ background: '#ef4444' }} />
              <span className="preview-dot" style={{ background: '#f59e0b' }} />
              <span className="preview-dot" style={{ background: '#22c55e' }} />
            </span>
            <span className="preview-domain">{liveDomain}</span>
          </div>

          <div className="project-preview-center">
            <div>
              <span className="project-preview-title" style={{ fontSize: tall ? '22px' : '16px', display: 'block' }}>
                {project.title}
              </span>
              {project.tagline && (
                <span className="project-preview-tagline" style={{ fontSize: tall ? '13.5px' : '12px' }}>
                  {project.tagline}
                </span>
              )}
            </div>
            <span className="project-preview-chip">{primaryTech}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectPreview;
