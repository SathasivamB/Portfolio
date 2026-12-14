import certificateOracle from "../assets/certificates/Oracle AI Autonomous Database 2025 Certified Professional.jpg";
import certificate1 from "../assets/certificates/Introduction to HTML5.jpg";
import certificate2 from "../assets/certificates/Inroduction to CSS3.jpg";
import certificate3 from "../assets/certificates/Advanced Styling with Responsive Design.jpg";
import certificate4 from "../assets/certificates/Interactivity with JavaScript.jpg";
import certificate5 from "../assets/certificates/Web Design for Everybody Capstone_page-0001.jpg";
import certificate6 from "../assets/certificates/Web Design for Everybody Basics of Web Development & Coding_page-0001.jpg";
import certificate7 from "../assets/certificates/Introduction to RDBMS_page-0001.jpg";
import certificate8 from "../assets/certificates/PSG College Certificate (1)_rotated_cropped_page-0001.jpg";
import certificate9 from "../assets/certificates/Embedded System EXPO 2K26_page-0001.jpg";

const LINKEDIN_CERTS_BASE = "https://www.linkedin.com/in/sathasivamb/details/certifications/";

export const CERTIFICATE_CATEGORIES = [
  "Web Development",
  "Database",
  "AI & Machine Learning",
  "Cloud & DevOps",
  "Participation & Challenges",
  "Events & Research"
];

export const certificatesList = [
  {
    id: "certificate_oracle_ai",
    slug: "oracle-ai-database",
    title: "Oracle AI Autonomous Database 2025 Certified Professional",
    institution: "Oracle University",
    completed: "May 29, 2026",
    grade: "Certified Professional",
    category: "Database",
    img: certificateOracle,
    desc: "Earned the Oracle AI Autonomous Database 2025 Certified Professional credential. Validates deep architectural mastery of autonomous database provisioning, AI vector search, machine learning integration, security encryption, automated tuning, and enterprise cloud database management.",
    skills: ["Oracle Cloud", "Autonomous Database", "AI Vector Search", "Database Administration", "SQL", "Cloud Architecture"],
    link: "https://www.linkedin.com/in/sathasivamb/details/certifications/",
    linkedinUrl: "https://www.linkedin.com/in/sathasivamb/details/certifications/",
    credentialId: "1034671260ADBC25CP"
  },
  {
    id: "certificate1",
    slug: "html5",
    title: "Introduction to HTML5",
    institution: "University of Michigan (Coursera)",
    completed: "March 25, 2025",
    grade: "98.26%",
    category: "Web Development",
    img: certificate1,
    desc: "A comprehensive deep-dive into semantic HTML5 syntax, page structuring, DOM tree hierarchy, accessibility standards (a11y), and web compliance. Gained practical experience designing clean, well-formed document structures foundational for modern web applications.",
    skills: ["HTML5", "Semantic Markup", "Web Accessibility", "DOM Structure"],
    link: "https://drive.google.com/file/d/1Tp6h5sKhymQbzounIxZgj6pVS6FTMpPZ/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
  {
    id: "certificate2",
    slug: "css3",
    title: "Introduction to CSS3",
    institution: "University of Michigan (Coursera)",
    completed: "March 26, 2025",
    grade: "94.00%",
    category: "Web Development",
    img: certificate2,
    desc: "Explores core CSS3 principles, box model mechanics, styling rules, specificity, selectors, color models, typography, and page layout strategies. Focused on crafting aesthetically pleasing, visually coherent user interfaces.",
    skills: ["CSS3", "Box Model", "Selectors & Specificity", "Typography", "Visual Styling"],
    link: "https://drive.google.com/file/d/1hz4LonrcT02sTFfeqqPbvCqy0-ZIrZhO/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
  {
    id: "certificate3",
    slug: "responsive-design",
    title: "Advanced Styling with Responsive Design",
    institution: "University of Michigan (Coursera)",
    completed: "June 10, 2025",
    grade: "98.05%",
    category: "Web Development",
    img: certificate3,
    desc: "Mastery of fluid grids, CSS media queries, responsive images, Flexbox, and CSS Grid layouts. Focused on creating adaptive layouts that render seamlessly across mobile, tablet, and widescreen viewports.",
    skills: ["Responsive Web Design", "Media Queries", "Flexbox", "CSS Grid", "Cross-Device Testing"],
    link: "https://drive.google.com/file/d/1qLLT05YMe3qB1z79VhMzV3dfV0VaCJ5X/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
  {
    id: "certificate4",
    slug: "javascript",
    title: "Interactivity with JavaScript",
    institution: "University of Michigan (Coursera)",
    completed: "May 27, 2025",
    grade: "96.18%",
    category: "Web Development",
    img: certificate4,
    desc: "Covers client-side scripting fundamentals, DOM querying and manipulation, event-driven programming, input validation, and asynchronous behavior. Applied JavaScript to create dynamic, interactive user experiences.",
    skills: ["JavaScript", "DOM Manipulation", "Event Handling", "Form Validation", "Dynamic UI"],
    link: "https://drive.google.com/file/d/1jjWGuBUQfbzjHrFkTEVA39LRRspGqKOs/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
  {
    id: "certificate5",
    slug: "capstone",
    title: "Web Design for Everybody Capstone",
    institution: "University of Michigan (Coursera)",
    completed: "June 10, 2025",
    grade: "100%",
    category: "Web Development",
    img: certificate5,
    desc: "The comprehensive capstone project combining HTML5, CSS3, responsive layout patterns, and JavaScript interactivity. Designed and deployed an end-to-end accessible web portfolio adhering to strict W3C standards with a perfect 100% evaluation score.",
    skills: ["Full Project Lifecycle", "Accessible UI", "Standards Compliance", "Deployment"],
    link: "https://drive.google.com/file/d/1_A9MbcWRFaoeVLrWEwSxRoANcJXZ6th9/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
  {
    id: "certificate6",
    slug: "specialization",
    title: "Web Design for Everybody: Basics of Web Development & Coding",
    institution: "University of Michigan (Coursera Specialization)",
    completed: "June 10, 2025",
    grade: "Completed Specialization",
    category: "Web Development",
    img: certificate6,
    desc: "Full specialization credential awarded after successfully finishing all 5 coursework modules and capstone project from the University of Michigan, validating comprehensive competencies in frontend web development.",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Portfolio Engineering"],
    link: "https://drive.google.com/file/d/1mTkfDt0owbpkYfbyeMONgF1iFSQ6kc-8/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
  {
    id: "certificate7",
    slug: "rdbms",
    title: "Introduction to Relational Databases (RDBMS)",
    institution: "IBM (Coursera)",
    completed: "March 26, 2026",
    grade: "86.80%",
    category: "Database",
    img: certificate7,
    desc: "Focused on relational database management system concepts, entity-relationship modeling, schema design, primary/foreign key constraints, and SQL queries for data definition and manipulation.",
    skills: ["RDBMS", "SQL", "Database Design", "Relational Modeling", "Data Integrity"],
    link: "https://drive.google.com/file/d/1PGdrU48gpee97ehlf5Qwui5AYRtE7yUF/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
  {
    id: "certificate8",
    slug: "psg-paper",
    title: "AI-Powered Chatbots In Hospitality: Revolutionizing Guest Experience",
    institution: "PSG College of Technology (Paper Presentation)",
    completed: "Academic Event",
    grade: "Presented & Certified",
    category: "Events & Research",
    img: certificate8,
    desc: "Authored and presented a technical paper exploring the architecture, natural language processing mechanisms, and guest engagement workflows of AI-driven conversational bots within modern hospitality infrastructure.",
    skills: ["AI Systems", "NLP Concepts", "Paper Presentation", "Technical Research"],
    link: "https://drive.google.com/file/d/1V1AUFwSuUw85tF1dSDKiUFjrVcnotIBw/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
  {
    id: "certificate9",
    slug: "expo-2k26",
    title: "Embedded System EXPO 2K26",
    institution: "Sri Krishna Arts and Science College",
    completed: "2026",
    grade: "Exhibitor / Participant",
    category: "Events & Research",
    img: certificate9,
    desc: "Participated and showcased practical hardware-software integrated prototypes at the college-wide technical exhibition, working with embedded systems architecture and microcontrollers.",
    skills: ["Embedded Systems", "Hardware-Software Integration", "Prototyping", "Technical Demo"],
    link: "https://drive.google.com/file/d/1pyMQxDuJi0qC5xnsUQkj9IxviHXPfrbX/view?usp=sharing",
    linkedinUrl: LINKEDIN_CERTS_BASE,
  },
];

export const getCertificateById = (id) => {
  return certificatesList.find((c) => c.id === id || c.slug === id);
};
