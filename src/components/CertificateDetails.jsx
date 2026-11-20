import React from "react";
import { useParams, Link } from "react-router-dom";
import leftArrow from "../assets/arrow-right.png";
import drive from "../assets/drive.png";
import { usePortfolio } from "../context/PortfolioContext";
import { getCertificateById } from "../data/certificatesData";

const LINKEDIN_CERTS_URL = "https://www.linkedin.com/in/sathasivamb/details/certifications/";

const CertificateDetails = () => {
  const { id } = useParams();
  const { certificates } = usePortfolio();
  const certificate = (certificates && certificates.find((c) => c.id === id || c.slug === id)) || getCertificateById(id);

  if (!certificate) {
    return (
      <div className="section">
        <div className="content">
          <Link to="/certificates">
            <p className="p" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <img src={leftArrow} alt="" className="leftarrow arrow" /> Back to Certificates
            </p>
          </Link>
          <h1 className="h1">Certificate Not Found</h1>
          <p className="p">The requested certificate details could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="content">
        <Link to="/certificates">
          <p className="p" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <img src={leftArrow} alt="" className="leftarrow arrow" /> Back to Certificates
          </p>
        </Link>

        <div className="certificate-content" style={{ display: "flex", gap: "40px", flexWrap: "wrap", marginTop: "20px" }}>
          <div className="certificate-left" style={{ flex: "1 1 400px", maxWidth: "600px" }}>
            <img
              src={certificate.img || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"}
              alt={certificate.title}
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80";
              }}
              style={{
                width: "100%",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                border: "1px solid #eee"
              }}
            />
          </div>

          <div className="certificate-right" style={{ flex: "1 1 350px", display: "flex", flexDirection: "column", gap: "15px" }}>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#6d28d9",
                  background: "#f3e8ff",
                  padding: "4px 12px",
                  borderRadius: "12px",
                }}
              >
                {certificate.category}
              </span>
              <span style={{ fontSize: "12px", color: "#0a66c2", fontWeight: "600" }}>
                LinkedIn Verified ✓
              </span>
            </div>

            <h1 className="h1" style={{ fontSize: "28px", lineHeight: "1.3" }}>{certificate.title}</h1>
            <h2 className="h2" style={{ fontSize: "20px", color: "#666" }}>{certificate.institution}</h2>

            <div style={{ padding: "15px", background: "#f9fafb", borderRadius: "10px", border: "1px solid #e5e7eb" }}>
              {certificate.completed && (
                <p style={{ margin: "4px 0", fontSize: "15px" }}>
                  <strong>Completion:</strong> {certificate.completed}
                </p>
              )}
              {certificate.grade && (
                <p style={{ margin: "4px 0", fontSize: "15px" }}>
                  <strong>Grade / Status:</strong> {certificate.grade}
                </p>
              )}
            </div>

            <p className="p" style={{ fontSize: "16px", lineHeight: "1.6" }}>
              {certificate.desc}
            </p>

            {certificate.skills && certificate.skills.length > 0 && (
              <div>
                <h3 style={{ fontSize: "16px", marginBottom: "8px" }}>Skills Covered:</h3>
                <div className="languages">
                  {certificate.skills.map((skill, idx) => (
                    <span className="tech-stack" key={idx} style={{ fontSize: "13px", padding: "6px 14px" }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "15px" }}>
              <a href={certificate.linkedinUrl || LINKEDIN_CERTS_URL} target="_blank" rel="noopener noreferrer">
                <button
                  className="link"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 22px",
                    borderRadius: "25px",
                    background: "#0a66c2",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Verify on LinkedIn ↗
                </button>
              </a>

              {certificate.link && (
                <a href={certificate.link} target="_blank" rel="noopener noreferrer">
                  <button
                    className="link"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 20px",
                      borderRadius: "25px",
                      background: "#f3f4f6",
                      color: "#1f2937",
                      border: "1.5px solid #e5e7eb",
                      cursor: "pointer",
                      fontWeight: "600"
                    }}
                  >
                    <img src={drive} alt="" style={{ width: "16px" }} /> Drive Credential
                  </button>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateDetails;
