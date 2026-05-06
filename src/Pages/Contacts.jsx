import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import "./contacts.css";

export default function Contacts() {
  return (
    <div className="contact-page">
      {/* HERO SECTION */}
      <section className="contact-hero">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get In <span>Touch</span>
        </motion.h1>
        <p>Let’s build something amazing together.</p>
      </section>

      {/* MAIN CONTAINER */}
      <section className="contact-container">
        
        {/* LEFT INFO: Text & Socials */}
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Contact Information</h2>
          <p className="info-desc">Feel free to reach out for collaborations or just a friendly hello!</p>

          <div className="info-details">
            <div className="info-item">
              <div className="icon-box"><FaEnvelope /></div>
              <span>b8346145@email.com</span>
            </div>

            <div className="info-item">
              <div className="icon-box"><FaPhone /></div>
              <span>+91 9260 989080</span>
            </div>

            <div className="info-item">
              <div className="icon-box"><FaMapMarkerAlt /></div>
              <span>India</span>
            </div>
          </div>

          <div className="social-wrapper">
            <a href="https://github.com/brijesh194"><FaGithub /></a>
            <a href="www.linkedin.com/in/brijesh-webdeveloper"><FaLinkedin /></a>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          className="contact-form"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Send Message</h2>
          <form autoComplete="off">
            <div className="input-group">
              <input type="text" required name="text"/>
              <label>Your Name</label>
            </div>

            <div className="input-group">
              <input type="email" required name="email"/>
              <label>Email Address</label>
            </div>

            <div className="input-group">
              <textarea rows="4" required name="message"></textarea>
              <label>Your Message</label>
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </motion.div>

      </section>
    </div>
  );
}