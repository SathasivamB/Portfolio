import React from "react";
import { useParams } from "react-router-dom";
import leftArrow from "../assets/arrow-right.png";

import drive from "../assets/drive.png";

import certificate1 from "../assets/certificates/Introduction to HTML5.jpg";
import certificate2 from "../assets/certificates/Inroduction to CSS3.jpg";
import certificate3 from "../assets/certificates/Advanced Styling with Responsive Design.jpg";
import certificate4 from "../assets/certificates/Interactivity with JavaScript.jpg";
import certificate5 from "../assets/certificates/Web Design for Everybody Capstone_page-0001.jpg";
import certificate6 from "../assets/certificates/Web Design for Everybody Basics of Web Development & Coding_page-0001.jpg";
import certificate7 from "../assets/certificates/Introduction to RDBMS_page-0001.jpg";
import certificate8 from "../assets/certificates/PSG College Certificate (1)_rotated_cropped_page-0001.jpg";
import certificate9 from "../assets/certificates/Embedded System EXPO 2K26_page-0001.jpg";

const certificateData = {
  certificate1: {
    img: certificate1,
    title: "Introduction to HTML5",
    subtitle: "University of Michigan (Coursera)",
    desc: "A comprehensive introduction to the foundational language of the web. This course covered the semantic structure of HTML5, accessibility standards, and best practices for modern web development. I gained hands-on experience building fully structured, valid HTML documents that serve as the robust skeleton for any website or web application.",
    link: "https://drive.google.com/file/d/1Tp6h5sKhymQbzounIxZgj6pVS6FTMpPZ/view?usp=sharing",
  },
  certificate2: {
    img: certificate2,
    title: "Introduction to CSS3",
    subtitle: "University of Michigan (Coursera)",
    desc: "This course provided a deep dive into the world of CSS3, covering advanced styling techniques, responsive design principles, and modern layout methods. I learned how to create visually appealing and user-friendly interfaces that adapt seamlessly to different screen sizes and devices.",
    link: "https://drive.google.com/file/d/1hz4LonrcT02sTFfeqqPbvCqy0-ZIrZhO/view?usp=sharing",
  },
  certificate3: {
    img: certificate3,
    title: "Advanced Styling with Responsive Design",
    subtitle: "University of Michigan (Coursera)",
    desc: "This course delved into advanced CSS techniques and responsive design principles, enabling me to create dynamic and adaptive web layouts. I mastered the art of building websites that provide an optimal viewing experience across a wide range of devices and screen sizes.",
    link: "https://drive.google.com/file/d/1qLLT05YMe3qB1z79VhMzV3dfV0VaCJ5X/view?usp=sharing",
  },
  certificate4: {
    img: certificate4,
    title: "Interactivity with JavaScript",
    subtitle: "University of Michigan (Coursera)",
    desc: "This course explored the fundamentals of JavaScript programming, focusing on creating interactive and dynamic web experiences. I learned how to manipulate the DOM, handle events, and build engaging user interfaces that respond to user input.",
    link: "https://drive.google.com/file/d/1jjWGuBUQfbzjHrFkTEVA39LRRspGqKOs/view?usp=sharing",
  },
  certificate5: {
    img: certificate5,
    title: "Certficate 5",
    subtitle: "University of Michigan (Coursera)",
    desc: "",
    link: "https://drive.google.com/file/d/1_A9MbcWRFaoeVLrWEwSxRoANcJXZ6th9/view?usp=sharing",
  },
  certificate6: {
    img: certificate6,
    title: "Certficate 6",
    subtitle: "University of Michigan (Coursera)",
    desc: "",
    link: "https://drive.google.com/file/d/1mTkfDt0owbpkYfbyeMONgF1iFSQ6kc-8/view?usp=sharing",
  },
  certificate7: {
    img: certificate7,
    title: "Certficate 7",
    subtitle: "IBM (Coursera)",
    desc: "",
    link: "https://drive.google.com/file/d/1PGdrU48gpee97ehlf5Qwui5AYRtE7yUF/view?usp=sharing",
  },
  certificate8: {
    img: certificate8,
    title: "Certficate 8",
    subtitle: "PSG College of Technology | Paper Presentation",
    desc: "",
    link: "https://drive.google.com/file/d/1V1AUFwSuUw85tF1dSDKiUFjrVcnotIBw/view?usp=sharing",
  },
  certificate9: {
    img: certificate9,
    title: "Certficate 9",
    subtitle: "Sri Krishna Arts and Science College | EXPO 2K26",
    desc: "",
    link: "https://drive.google.com/file/d/1pyMQxDuJi0qC5xnsUQkj9IxviHXPfrbX/view?usp=sharing",
  },
};

const CertificateDetails = () => {
  const { id } = useParams();
  const certificate = certificateData[id];

  if (!certificate) return <h1>Certificate not found</h1>;

  return (
    <div className="section">
      <div className="content">
        <a href="/certificates">
          <p className="p">
            <img src={leftArrow} alt="" className="leftarrow arrow" /> Back to
            Certificates
          </p>
        </a>

        <div className="certificate-content">
          <div className="certificate-left">
            <img src={certificate.img} alt="" />
          </div>

          <div className="certificate-right">
            <h1 className="h1" style={{ marginBottom: "15px" }}>
              {certificate.title}
            </h1>
            <h2 className="h2" style={{ marginBottom: "15px" }}>
              {certificate.subtitle}
            </h2>
            <p className="p" style={{ marginBottom: "50px" }}>{certificate.desc}</p>
            <div className="project-boxs">
              <h2>Links</h2>
              <div
                className="project-buttons"
                style={{ display: "flex", alignItems: "center" }}
              >
                <a href={certificate.link}>
                  <button className="link" style={{ fontWeight: "bold" }}>
                    <img src={drive} alt="" /> Drive Link
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateDetails;
