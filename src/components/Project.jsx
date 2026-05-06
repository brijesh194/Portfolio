import React from "react";
import "../styles/project.css"
import Bootstrap from "../components/images/bootstrap.09475bc6.svg";
import Laptop from "../components/laptop.png"

export default function Project(){
    return(
    <section className="projects">
        <h2 className="section-title">My Projects</h2>

        <div className="projects-grid">
            {/* Card 1 */}
            <div className="projects-card">
                <div className="card-img-container">
                    <img src={Bootstrap} alt="Portfolio" />
                </div>
                <h3>Portfolio Website</h3>
                <p className="tech-stack">HTML • CSS • React</p>
                <div className="buttons">
                    <a href="#" className="btn-live">Live Demo</a>
                    <a href="#" className="btn-code">View Code</a>
                </div>
            </div>

            {/* Card 2 */}
            <div className="projects-card">
                <div className="card-img-container">
                    <img src={Laptop} alt="Zomato Clone" />
                </div>
                <h3>Zomato Clone</h3>
                <p className="tech-stack">HTML • CSS • JS • PHP</p>
                <div className="buttons">
                    <a href="#" className="btn-live">Live Demo</a>
                    <a href="#" className="btn-code">View Code</a>
                </div>
            </div>
            
            {/* Card 3 */}
            <div className="projects-card">
                <div className="card-img-container">
                    <img src={Laptop} alt="Zomato Clone" />
                </div>
                <h3>Zomato Clone</h3>
                <p className="tech-stack">HTML • CSS • JS • PHP</p>
                <div className="buttons">
                    <a href="#" className="btn-live">Live Demo</a>
                    <a href="#" className="btn-code">View Code</a>
                </div>
            </div>
        </div>
    </section>
    )
}