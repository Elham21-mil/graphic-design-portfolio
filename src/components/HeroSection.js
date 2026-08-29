import React from "react";
import "../App.css";

function HeroSection() {
  return (
    <section className="hero">

      {/* Main Introduction */}
      <div className="hero-content">

        <p className="hero-small-text">
          CREATIVE VISUAL DESIGNER
        </p>

        <h1>
          ELHAM<span>.</span>
        </h1>

        <h2>
          GRAPHIC DESIGNER
        </h2>

        <p className="hero-description">
          I turn ideas into visual experiences that
          <br />
          communicate, connect, and get noticed.
        </p>

        <a href="#work" className="hero-button">
          EXPLORE MY WORK
          <span>↓</span>
        </a>

      </div>


      {/* Circular Design Gallery */}
      <div className="design-orbit">

        <div className="orbit-design orbit-1">
          <img src="https://res.cloudinary.com/ioypn90m/image/upload/v1783753115/insta_1_etq4at.png" />
        </div>

        <div className="orbit-design orbit-2">
          <img src="https://res.cloudinary.com/ioypn90m/image/upload/v1788026446/Post-5_mjznsy.png" />
        </div>

        <div className="orbit-design orbit-3">
          <img src="https://res.cloudinary.com/ioypn90m/image/upload/v1783752784/tizta_aa1ubz.png" />
        </div>

        <div className="orbit-design orbit-4">
          <img src="https://res.cloudinary.com/ioypn90m/image/upload/v1783752781/sneaker_ax4n4c.png" />
        </div>

        <div className="orbit-design orbit-5">
          <img src="https://res.cloudinary.com/ioypn90m/image/upload/v1783752783/bitch_efgrug.png" />
        </div>

        <div className="orbit-design orbit-6">
          <img src="https://res.cloudinary.com/ioypn90m/image/upload/v1783753170/Shawarma_poster_1_z7hojg.png" />
        </div>

      </div>


      <div className="scroll-text">
        SCROLL TO EXPLORE
      </div>

    </section>
  );
}

export default HeroSection;