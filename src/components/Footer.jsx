import React from "react";
import "../styles/footer.css";
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT SECTION: BRANDING */}
        <div className="footer-brand">
          <h2>Brijesh Prajapati</h2>
          <p>
            Crafting premium web experiences with clean code, 
            modern UI & smooth animations.
          </p>
          <div className="social-icons">
            <a href="#" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href="#" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href="#" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="#" target="_blank" rel="noreferrer"><FaTwitter /></a>
          </div>
        </div>

        {/* RIGHT SECTION: LINKS */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <div className="links-grid">
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Skills</li>
            </ul>
            <ul>
              <li>Projects</li>
              <li>Contact</li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Brijesh. All rights reserved.</p>
      </div>
    </footer>
  );
}