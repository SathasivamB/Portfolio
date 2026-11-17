import React from 'react'
import rightArrow from '../assets/arrow-right.png'
import { Link } from 'react-router-dom';

const HProjects = () => {
    return (
        <div className='section'>
            <div className="content">
                <h1 className="h1">Projects</h1>
                <h2 className="h2" style={{ marginBottom: "10px" }}>A lot of ideas, turned into real products!</h2>

                <div className="projects" style={{ marginBottom: "50px" }}>
                    <div className="project-box">
                        <Link to='/projects/online_cliipboard'>
                            <h2 style={{ marginBottom: "15px" }}>Online Cliipboard | Secure File Transfer</h2>
                            <p className='p' style={{ lineHeight: "20px", marginBottom: "8px" }}>
                                A full-stack file sharing application with instant numeric retrieval codes, progress tracking, and multi-format support built with React, Node.js, Express, and Multer.
                            </p>
                            <p className='p learn-more'>Learn More &rarr;</p>
                        </Link>
                    </div>

                    <div className="project-box">
                        <Link to='/projects/portfolio'>
                            <h2 style={{ marginBottom: "15px" }}>Portfolio | Sathasivam B</h2>
                            <p className='p' style={{ lineHeight: "20px", marginBottom: "8px" }}>
                                A modern developer portfolio showcasing projects, academic achievements, verified credentials, and interactive contact messaging.
                            </p>
                            <p className='p learn-more'>Learn More &rarr;</p>
                        </Link>
                    </div>
                </div>

                <div className='about-next-page'>
                    <Link to="/about">
                        <button><img src={rightArrow} alt="" className='leftarrow' /> About Me</button>
                    </Link>
                    <Link to="/skills-tools">
                        <button>Skills & Tools <img src={rightArrow} alt="" /></button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default HProjects;
