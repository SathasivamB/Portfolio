import React, { useMemo, useState } from 'react';
import rightArrow from '../assets/arrow-right.png';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectPreview from './ProjectPreview';

const HProjects = () => {
    const { projects } = usePortfolio();
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const visibleProjects = useMemo(() => {
        return projects
            .filter((p) => p.isPublished !== false)
            .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }, [projects]);

    const techFilters = useMemo(() => {
        const counts = new Map();
        visibleProjects.forEach((p) => {
            (p.tech || []).forEach((t) => {
                const clean = t.trim();
                if (clean) {
                    counts.set(clean, (counts.get(clean) || 0) + 1);
                }
            });
        });

        const topTechs = Array.from(counts.entries())
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
            .slice(0, 6)
            .map(([name]) => name);

        const hasFeatured = visibleProjects.some((p) => p.featured);
        return ['All', ...(hasFeatured ? ['Featured'] : []), ...topTechs];
    }, [visibleProjects]);

    const filteredProjects = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return visibleProjects.filter((project) => {
            const matchesFilter =
                selectedFilter === 'All'
                    ? true
                    : selectedFilter === 'Featured'
                    ? Boolean(project.featured)
                    : (project.tech || []).some(
                          (t) => t.toLowerCase() === selectedFilter.toLowerCase()
                      );

            if (!matchesFilter) return false;
            if (!q) return true;

            const haystack = [
                project.title,
                project.tagline,
                project.desc,
                ...(project.tech || [])
            ]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            return haystack.includes(q);
        });
    }, [visibleProjects, selectedFilter, searchQuery]);

    return (
        <div className='section'>
            <div className="content">
                <h1 className="h1">Projects</h1>
                <h2 className="h2" style={{ marginBottom: "6px" }}>
                    A lot of ideas, turned into real products!
                </h2>

                <div className="filter-bar">
                    <div className="filter-controls-row">
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search projects by name, tagline, or tech..."
                            className="filter-search"
                            aria-label="Search projects"
                        />
                        <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
                            Showing {filteredProjects.length} of {visibleProjects.length} projects
                        </span>
                    </div>

                    <div className="filter-pills">
                        {techFilters.map((filter) => (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => setSelectedFilter(filter)}
                                className={`filter-pill ${selectedFilter === filter ? 'active' : ''}`}
                            >
                                {filter === 'Featured' ? '★ Featured' : filter}
                            </button>
                        ))}
                    </div>
                </div>

                {filteredProjects.length === 0 ? (
                    <div className="surface-card" style={{ textAlign: 'center', padding: '40px 20px', marginBottom: '40px' }}>
                        <p className="p" style={{ marginBottom: '12px' }}>
                            No projects match your current filter.
                        </p>
                        <button
                            type="button"
                            className="filter-pill active"
                            onClick={() => {
                                setSelectedFilter('All');
                                setSearchQuery('');
                            }}
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="projects" style={{ marginBottom: "50px" }}>
                        {filteredProjects.map((project) => (
                            <div className="project-box" key={project.id}>
                                <Link to={`/projects/${project.id}`} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                                    <ProjectPreview project={project} />

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                                        <h2 className="project-card-title">
                                            {project.title}
                                        </h2>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {project.featured && (
                                                <span className="featured-pill">★ Featured</span>
                                            )}
                                            {project.vercelStatus === 'READY' && (
                                                <span
                                                    className="status-live-pill"
                                                    title="Live and verified on Vercel"
                                                >
                                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
                                                    Live
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {project.tagline && (
                                        <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--accent-text)', marginBottom: '8px' }}>
                                            {project.tagline}
                                        </p>
                                    )}

                                    <p className='p project-card-desc'>
                                        {project.desc}
                                    </p>

                                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                                        {(project.tech || []).slice(0, 4).map((t, idx) => (
                                            <span key={idx} className="project-card-chip">
                                                {t}
                                            </span>
                                        ))}
                                        {(project.tech || []).length > 4 && (
                                            <span style={{ fontSize: '11px', color: 'var(--text-muted)', alignSelf: 'center' }}>
                                                +{project.tech.length - 4} more
                                            </span>
                                        )}
                                    </div>

                                    <p className='p learn-more' style={{ fontSize: '14px', fontWeight: '600', marginTop: 'auto', marginBottom: 0 }}>
                                        Learn More &rarr;
                                    </p>
                                </Link>
                            </div>
                        ))}
                    </div>
                )}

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
    );
};

export default HProjects;
