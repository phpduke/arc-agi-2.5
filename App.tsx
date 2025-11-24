import React from 'react';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { Features } from './components/Features';
import { ProblemDemo } from './components/ProblemDemo';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500 selection:text-white">
      <Hero />
      <StatsSection />
      <Features />
      <ProblemDemo />
      <FinalCta />
      <Footer />
    </main>
  );
};

export default App;