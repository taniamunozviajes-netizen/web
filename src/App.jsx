import React from 'react';
import Navbar from './components/Navbar';
import ScrollVideoHero from './components/ScrollVideoHero';
import ContinentsScroll from './components/ContinentsScroll';
import InteractiveLanding from './components/InteractiveLanding';
import Destinations from './components/Destinations';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Contact from './components/Contact';
import SocialProof from './components/SocialProof';
import { EditorProvider } from './context/EditorContext';
import { TravelProvider } from './context/TravelContext';
import EditorToolbar from './components/EditorToolbar';
import AdminLogin from './pages/AdminLogin';

function App() {
  const path = window.location.pathname;

  if (path === '/admin') {
    return <AdminLogin />;
  }

  return (
    <EditorProvider>
      <TravelProvider>
        <div className="text-gray-900 antialiased selection:bg-gray-200 selection:text-black">
          <EditorToolbar />
          <Navbar />
          <ScrollVideoHero />
          <ContinentsScroll />
          <InteractiveLanding />
          <Destinations />
          <WhyUs />
          <Process />
          <Contact />
          <SocialProof />
        </div>
      </TravelProvider>
    </EditorProvider>
  );
}

export default App;
