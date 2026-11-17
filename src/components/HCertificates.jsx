import React, { useState } from "react";
import { Link } from "react-router-dom";
import { certificatesList } from "../data/certificatesData";
import drive from "../assets/drive.png";
import rightArrow from "../assets/arrow-right.png";

const categories = ["All", "Web Development", "Database", "Events & Research"];

const HCertificates = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = selectedCategory === "All"
    ? certificatesList
    : certificatesList.filter((c) => c.category === selectedCategory);

  return (
    <div className="section">
      <div className="content">
        <h1 className="h1">Certificates</h1>
        <h2 className="h2" style={{ marginBottom: "10px" }}>
          Verified Achievements & Technical Qualifications
        </h2>

        {/* Category Filters */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", margin: "15px 0 25px 0" }}>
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

        <div className="certificates" style={{ marginBottom: "50px" }}>
          {filtered.map((cert) => (
            <div className="certificate-box" key={cert.id}>
              <Link to={`/certificates/${cert.id}`}>
                <img
                  src={cert.img}
                  alt={cert.title}
                  className="certificate-img"
                  loading="lazy"
                />
              </Link>
              <span
                style={{
                  alignSelf: "flex-start",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#6d28d9",
                  background: "#f3e8ff",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  marginTop: "10px"
                }}
              >
                {cert.category}
              </span>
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
                  gap: "10px",
                  marginTop: "auto",
                  paddingTop: "10px"
                }}
              >
                <Link to={`/certificates/${cert.id}`}>
                  <button className="link" style={{ fontWeight: "600", fontSize: "13px" }}>
                    Details &rarr;
                  </button>
                </Link>
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer">
                    <button className="link" style={{ fontWeight: "600", fontSize: "13px" }}>
                      <img src={drive} alt="" style={{ width: "16px" }} /> Drive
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
