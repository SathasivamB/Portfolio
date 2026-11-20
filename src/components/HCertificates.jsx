import React, { useState } from "react";
import { Link } from "react-router-dom";
import { usePortfolio } from "../context/PortfolioContext";
import drive from "../assets/drive.png";
import rightArrow from "../assets/arrow-right.png";

const categories = ["All", "Web Development", "Database", "Events & Research"];
const LINKEDIN_CERTS_URL = "https://www.linkedin.com/in/sathasivamb/details/certifications/";

const HCertificates = () => {
  const { certificates } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState("All");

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
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "20px",
                  border: "1px solid " + (selectedCategory === cat ? "#7c3aed" : "#ddd"),
                  background: selectedCategory === cat ? "#7c3aed" : "#fff",
                  color: selectedCategory === cat ? "#fff" : "#333",
                  cursor: "pointer",
                  fontWeight: "500",
                  fontSize: "14px",
                  transition: "all 0.2s ease"
                }}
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
          {filtered.map((cert) => (
            <div className="certificate-box" key={cert.id}>
              <Link to={`/certificates/${cert.id}`}>
                <img
                  src={cert.img || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"}
                  alt={cert.title}
                  className="certificate-img"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80";
                  }}
                />
              </Link>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#6d28d9",
                    background: "#f3e8ff",
                    padding: "3px 10px",
                    borderRadius: "12px",
                  }}
                >
                  {cert.category}
                </span>
                <span style={{ fontSize: '11px', color: '#0a66c2', fontWeight: '600' }}>
                  LinkedIn Verified ✓
                </span>
              </div>

              <h2 style={{ margin: "10px 0 8px 0", fontSize: "18px" }}>
                <Link to={`/certificates/${cert.id}`} style={{ color: "inherit" }}>
                  {cert.title}
                </Link>
              </h2>
              <p style={{ fontSize: "14px", color: "#666", marginBottom: "8px" }}>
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
                  gap: "12px",
                  marginTop: "auto",
                  paddingTop: "14px",
                  flexWrap: "nowrap",
                  width: "100%"
                }}
              >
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
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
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
                      <img src={drive} alt="" style={{ width: "13px" }} /> Drive
                    </button>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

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
