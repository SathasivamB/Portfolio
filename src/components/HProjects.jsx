import React from 'react'
import rightArrow from '../assets/arrow-right.png'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext'

const HProjects = () => {
    const { projects } = usePortfolio();
    const visibleProjects = projects.filter(p => p.isPublished !== false);

    return (
        <div className='section'>
            <div className="content">
                <h1 className="h1">Projects</h1>
                <h2 className="h2" style={{ marginBottom: "10px" }}>A lot of ideas, turned into real products!</h2>

                <div className="projects" style={{ marginBottom: "50px" }}>
                    {visibleProjects.map((project) => (
                        <div className="project-box" key={project.id}>
                            <Link to={`/projects/${project.id}`}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' }}>
                                    <h2 style={{ margin: 0, fontSize: '20px' }}>
                                        {project.title} {project.tagline && `| ${project.tagline}`}
                                    </h2>
                                    {project.vercelStatus === 'READY' && (
                                        <span
                                            style={{
                                                fontSize: '11px',
                                                background: '#dcfce7',
                                                color: '#15803d',
                                                padding: '2px 8px',
                                                borderRadius: '12px',
                                                fontWeight: '600',
                                                whiteSpace: 'nowrap',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '4px'
                                            }}
                                            title="Live and verified on Vercel"
                                        >
                                            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', display: 'inline-block' }}></span>
                                            Live on Vercel
                                        </span>
                                    )}
                                </div>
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
