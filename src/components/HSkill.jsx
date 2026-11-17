import React from 'react'
import { Link } from 'react-router-dom'
import rightArrow from '../assets/arrow-right.png'

const skillGroups = [
    {
        category: "Frontend Development",
        skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "ReactJS", "Tailwind CSS", "Responsive Design"]
    },
    {
        category: "Backend & Database",
        skills: ["Node.js", "Express.js", "MongoDB", "RESTful APIs", "Multer"]
    },
    {
        category: "Tools & Deployment",
        skills: ["Git & GitHub", "Vercel", "Firebase Hosting", "VS Code", "Postman", "EmailJS"]
    }
];

const HSkill = () => {
    return (
        <div className='section'>
            <div className="content">
                <h1 className='h1'>Skills & Tools</h1>
                <h2 className="h2">Learned by coding all night and debugging all day!</h2>
                <p className="p">
                    As a Frontend Developer, I specialize in building responsive, scalable web applications using modern technologies such as React and Tailwind CSS, while expanding into full-stack and cloud deployment practices to create well-rounded, maintainable digital products.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "25px", marginTop: "10px", marginBottom: "30px" }}>
                    {skillGroups.map((group, idx) => (
                        <div key={idx}>
                            <h3 style={{ fontSize: "20px", color: "#555", marginBottom: "12px", fontWeight: "600" }}>
                                {group.category}
                            </h3>
                            <div className="languages">
                                {group.skills.map((skill, sIdx) => (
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
