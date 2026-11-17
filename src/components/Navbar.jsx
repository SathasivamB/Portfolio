import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import share from '../assets/share.png'
import github from '../assets/github.png'

const Navbar = ({ toggleMenu }) => {
    return (
        <nav className='nav'>
            <div className="nav-left">
                <button className="burger-menu" onClick={toggleMenu} aria-label="Toggle Menu">
                    <span className="burger-bar bar1"></span>
                    <span className="burger-bar bar2"></span>
                    <span className="burger-bar bar3"></span>
                </button>
                <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
                    <span className="nav-logo">Sathasivam B</span>
                </Link>
                <div className="nav-links">
                    <NavLink 
                        to="/" 
                        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                    >
                        Home
                    </NavLink>
                    <NavLink 
                        to="/guestbook" 
                        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                    >
                        Guestbook
                    </NavLink>
                    <a 
                        href="https://www.linkedin.com/in/sathasivamb/" 
                        className="nav-link linkedIn" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        LinkedIn <img src={share} alt="" />
                    </a>
                    <a 
                        href="https://drive.google.com/file/d/19Hj4HohPt5XfuQLU2XmZPS9IAyOu889y/view?usp=sharing" 
                        className="nav-link resume" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        Resume <img src={share} alt="" />
                    </a>
                </div>
            </div>
            <div className="nav-right">
                <a 
                    href="https://github.com/SathasivamB" 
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
