import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetails from './components/ProjectDetails'
import Skills from './pages/Skills'
import Education from './pages/Education'
import Contact from './pages/Contact'
import Certificates from './pages/Certificates'
import CertificateDetails from './components/CertificateDetails'
import Login from './pages/Login'
import Admin from './pages/Admin'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { PortfolioProvider } from './context/PortfolioContext'

const AppContent = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const location = useLocation();

  // Hidden admin keyboard shortcut: Ctrl + Shift + A
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        window.location.href = '/login';
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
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
    );
  }

  return (
    <>
      <Navbar toggleMenu={toggleMenu} />
      <div className="app-main-content">
        <div className='hero'>
          <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path='/projects' element={<Projects />} />
            <Route path='/skills-tools' element={<Skills />} />
            <Route path='/education' element={<Education />} />
            <Route path='/certificates' element={<Certificates />} />
            <Route path='/certificates/:id' element={<CertificateDetails />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/login' element={<Login />} />
          </Routes>
        </div>
      </div>
    </>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </PortfolioProvider>
    </AuthProvider>
  );
};

export default App;
