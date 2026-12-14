import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetails from './components/ProjectDetails';
import Skills from './pages/Skills';
import Education from './pages/Education';
import Contact from './pages/Contact';
import Certificates from './pages/Certificates';
import CertificateDetails from './components/CertificateDetails';
import Login from './pages/Login';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import QuickUploadModal from './components/QuickUploadModal';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';

const ROUTE_META = {
  '/': {
    title: 'Sathasivam B | Frontend Developer',
    description: 'Frontend Developer specializing in React, JavaScript, and modern user-friendly web experiences.'
  },
  '/about': {
    title: 'About Me | Sathasivam B',
    description: 'Learn more about Sathasivam B, BSc Computer Technology graduate and Frontend Developer.'
  },
  '/projects': {
    title: 'Projects | Sathasivam B',
    description: 'Explore full-stack and frontend projects built with React, Node.js, Three.js, and Vercel.'
  },
  '/skills-tools': {
    title: 'Skills & Tools | Sathasivam B',
    description: 'Technical skills across frontend, backend, databases, and deployment workflows.'
  },
  '/education': {
    title: 'Education | Sathasivam B',
    description: 'Academic background in Computer Technology and continuous software engineering learning.'
  },
  '/certificates': {
    title: 'Certificates | Sathasivam B',
    description: 'Verified certifications from Oracle University, University of Michigan, IBM, and technical events.'
  },
  '/contact': {
    title: 'Contact | Sathasivam B',
    description: 'Get in touch with Sathasivam B via direct email, LinkedIn, GitHub, or the inquiry form.'
  },
  '/login': {
    title: 'Admin Login | Sathasivam B',
    description: 'Restricted portfolio management portal.'
  },
  '/admin': {
    title: 'Admin CMS | Sathasivam B',
    description: 'Portfolio Content Management System.'
  }
};

const AppContent = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isQuickUploadOpen, setIsQuickUploadOpen] = React.useState(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const location = useLocation();
  const { isDark } = useTheme();

  // Hidden admin & Quick Upload keyboard shortcuts:
  // Ctrl + Shift + A -> Admin Login
  // Ctrl + U (or Cmd + U) -> Quick Upload Hub
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        window.location.href = '/login';
        return;
      }

      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        setIsQuickUploadOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Update page title, meta description, and scroll position on route change
  useEffect(() => {
    window.scrollTo(0, 0);

    const path = location.pathname;
    if (path.startsWith('/projects/') || path.startsWith('/certificates/')) {
      return;
    }

    const meta = ROUTE_META[path] || {
      title: 'Page Not Found | Sathasivam B',
      description: ROUTE_META['/'].description
    };

    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [location.pathname]);

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <ToastContainer theme={isDark ? 'dark' : 'light'} />
      {isAdminRoute ? (
        <Routes>
          <Route
            path='/admin'
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route
            path='/admin/*'
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
        </Routes>
      ) : (
        <>
          <Navbar toggleMenu={toggleMenu} />
          <div className="app-main-content">
            <div className='hero'>
              <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
              <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/projects/:id' element={<ProjectDetails />} />
                <Route path='/projects' element={<Projects />} />
                <Route path='/skills-tools' element={<Skills />} />
                <Route path='/education' element={<Education />} />
                <Route path='/certificates' element={<Certificates />} />
                <Route path='/certificates/:id' element={<CertificateDetails />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/login' element={<Login />} />
                <Route path='*' element={<NotFound />} />
              </Routes>
            </div>
          </div>
        </>
      )}
      <QuickUploadModal
        isOpen={isQuickUploadOpen}
        onClose={() => setIsQuickUploadOpen(false)}
      />
    </>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PortfolioProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </PortfolioProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
