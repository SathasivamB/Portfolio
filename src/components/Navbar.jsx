import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import share from '../assets/share.png'
import github from '../assets/github.png'
import { usePortfolio } from '../context/PortfolioContext'
import { useTheme } from '../context/ThemeContext'
import { getSafeResumeAnchorProps } from '../lib/mediaUpload'

const Navbar = ({ toggleMenu }) => {
    const { resumeUrl, profile } = usePortfolio();
    const { isDark, toggleTheme } = useTheme();
    const displayName = profile?.name || 'Sathasivam B';
    const linkedinUrl = profile?.linkedinUrl || 'https://www.linkedin.com/in/sathasivamb/';
    const githubUrl = profile?.githubUrl || 'https://github.com/SathasivamB';
    return (
        <nav className='nav'>
            <div className="nav-left">
                <button className="burger-menu" onClick={toggleMenu} aria-label="Toggle Menu">
                    <span className="burger-bar bar1"></span>
                    <span className="burger-bar bar2"></span>
                    <span className="burger-bar bar3"></span>
                </button>
                <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
                    <span className="nav-logo">{displayName}</span>
                </Link>
                <div className="nav-links">
                    <NavLink 
                        to="/" 
                        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                    >
                        Home
                    </NavLink>
                    <a 
                        href={linkedinUrl} 
                        className="nav-link linkedIn" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        LinkedIn <img src={share} alt="" />
                    </a>
                    <a 
                        {...getSafeResumeAnchorProps(resumeUrl || "https://drive.google.com/file/d/19Hj4HohPt5XfuQLU2XmZPS9IAyOu889y/view?usp=sharing")}
                        className="nav-link resume" 
                    >
                        Resume <img src={share} alt="" />
                    </a>
                </div>
            </div>
            <div className="nav-right">
                <button
                    type="button"
                    className="theme-toggle-btn"
                    onClick={toggleTheme}
                    aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                    {isDark ? '☀️' : '🌙'}
                </button>
                <a 
                    href={githubUrl} 
                    className="nav-github" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    title="GitHub Profile"
                >
                    <img src={github} alt="GitHub" />
                </a>
            </div>
        </nav>
    )
}

export default Navbar;
