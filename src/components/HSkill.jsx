import React from 'react'
import { Link } from 'react-router-dom'
import rightArrow from '../assets/arrow-right.png'
import { usePortfolio } from '../context/PortfolioContext'

const HSkill = () => {
    const { skillGroups, profile } = usePortfolio();

    return (
        <div className='section'>
            <div className="content">
                <h1 className='h1'>Skills & Tools</h1>
                <h2 className="h2">{profile?.skillsSubtitle || 'Learned by coding all night and debugging all day!'}</h2>
                <p className="p">{profile?.skillsIntro}</p>

                <div style={{ display: "flex", flexDirection: "column", gap: "25px", marginTop: "10px", marginBottom: "30px" }}>
                    {skillGroups.map((group, idx) => (
                        <div key={group.id || idx}>
                            <h3 className="skill-group-title">
                                {group.category}
                            </h3>
                            <div className="languages">
                                {(group.skills || []).map((skill, sIdx) => (
                                    <span className="tech-stack" key={sIdx}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className='about-next-page'>
                    <Link to="/projects">
                        <button><img src={rightArrow} alt="" className='leftarrow' /> Projects</button>
                    </Link>
                    <Link to="/education">
                        <button>Education <img src={rightArrow} alt="" /></button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default HSkill;
