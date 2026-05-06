import React from "react";
import laptop from "../components/laptop.png";
import "../styles/Profile.css";

const Border = () => {
  return (
    <div className="laptop-wrapper">
      <img src={laptop} alt="laptop" className="laptop-img" />

      {/* Custom SVG border tracing the shadow shape */}
      <svg
        className="shadow-border"
        viewBox="0 0 300 180"
        preserveAspectRatio="none"
      >
        <path
          d="M10 140 Q40 160 100 160 Q200 160 270 140 L280 100 L10 100 Z"
        />
      </svg>
    </div>
  );
};

export default Border;
