import React from 'react';
import '../App.css';

const skills = [
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Adobe InDesign",
  "Canva",
  "Brand Identity",
  "Logo Design",
  "Social Media Design",
  "Poster Design",
  "Flyer Design",
  "Certificate Design",
  "Print Design"
];

function SkillsSection() {
  return (
    <section className="skills">
      <h2>Skills & Tools</h2>

      <div className="skills-list">
        {skills.map((skill, idx) => (
          <span className="skill" key={idx}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;