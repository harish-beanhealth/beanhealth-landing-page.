import React from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Problem from './components/Problem.tsx';
import Solution from './components/Solution.tsx';
import Ecosystem from './components/Ecosystem.tsx';
import Hardware from './components/Hardware.tsx';
import Comparison from './components/Comparison.tsx';
import Stakeholders from './components/Stakeholders.tsx';
import Roadmap from './components/Roadmap.tsx';
import FoundingStory from './components/FoundingStory.tsx';
import Founders from './components/Founders.tsx';
import CTA from './components/CTA.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  return (
    <div className="bg-white text-brand-gray-dark font-sans">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Ecosystem />
        <Hardware />
        <Comparison />
        <Stakeholders />
        <Roadmap />
        <FoundingStory />
        <Founders />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;