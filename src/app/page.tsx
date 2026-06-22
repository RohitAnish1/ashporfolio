import React from 'react';
import BrainCanvas from '../components/BrainCanvas';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import ImpactMetrics from '../components/ImpactMetrics';
import Timeline from '../components/Timeline';
import Skills from '../components/Skills';
import Publications from '../components/Publications';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      {/* Background Interactive Brain Canvas */}
      <BrainCanvas />

      {/* Navigation Bar */}
      <Navbar />

      {/* Page Sections */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Projects />
        <ImpactMetrics />
        <Timeline />
        <Skills />
        <Publications />
        <Contact />
      </main>

      {/* Site Footer */}
      <Footer />
    </>
  );
}
