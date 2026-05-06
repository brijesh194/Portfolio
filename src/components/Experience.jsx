import React from "react";
import laptop from "../components/laptop.png";
import { FaBriefcase } from "react-icons/fa";
import "../styles/experience.css";

export default function Experience() {
    const experiences = [
        { date: "July 2024 - January 2025", title: "Web Developer", company: "Bhutik Infotech Pvt." },
        { date: "July 2024 - January 2025", title: "Web Developer", company: "Bhutik Infotech Pvt." },
        { date: "July 2024 - January 2025", title: "Web Developer", company: "Bhutik Infotech Pvt." }
    ];

    return (
        <section className="experience-section">
            <div className="title-wrapper">
                <span className="side-line"></span>
                <h2 className="experience-title">Experience</h2>
                <span className="side-line"></span>
            </div>

            <div className="exp-wrapper">
                {/* Left Side: Image */}
                <div className="experience-left">
                    <img src={laptop} alt="work-setup" />
                </div>

                {/* Right Side: Cards */}
                <div className="experience-right">
                    {experiences.map((exp, index) => (
                        <div className="exp-card" key={index}>
                            <span className="date">({exp.date})</span>
                            <div className="exp-main">
                                <div className="exp-icon">
                                    <FaBriefcase className="experience-icon" />
                                </div>
                                <div className="exp-content">
                                    <h3>{exp.title}</h3>
                                    <p>{exp.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <hr className="exp-line" />
        </section>
    );
}