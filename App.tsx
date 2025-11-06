import React, { useState, useEffect } from 'react';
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
import { ArrowUpIcon } from './components/Icons.tsx';

const App: React.FC = () => {
  const [isScrollButtonVisible, setIsScrollButtonVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsScrollButtonVisible(true);
      } else {
        setIsScrollButtonVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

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
      <button
        type="button"
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-brand-blue text-white shadow-lg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-opacity duration-300 ${
          isScrollButtonVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Go to top"
      >
        <ArrowUpIcon className="w-6 h-6" />
      </button>
    </div>
  );
};

export default App;
