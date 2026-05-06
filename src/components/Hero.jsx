import React, { useEffect, useState } from "react";
import "../styles/hero.css";
import "../styles/codecard.css";

import {FaGithub, FaLinkedinIn, FaFacebookF,FaTwitter} from "react-icons/fa";

export default function Hero() {

  // 🔹 CODE TOKENS (color ke sath)
  const codeTokens = [
    { text: "const ", className: "pink" },
    { text: "code ", className: "white" },
    { text: "= ", className: "white" },
    { text: "{\n", className: "white" },

    { text: "  name: ", className: "white" },
    { text: `"Brijesh Prajapati"`, className: "yellow" },
    { text: ",\n", className: "white" },

    { text: "  role: ", className: "white" },
    { text: `"Software Developer"`, className: "yellow" },
    { text: ",\n\n", className: "white" },
    { text: "  skills: [\n", className: "white" },
    { text: "    'React','JavaScript' 'HTML' 'CSS', 'Node.js'\n", className: "yellow" },
    { text: "    'MongoDB','Express.js'\n", className: "yellow" },
    
    { text: "  ],\n\n", className: "white" },

    { text: "  hardWorker: ", className: "white" },
    { text: "true", className: "orange" },
    { text: ",\n", className: "white" },

    { text: "  quickLearner: ", className: "white" },
    { text: "true", className: "orange" },
    { text: ",\n", className: "white" },

    { text: "  problemSolver: ", className: "white" },
    { text: "true", className: "orange" },
    { text: ",\n\n", className: "white" },

    { text: "  hireable: ", className: "text" },
    { text: "function", className: "orange" },
    { text: " () {\n", className: "white" },

    { text: "    return (\n", className: "orange" },
    { text: "      this.", className: "this" },
    { text: "'problemSolver',", className: "white" },
    { text: "&& \n ", className: "yellow" },

    { text: "     this.", className: "this" },
    { text: "hardWorker ", className: "white" },
    { text: "&& \n ", className: "yellow" },

    { text: "     this.", className: "this" },
    { text: "skills.length ", className: "white" },
    { text: ">= 5\n", className: "orange" },

    { text: "    );\n", className: "white" },
    { text: "  }\n", className: "white" },
    { text: "};", className: "white" }
  ];

  const [visibleTokens, setVisibleTokens] = useState([]);
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    if (!isDeleting && index < codeTokens.length) {
      // TYPING
      timeout = setTimeout(() => {
        setVisibleTokens(prev => [...prev, codeTokens[index]]);
        setIndex(index + 1);
      }, 200);
    }

    else if (!isDeleting && index === codeTokens.length) {
      // PAUSE AFTER TYPING
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 5000);
    }

    else if (isDeleting && visibleTokens.length > 0) {
      // DELETING
      timeout = setTimeout(() => {
        setVisibleTokens(prev => prev.slice(0, -1));
      }, 60);
    }

    else if (isDeleting && visibleTokens.length === 0) {
      // RESET & RETYPE
      setIsDeleting(false);
      setIndex(0);
    }

    return () => clearTimeout(timeout);
  }, [index, isDeleting, visibleTokens]);


  return (
    <section className="hero">

      {/* LEFT */}
      <div className="hero-left">
        <h1>
          Hello,<br />
          This is <span className="pink">BRIJESH PRAJAPATI</span>, I'm a<br />
          Professional <span className="green">Software</span><br />
          <span className="green">Developer.</span>
        </h1>
        <div className="social-icons">
  <a href="https://github.com/brijesh194" target="_blank" rel="noreferrer">
    <FaGithub />
  </a>
  <a href="https://www.linkedin.com/in/brijesh-webdeveloper/" target="_blank" rel="noreferrer">
    <FaLinkedinIn />
  </a>
  <a href="" target="_blank" rel="noreferrer">
    <FaFacebookF />
  </a>
  <a href="#" target="_blank" rel="noreferrer">
    <FaTwitter />
  </a>
</div>

        <div className="buttons">
          <div className="btn-outline">Contact Me</div>
          <div className="btn-fill"><a className="resume" href="https://drive.google.com/file/d/1ouY_V6uN8qG3djkR3tAU-L5q0LMLlhYM/view?usp=drive_link" >
            Get Resume
          </a></div>
        </div>
      </div>

      {/* RIGHT CODE */}
      <div className="code-card">
        <div className="window">
          <span className="red-circle"></span>
          <span className="yellow-circle"></span>
          <span className="green-circle"></span>
        </div>

        <pre>
          <code>
            {visibleTokens.map((token, i) => (
              <span key={i} className={token.className}>
                {token.text}
              </span>
            ))}
            <span className="cursor">|</span>
          </code>
        </pre>
      </div>

    </section>

    
  );
}
