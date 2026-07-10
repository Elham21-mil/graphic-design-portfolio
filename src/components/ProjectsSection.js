import React from "react";
import "../App.css";

const projects = [
  {
    title: "Design 1",
    category: "Graphic Design",
    image: "/images/insta 1.png",
  },
  {
    title: "Design 2",
    category: "Graphic Design",
    image: "/images/youtube.png",
  },
  {
    title: "Design 3",
    category: "Graphic Design",
    image: "/images/tizta.png",
  },
  {
    title: "Design 4",
    category: "Graphic Design",
    image: "/images/travel poster ethio 3.png",
  },
  {
    title: "Design 5",
    category: "Graphic Design",
    image: "/images/sneaker.png",
  },
  {
    title: "Design 6",
    category: "Graphic Design",
    image: "/images/coffe1.png",
  },
  {
    title: "Design 7",
    category: "Graphic Design",
    image: "/images/Ethio Hotel.png",
  },
  {
    title: "Design 8",
    category: "Graphic Design",
    image: "/images/coffe poster 1.png",
  },
  {
    title: "Design 9",
    category: "Graphic Design",
    image: "/images/shawarma poster 1.png",
  },
  {
    title: "Design 10",
    category: "Graphic Design",
    image: "/images/news paper.png",
  },
  {
    title: "Design 11",
    category: "Graphic Design",
    image: "/images/ethiopia.png",
  },
  {
    title: "Design 12",
    category: "Graphic Design",
    image: "/images/camera.png",
  },
  {
    title: "Design 13",
    category: "Graphic Design",
    image: "/images/bitch.png",
  },
  {
    title: "Design 14",
    category: "Graphic Design",
    image: "/images/travel poster world 4.png",
  },
  {
    title: "Design 15",
    category: "Graphic Design",
    image: "/images/Mob app payment 3.png",
  },
  {
    title: "Design 15",
    category: "Graphic Design",
    image: "/images/School poster 2.png",
  },
  {
    title: "Design 15",
    category: "Graphic Design",
    image: "/images/pizza poster 2.png",
  },
  {
    title: "Design 15",
    category: "Graphic Design",
    image: "/images/project 2.png",
  },
   {
    title: "Design 15",
    category: "Graphic Design",
    image: "/images/my first business card.png",
  },
];

function ProjectsSection() {
  return (
   <section id="projects" className="projects">
  <h2>My Designs</h2>

  <div className="masonry-gallery">
    {projects.map((project, index) => (
      <div className="gallery-item" key={index}>
        <img src={project.image} alt={project.title} />
      </div>
    ))}
  </div>
</section>
  );
}

export default ProjectsSection;