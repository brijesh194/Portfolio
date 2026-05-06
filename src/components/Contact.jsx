import React from "react";
import "../styles/contact.css";

export default function Contact() {
    return (
        <section className="contact">
            <h2 className="section-title">Get In Touch</h2>

            <div className="contact-box">
                {/* left section */}
                <div className="contact-text">
                    <h3>Let's build something amazing 🚀</h3>
                    <p>
                        I am open for freelance work, full-time opportunities, or collaborations. 
                        If you have an idea or project, feel free to reach out.
                    </p>

                    <div className="contact-info">
                        <div className="info-item">
                            <span className="icon">📧</span>
                            <span className="detail">b8346145@gmail.com</span>
                        </div>
                        <div className="info-item">
                            <span className="icon">📍</span>
                            <span className="detail">Lucknow, India</span>
                        </div>
                    </div>
                </div>

                {/* right section */}
                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="input-group">
                        <input type="text" placeholder="Your Name" required />
                    </div>
                    <div className="input-group">
                        <input type="email" placeholder="Your Email" required />
                    </div>
                    <div className="input-group">
                        <textarea placeholder="Your Message" required></textarea>
                    </div>
                    <button className="submit-btn">Send Message</button>
                </form>
            </div>
        </section>
    );
}