import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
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
import Guestbook from './pages/Guestbook'
import Login from './pages/Login'
import Admin from './pages/Admin'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { PortfolioProvider } from './context/PortfolioContext'

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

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

  return (
    <AuthProvider>
      <PortfolioProvider>
        <BrowserRouter>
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
                <Route path='/guestbook' element={<Guestbook />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/login' element={<Login />} />
                <Route
                  path='/admin'
                  element={
                    <ProtectedRoute>
                      <Admin />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>
          </div>
        </BrowserRouter>
      </PortfolioProvider>
    </AuthProvider>
  )
}

export default App;
