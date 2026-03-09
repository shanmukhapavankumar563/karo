import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutPitch from './components/AboutPitch';
import HowItWorks from './components/HowItWorks';
import WhoCanApply from './components/WhoCanApply';
import Investors from './components/Investors';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <AboutPitch />
        <HowItWorks />
        <WhoCanApply />
        <Investors />
      </main>
    </div>
  );
}

export default App;
