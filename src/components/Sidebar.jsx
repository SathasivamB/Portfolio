import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { usePortfolio } from '../context/PortfolioContext'
import share from '../assets/share.png'

const navSections = [
  { path: '/', label: 'Introduction' },
  { path: '/about', label: 'About Me' },
  { path: '/certificates', label: 'Certificates' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills-tools', label: 'Skills & Tools' },
  { path: '/education', label: 'Education' },
  { path: '/contact', label: 'Contact' },
];

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {
  const { isAdmin } = useAuth();
  const { resumeUrl } = usePortfolio();
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <aside className={`bar ${isMenuOpen ? 'open' : ''}`}>
      <div className="sidebar">
        <div className="sidebar-header">
          <h1>Sections</h1>
          <button className="close-menu" onClick={closeMenu} aria-label="Close Menu">
            &times;
          </button>
        </div>

        <div className="mobile-nav-content">
          <Link to="/" onClick={closeMenu}>
            <h1 className="mobile-portfolio">Sathasivam B</h1>
          </Link>
          <div className="mobile-nav-links">
            <Link to="/" onClick={closeMenu}>
              <p>Home</p>
            </Link>
            <a 
              href="https://www.linkedin.com/in/sathasivamb/" 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={closeMenu}
            >
              <p className="linkedIn">LinkedIn <img src={share} alt="" /></p>
            </a>
            <a 
              href={resumeUrl || "https://drive.google.com/file/d/19Hj4HohPt5XfuQLU2XmZPS9IAyOu889y/view?usp=sharing"} 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={closeMenu}
            >
              <p className="resume">Resume <img src={share} alt="" /></p>
            </a>
          </div>
        </div>

        <div className="sidebar-sections">
          <ul>
            {navSections.map((item) => (
              <li key={item.path} style={{ padding: 0, height: "auto", margin: 0, width: "auto" }}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Secret Admin link only appears when already logged in as Admin */}
          {isAdmin && (
            <div style={{ marginTop: '25px', paddingTop: '15px', borderTop: '1px solid #e5e7eb' }}>
              <NavLink
                to="/admin"
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
                style={{ fontSize: '14px', color: '#7c3aed', fontWeight: '600' }}
              >
                ⚙️ Admin CMS
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar;
