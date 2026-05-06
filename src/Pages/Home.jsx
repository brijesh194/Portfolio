// import logo from './logo.svg';
// import './App.css';
import React from "react";


// import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";

import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Project from "../components/Project";
import Education from "../components/Education";
import Contact from "../components/Contact";
// import Footer from "../components/Footer";
// import Border from "./components/border";

function Home() {
  return (
    <>
    
    <Hero/>
    <About/>
    <Experience />
    {/* <Border/> */}
    <Skills/>
    <Project/>
    <Education/>
    <Contact/>
    
    </>
  );
}

export default Home;
