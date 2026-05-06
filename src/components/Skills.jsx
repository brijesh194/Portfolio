import React from "react";
import "../styles/skills.css";
import Bootstrap from "../components/images/bootstrap.09475bc6.svg";
import Html from "../components/images/html.svg";
import Css from "../components/images/css.svg";
import js from "../components/images/js.svg";
import react from "../components/images/react.svg";
import mysql from "../components/images/mysql.png";
import nodejs from "../components/images/nodejs.png";
import database from "../components/images/database.png";

export default function Skills() {
  const frontendSkills = [
    { img: Html, name: "HTML5" },
    { img: Css, name: "CSS3" },
    { img: js, name: "JavaScript" },
    { img: react, name: "React.js" },
    { img: Bootstrap, name: "Bootstrap" },
  ];

  const backendSkills = [
    { img: nodejs, name: "Node.js" },
    { img: mysql, name: "MySQL" },
    { img: database, name: "MongoDB" },
  ];

  // Slider ke liye items ko double kar rahe hain
  const renderTrack = (skills) => (
    <div className="skills-track">
      {[...skills, ...skills].map((skill, i) => (
        <div className="skill-card" key={i}>
          <div className="icon-box">
            <img src={skill.img} alt={skill.name} />
          </div>
          <p>{skill.name}</p>
        </div>
      ))}
    </div>
  );

  return (
    <section className="skills-section">
      <div className="skills-header">
        <h2 className="title">Technical Proficiency</h2>
        <p className="subtitle">Tools and technologies I use to bring ideas to life</p>
      </div>

      <div className="skills-container">
        {/* FRONTEND SLIDER */}
        <div className="skills-row">
          <h3 className="category-title frontend-text">Frontend Development</h3>
          <div className="skills-slider scroll-left">
            {renderTrack(frontendSkills)}
          </div>
        </div>

        {/* BACKEND SLIDER */}
        <div className="skills-row">
          <h3 className="category-title backend-text">Backend & Database</h3>
          <div className="skills-slider scroll-right">
            {renderTrack(backendSkills)}
          </div>
        </div>
      </div>
    </section>
  );
}