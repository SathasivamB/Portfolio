import React from 'react'
import { Link } from 'react-router-dom'
import rightArrow from '../assets/arrow-right.png'
import { usePortfolio } from '../context/PortfolioContext'

const HEducation = () => {
    const { educationItems, profile } = usePortfolio();
    const paragraphs = Array.isArray(profile?.educationParagraphs) ? profile.educationParagraphs : [];

    return (
        <div className='section'>
            <div className="content">
                <h1 className="h1">Education</h1>
                <h2 className="h2">{profile?.educationSubtitle || 'I learned a lot, but the real learning happens in the code editor!'}</h2>
                {paragraphs.map((text, idx) => (
                    <p className="p" key={idx}>{text}</p>
                ))}

                <div className="timeline" style={{ marginBottom: "30px" }}>
                    {educationItems.map((item, idx) => (
                        <div className="timeline-item" key={item.id || idx}>
                            <div className="timeline-icon">{item.icon || '🎓'}</div>
                            <div className="timeline-content">
                                <h3>
                                    {item.title}
                                    {item.institution ? ` · ${item.institution}` : ''}
                                </h3>
                                {item.period && (
                                    <div className="timeline-date">{item.period}</div>
                                )}
                                {item.location && <p>{item.location}</p>}
                                {item.description && (
                                    <p style={{ marginTop: '6px', fontSize: '15.5px', lineHeight: '24px' }}>
                                        {item.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className='about-next-page'>
                    <Link to="/skills-tools">
                        <button><img src={rightArrow} alt="" className='leftarrow' /> Skills & Tools</button>
                    </Link>
                    <Link to="/contact">
                        <button>Contact <img src={rightArrow} alt="" /></button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default HEducation;
