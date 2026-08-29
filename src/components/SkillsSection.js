import React from "react";
import "../App.css";

const skills = [
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Adobe InDesign",
  "Canva",
  "Poster Design",
  "Social Media Design",
  "Branding",
  "Flyer Design",
  "Certificate Design",
  "Banner Design",
  "Brochure Design",
  "Visual Communication"
];

function SkillsSection() {
  return (
    <section id="skills" className="skills section">

      <div className="section-label">
        02 — SKILLS & TOOLS
      </div>

      <div className="skills-heading">
        <h2>
          TOOLS I USE
          <br />
          <span>TO CREATE.</span>
        </h2>

        <p>
          Combining creativity, design principles, and
          professional design tools to create visual work
          that communicates clearly.
        </p>
      </div>

      <div className="skills-list">

        {skills.map((skill, index) => (
          <div className="skill-item" key={index}>
            <span>0{index + 1}</span>
            <p>{skill}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default SkillsSection;