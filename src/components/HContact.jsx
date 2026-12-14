import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext'
import emailjs from '@emailjs/browser'
import rightArrow from '../assets/arrow-right.png'
import { toast } from 'react-toastify'

const HContact = () => {
    const form = useRef();
    const { addMessage, profile } = usePortfolio();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [copied, setCopied] = useState(false);

    const emailAddress = profile?.email || 'sathasivamb@gmail.com';
    const linkedinUrl = profile?.linkedinUrl || 'https://www.linkedin.com/in/sathasivamb/';
    const githubUrl = profile?.githubUrl || 'https://github.com/SathasivamB';

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(emailAddress);
            setCopied(true);
            toast.success(`Copied ${emailAddress} to clipboard!`, { autoClose: 2200 });
            setTimeout(() => setCopied(false), 2500);
        } catch {
            window.location.href = `mailto:${emailAddress}`;
        }
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(form.current);
        const username = formData.get('username') || '';
        const email = formData.get('email') || '';
        const messageText = formData.get('message') || '';

        // Store in local admin inbox
        if (addMessage) {
            addMessage({
                name: username,
                email: email,
                message: messageText
            });
        }

        const serviceId = (typeof process !== 'undefined' && process.env?.REACT_APP_EMAILJS_SERVICE_ID) || '';
        const templateId = (typeof process !== 'undefined' && process.env?.REACT_APP_EMAILJS_TEMPLATE_ID) || '';
        const publicKey = (typeof process !== 'undefined' && process.env?.REACT_APP_EMAILJS_PUBLIC_KEY) || '';

        if (!serviceId || !templateId || !publicKey) {
            toast.info('Inquiry saved to Admin Inbox! Email relay is not configured in environment variables.', {
                position: 'top-right',
                autoClose: 3500,
            });
            form.current?.reset();
            setIsSubmitting(false);
            return;
        }

        emailjs.sendForm(serviceId, templateId, form.current, publicKey)
            .then(() => {
                toast.success("Message sent successfully!", {
                    position: "top-right",
                    autoClose: 3000,
                });
                form.current?.reset();
            })
            .catch((error) => {
                console.error("Email send failed:", error);
                toast.error("Failed to send message. Please try again or reach out on LinkedIn.", {
                    position: "top-right",
                    autoClose: 3500,
                });
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    }

    const handleReset = () => {
        form.current?.reset();
    }

    return (
        <div className='section'>
            <div className="content">
                <h1 className="h1">Contact</h1>
                <h2 className="h2">Get in touch before I write another line of code!</h2>

                <div className="recruiter-cards-grid">
                    <button type="button" onClick={handleCopyEmail} className="recruiter-card">
                        <span className="recruiter-card-label">
                            {copied ? '✓ Copied to clipboard' : '📋 Direct Email (click to copy)'}
                        </span>
                        <span className="recruiter-card-value">{emailAddress}</span>
                    </button>

                    <a
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="recruiter-card"
                    >
                        <span className="recruiter-card-label">💼 LinkedIn</span>
                        <span className="recruiter-card-value">in/sathasivamb ↗</span>
                    </a>

                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="recruiter-card"
                    >
                        <span className="recruiter-card-label">💻 GitHub</span>
                        <span className="recruiter-card-value">github.com/SathasivamB ↗</span>
                    </a>
                </div>

                <form ref={form} onSubmit={sendEmail} className="contact-form">
                    <div className="form-group">
                        <label className="form-label" htmlFor="username">
                            Name <span className="required-star">*</span>
                        </label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Your name, your fame"
                            name="username"
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="email">
                            Email <span className="required-star">*</span>
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Where can I reach you back?"
                            name="email"
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="message">
                            Message <span className="required-star">*</span>
                        </label>
                        <textarea
                            id="message"
                            placeholder="Your words, my inbox."
                            name="message"
                            className="form-textarea"
                            rows="5"
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="contact-submit-btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Sending...' : 'Submit Message'}
                        </button>
                        <button type="button" className="contact-reset-btn" onClick={handleReset}>
                            Reset
                        </button>
                    </div>
                </form>

                <div className='about-next-page' style={{ marginTop: "50px" }}>
                    <Link to="/education">
                        <button><img src={rightArrow} alt="" className='leftarrow' /> Education</button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default HContact;
