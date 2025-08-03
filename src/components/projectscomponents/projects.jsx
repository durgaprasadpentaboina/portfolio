import React from "react";
import './projects.css';

const ProjectCard = () => {

  return (
    <div className="project-main-container">
      <section className="project-card">
        <h2 className="project-title">Loan Buddy</h2>
        <p className="project-description">
          Loan Buddy is a full-stack web application that connects lenders and borrowers
           in a secure and transparent environment. It ensures mutual trust with clear 
           terms and conditions, promoting financial inclusion outside traditional banking systems.
        </p>
        <h3 className="tech-title">Tech Stack</h3>
        <ul className="tech-list">
          <li>Frontend: React JS / Tailwind CSS</li>
          <li>Backend: Spring Boot APIs</li>
          <li>Database: MongoDB</li>
        </ul>
        <p className="project-note">
          Built to simplify lending and borrowing with an intuitive interface and strong security practices.
        </p>
      </section>

      <section className="project-card">
        <h2 className="project-title">Fresh Fruits</h2>
        <p className="project-description">
          Fresh Fruits is a user-friendly e-commerce platform offering a seamless experience for purchasing organic fruits. It emphasizes clean UI, fast performance, and real-time interaction from cart to checkout.
        </p>
        <h3 className="tech-title">Tech Stack</h3>
        <ul className="tech-list">
          <li>Frontend: React JS / CSS</li>
          <li>Backend: Spring Boot APIs</li>
          <li>Database: MongoDB</li>
        </ul>
        <p className="project-note">
          Created to support healthy lifestyles and promote local organic vendors through a digital storefront.
        </p>
      </section>
    </div>
  );
};

export default ProjectCard;
