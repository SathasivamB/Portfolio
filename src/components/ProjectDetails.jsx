import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { usePortfolio } from "../context/PortfolioContext";
import ProjectPreview from "./ProjectPreview";
import leftArrow from "../assets/arrow-right.png";
import share from "../assets/share (1).png";
import github from "../assets/github.png";

const projectData = {
  online_cliipboard: {
    title: "Online Cliipboard",
    desc: "Online Cliipboard is a full-stack web application that enables users to upload any type of file — images, ZIP archives, PDFs, videos, documents, and more.",
    desc2:
      "Online Cliipboard allows quick and seamless transfer of files between devices without requiring account login. Featuring an intuitive user interface, real-time upload progress indicators, and instant retrieval via secure numeric passcodes.",
    tech: [
      "React.js",
      "Tailwind CSS",
      "Axios",
      "Lucide React Icons",
      "React Toastify",
      "Node.js",
      "Express.js",
      "Multer",
      "CORS",
    ],
    features: [
      "Supports upload of any file type like images, PDFs, ZIPs, videos, and documents.",
      "Generates a simple numeric ID for every uploaded file.",
      "Allows anyone with the ID to retrieve and download the exact file.",
      "Shows real-time upload progress to the user.",
      "Preserves the original file name and extension during download.",
    ],
    challenges: [
      "Setting up CORS so frontend and backend could communicate properly.",
      "Keeping the original file name and extension during file download.",
      "Handling large file uploads without causing memory issues.",
      "Preventing the browser’s default behavior during drag-and-drop.",
      "Avoiding file overwrite when multiple files had the same name.",
    ],
    learnings: [
      "Learned how to connect a React frontend with an Express backend.",
      "Understood the complete file upload and download process.",
      "Learned to use Multer for handling file uploads on the server.",
      "Improved React state management using useState and useRef.",
      "Gained experience in designing responsive UI with Tailwind CSS.",
    ],
    links: "https://onlinecliipboard.web.app",
    github: "https://github.com/SathasivamB/onlineclipboard",
  },
  portfolio: {
    title: "Portfolio | Sathasivam B",
    desc: "A dynamic portfolio showcasing my projects, skills, and contributions using the latest web technologies.",
    desc2:
      "My personal portfolio is built to highlight my journey as a developer. It features clean single-page navigation, certificate verification, responsive design, and an integrated contact system.",
    tech: [
      "React.js",
      "Custom CSS",
      "React Router",
      "EmailJS",
      "Vercel",
      "GitHub",
    ],
    features: [
      "Responsive design that works on mobile, tablet, and desktop.",
      "Sections for About, Projects, Skills, Certificates, Education, and Contact.",
      "Project showcase with in-depth technical breakdowns and challenges.",
      "Smooth single-page navigation without full page reloads.",
      "Interactive contact form with EmailJS integration and toast notifications.",
    ],
    challenges: [
      "Making the website fully responsive across different screen sizes.",
      "Organizing content clearly without making the UI cluttered.",
      "Optimizing images and assets for fast loading.",
      "Ensuring smooth navigation and user experience.",
      "Deploying the website and handling hosting issues.",
    ],
    learnings: [
      "Improved frontend development skills using React.js and CSS.",
      "Learned how to design clean and user-friendly UI/UX.",
      "Gained experience in making responsive layouts.",
      "Understood how to deploy websites with Vercel and CI/CD.",
      "Learned how to structure and present projects professionally.",
    ],
    links: "https://satha-portfolio.web.app/",
    github: "https://github.com/SathasivamB/Portfolio",
  },
};

const ProjectDetails = () => {
  const { id } = useParams();
  const { projects } = usePortfolio();
  const project = projects.find((p) => p.id === id) || projectData[id];

  useEffect(() => {
    if (project?.title) {
      document.title = `${project.title} | Sathasivam B`;
    } else {
      document.title = "Project Not Found | Sathasivam B";
    }
  }, [project]);

  if (!project) {
    return (
      <div className="section">
        <div className="content">
          <Link to="/projects">
            <p className="p">
              <img src={leftArrow} alt="" className="leftarrow arrow" /> Back to projects
            </p>
          </Link>
          <h1 className="h1">Project not found</h1>
        </div>
      </div>
    );
  }

  const primaryTech = (project.tech && project.tech.length > 0) ? project.tech[0] : 'React';
  const featuresList = (project.features && project.features.length > 0)
    ? project.features
    : [
        `High-performance web architecture built with ${primaryTech}.`,
        `Integrated continuous deployment pipeline hosted on Vercel global edge network.`,
        `Responsive and adaptive interface optimized for cross-device performance.`,
        `Automated production builds with instant cache invalidation.`
      ];

  const challengesList = (project.challenges && project.challenges.length > 0)
    ? project.challenges
    : [
        `Optimizing build bundle size and resource loading times for rapid first paint.`,
        `Handling component state and responsive layout adaptation on mobile screens.`,
        `Managing environment configurations and continuous deployment triggers.`
      ];

  const learningsList = (project.learnings && project.learnings.length > 0)
    ? project.learnings
    : [
        `Deepened hands-on experience developing with ${primaryTech} and modern tooling.`,
        `Mastered cloud hosting, continuous delivery, and domain management on Vercel.`,
        `Gained practical experience debugging production builds and performance bottlenecks.`
      ];

  const repoSlug = (project.id || project.title || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const resolvedGithub = (project.github && project.github.trim())
    ? project.github.trim()
    : `https://github.com/SathasivamB/${repoSlug}`;

  return (
    <div className="section">
      <div className="content">
        <Link to="/projects">
          <p className="p" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <img src={leftArrow} alt="" className="leftarrow arrow" /> Back to projects
          </p>
        </Link>
        <div style={{ maxWidth: "760px" }}>
          <ProjectPreview project={project} tall />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <h1 className="h1" style={{ margin: 0 }}>{project.title}</h1>
          {project.featured && <span className="featured-pill">★ Featured Project</span>}
          {project.vercelStatus === "READY" && (
            <span className="status-live-pill">
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
              Live on Vercel
            </span>
          )}
        </div>
        <p className="p">{project.desc}</p>
        {project.desc2 && <p className="p">{project.desc2}</p>}

        <h2>Tech Stack</h2>
        <div className="languages">
          {project.tech.map((t, i) => (
            <div className="tech-stack" key={i}>
              <span>{t}</span>
            </div>
          ))}
        </div>

        <div className="project-features">
          <div className="project-boxs">
            <h2>Features</h2>
            <ul style={{ paddingLeft: 0, marginTop: "12px", listStyle: "none" }}>
              {featuresList.map((f, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "12px", lineHeight: "1.6" }}>
                  <span className="project-bullet" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="project-boxs">
            <h2>Challenges</h2>
            <ul style={{ paddingLeft: 0, marginTop: "12px", listStyle: "none" }}>
              {challengesList.map((c, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "12px", lineHeight: "1.6" }}>
                  <span className="project-bullet" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="project-boxs">
            <h2>Learnings</h2>
            <ul style={{ paddingLeft: 0, marginTop: "12px", listStyle: "none" }}>
              {learningsList.map((l, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "12px", lineHeight: "1.6" }}>
                  <span className="project-bullet" aria-hidden="true" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="project-boxs">
            <h2>Links</h2>
            <div
              className="project-buttons"
              style={{ display: "flex", alignItems: "center", gap: "15px", marginTop: "15px", flexWrap: "wrap" }}
            >
              {project.links && (
                <a href={project.links} target="_blank" rel="noopener noreferrer">
                  <button className="link">
                    Live Demo <img src={share} alt="" />
                  </button>
                </a>
              )}

              {resolvedGithub && (
                <a href={resolvedGithub} target="_blank" rel="noopener noreferrer">
                  <button className="link">
                    <img src={github} alt="" /> GitHub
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

export default ProjectDetails;
