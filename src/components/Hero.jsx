import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import share from '../assets/share.png';
import mail from '../assets/mail.png';
import rightArrow from '../assets/arrow-right.png';
import { usePortfolio } from '../context/PortfolioContext';
import { getSafeResumeAnchorProps } from '../lib/mediaUpload';
import ResumeModal from './ResumeModal';

const FALLBACK_RESUME_URL = 'https://drive.google.com/file/d/19Hj4HohPt5XfuQLU2XmZPS9IAyOu889y/view?usp=sharing';

const Hero = () => {
    const { resumeUrl, profile } = usePortfolio();
    const resolvedResumeUrl = resumeUrl || FALLBACK_RESUME_URL;
    const emailAddress = profile?.email || 'sathasivamb@gmail.com';
    const githubUrl = profile?.githubUrl || 'https://github.com/SathasivamB';
    const linkedinUrl = profile?.linkedinUrl || 'https://www.linkedin.com/in/sathasivamb/';
    const [copied, setCopied] = useState(false);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(emailAddress);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            window.location.href = `mailto:${emailAddress}`;
        }
    };

    return (
        <div className='section'>
            <div className='content'>
                <h1 className='h1'>{profile?.name || 'Sathasivam B'}</h1>
                <h2 className='h2'>{profile?.heroTagline || 'A coder by day, problem-solver by night!'}</h2>
                <p className='p'>{profile?.heroBio}</p>
            </div>

            <div className="hero-buttons">
                <a {...getSafeResumeAnchorProps(resolvedResumeUrl)}>
                    <button type="button" className='resume-button'>
                        Get Resume <img src={share} alt="" />
                    </button>
                </a>
                <Link to="/contact">
                    <button type="button" className='mail-button'>
                        <img src={mail} alt="" /> Send Mail
                    </button>
                </Link>
            </div>

            <div className="recruiter-quick-bar">
                <button
                    type="button"
                    onClick={() => setIsResumeOpen(true)}
                    className="recruiter-pill-btn"
                >
                    📄 Preview Resume
                </button>
                <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`recruiter-pill-btn ${copied ? 'copied' : ''}`}
                    title="Copy email address"
                >
                    {copied ? `✓ Copied ${emailAddress}` : `📋 Copy Email (${emailAddress})`}
                </button>
                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button type="button" className="recruiter-pill-btn">
                        GitHub ↗
                    </button>
                </a>
                <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button type="button" className="recruiter-pill-btn">
                        LinkedIn ↗
                    </button>
                </a>
            </div>

            <div className='hero-next-page'>
                <Link to="/about">
                    <button>About Me <img src={rightArrow} alt="" /></button>
                </Link>
            </div>

            <ResumeModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
                resumeUrl={resolvedResumeUrl}
            />
        </div>
    );
};

export default Hero;
