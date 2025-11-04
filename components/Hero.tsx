import React from 'react';
import { ArrowRightIcon, PatientsIcon, DoctorsIcon, LabsIcon } from './Icons.tsx';

const Hero: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80; // h-20 = 5rem = 80px
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
      window.scrollTo({
         top: offsetPosition,
         behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative bg-white pt-24 pb-20 sm:pt-28 sm:pb-24 md:pt-32 md:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-brand-gray-dark">
          Continuous, Connected,
          <br />
          <span className="text-brand-blue">Complete Kidney Care</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-brand-gray">
          BeanHealth unifies patients, nephrologists, diagnostic labs, and real-time data into one continuous ecosystem — from clinical recommendation to sample collection to recovery tracking.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#cta" onClick={(e) => handleNavClick(e, '#cta')} className="inline-flex items-center justify-center px-8 py-3 bg-brand-orange text-white font-semibold rounded-lg shadow-md hover:bg-opacity-90 transition text-base sm:text-lg">
            Join Waitlist <ArrowRightIcon className="w-5 h-5 ml-2" />
          </a>
          <a href="#cta" onClick={(e) => handleNavClick(e, '#cta')} className="inline-flex items-center justify-center px-8 py-3 bg-brand-blue text-white font-semibold rounded-lg shadow-md hover:bg-opacity-90 transition text-base sm:text-lg">
            Request Demo
          </a>
          <a href="#cta" onClick={(e) => handleNavClick(e, '#cta')} className="inline-flex items-center justify-center px-8 py-3 bg-white text-brand-blue font-semibold rounded-lg border-2 border-brand-blue shadow-sm hover:bg-blue-50 transition text-base sm:text-lg">
            Partner With Us
          </a>
        </div>

        <div className="mt-20 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-brand-gray-dark">
            <div className="flex flex-col items-center space-y-3">
                <div className="w-20 h-20 rounded-full flex items-center justify-center bg-gray-100">
                    <PatientsIcon className="w-10 h-10 text-brand-blue" />
                </div>
                <p className="font-semibold text-lg">For Patients</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
                <div className="w-20 h-20 rounded-full flex items-center justify-center bg-gray-100">
                    <DoctorsIcon className="w-10 h-10 text-brand-blue" />
                </div>
                <p className="font-semibold text-lg">For Doctors</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
                 <div className="w-20 h-20 rounded-full flex items-center justify-center bg-gray-100">
                    <LabsIcon className="w-10 h-10 text-brand-blue" />
                </div>
                <p className="font-semibold text-lg">For Labs</p>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;