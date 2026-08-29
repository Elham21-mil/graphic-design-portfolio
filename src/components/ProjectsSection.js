import React, { useState } from "react";
import "../App.css";

const projects = [
  // =========================
  // POSTERS
  // =========================

  {
    title: "Ethiopian Travel Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753179/travel_poster_ethio_3_jztixu.png",
  },
  {
    title: "World Travel Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783752783/bitch_efgrug.png",
  },
  {
    title: "Tizta Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783752784/tizta_aa1ubz.png",
  },
  {
    title: "Coffee Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753100/coffe_poster_1_hhcehd.png",
  },
  {
    title: "School Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753147/School_poster_2_lnxuc8.png",
  },
  {
    title: "School Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753170/Shawarma_poster_1_z7hojg.png",
  },
   {
    title: "School Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753158/pizza_poster_2_bzp9wp.png",
  },
   {
    title: "School Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753127/Ethio_culture_1_qmwrjw.png",
  },
  {
    title: "School Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783752845/Project_2_nqlb3d.png",
  },
  {
    title: "School Poster",
    category: "Posters",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753223/travel_poster_world_4_uzlxbx.png",
  },
  

  // =========================
  // ADVERTISING
  // =========================
  {
    title: "Coffee Advertisement",
    category: "Advertising",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753159/coffe1_ppk1vg.png",
  },
  {
    title: "Camera Advertisement",
    category: "Advertising",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783752780/camera_yzpeeh.png",
  },
  {
    title: "Lotion Advertisement",
    category: "Advertising",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753134/lotion_6_vqjntg.png",
  },
  {
    title: "Payment Advertisement",
    category: "Advertising",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753216/Mob_app_payment_3_ie4sji.png",
  },
    {
    title: "Payment Advertisement",
    category: "Advertising",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753122/furniture_3_v4j8cx.png",
  },

  // =========================
  // SOCIAL MEDIA annd Branding
  // =========================

  {
    title: "Instagram Design",
    category: "Social Media and Branding",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753115/insta_1_etq4at.png",
  },
  {
    title: "YouTube Design",
    category: "Social Media and Branding",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783752785/youtube_sya7za.png",
  },
  {
    title: "Ethiopia Social Design",
    category: "Social Media and Branding",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783752780/ethiopia_bloyyx.png",
  },
  {
    title: "Business Card",
    category: "Social Media and Branding",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788039586/Green_Bird_Business_Card_front3-01_doynqu.png",
  },
   {
    title: "Newspaper Design",
    category: "Social Media and Branding",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783752786/news_paper_co84cq.png",
  },
  {
    title: "Furniture Branding",
    category: "Social Media and Branding",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1783753143/furniture_1_zumumo.png",
  },
  
 

  // =========================
  // Educational
  // =========================

   {
    title: "Instagram Design",
    category: "Educational",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788026503/Post-7_te3tfd.png",
  },
  {
    title: "Logo Design",
    category: "Educational",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788026446/Post-5_mjznsy.png",
  },
  {
    title: "Coffee Poster Design",
    category: "Educational",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788026427/Post-4_rbkxxm.png",
  },
   {
    title: "Coffee Poster Design",
    category: "Educational",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788026545/Post-8_uhp0rd.png",
  },
   {
    title: "Coffee Poster Design",
    category: "Educational",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788026583/Post-11_e0h3hw.png",
  },
 
   {
    title: "Coffee Poster Design",
    category: "Educational",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788026628/Post-13_thmfky.png",
  },
   {
    title: "Coffee Poster Design",
    category: "Educational",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788026693/Elham_Million_post-6_bcgcso.png",
  },
  {
    title: "Coffee Poster Design",
    category: "Educational",
    image: "https://res.cloudinary.com/ioypn90m/image/upload/v1788026408/Post-3_updated_nejbfm.png",
  },
];


function ProjectsSection() {

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Educational",
    "Posters",
    "Advertising",
    "Social Media and Branding",
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );


  return (
    <section id="work" className="projects section">

      {/* Section heading */}

      <div className="section-label">
        03 — SELECTED WORK
      </div>


      <div className="projects-heading">

        <div>
          <h2>
            SELECTED
            <br />
            <span>WORK.</span>
          </h2>
        </div>

        <p>
          A selection of my graphic design work created
          through practical experience, internship projects,
          and creative exploration.
        </p>

      </div>


      {/* Category filter */}

      <div className="project-filters">

        {categories.map((category) => (

          <button
            key={category}
            className={
              activeCategory === category
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>

        ))}

      </div>


      {/* Number of displayed designs */}

      <div className="project-count">
        Showing {filteredProjects.length}{" "}
        {filteredProjects.length === 1 ? "design" : "designs"}
      </div>


      {/* Gallery */}

      <div className="masonry-gallery">

        {filteredProjects.map((project, index) => (

          <div className="gallery-item" key={project.image}>

            <div className="image-wrapper">

              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

              <div className="image-number">
                {String(index + 1).padStart(2, "0")}
              </div>

            </div>


            <div className="project-info">

              <h3>
                {project.title}
              </h3>

              <p>
                {project.category}
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default ProjectsSection;