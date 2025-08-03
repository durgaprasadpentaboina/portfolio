import React from "react";
import './about.css';

const About = () => {

const educationList = [
    {
      degree: "Bachelor of technology in Computer Science(AI&ML)",
      institution: "Marri Laxman Reddy Institute of Technology and Management",
      year: "2022 - 2026",
      description: "Focus on software engineering, web development  and data structures.",
    },
    {
      degree: "Intermediate",
      institution: "Sri vijaya Sai jr collage Bodhan",
      year: "2020 - 2022",
      description:"Specialized in Mathematics and Physics.",
    },
    {
      degree: "SSC",
      institution: "TS Model School Nizamsagar",
      year: "2020",
      description:"Excelled in Science, Mathematics",
    },
]


  return (
    <div className="about">

  <section class="about-section">
    <h2 class="about-title">About Me!</h2>
    <p class="about-text">
      Hello! I'm Pentaboina Durgaprasad, a passionate and driven software developer with a strong foundation in full-stack web development.
      specialize in building modern web applications using the latest technologies like React, Node.js, and more.
       My goal is to create user-friendly, scalable, and responsive web applications that solve real-world problems.
         I am a passionate developer with experience in modern web technologies.
          I love building responsive
          and user-friendly applications.
    </p>
  </section>


        <section id="education" className="education-section">
      <div className="education-container">
        <h2 className="education-heading">Education</h2>
         <div className="education-list">
          {educationList.map((edu, index) => (
            <div
              key={index}
              className="education-card">
              <h3 className="education-degree">{edu.degree}</h3>
              <p className="education-institution">{edu.institution}</p>
              <p className="education-year">{edu.year}</p>
              <p className="education-description ">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
};

export default About;

