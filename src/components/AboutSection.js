import React from "react";
import "../App.css";

function AboutSection() {
  return (
    <section id="about" className="about section">

      <div className="section-label">
        01 — ABOUT ME
      </div>

      <div className="about-content">

        <div className="about-title">
          <h2>
            DESIGNING
            <br />
            <span>WITH PURPOSE.</span>
          </h2>
        </div>

        <div className="about-text">

          <p className="large-text">
            I'm an Information Systems graduate with a strong
            passion for graphic design and visual communication.
          </p>

          <p>
            I enjoy transforming ideas into creative visual
            designs that are clean, professional, meaningful,
            and impactful.
          </p>

          <p>
            I have completed a three-month graphic design
            internship where I worked on real design projects
            and developed practical experience creating
            professional visual content.
          </p>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;