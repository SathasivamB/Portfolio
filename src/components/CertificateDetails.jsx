import React from "react";
import { useParams, Link } from "react-router-dom";
import leftArrow from "../assets/arrow-right.png";
import drive from "../assets/drive.png";
import { getCertificateById } from "../data/certificatesData";

const CertificateDetails = () => {
  const { id } = useParams();
  const certificate = getCertificateById(id);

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
              src={certificate.img}
              alt={certificate.title}
              style={{
                width: "100%",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                border: "1px solid #eee"
              }}
            />
          </div>

          <div className="certificate-right" style={{ flex: "1 1 350px", display: "flex", flexDirection: "column", gap: "15px" }}>
            <span
              style={{
                alignSelf: "flex-start",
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

            {certificate.link && (
              <div style={{ marginTop: "15px" }}>
                <a href={certificate.link} target="_blank" rel="noopener noreferrer">
                  <button
                    className="link"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 20px",
                      borderRadius: "25px",
                      background: "#2563eb",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: "600"
                    }}
                  >
                    <img src={drive} alt="" style={{ width: "18px" }} /> View Verified Credential
                  </button>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateDetails;
