import React, { useState } from 'react';
import ScrollVideoHero from './components/ScrollVideoHero';
import ProjectVideoScroll from './components/ProjectVideoScroll';
import ContactSection from './components/ContactSection';
import IntroVideo from './components/IntroVideo';
import IDCardSection from './components/IDCardSection';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className={`relative bg-black text-white selection:bg-cyan-400 selection:text-neutral-950 ${showIntro ? 'h-[100dvh] overflow-hidden' : 'min-h-screen'}`}>
      {/* Cinematic Welcome Video Entry Portal */}
      {showIntro && <IntroVideo onComplete={() => setShowIntro(false)} />}

      {/* Main content wrapper locked during the welcome intro display */}
      <div className={showIntro ? 'hidden' : 'w-full'}>
        {/* Hero Apple-style Scroll-controlled Video */}
        <ScrollVideoHero />

        {/* Project Apple-style Scroll-controlled Video */}
        <ProjectVideoScroll />

        {/* Interactive Cinematic Social Contact Section */}
        <ContactSection />

        {/* 3D Scrolling / Interactive Dial Flippable ID Card Section */}
        <IDCardSection />
      </div>
    </div>
  );
}

