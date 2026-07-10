import React from 'react';
import './App.css';

import ChatBot from "./components/ChatBot";
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

function App() {
  return (
    <div className="App">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />

      {/* ✅ Chatbot added here */}
      
    </div>
  );
}

export default App;