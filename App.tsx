import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { PetGrid } from './components/PetGrid';
import { ShopGrid } from './components/ShopGrid';
import { InfoBlock } from './components/InfoBlock';
import { TrustSection } from './components/TrustSection';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Features />
      <PetGrid />
      <ShopGrid />
      <InfoBlock />
      <TrustSection />
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;
