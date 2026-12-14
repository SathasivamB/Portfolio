import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { certificatesList } from '../data/certificatesData';
import {
  getSupabaseClient,
  isSupabaseConfigured,
  getSupabaseConfig,
  saveSupabaseConfig,
  testSupabaseConnection,
  SUPABASE_SCHEMA_SQL
} from '../lib/supabaseClient';

const PortfolioContext = createContext();

// Convert from Supabase DB schema to Portfolio App format
const mapDbProjectToApp = (dbP) => ({
  id: dbP.id,
  title: dbP.title,
  tagline: dbP.tagline || '',
  desc: dbP.desc || '',
  desc2: dbP.desc2 || '',
  tech: Array.isArray(dbP.tech) ? dbP.tech : [],
  features: Array.isArray(dbP.features) ? dbP.features : [],
  challenges: Array.isArray(dbP.challenges) ? dbP.challenges : [],
  learnings: Array.isArray(dbP.learnings) ? dbP.learnings : [],
  links: dbP.links || '',
  github: dbP.github || '',
  isPublished: dbP.is_published !== false,
  vercelStatus: dbP.vercel_status || 'READY',
  vercelUrl: dbP.vercel_url || '',
  isVercelSynced: Boolean(dbP.is_vercel_synced),
  lastDeployedAt: dbP.last_deployed_at || ''
});

// Convert from Portfolio App format to Supabase DB schema
const mapAppProjectToDb = (appP) => ({
  id: appP.id,
  title: appP.title,
  tagline: appP.tagline || '',
  desc: appP.desc || '',
  desc2: appP.desc2 || '',
  tech: Array.isArray(appP.tech) ? appP.tech : [],
  features: Array.isArray(appP.features) ? appP.features : [],
  challenges: Array.isArray(appP.challenges) ? appP.challenges : [],
  learnings: Array.isArray(appP.learnings) ? appP.learnings : [],
  links: appP.links || '',
  github: appP.github || '',
  is_published: appP.isPublished !== false,
  vercel_status: appP.vercelStatus || 'READY',
  vercel_url: appP.vercelUrl || '',
  is_vercel_synced: Boolean(appP.isVercelSynced),
  last_deployed_at: appP.lastDeployedAt || '',
  updated_at: new Date().toISOString()
});

const mapDbCertToApp = (dbC) => ({
  id: dbC.id,
  slug: dbC.slug || dbC.id,
  title: dbC.title,
  institution: dbC.institution || 'Verified Issuer',
  category: dbC.category || 'Web Development',
  grade: dbC.grade || 'Verified',
  completed: dbC.completed || '',
  img: dbC.img || '',
  link: dbC.link || '',
  linkedinUrl: dbC.linkedin_url || dbC.link || '',
  skills: Array.isArray(dbC.skills) ? dbC.skills : [],
  desc: dbC.desc || '',
  addedVia: dbC.added_via || 'manual'
});

const mapAppCertToDb = (appC) => ({
  id: appC.id,
  slug: appC.slug || appC.id,
  title: appC.title,
  institution: appC.institution || 'Verified Issuer',
  category: appC.category || 'Web Development',
  grade: appC.grade || 'Verified',
  completed: appC.completed || '',
  img: appC.img || '',
  link: appC.link || '',
  linkedin_url: appC.linkedinUrl || appC.link || '',
  skills: Array.isArray(appC.skills) ? appC.skills : (appC.skills || '').split(',').map(s => s.trim()).filter(Boolean),
  desc: appC.desc || '',
  added_via: appC.addedVia || 'manual'
});

const mapDbMessageToApp = (dbM) => ({
  id: dbM.id,
  name: dbM.name,
  email: dbM.email,
  message: dbM.message,
  read: Boolean(dbM.read),
  timestamp: dbM.created_at || new Date().toISOString()
});

export const deduplicateCertificates = (list) => {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const result = [];
  for (const cert of list) {
    if (!cert) continue;
    const normKey = (cert.title || cert.slug || cert.id || '')
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ');
    if (!normKey) continue;
    if (!seen.has(normKey)) {
      seen.add(normKey);
      result.push(cert);
    }
  }
  return result;
};

export const isProjectMatchedWithVercel = (p, dep) => {
  if (!p || !dep || !dep.name) return false;

  const depClean = dep.name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const idClean = (p.id || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const titleClean = (p.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  // 1. Direct or normalized match on id or title
  if (idClean === depClean || titleClean === depClean) return true;

  // 2. Normalized repeated characters (e.g. "cliipboard" vs "clipboard")
  const squeeze = (s) => (s || '').replace(/(.)\1+/g, '$1');
  if (squeeze(idClean) === squeeze(depClean) || squeeze(titleClean) === squeeze(depClean)) return true;

  // 3. GitHub repository match
  if (p.github) {
    const gitClean = p.github.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (gitClean.includes(depClean) || squeeze(gitClean).includes(squeeze(depClean))) return true;
  }

  // 4. URL / Domain matching
  if (p.vercelUrl && dep.url) {
    const pVercel = p.vercelUrl.toLowerCase().replace(/^https?:\/\//, '').split('.')[0].replace(/[^a-z0-9]/g, '');
    const depVercel = dep.url.toLowerCase().replace(/^https?:\/\//, '').split('.')[0].replace(/[^a-z0-9]/g, '');
    if (pVercel && depVercel && (pVercel === depVercel || pVercel.includes(depClean) || depVercel.includes(idClean))) return true;
  }
  if (p.links && dep.url) {
    const pLink = p.links.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (pLink.includes(depClean) || depClean.includes(pLink)) return true;
  }

  // 5. Significant token or substring match (e.g. "portfolio" in "portfolio-maker" or "satha-portfolio")
  if (idClean.length >= 5 && depClean.includes(idClean)) return true;
  if (depClean.length >= 5 && idClean.includes(depClean)) return true;

  return false;
};

const INITIAL_PROJECTS = [
  {
    id: 'online_cliipboard',
    title: 'Online Cliipboard',
    tagline: 'Secure Cross-Device File Transfer',
    desc: 'Online Cliipboard is a full-stack web application that enables users to upload any type of file — images, ZIP archives, PDFs, videos, documents, and more.',
    desc2: 'Online Cliipboard allows quick and seamless transfer of files between devices without requiring account login. Featuring an intuitive user interface, real-time upload progress indicators, and instant retrieval via secure numeric passcodes.',
    tech: ['React.js', 'Tailwind CSS', 'Axios', 'Node.js', 'Express.js', 'Multer', 'CORS'],
    features: [
      'Supports upload of any file type like images, PDFs, ZIPs, videos, and documents.',
      'Generates a simple numeric ID for every uploaded file.',
      'Allows anyone with the ID to retrieve and download the exact file.',
      'Shows real-time upload progress to the user.',
      'Preserves the original file name and extension during download.'
    ],
    challenges: [
      'Setting up CORS so frontend and backend could communicate properly.',
      'Keeping the original file name and extension during file download.',
      'Handling large file uploads without causing memory issues.',
      'Preventing the browser’s default behavior during drag-and-drop.'
    ],
    learnings: [
      'Learned how to connect a React frontend with an Express backend.',
      'Understood the complete file upload and download process.',
      'Learned to use Multer for handling file uploads on the server.',
      'Improved React state management using useState and useRef.'
    ],
    links: 'https://onlinecliipboard.web.app',
    github: 'https://github.com/SathasivamB/onlineclipboard',
    isPublished: true,
    featured: true,
    image: '',
    vercelStatus: 'READY',
    vercelUrl: 'https://onlinecliipboard.web.app',
    isVercelSynced: true,
    lastDeployedAt: '2026-11-15T18:20:00Z'
  },
  {
    id: 'portfolio',
    title: 'Portfolio | Sathasivam B',
    tagline: 'Modern Developer Showcase & CMS',
    desc: 'A dynamic portfolio showcasing my projects, skills, and contributions using the latest web technologies.',
    desc2: 'My personal portfolio is built to highlight my journey as a developer. It features clean single-page navigation, certificate verification, responsive design, an integrated contact system, and an interactive CMS Studio.',
    tech: ['React.js', 'Custom CSS', 'React Router', 'EmailJS', 'Vercel', 'GitHub'],
    features: [
      'Responsive design that works on mobile, tablet, and desktop.',
      'Sections for About, Projects, Skills, Certificates, Education, and Contact.',
      'Admin CMS Studio for project curation, live Vercel deployments, and certificate management.',
      'Direct contact inquiry system with real-time inbox management and notifications.',
      'Smooth single-page navigation without full page reloads.'
    ],
    challenges: [
      'Making the website fully responsive across different screen sizes.',
      'Organizing content clearly without making the UI cluttered.',
      'Optimizing images and assets for fast loading.',
      'Ensuring smooth navigation and user experience.'
    ],
    learnings: [
      'Improved frontend development skills using React.js and CSS.',
      'Learned how to design clean and user-friendly UI/UX.',
      'Gained experience in making responsive layouts.',
      'Understood how to deploy websites with Vercel and CI/CD.'
    ],
    links: 'https://satha-portfolio.web.app/',
    github: 'https://github.com/SathasivamB/Portfolio',
    isPublished: true,
    featured: true,
    image: '',
    vercelStatus: 'READY',
    vercelUrl: 'https://satha-portfolio.vercel.app',
    isVercelSynced: true,
    lastDeployedAt: '2026-11-17T12:00:00Z'
  },
  {
    id: 'pdf_insight',
    title: 'Pdf Insight',
    tagline: 'AI-Powered Document Analysis & Insight Extraction',
    desc: 'Full-stack application deployed on Vercel platform with automatic continuous delivery.',
    desc2: 'Pdf Insight allows users to upload PDF documents, analyze contents, and extract actionable summaries and key information through an optimized, responsive interface.',
    tech: ['React.js', 'Vite', 'JavaScript', 'Tailwind CSS', 'Vercel'],
    features: [
      'Fast client-side PDF document loading and responsive viewer.',
      'Document parsing and structured insight generation.',
      'Optimized Vite build pipeline with continuous Vercel deployment.'
    ],
    challenges: [
      'Parsing large PDF files efficiently without memory spikes.',
      'Handling responsive layout adaptations for document preview across devices.'
    ],
    learnings: [
      'Mastered Vite build tooling and modern frontend bundling.',
      'Gained practical experience with document parsing and data visualization.'
    ],
    links: 'https://pdf-insight-d9zhz0pz4-sathasivambs-projects.vercel.app',
    github: 'https://github.com/SathasivamB/pdf-insight',
    isPublished: true,
    vercelStatus: 'READY',
    vercelUrl: 'https://pdf-insight-d9zhz0pz4-sathasivambs-projects.vercel.app',
    isVercelSynced: true,
    lastDeployedAt: '2026-11-18T10:00:00Z'
  },
  {
    id: 'pogpro_3d_vault',
    title: 'Pogpro 3d Vault',
    tagline: 'Interactive 3D Asset Showcase & Vault',
    desc: 'Full-stack application deployed on Vercel platform with automatic continuous delivery.',
    desc2: 'Pogpro 3d Vault is an interactive WebGL and 3D asset showcase providing real-time model inspection, responsive controls, and high-performance client-side rendering.',
    tech: ['React.js', 'Three.js', 'Vite', 'JavaScript', 'Vercel'],
    features: [
      'Real-time interactive 3D model viewport and orbit controls.',
      'Client-side asset caching and high-FPS rendering pipeline.',
      'Automated production build and delivery on Vercel platform.'
    ],
    challenges: [
      'Optimizing WebGL shader compilation and rendering frames across low-power mobile devices.',
      'Managing Three.js scene lifecycles and garbage collection cleanly in React.'
    ],
    learnings: [
      'In-depth mastery of Three.js coordinate systems, lighting, and textures.',
      'Building performant, immersive web experiences with modern React.'
    ],
    links: 'https://pogpro-3d-vault-bgh0jn3lj-sathasivambs-projects.vercel.app',
    github: 'https://github.com/SathasivamB/pogpro-3d-vault',
    isPublished: true,
    vercelStatus: 'READY',
    vercelUrl: 'https://pogpro-3d-vault-bgh0jn3lj-sathasivambs-projects.vercel.app',
    isVercelSynced: true,
    lastDeployedAt: '2026-11-18T14:30:00Z'
  }
];

const INITIAL_MESSAGES = [];

export const DEFAULT_PROFILE = {
  name: 'Sathasivam B',
  heroTagline: 'A coder by day, problem-solver by night!',
  heroBio:
    'I am Sathasivam B, a Frontend Developer with a background in BSc Computer Technology, passionate about building modern and user-friendly web applications. I specialize in creating responsive and visually appealing interfaces using HTML, CSS, JavaScript, ReactJS, and Tailwind CSS. With a strong interest in web development, I continuously work on improving my skills and exploring new technologies to build efficient and scalable solutions. I also have experience with tools and technologies like GitHub and MongoDB, which help me contribute effectively to real-world projects. I am eager to grow as a developer and create impactful digital experiences that enhance user engagement.',
  aboutTitle: 'About Satha',
  aboutSubtitle: 'More than just a title—let’s dive deeper!',
  aboutParagraphs: [
    'I am Sathasivam B, a dedicated Frontend Developer with a Bachelor’s degree in Computer Technology, driven by a passion for creating engaging and user-friendly web experiences. I specialize in building responsive and visually appealing interfaces using HTML, CSS, JavaScript, ReactJS, and Tailwind CSS. My approach to development focuses on writing clean, efficient code while ensuring that the end product delivers both performance and a seamless user experience.',
    'I enjoy turning ideas into real-world applications and continuously strive to improve my skills by learning new technologies and best practices. Alongside frontend development, I have experience working with tools like GitHub for version control and MongoDB for handling data, which helps me understand the complete development process. I am highly motivated to take on new challenges, collaborate with others, and contribute to projects that create meaningful impact.'
  ],
  skillsSubtitle: 'Learned by coding all night and debugging all day!',
  skillsIntro:
    'As a Frontend Developer, I specialize in building responsive, scalable web applications using modern technologies such as React and Tailwind CSS, while expanding into full-stack and cloud deployment practices to create well-rounded, maintainable digital products.',
  educationSubtitle: 'I learned a lot, but the real learning happens in the code editor!',
  educationParagraphs: [
    "Education has always been the cornerstone of my journey into the tech world. Pursuing a Bachelor's in Computer Technology (BCT) at Sri Krishna Arts and Science College, Coimbatore, has provided me a strong foundation in computer science and software development.",
    'My academic journey has been complemented by hands-on projects and coursework, enabling me to build practical skills and a deep understanding of modern technological solutions.'
  ],
  email: 'sathasivamb@gmail.com',
  githubUrl: 'https://github.com/SathasivamB',
  linkedinUrl: 'https://www.linkedin.com/in/sathasivamb/'
};

export const DEFAULT_SKILL_GROUPS = [
  {
    id: 'skill-frontend',
    category: 'Frontend Development',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'ReactJS', 'Tailwind CSS', 'Responsive Design']
  },
  {
    id: 'skill-backend',
    category: 'Backend & Database',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'RESTful APIs', 'Multer']
  },
  {
    id: 'skill-tools',
    category: 'Tools & Deployment',
    skills: ['Git & GitHub', 'Vercel', 'Firebase Hosting', 'VS Code', 'Postman', 'EmailJS']
  }
];

export const DEFAULT_EDUCATION_ITEMS = [
  {
    id: 'edu-bct',
    icon: '🎓',
    title: 'Bachelor of Computer Technology',
    institution: 'Sri Krishna Arts and Science College',
    location: 'Coimbatore, Tamil Nadu',
    period: '',
    description: ''
  },
  {
    id: 'edu-hsc',
    icon: '🎓',
    title: 'Higher Secondary Education',
    institution: 'Bharathi Matric Hr. Sec. School',
    location: 'Coimbatore, Tamil Nadu',
    period: '',
    description: ''
  },
  {
    id: 'edu-sslc',
    icon: '🎓',
    title: 'Secondary Education',
    institution: 'Bharathi Matric Hr. Sec. School',
    location: 'Coimbatore, Tamil Nadu',
    period: '',
    description: ''
  }
];

export const PortfolioProvider = ({ children }) => {
  // Projects State
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('satha_projects');
      const base = saved ? JSON.parse(saved) : INITIAL_PROJECTS;
      return base.map(p => {
        const techName = Array.isArray(p.tech) && p.tech.length ? p.tech[0] : 'React';
        const defaultFeatures = [
          `Engineered responsive architecture with ${techName} and modern web standards.`,
          `Configured continuous integration and real-time production deployment on Vercel.`,
          `Implemented optimized component lifecycle and clean state management.`,
          `Cross-device testing ensuring seamless layout adaptation across mobile and desktop.`
        ];
        const defaultChallenges = [
          `Optimizing performance and reducing asset bundle sizes for fast First Contentful Paint.`,
          `Handling asynchronous state updates and API request lifecycle cleanly.`,
          `Ensuring full cross-browser compatibility and consistent UI rendering.`
        ];
        const defaultLearnings = [
          `Deepened practical experience building and deploying production apps with ${techName}.`,
          `Learned modern cloud deployment workflows and automated CI/CD pipelines on Vercel.`,
          `Improved component modularity and responsive frontend design best practices.`
        ];

        const repoSlug = (p.id || p.title || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const defaultGithub = `https://github.com/SathasivamB/${repoSlug}`;
        return {
          ...p,
          github: p.github && p.github.trim() ? p.github : defaultGithub,
          features: (Array.isArray(p.features) && p.features.length > 0) ? p.features : defaultFeatures,
          challenges: (Array.isArray(p.challenges) && p.challenges.length > 0) ? p.challenges : defaultChallenges,
          learnings: (Array.isArray(p.learnings) && p.learnings.length > 0) ? p.learnings : defaultLearnings,
        };
      });
    } catch {
      return INITIAL_PROJECTS;
    }
  });

  // Messages Inbox State
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('satha_messages');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Remove mock/demo recruiter inquiries
        const clean = Array.isArray(parsed)
          ? parsed.filter(m =>
              m &&
              m.email !== 'priya.techlead@example.com' &&
              m.email !== 'alex.j@devcommunity.org' &&
              m.name !== 'Priya Sharma' &&
              m.name !== 'Alex Johnson'
            )
          : [];
        localStorage.setItem('satha_messages', JSON.stringify(clean));
        return clean;
      }
      return INITIAL_MESSAGES;
    } catch {
      return INITIAL_MESSAGES;
    }
  });

  // Certificates State
  const [certificates, setCertificates] = useState(() => {
    try {
      const saved = localStorage.getItem('satha_certificates');
      if (saved) {
        const parsed = JSON.parse(saved);
        const oracleOfficial = certificatesList.find(c => c.id === 'certificate_oracle_ai');
        const updated = parsed.map(c => {
          if (c.title?.toLowerCase().includes('oracle') && (c.img?.includes('unsplash') || !c.img)) {
            return { ...c, img: oracleOfficial ? oracleOfficial.img : c.img };
          }
          return c;
        });
        const hasOracle = updated.some(c => c.title?.toLowerCase().includes('oracle'));
        const merged = (!hasOracle && oracleOfficial) ? [oracleOfficial, ...updated] : updated;
        const cleaned = deduplicateCertificates(merged);
        try {
          localStorage.setItem('satha_certificates', JSON.stringify(cleaned));
        } catch (e) {
          console.warn('Storage sync error:', e);
        }
        return cleaned;
      }
      return certificatesList;
    } catch {
      return certificatesList;
    }
  });

  // Vercel Token & Sync State (only ad-hoc local override; production uses server-side VERCEL_TOKEN)
  const [vercelToken, setVercelTokenState] = useState(() => {
    try {
      return localStorage.getItem('satha_vercel_token') || '';
    } catch {
      return '';
    }
  });

  const [vercelSyncLogs, setVercelSyncLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('satha_vercel_sync_time');
      return saved || null;
    } catch {
      return null;
    }
  });

  const [discoveredDeployments, setDiscoveredDeployments] = useState([]);

  // Resume URL State
  const DEFAULT_RESUME_URL = 'https://drive.google.com/file/d/19Hj4HohPt5XfuQLU2XmZPS9IAyOu889y/view?usp=sharing';
  const [resumeUrl, setResumeUrlState] = useState(() => {
    try {
      return localStorage.getItem('satha_resume_url') || DEFAULT_RESUME_URL;
    } catch {
      return DEFAULT_RESUME_URL;
    }
  });

  const updateResumeUrl = (newUrl) => {
    const val = newUrl?.trim() || DEFAULT_RESUME_URL;
    setResumeUrlState(val);
    try {
      localStorage.setItem('satha_resume_url', val);
    } catch (e) {
      console.error(e);
    }

    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('portfolio_settings').upsert({
          key: 'resume_url',
          value: val,
          updated_at: new Date().toISOString()
        }, { onConflict: 'key' }).then(({ error }) => {
          if (error) console.warn('Supabase resume_url sync error:', error.message);
        });
      }
    }
  };

  // Profile & Bio State
  const [profile, setProfileState] = useState(() => {
    try {
      const saved = localStorage.getItem('satha_profile');
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // Skills & Tools State
  const [skillGroups, setSkillGroupsState] = useState(() => {
    try {
      const saved = localStorage.getItem('satha_skill_groups');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_SKILL_GROUPS;
    } catch {
      return DEFAULT_SKILL_GROUPS;
    }
  });

  // Education Timeline State
  const [educationItems, setEducationItemsState] = useState(() => {
    try {
      const saved = localStorage.getItem('satha_education_items');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_EDUCATION_ITEMS;
    } catch {
      return DEFAULT_EDUCATION_ITEMS;
    }
  });

  const syncSettingToSupabase = useCallback((key, valueObj) => {
    if (!isSupabaseConfigured()) return;
    const client = getSupabaseClient();
    if (!client) return;
    client.from('portfolio_settings').upsert({
      key,
      value: JSON.stringify(valueObj),
      updated_at: new Date().toISOString()
    }, { onConflict: 'key' }).then(({ error }) => {
      if (error) console.warn(`Supabase ${key} sync error:`, error.message);
    });
  }, []);

  const updateProfile = useCallback((updates) => {
    setProfileState(prev => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem('satha_profile', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      syncSettingToSupabase('profile_data', next);
      return next;
    });
  }, [syncSettingToSupabase]);

  const resetProfile = useCallback(() => {
    setProfileState(DEFAULT_PROFILE);
    try {
      localStorage.setItem('satha_profile', JSON.stringify(DEFAULT_PROFILE));
    } catch (e) {
      console.error(e);
    }
    syncSettingToSupabase('profile_data', DEFAULT_PROFILE);
  }, [syncSettingToSupabase]);

  const updateSkillGroups = useCallback((nextGroups) => {
    setSkillGroupsState(nextGroups);
    try {
      localStorage.setItem('satha_skill_groups', JSON.stringify(nextGroups));
    } catch (e) {
      console.error(e);
    }
    syncSettingToSupabase('skill_groups', nextGroups);
  }, [syncSettingToSupabase]);

  const resetSkillGroups = useCallback(() => {
    setSkillGroupsState(DEFAULT_SKILL_GROUPS);
    try {
      localStorage.setItem('satha_skill_groups', JSON.stringify(DEFAULT_SKILL_GROUPS));
    } catch (e) {
      console.error(e);
    }
    syncSettingToSupabase('skill_groups', DEFAULT_SKILL_GROUPS);
  }, [syncSettingToSupabase]);

  const updateEducationItems = useCallback((nextItems) => {
    setEducationItemsState(nextItems);
    try {
      localStorage.setItem('satha_education_items', JSON.stringify(nextItems));
    } catch (e) {
      console.error(e);
    }
    syncSettingToSupabase('education_items', nextItems);
  }, [syncSettingToSupabase]);

  const resetEducationItems = useCallback(() => {
    setEducationItemsState(DEFAULT_EDUCATION_ITEMS);
    try {
      localStorage.setItem('satha_education_items', JSON.stringify(DEFAULT_EDUCATION_ITEMS));
    } catch (e) {
      console.error(e);
    }
    syncSettingToSupabase('education_items', DEFAULT_EDUCATION_ITEMS);
  }, [syncSettingToSupabase]);

  // Supabase Cloud State
  const [supabaseConfig, setSupabaseConfigState] = useState(() => getSupabaseConfig());
  const [isSupabaseReady, setIsSupabaseReady] = useState(() => isSupabaseConfigured());
  const [isSupabaseSyncing, setIsSupabaseSyncing] = useState(false);
  const [supabaseLastSynced, setSupabaseLastSynced] = useState(null);

  const updateSupabaseCredentials = (url, anonKey) => {
    saveSupabaseConfig(url, anonKey);
    setSupabaseConfigState({ url, anonKey });
    setIsSupabaseReady(Boolean(url && anonKey && url.startsWith('http')));
  };

  // Initial cloud fetch from Supabase
  const refreshFromSupabase = useCallback(async () => {
    if (!isSupabaseConfigured()) return;

    const client = getSupabaseClient();
    if (!client) return;

    setIsSupabaseSyncing(true);
    try {
      // 1. Fetch Projects
      const { data: dbProjects, error: pErr } = await client.from('projects').select('*').order('updated_at', { ascending: false });
      if (!pErr && dbProjects && dbProjects.length > 0) {
        setProjects(dbProjects.map(mapDbProjectToApp));
      }

      // 2. Fetch Certificates
      const { data: dbCerts, error: cErr } = await client.from('certificates').select('*').order('created_at', { ascending: false });
      if (!cErr && dbCerts && dbCerts.length > 0) {
        setCertificates(dbCerts.map(mapDbCertToApp));
      }

      // 3. Fetch Messages (only when authenticated as admin)
      const { data: sessionData } = await client.auth.getSession();
      if (sessionData?.session) {
        const { data: dbMessages, error: mErr } = await client.from('messages').select('*').order('created_at', { ascending: false });
        if (!mErr && dbMessages && dbMessages.length > 0) {
          setMessages(dbMessages.map(mapDbMessageToApp));
        }
      }

      // 4. Fetch Settings
      const { data: dbSettings } = await client.from('portfolio_settings').select('*');
      if (dbSettings) {
        const resumeSetting = dbSettings.find(s => s.key === 'resume_url');
        if (resumeSetting && resumeSetting.value) {
          setResumeUrlState(resumeSetting.value);
        }

        const profileSetting = dbSettings.find(s => s.key === 'profile_data');
        if (profileSetting && profileSetting.value) {
          try {
            const parsedProfile = JSON.parse(profileSetting.value);
            if (parsedProfile && typeof parsedProfile === 'object') {
              setProfileState({ ...DEFAULT_PROFILE, ...parsedProfile });
            }
          } catch {}
        }

        const skillsSetting = dbSettings.find(s => s.key === 'skill_groups');
        if (skillsSetting && skillsSetting.value) {
          try {
            const parsedSkills = JSON.parse(skillsSetting.value);
            if (Array.isArray(parsedSkills) && parsedSkills.length > 0) {
              setSkillGroupsState(parsedSkills);
            }
          } catch {}
        }

        const eduSetting = dbSettings.find(s => s.key === 'education_items');
        if (eduSetting && eduSetting.value) {
          try {
            const parsedEdu = JSON.parse(eduSetting.value);
            if (Array.isArray(parsedEdu) && parsedEdu.length > 0) {
              setEducationItemsState(parsedEdu);
            }
          } catch {}
        }
      }

      setSupabaseLastSynced(new Date().toLocaleTimeString());
    } catch (err) {
      console.warn('Supabase fetch error:', err);
    } finally {
      setIsSupabaseSyncing(false);
    }
  }, []);

  useEffect(() => {
    if (isSupabaseReady) {
      refreshFromSupabase();
    }
  }, [isSupabaseReady, refreshFromSupabase]);

  const pushAllLocalDataToSupabase = async () => {
    const client = getSupabaseClient();
    if (!client) {
      return { success: false, error: 'Supabase client is not configured. Please save your Project URL and Anon Key first.' };
    }

    setIsSupabaseSyncing(true);
    try {
      // 1. Upsert Projects
      const dbProjects = projects.map(mapAppProjectToDb);
      const { error: projErr } = await client.from('projects').upsert(dbProjects, { onConflict: 'id' });
      if (projErr) throw projErr;

      // 2. Upsert Certificates
      const dbCerts = certificates.map(mapAppCertToDb);
      const { error: certErr } = await client.from('certificates').upsert(dbCerts, { onConflict: 'id' });
      if (certErr) throw certErr;

      // 3. Upsert Messages
      if (messages.length > 0) {
        const dbMessages = messages.map(m => ({
          id: m.id,
          name: m.name,
          email: m.email,
          message: m.message,
          read: Boolean(m.read)
        }));
        await client.from('messages').upsert(dbMessages, { onConflict: 'id' });
      }

      // 4. Upsert Settings
      const settingsBatch = [
        { key: 'profile_data', value: JSON.stringify(profile), updated_at: new Date().toISOString() },
        { key: 'skill_groups', value: JSON.stringify(skillGroups), updated_at: new Date().toISOString() },
        { key: 'education_items', value: JSON.stringify(educationItems), updated_at: new Date().toISOString() }
      ];
      if (resumeUrl) {
        settingsBatch.push({
          key: 'resume_url',
          value: resumeUrl,
          updated_at: new Date().toISOString()
        });
      }
      await client.from('portfolio_settings').upsert(settingsBatch, { onConflict: 'key' });

      setSupabaseLastSynced(new Date().toLocaleTimeString());
      return { success: true, count: projects.length + certificates.length };
    } catch (err) {
      return { success: false, error: err.message || 'Failed to push data to Supabase.' };
    } finally {
      setIsSupabaseSyncing(false);
    }
  };

  // LocalStorage Sync
  useEffect(() => {
    try {
      localStorage.setItem('satha_projects', JSON.stringify(projects));
    } catch (e) {
      console.error(e);
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem('satha_messages', JSON.stringify(messages));
    } catch (e) {
      console.error(e);
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('satha_certificates', JSON.stringify(certificates));
    } catch (e) {
      console.error(e);
    }
  }, [certificates]);

  const setVercelToken = (token) => {
    setVercelTokenState(token);
    try {
      localStorage.setItem('satha_vercel_token', token);
    } catch (e) {
      console.error(e);
    }
  };

  // Toggle Publish Status
  const toggleProjectPublish = (id) => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id === id) {
          const nextPub = p.isPublished === false;
          if (isSupabaseConfigured()) {
            const client = getSupabaseClient();
            if (client) {
              client.from('projects').update({ is_published: nextPub }).eq('id', id).then(({ error }) => {
                if (error) console.warn('Supabase toggleProjectPublish error:', error);
              });
            }
          }
          return { ...p, isPublished: nextPub };
        }
        return p;
      })
    );
  };

  // Vercel Sync Engine (calls serverless /api/vercel-projects so VERCEL_TOKEN stays server-side)
  const syncVercelProjects = async (customToken) => {
    const tokenToUse = (customToken !== undefined ? customToken : vercelToken)?.trim();

    try {
      const headers = {};
      if (tokenToUse) {
        headers['x-vercel-token'] = tokenToUse;
      }

      if (isSupabaseConfigured()) {
        const client = getSupabaseClient();
        if (client) {
          const { data: sessionData } = await client.auth.getSession();
          const jwt = sessionData?.session?.access_token;
          if (jwt) {
            headers.Authorization = `Bearer ${jwt}`;
          }
        }
      }

      const response = await fetch('/api/vercel-projects', { headers });
      const contentType = response.headers.get('content-type') || '';

      if (!contentType.includes('application/json')) {
        throw new Error(
          'Vercel API proxy (/api/vercel-projects) is unavailable on plain `npm start`. Run with `vercel dev` locally or deploy to Vercel.'
        );
      }

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `Vercel sync returned status ${response.status}`);
      }

      const vProjects = data.projects || [];

      // Match with local projects or discover new deployments
      const discovered = [];
      setProjects(prev => {
        return prev.map(localProj => {
          const matched = vProjects.find(vp => isProjectMatchedWithVercel(localProj, vp));

          if (matched) {
            const prodUrl = matched.url || `https://${matched.name}.vercel.app`;

            return {
              ...localProj,
              isVercelSynced: true,
              vercelUrl: prodUrl,
              vercelStatus: 'READY',
              lastDeployedAt: new Date(matched.updatedAt || Date.now()).toISOString()
            };
          }
          return localProj;
        });
      });

      // Track live Vercel deployments
      vProjects.forEach(vp => {
        discovered.push({
          name: vp.name,
          framework: vp.framework || 'react',
          url: vp.url || `https://${vp.name}.vercel.app`,
          updatedAt: vp.updatedAt,
          status: 'READY'
        });
      });

      setDiscoveredDeployments(discovered);
      const now = new Date().toISOString();
      setVercelSyncLogs(now);
      localStorage.setItem('satha_vercel_sync_time', now);

      return { success: true, count: vProjects.length, discovered };
    } catch (err) {
      console.warn('Vercel sync failed:', err);
      return {
        success: false,
        error: err.message || 'Could not sync with Vercel API.'
      };
    }
  };

  // Project Actions
  const addProject = (newProject) => {
    const slug = newProject.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/(^_|_$)/g, '');
    const techName = Array.isArray(newProject.tech) ? (newProject.tech[0] || 'Vite') : (newProject.tech || 'Vercel');
    const defaultFeatures = [
      `High-performance web architecture built with ${techName}.`,
      `Integrated continuous deployment pipeline hosted on Vercel global edge network.`,
      `Responsive and adaptive interface optimized for cross-device performance.`,
      `Automated production builds with instant cache invalidation.`
    ];
    const defaultChallenges = [
      `Optimizing build bundle size and resource loading times for rapid first paint.`,
      `Handling component state and responsive layout adaptation on mobile screens.`,
      `Managing environment configurations and continuous deployment triggers.`
    ];
    const defaultLearnings = [
      `Deepened hands-on experience developing with ${techName} and modern tooling.`,
      `Mastered cloud hosting, continuous delivery, and domain management on Vercel.`,
      `Gained practical experience debugging production builds and performance bottlenecks.`
    ];

    const parsedFeatures = Array.isArray(newProject.features)
      ? newProject.features
      : (newProject.features || '').split('\n').filter(Boolean);
    const parsedChallenges = Array.isArray(newProject.challenges)
      ? newProject.challenges
      : (newProject.challenges || '').split('\n').filter(Boolean);
    const parsedLearnings = Array.isArray(newProject.learnings)
      ? newProject.learnings
      : (newProject.learnings || '').split('\n').filter(Boolean);

    const defaultRepoSlug = (newProject.id || slug || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const defaultGithub = `https://github.com/SathasivamB/${defaultRepoSlug}`;

    const projectWithId = {
      ...newProject,
      id: newProject.id || slug || 'project_' + Date.now(),
      github: newProject.github && newProject.github.trim() ? newProject.github.trim() : defaultGithub,
      isPublished: true,
      features: parsedFeatures.length ? parsedFeatures : defaultFeatures,
      challenges: parsedChallenges.length ? parsedChallenges : defaultChallenges,
      learnings: parsedLearnings.length ? parsedLearnings : defaultLearnings,
      tech: Array.isArray(newProject.tech) ? newProject.tech : (newProject.tech || '').split(',').map(s => s.trim()).filter(Boolean)
    };
    setProjects(prev => [projectWithId, ...prev]);
    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('projects').upsert([mapAppProjectToDb(projectWithId)], { onConflict: 'id' }).then(({ error }) => {
          if (error) console.warn('Supabase addProject error:', error.message);
        });
      }
    }
    return projectWithId;
  };

  const updateProject = (id, updatedData) => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id === id) {
          const parsedFeatures = Array.isArray(updatedData.features)
            ? updatedData.features
            : (updatedData.features || '').split('\n').filter(Boolean);
          const parsedChallenges = Array.isArray(updatedData.challenges)
            ? updatedData.challenges
            : (updatedData.challenges || '').split('\n').filter(Boolean);
          const parsedLearnings = Array.isArray(updatedData.learnings)
            ? updatedData.learnings
            : (updatedData.learnings || '').split('\n').filter(Boolean);

          const defaultRepoSlug = (p.id || p.title || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
          const defaultGithub = `https://github.com/SathasivamB/${defaultRepoSlug}`;
          const updatedGithub = updatedData.github !== undefined
            ? (updatedData.github && updatedData.github.trim() ? updatedData.github.trim() : defaultGithub)
            : (p.github || defaultGithub);

          const updatedObj = {
            ...p,
            ...updatedData,
            github: updatedGithub,
            features: parsedFeatures.length ? parsedFeatures : p.features,
            challenges: parsedChallenges.length ? parsedChallenges : p.challenges,
            learnings: parsedLearnings.length ? parsedLearnings : p.learnings,
            tech: Array.isArray(updatedData.tech)
              ? updatedData.tech
              : (updatedData.tech || '').split(',').map(s => s.trim()).filter(Boolean)
          };

          if (isSupabaseConfigured()) {
            const client = getSupabaseClient();
            if (client) {
              client.from('projects').upsert([mapAppProjectToDb(updatedObj)], { onConflict: 'id' }).then(({ error }) => {
                if (error) console.warn('Supabase updateProject error:', error.message);
              });
            }
          }

          return updatedObj;
        }
        return p;
      })
    );
  };

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('projects').delete().eq('id', id).then(({ error }) => {
          if (error) console.warn('Supabase deleteProject error:', error.message);
        });
      }
    }
  };

  // Message Actions
  const addMessage = (msg) => {
    const newMsg = {
      id: 'msg-' + Date.now(),
      ...msg,
      timestamp: new Date().toISOString(),
      read: false
    };
    setMessages(prev => [newMsg, ...prev]);

    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('messages').insert([{
          id: newMsg.id,
          name: newMsg.name,
          email: newMsg.email,
          message: newMsg.message,
          read: false
        }]).then(({ error }) => {
          if (error) console.warn('Supabase addMessage error:', error.message);
        });
      }
    }

    return newMsg;
  };

  const markMessageAsRead = (id) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('messages').update({ read: true }).eq('id', id).then(({ error }) => {
          if (error) console.warn('Supabase markMessageAsRead error:', error.message);
        });
      }
    }
  };

  const deleteMessage = (id) => {
    setMessages(prev => prev.filter(m => m.id !== id));
    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('messages').delete().eq('id', id).then(({ error }) => {
          if (error) console.warn('Supabase deleteMessage error:', error.message);
        });
      }
    }
  };

  // Certificate Actions
  const addCertificate = useCallback((newCert) => {
    const slug = (newCert.title || 'cert').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/(^_|_$)/g, '');
    const titleNorm = (newCert.title || '').toLowerCase().trim();

    let finalCert = null;
    setCertificates(prev => {
      const existingIndex = prev.findIndex(c =>
        (c.title && c.title.toLowerCase().trim() === titleNorm) ||
        (newCert.id && c.id === newCert.id) ||
        (newCert.slug && c.slug === newCert.slug)
      );

      if (existingIndex >= 0) {
        // Update existing certificate in-place rather than creating duplicates
        const updated = [...prev];
        const existing = updated[existingIndex];
        const isExistingValid = existing.img && !existing.img.includes('unsplash');
        const isNewFallback = !newCert.img || newCert.img.includes('unsplash');
        const finalImg = (isNewFallback && isExistingValid) ? existing.img : (newCert.img || existing.img);

        finalCert = {
          ...existing,
          ...newCert,
          img: finalImg,
          id: existing.id,
          slug: existing.slug || slug
        };
        updated[existingIndex] = finalCert;
        return updated;
      }

      const oracleOfficial = certificatesList.find(c => c.id === 'certificate_oracle_ai');
      const isOracle = (newCert.title || '').toLowerCase().includes('oracle');
      const defaultImg = (isOracle && oracleOfficial)
        ? oracleOfficial.img
        : 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80';

      finalCert = {
        id: newCert.id || 'cert_' + Date.now(),
        slug: newCert.slug || slug,
        title: newCert.title || 'New Certificate',
        institution: newCert.institution || 'Verified Issuer',
        completed: newCert.completed || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        grade: newCert.grade || 'Verified',
        category: newCert.category || 'Web Development',
        img: (newCert.img && !newCert.img.includes('unsplash')) ? newCert.img : defaultImg,
        desc: newCert.desc || `Official certification verified on LinkedIn. Awarded by ${newCert.institution || 'issuing organization'}.`,
        skills: Array.isArray(newCert.skills) ? newCert.skills : (newCert.skills || '').split(',').map(s => s.trim()).filter(Boolean),
        link: newCert.link || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
        linkedinUrl: newCert.linkedinUrl || 'https://www.linkedin.com/in/sathasivamb/details/certifications/',
        addedVia: newCert.addedVia || 'manual'
      };
      return [finalCert, ...prev];
    });

    if (finalCert && isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('certificates').upsert([mapAppCertToDb(finalCert)], { onConflict: 'id' }).then(({ error }) => {
          if (error) console.warn('Supabase addCertificate error:', error.message);
        });
      }
    }

    return finalCert;
  }, []);

  const deleteCertificate = useCallback((id) => {
    setCertificates(prev => prev.filter(c => c.id !== id && c.slug !== id));
    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('certificates').delete().or(`id.eq.${id},slug.eq.${id}`).then(({ error }) => {
          if (error) console.warn('Supabase deleteCertificate error:', error.message);
        });
      }
    }
  }, []);

  const deleteCertificates = useCallback((ids) => {
    if (!Array.isArray(ids) || ids.length === 0) return;
    const idSet = new Set(ids);
    setCertificates(prev => prev.filter(c => !idSet.has(c.id) && !idSet.has(c.slug)));
    if (isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('certificates').delete().in('id', ids).then(({ error }) => {
          if (error) console.warn('Supabase deleteCertificates error:', error.message);
        });
      }
    }
  }, []);

  const updateCertificate = useCallback((id, updatedData) => {
    let updatedObj = null;
    setCertificates(prev =>
      prev.map(c => {
        if (c.id === id || c.slug === id) {
          updatedObj = {
            ...c,
            ...updatedData,
            skills: updatedData.skills !== undefined
              ? (Array.isArray(updatedData.skills) ? updatedData.skills : (updatedData.skills || '').split(',').map(s => s.trim()).filter(Boolean))
              : c.skills
          };
          return updatedObj;
        }
        return c;
      })
    );

    if (updatedObj && isSupabaseConfigured()) {
      const client = getSupabaseClient();
      if (client) {
        client.from('certificates').upsert([mapAppCertToDb(updatedObj)], { onConflict: 'id' }).then(({ error }) => {
          if (error) console.warn('Supabase updateCertificate error:', error.message);
        });
      }
    }
  }, []);

  const cleanCertificateDuplicates = useCallback(() => {
    let removedCount = 0;
    setCertificates(prev => {
      const oracleOfficial = certificatesList.find(c => c.id === 'certificate_oracle_ai');
      const healed = prev.map(c => {
        if (c.title?.toLowerCase().includes('oracle') && (c.img?.includes('unsplash') || !c.img)) {
          return { ...c, img: oracleOfficial ? oracleOfficial.img : c.img };
        }
        return c;
      });
      const cleaned = deduplicateCertificates(healed);
      removedCount = prev.length - cleaned.length;
      try {
        localStorage.setItem('satha_certificates', JSON.stringify(cleaned));
      } catch (e) {
        console.error(e);
      }
      return cleaned;
    });
    return removedCount;
  }, []);

  const resetCertificatesToDefault = useCallback(() => {
    setCertificates(certificatesList);
    try {
      localStorage.setItem('satha_certificates', JSON.stringify(certificatesList));
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        deleteProject,
        toggleProjectPublish,
        messages,
        addMessage,
        markMessageAsRead,
        deleteMessage,
        certificates,
        setCertificates,
        addCertificate,
        updateCertificate,
        deleteCertificate,
        deleteCertificates,
        cleanCertificateDuplicates,
        resetCertificatesToDefault,
        resumeUrl,
        updateResumeUrl,
        profile,
        updateProfile,
        resetProfile,
        skillGroups,
        updateSkillGroups,
        resetSkillGroups,
        educationItems,
        updateEducationItems,
        resetEducationItems,
        vercelToken,
        setVercelToken,
        syncVercelProjects,
        vercelSyncLogs,
        discoveredDeployments,
        supabaseConfig,
        isSupabaseReady,
        isSupabaseSyncing,
        supabaseLastSynced,
        updateSupabaseCredentials,
        pushAllLocalDataToSupabase,
        refreshFromSupabase,
        testSupabaseConnection,
        SUPABASE_SCHEMA_SQL
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
