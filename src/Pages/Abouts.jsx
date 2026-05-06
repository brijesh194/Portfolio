import React from "react";
import "./abouts.css";
import image from "../components/brijes.jpeg";

export default function Abouts() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <h1>Full Stack Java Developer</h1>
        <p>
          I build scalable backend systems using Java & Spring Boot and
          create modern, high-performance frontend applications with React.
        </p>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-content">
        <div className="about-img">
          <img src={image} alt="profile" />
        </div>

        <div className="about-text">
          <h2>Who I Am</h2>
          <p>
            I am a results-driven Java Full Stack Developer with a passion for building scalable and high-performance web applications. With a strong foundation in Java (Spring Boot) and modern frontend technologies like React, I specialize in crafting seamless user experiences from backend logic to interactive UIs. I thrive on solving complex problems and am constantly exploring emerging technologies to build a more open and efficient web.
            
          </p>

          <div className="about-highlights">
            <div>
              <h3>2+</h3>
              <p>Years Experience</p>
            </div>
            <div>
              <h3>25+</h3>
              <p>Projects Delivered</p>
            </div>
            <div>
              <h3>100%</h3>
              <p>Dedication</p>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="tech-section">
        <h2>Tech Stack</h2>
        <div className="tech-grid">
          <div className="tech-card">Java</div>
          <div className="tech-card">Spring Boot</div>
          <div className="tech-card">Spring Security</div>
          <div className="tech-card">Hibernate</div>
          <div className="tech-card">MySQL</div>
          <div className="tech-card">REST APIs</div>
          <div className="tech-card">React.js</div>
          <div className="tech-card">JavaScript</div>
          <div className="tech-card">Git & GitHub</div>
        </div>
      </section>

      {/* ENTERPRISE SKILLS SECTION */}
      <section className="skills-section">
        <h2>Core Technical Expertise</h2>

        <div className="skills-container">

          <div className="skill-box">
            <h3>Backend Development</h3>
            <p>
              Designing scalable, secure and high-performance backend systems.
            </p>
            <div className="skill-tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Spring Security</span>
              <span>Hibernate</span>
              <span>REST APIs</span>
              <span>JWT</span>
            </div>
          </div>

          <div className="skill-box">
            <h3>Frontend Development</h3>
            <p>
              Creating dynamic, responsive and optimized user interfaces.
            </p>
            <div className="skill-tags">
              <span>React.js</span>
              <span>JavaScript</span>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>Responsive Design</span>
            </div>
          </div>

          <div className="skill-box">
            <h3>Database & Integration</h3>
            <p>
              Database design, optimization and seamless API integration.
            </p>
            <div className="skill-tags">
              <span>MySQL</span>
              <span>JPA</span>
              <span>Postman</span>
              <span>API Integration</span>
            </div>
          </div>

          <div className="skill-box">
            <h3>Tools & Workflow</h3>
            <p>
              Efficient development workflow and collaborative version control.
            </p>
            <div className="skill-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>Maven</span>
              <span>VS Code</span>
            </div>
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="about-cta">
        <h2>Let’s Build Powerful Full Stack Applications Together</h2>
        <button>Contact Me</button>
      </section>

    </div>
  );
}