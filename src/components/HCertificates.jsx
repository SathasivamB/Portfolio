import React from "react";
import { Link } from "react-router-dom";

import certificate1 from "../assets/certificates/Introduction to HTML5.jpg";
import certificate2 from "../assets/certificates/Inroduction to CSS3.jpg";
import certificate3 from "../assets/certificates/Advanced Styling with Responsive Design.jpg";
import certificate4 from "../assets/certificates/Interactivity with JavaScript.jpg";
import certificate5 from "../assets/certificates/Web Design for Everybody Capstone_page-0001.jpg";
import certificate6 from "../assets/certificates/Web Design for Everybody Basics of Web Development & Coding_page-0001.jpg";
import certificate7 from "../assets/certificates/Introduction to RDBMS_page-0001.jpg";
import certificate8 from "../assets/certificates/PSG College Certificate (1)_rotated_cropped_page-0001.jpg";
import certificate9 from "../assets/certificates/Embedded System EXPO 2K26_page-0001.jpg";

import drive from "../assets/drive.png";

const HCertificates = () => {
  return (
    <div className="section">
      <div className="content">
        <h1 className="h1">Certificates</h1>
        <h2 className="h2" style={{ marginBottom: "10px" }}>
          My Achievements and Qualifications
        </h2>

        <div className="certificates" style={{ marginBottom: "50px" }}>
          <div className="certificate-box">
              <img src={certificate1} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                Introduction to HTML5 | University of Michigan (Coursera)
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed: March 25, 2025 <br /> Grade Achieved: 98.26%
              </p>
              <div
                className="project-buttons"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1Tp6h5sKhymQbzounIxZgj6pVS6FTMpPZ/view?usp=sharing">
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>

          <div className="certificate-box">
              <img src={certificate2} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                Introduction to CSS3 | University of Michigan (Coursera)
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed: March 26, 2025 <br /> Grade Achieved: 94%
              </p>
              <div
                className="project-buttons"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1hz4LonrcT02sTFfeqqPbvCqy0-ZIrZhO/view?usp=sharing">
                  <button className="link drive-link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>

          <div className="certificate-box">
              <img src={certificate3} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                Advanced Styling with Responsive Design | University of Michigan
                (Coursera)
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed: June 10, 2025 <br /> Grade Achieved: 98.05%
              </p>
              <div
                className="project-buttons drive-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1qLLT05YMe3qB1z79VhMzV3dfV0VaCJ5X/view?usp=sharing">
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>

          <div className="certificate-box">
              <img src={certificate4} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                Interactivity with JavaScript | University of Michigan
                (Coursera)
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed: May 27, 2025 <br /> Grade Achieved: 96.18%
              </p>
              <div
                className="project-buttons drive-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1jjWGuBUQfbzjHrFkTEVA39LRRspGqKOs/view?usp=sharing">
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>

          <div className="certificate-box">
              <img src={certificate5} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                Web Design for Everybody Capstone | University of Michigan
                (Coursera)
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed: June 10, 2025 <br /> Grade Achieved: 100%
              </p>
              <div
                className="project-buttons drive-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1_A9MbcWRFaoeVLrWEwSxRoANcJXZ6th9/view?usp=sharing">
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>

          <div className="certificate-box">
              <img src={certificate6} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                Web Design for Everybody: Basics of Web Development & Coding |
                University of Michigan (Coursera)
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed: June 10, 2025
              </p>
              <div
                className="project-buttons drive-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1mTkfDt0owbpkYfbyeMONgF1iFSQ6kc-8/view?usp=sharing">
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>

          <div className="certificate-box">
              <img src={certificate7} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                Introduction to Relational Databases (RDBMS) | IBM (Coursera)
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed: March 26, 2026 <br /> Grade Achieved: 86.80%
              </p>
              <div
                className="project-buttons drive-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1PGdrU48gpee97ehlf5Qwui5AYRtE7yUF/view?usp=sharing">
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>

          <div className="certificate-box">
              <img src={certificate8} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                AI - Powered Chatbots In Hospitablity : Revoluationizing Guest
                Experience | Paper Presentation | PSG College of Technology
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed : January 29, 2025 <br /> Grade Achieved: Presented a
                paper
              </p>
              <div
                className="project-buttons drive-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1V1AUFwSuUw85tF1dSDKiUFjrVcnotIBw/view?usp=sharing">
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>

          <div className="certificate-box">
              <img src={certificate9} alt="Certificate" className="certificate-img" />
              <h2 style={{ marginBottom: "15px" }}>
                Embedded System EXPO 2K26 | EXPO | Sri Krishna Arts and Science
                College
              </h2>
              <p
                className="p"
                style={{ lineHeight: "20px", marginBottom: "8px" }}
              >
                Completed : January 31, 2026 <br /> Grade Achieved: Participated
                in the event
              </p>
              <div
                className="project-buttons drive-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: "center",
                  marginTop: "20px",
                }}
              >
                <a href="https://drive.google.com/file/d/1pyMQxDuJi0qC5xnsUQkj9IxviHXPfrbX/view?usp=sharing">
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" style={{ width: "20px" }} /> Drive
                    Link
                  </button>
                </a>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HCertificates;
