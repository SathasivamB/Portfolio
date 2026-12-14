import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { usePortfolio } from "../context/PortfolioContext";
import { CERTIFICATE_CATEGORIES } from "../data/certificatesData";
import CertificateViewerModal, { getSafeCertAnchorProps, isPdfCertificateUrl } from "./CertificateViewerModal";
import drive from "../assets/drive.png";
import rightArrow from "../assets/arrow-right.png";

const BASE_CATEGORIES = ["All", ...CERTIFICATE_CATEGORIES];
const LINKEDIN_CERTS_URL = "https://www.linkedin.com/in/sathasivamb/details/certifications/";
const FALLBACK_CERT_IMG = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80";

const HCertificates = () => {
  const { certificates } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewingCertificate, setViewingCertificate] = useState(null);

  const categories = useMemo(() => {
    const extra = (certificates || [])
      .map((c) => c.category)
      .filter((c) => c && !BASE_CATEGORIES.includes(c));
    return [...BASE_CATEGORIES, ...Array.from(new Set(extra))];
  }, [certificates]);

  const filtered = selectedCategory === "All"
    ? certificates
    : certificates.filter((c) => c.category === selectedCategory);

  return (
    <div className="section">
      <div className="content">
        <h1 className="h1">Certificates</h1>
        <h2 className="h2" style={{ marginBottom: "10px" }}>
          Verified Achievements & Technical Qualifications
        </h2>

        {/* Category Filters & LinkedIn Profile Link */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px", margin: "15px 0 25px 0" }}>
          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <a href={LINKEDIN_CERTS_URL} target="_blank" rel="noopener noreferrer">
            <button
              className="link"
              style={{
                height: "38px",
                fontSize: "13px",
                padding: "0 18px",
                borderColor: "#0a66c2",
                color: "#0a66c2",
                fontWeight: "600"
              }}
              title="View all verified certificates on LinkedIn"
            >
              LinkedIn Credentials ↗
            </button>
          </a>
        </div>

        <div className="certificates" style={{ marginBottom: "50px" }}>
          {filtered.map((cert) => {
            const isPdfOnly = isPdfCertificateUrl(cert.link) && (!cert.img || cert.img.includes("unsplash"));
            return (
              <div className="certificate-box" key={cert.id}>
                <div
                  className="certificate-clickable-media"
                  role="button"
                  tabIndex={0}
                  onClick={() => setViewingCertificate(cert)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setViewingCertificate(cert);
                    }
                  }}
                  title="Click to view certificate full screen"
                >
                  <img
                    src={cert.img || FALLBACK_CERT_IMG}
                    alt={cert.title}
                    className="certificate-img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = FALLBACK_CERT_IMG;
                    }}
                  />
                  <span className="certificate-zoom-pill">
                    {isPdfOnly ? "📄 View PDF" : "🔍 View Full Screen"}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <span className="project-card-chip">
                    {cert.category}
                  </span>
                  <span style={{ fontSize: '11px', color: '#0a66c2', fontWeight: '600' }}>
                    LinkedIn Verified ✓
                  </span>
                </div>

                <h2 className="project-card-title" style={{ margin: "10px 0 8px 0", fontSize: "18px" }}>
                  <button
                    type="button"
                    onClick={() => setViewingCertificate(cert)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      textAlign: "left",
                      font: "inherit",
                      color: "inherit",
                      cursor: "pointer"
                    }}
                  >
                    {cert.title}
                  </button>
                </h2>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "8px" }}>
                  {cert.institution}
                </p>
                <p className="p" style={{ fontSize: "14px", lineHeight: "20px", marginBottom: "12px" }}>
                  {cert.completed && <>Completed: {cert.completed}<br /></>}
                  {cert.grade && <>Grade: {cert.grade}</>}
                </p>

                <div
                  className="project-buttons drive-link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: "10px",
                    marginTop: "auto",
                    paddingTop: "14px",
                    flexWrap: "wrap",
                    width: "100%"
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setViewingCertificate(cert)}
                    className="link"
                    style={{
                      fontWeight: "600",
                      fontSize: "12px",
                      padding: "0 10px",
                      height: "34px",
                      whiteSpace: "nowrap"
                    }}
                  >
                    👁️ View
                  </button>

                  <Link to={`/certificates/${cert.id}`} style={{ textDecoration: "none" }}>
                    <button
                      className="link"
                      style={{
                        fontWeight: "600",
                        fontSize: "12px",
                        padding: "0 10px",
                        height: "34px",
                        whiteSpace: "nowrap"
                      }}
                    >
                      Details &rarr;
                    </button>
                  </Link>

                  <a href={cert.linkedinUrl || LINKEDIN_CERTS_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                    <button
                      className="link"
                      style={{
                        fontWeight: "600",
                        fontSize: "12px",
                        color: "#0a66c2",
                        borderColor: "#bfdbfe",
                        padding: "0 10px",
                        height: "34px",
                        whiteSpace: "nowrap"
                      }}
                    >
                      LinkedIn ↗
                    </button>
                  </a>

                  {cert.link && (
                    <a {...getSafeCertAnchorProps(cert.link, cert.title)} style={{ textDecoration: "none" }}>
                      <button
                        className="link"
                        style={{
                          fontWeight: "600",
                          fontSize: "12px",
                          padding: "0 10px",
                          height: "34px",
                          whiteSpace: "nowrap",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px"
                        }}
                      >
                        <img src={drive} alt="" style={{ width: "13px" }} /> {isPdfCertificateUrl(cert.link) ? "PDF" : "Drive"}
                      </button>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <CertificateViewerModal
          isOpen={Boolean(viewingCertificate)}
          onClose={() => setViewingCertificate(null)}
          certificate={viewingCertificate}
        />

        <div className='about-next-page'>
          <Link to="/about">
            <button><img src={rightArrow} alt="" className='leftarrow' /> About Me</button>
          </Link>
          <Link to="/projects">
            <button>Projects <img src={rightArrow} alt="" /></button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HCertificates;
