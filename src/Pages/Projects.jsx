import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./projects.css";
import primum from "../components/temp.png";
import ecommerce from "../components/E-Commerces.png";
// import aiBlog from "../components/blog.jpg";
import ai from "../components/Ai.png";
import portfolio from "../components/portfolio.png";

const allProjects = [
  {
    title: "Temp-Mail Generate Website",
    category: "Node.js",
    desc: "Modern 3D animated Temp-Mail website with smooth UI transitions.",
    img: primum,
    github: "https://github.com/brijesh194/temp-email",
    live: "https://temp-email-54wt.onrender.com"
  },
  {
    title: "E-Commerce Platform",
    category: "FullStack",
    desc: "Shopping website with cart system and responsive UI.",
    img: ecommerce,
    github: "#",
    live: "#"
  },
  // {
  //   title: "AI Blog Website",
  //   category: "React",
  //   desc: "SEO optimized blogging platform with clean design.",
  //   img: aiBlog,
  //   github: "#",
  //   live: "#"
  // },
  {
    title: "AI-Interview",
    category: "Mern-Stack",
    desc: "Premium AI Interview website with modern UI design and responsive layout.",
    img: ai,
    github: "#",
    live: "#"
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <div className="projects-page">
      {/* HERO */}
      <section className="projects-hero">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
        >
          Selected <span>Projects</span>
        </motion.h1>
        <p>Some of my best work showcasing creativity and development skills.</p>
      </section>

      {/* FILTER TABS */}
      <div className="filter-tabs-container">
        <div className="filter-tabs">
          {["All", "Mern-Stack", "FullStack"].map((tab) => (
            <button
              key={tab}
              className={filter === tab ? "active" : ""}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* FEATURED PROJECT */}
      <section className="featured-project">
        <div className="featured-card">
          <div className="featured-left">
            <img src={portfolio} alt="featured" />
          </div>
          <div className="featured-right">
            <span className="featured-tag">Featured Work</span>
            <h2>Premium 3D Portfolio</h2>
            <p>
              This project includes advanced animations, modern UI design,
              responsive layout and interactive components built using React.
            </p>
            <div className="featured-buttons">
              <button className="btn-primary">Live Demo</button>
              <button className="btn-secondary">GitHub</button>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT GRID */}
      <section className="projects-grid">
        {filteredProjects.map((project, index) => (
          <motion.div
            className="project-card"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="project-img-wrapper">
              <img src={project.img} alt={project.title} />
              <div className="project-overlay">
                 <a href={project.github} className="icon-link"><FaGithub /></a>
                 <a href={project.live} className="icon-link"><FaExternalLinkAlt /></a>
              </div>
            </div>

            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}