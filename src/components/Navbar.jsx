import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";
import logo from "../components/logo.png";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <img src={logo} alt="Logo" className="nav-logo-img" />

                {/* Hamburger Icon */}
                <div className={`hamburger ${isOpen ? "active" : ""}`} onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>

                {/* Nav Links */}
                <ul className={`navbar-links ${isOpen ? "show" : ""}`}>
                    <li>
                        <NavLink to="/" onClick={() => setIsOpen(false)} className={({isActive}) => isActive ? "active" : ""}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" onClick={() => setIsOpen(false)} className={({isActive}) => isActive ? "active" : ""}>
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/projects" onClick={() => setIsOpen(false)} className={({isActive}) => isActive ? "active" : ""}>
                            Projects
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" onClick={() => setIsOpen(false)} className={({isActive}) => isActive ? "active" : ""}>
                            Contact
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
}