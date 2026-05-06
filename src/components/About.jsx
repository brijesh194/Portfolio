import React from "react";
import "../styles/about.css"
import image from "../components/profile.jpeg"

export default function About(){
    return(
        <section className="about-section" id="about">
            <div className="about-container">
                {/* left section */}
                <div className="about-left">
                    <h4 className="about-subtitle">WHO I AM ?</h4>
                    <div className="about-content">
                        <p>
                            I am a results-driven <span className="pink-text">Java Full Stack Developer</span> with a passion for building scalable and high-performance web applications. With a strong foundation in Java (Spring Boot) and modern frontend technologies like React, I specialize in crafting seamless user experiences from backend logic to interactive UIs.

                        </p>
                        <p>
                            I thrive on solving complex problems and am constantly exploring emerging technologies to build a more open and efficient web.

                        </p>
                        {/* <p>
                            I am available for any kind of job opportunity that suits my skills
                            and interests.
                        </p> */}
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div className="about-right">
                    <div className="image-wrapper">
                        <div className="image-box">
                            <img src={image} alt="brijesh prajapati" />
                        </div>
                        {/* Decorative elements */}
                        <div className="about-label">About Me</div>
                        <div className="vertical-line"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}