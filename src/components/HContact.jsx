import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import rightArrow from '../assets/arrow-right.png'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const HContact = () => {
    const form = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const serviceId = (typeof process !== 'undefined' && process.env?.REACT_APP_EMAILJS_SERVICE_ID) ||
            (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_SERVICE_ID) ||
            'service_f0wz497';

        const templateId = (typeof process !== 'undefined' && process.env?.REACT_APP_EMAILJS_TEMPLATE_ID) ||
            (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_TEMPLATE_ID) ||
            'template_xe1hyrp';

        const publicKey = (typeof process !== 'undefined' && process.env?.REACT_APP_EMAILJS_PUBLIC_KEY) ||
            (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_PUBLIC_KEY) ||
            'E8Qn_Gnb3vOIWZ43j';

        emailjs.sendForm(serviceId, templateId, form.current, publicKey)
            .then((result) => {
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
            <ToastContainer />
            <div className="content">
                <h1 className="h1">Contact</h1>
                <h2 className="h2">Get in touch before I write another line of code!</h2>

                <form ref={form} onSubmit={sendEmail}>
                    <div className="input">
                        <p className="p">Name<span style={{ color: "red" }}>*</span></p>
                        <div className="input-box">
                            <input type="text" placeholder='Your name, your fame' name='username' required />
                        </div>
                    </div>
                    <div className="input">
                        <p className="p">Email<span style={{ color: "red" }}>*</span></p>
                        <div className="input-box">
                            <input type="email" placeholder='Where can I reach you back?' name='email' required />
                        </div>
                    </div>
                    <div className="input">
                        <p className="p">Message<span style={{ color: "red" }}>*</span></p>
                        <div className="input-box">
                            <textarea
                                placeholder='Your words, my inbox.'
                                name='message'
                                required
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    border: "none",
                                    outline: "none",
                                    padding: "15px",
                                    fontSize: "16px",
                                    resize: "vertical",
                                    fontFamily: "inherit"
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                        <div className="submit">
                            <button type='submit' disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Submit'}
                            </button>
                        </div>

                        <div className="reset" onClick={handleReset} style={{ cursor: "pointer" }}>
                            <button type='button'>Reset</button>
                        </div>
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
