import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './components/landingpage';
import About from './components/aboutcomponents/about';
import Contact from './components/contactcomponents/contact';
import Skills from './components/skillscomponents/skills';
import ProjectCard from './components/projectscomponents/projects';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<ProjectCard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
