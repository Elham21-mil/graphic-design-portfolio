import React from 'react';

import '../App.css'; //  goes up one level to find App.css

function ContactSection() {
  return (
    <section className="contact">
      <h2>Contact Me</h2>
      <p>Email: elumilli3@gmail.com</p>
      <p>Phone: +251965414565</p>
      <a href="mailto:elumilli3@gmail.com" className="contact-button">Let's Work Together</a>
    </section>
  );
}

export default ContactSection;
