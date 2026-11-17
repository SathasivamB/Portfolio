import React from 'react'
import rightArrow from '../assets/arrow-right.png'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext'

const HProjects = () => {
    const { projects } = usePortfolio();

    return (
        <div className='section'>
            <div className="content">
                <h1 className="h1">Projects</h1>
                <h2 className="h2" style={{ marginBottom: "10px" }}>A lot of ideas, turned into real products!</h2>

                <div className="projects" style={{ marginBottom: "50px" }}>
                    {projects.map((project) => (
                        <div className="project-box" key={project.id}>
                            <Link to={`/projects/${project.id}`}>
                                <h2 style={{ marginBottom: "12px" }}>
                                    {project.title} {project.tagline && `| ${project.tagline}`}
                                </h2>
                                <p className='p' style={{ lineHeight: "22px", marginBottom: "12px", fontSize: "15px" }}>
                                    {project.desc}
                                </p>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                                    {(project.tech || []).slice(0, 4).map((t, idx) => (
                                        <span key={idx} style={{ fontSize: '11px', background: '#f3e8ff', color: '#6d28d9', padding: '3px 8px', borderRadius: '10px', fontWeight: '500' }}>
                                            {t}
                                        </span>
                                    ))}
                                    {(project.tech || []).length > 4 && (
                                        <span style={{ fontSize: '11px', color: '#9ca3af', alignSelf: 'center' }}>
                                            +{project.tech.length - 4} more
                                        </span>
                                    )}
                                </div>
                                <p className='p learn-more' style={{ fontSize: '14px', fontWeight: '600', color: '#7c3aed' }}>
                                    Learn More &rarr;
                                </p>
                            </Link>
                        </div>
                    ))}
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
