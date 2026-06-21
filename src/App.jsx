import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import DsaJourney from './components/DsaJourney';
import Education from './components/Education';
import GitHubActivity from './components/GitHubActivity';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* Ambient background glows */}
      <div className="glow-backdrop">
        <div className="glow-circle glow-circle-1"></div>
        <div className="glow-circle glow-circle-2"></div>
      </div>

      {/* Main UI layout sections */}
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <DsaJourney />
      <Education />
      <GitHubActivity />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
