// Landing.js
import React, { useRef } from "react";
import './landingpage.css';
import About from './aboutcomponents/about';
import Skills from './skillscomponents/skills';
import ProjectCard from './projectscomponents/projects';
import Contact from './contactcomponents/contact';

const Landing = () => {
  // Create refs for each section
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mainnav">
      <div className="Navbarcon">
        <h1 className="name">DURGAPRASAD</h1>
        <div className="navbar-links">
          <span onClick={() => scrollToSection(aboutRef)} className="spans">About</span>
          <span onClick={() => scrollToSection(skillsRef)} className="spans">Skills</span>
          <span onClick={() => scrollToSection(projectsRef)} className="spans">Projects</span>
          <span onClick={() => scrollToSection(contactRef)} className="spans">Contact</span>
        </div>
      </div>

      {/* Body */}
      <div className="midbody">
        <div className="bodyleft">
          <h2 className="intro-line">HI, I'M A FREELANCER</h2>
          <h1 className="main-role">DESIGNER</h1>
          <p>I'm a passionate computer science student with a strong interest in web development and programming.
             I enjoy building responsive websites and learning new technologies to improve my skills.</p>
          <div className="buttons">
            <button className="btn-primary" onClick={() => window.open('/prasadsresume.pdf', '_blank')}>Resume</button>
            <button className="btn-link" onClick={() => scrollToSection(contactRef)}>Contact Me!</button>
          </div>
        </div>
        <div className="bodyright">
          <img src="/12.jpg" alt="Profile" className="profile-img" />
        </div>
      </div>

      {/* Sections */}
      <div ref={aboutRef}><About /></div>
      <div ref={skillsRef}><Skills /></div>
      <div ref={projectsRef}><ProjectCard /></div>
      <div ref={contactRef}><Contact /></div>
    </div>
  );
};

export default Landing;
