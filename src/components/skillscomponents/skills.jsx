import React from "react";
import "./skills.css";

const Skills = () => {

  return (
    <div className="skills-main-container">
    <div className="skills-container" id="fot2">
      <h1 className="skills-tittle">Skills & Expertise</h1>

      <h2 className="skills-text">Front-end Development</h2>
      <ul className="skills-ul">
        <li className="skills-li"> HTML5, CSS3, JavaScript</li>
        <li className="skills-li"> React.js</li>
        <li className="skills-li"> Tailwind CSS, Bootstrap</li>
        <li className="skills-li"> UI/UX Design & Responsive Web Design</li>
      </ul>

      <h2 className="skills-text">Back-end Development</h2>
      <ul className="skills-ul">
        <li className="skills-li"> Node.js</li>
        <li className="skills-li"> Python</li>
        <li className="skills-li"> Springboot APIs</li>
      </ul>

      <h2 className="skills-text">Tools & Technologies</h2>
      <ul className="skills-ul">
        <li className="skills-li"> Git, GitHub</li>
        <li className="skills-li"> VS Code</li>
        <li className="skills-li"> Cloud Hosting: Netlify, Vercel</li>
      </ul>
      </div>
    </div>
  );
};

export default Skills;
