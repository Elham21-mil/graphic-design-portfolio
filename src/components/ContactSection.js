import React from "react";
import "../App.css";

function ContactSection() {
  return (
    <section id="contact" className="contact section">

      <div className="section-label">
        04 — CONTACT
      </div>

      <div className="contact-content">

        <p className="contact-small">
          HAVE A PROJECT IN MIND?
        </p>

        <h2>
          LET'S CREATE
          <br />
          <span>SOMETHING GREAT.</span>
        </h2>

        <p className="contact-description">
          I'm open to graphic design opportunities,
          collaborations, and creative projects.
        </p>

       <div className="contact-buttons">

  <a
    href="tel:+251965414565"
    className="contact-button"
  >
    +251 965 414 565
    <span>↗</span>
  </a>

  <a
    href="mailto:elumilli3@gmail.com"
    className="contact-button"
  >
    LET'S WORK TOGETHER
    <span>↗</span>
  </a>

</div>
      </div>

    </section>
  );
}

export default ContactSection;