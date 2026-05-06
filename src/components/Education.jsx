import React from "react";
import laptop from "../components/laptop.png";
import { FaGraduationCap } from "react-icons/fa"; // Education ke liye graduation icon zyada suit karega
import "../styles/education.css";

export default function Education() {
  return (
    <section className="experience-section">
      {/* Title Area */}
      <div className="title-container">
        <span className="title-line"></span>
        <h2 className="experience-title">Education</h2>
        <span className="title-line"></span>
      </div>

      <div className="exp-wrapper">
        {/* Left Side: Illustration */}
        <div className="experience-left">
          <img src={laptop} alt="work-setup" className="floating-img" />
        </div>

        {/* Right Side: Timeline Cards */}
        <div className="experience-right">
          <div className="exp-card">
            <span className="date">2023 - Present</span>
            <div className="exp-main">
              <div className="exp-icon">
                <FaGraduationCap className="experience-icon" />
              </div>
              <div className="exp-content">
                <h3>BACHELOR DEGREE</h3>
                <p>Dr. Ram Manohar Lohia Avadh University, Ayodhya</p>
              </div>
            </div>
          </div>

          <div className="exp-card">
            <span className="date">2022 - 2023</span>
            <div className="exp-main">
              <div className="exp-icon">
                <FaGraduationCap className="experience-icon" />
              </div>
              <div className="exp-content">
                <h3>HIGH SECONDARY CERTIFICATE</h3>
                <p>Government Inter College Barabanki</p>
              </div>
            </div>
          </div>

          <div className="exp-card">
            <span className="date">2021 - 2022</span>
            <div className="exp-main">
              <div className="exp-icon">
                <FaGraduationCap className="experience-icon" />
              </div>
              <div className="exp-content">
                <h3>SECONDARY SCHOOL CERTIFICATE</h3>
                <p>Pioneer Children Academy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="exp-line" />
    </section>
  );
}