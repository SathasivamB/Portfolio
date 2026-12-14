import React from 'react'
import { Link } from 'react-router-dom'
import rightArrow from '../assets/arrow-right.png'
import { usePortfolio } from '../context/PortfolioContext'

const HAbout = () => {
    const { profile } = usePortfolio();
    const paragraphs = Array.isArray(profile?.aboutParagraphs) ? profile.aboutParagraphs : [];

    return (
        <div className='about section'>
            <div className="about-me content">
                <h1 className='h1'>{profile?.aboutTitle || 'About Satha'}</h1>
                <h2 className='h2'>{profile?.aboutSubtitle || 'More than just a title—let’s dive deeper!'}</h2>
                {paragraphs.map((text, idx) => (
                    <p className='p' key={idx}>{text}</p>
                ))}
            </div>

            <div className='about-next-page' style={{ marginBottom: "50px" }}>
                <Link to="/">
                    <button><img src={rightArrow} alt="" className='leftarrow' /> Introduction</button>
                </Link>
                <Link to="/projects">
                    <button>Projects <img src={rightArrow} alt="" /></button>
                </Link>
            </div>
        </div>
    )
}

export default HAbout;
