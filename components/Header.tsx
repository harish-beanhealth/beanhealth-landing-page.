import React, { useState } from 'react';
import { MenuIcon, CrossIcon } from './Icons.tsx';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#solution', text: 'Solution' },
    { href: '#hardware', text: 'Hardware' },
    { href: '#stakeholders', text: 'For Patients' },
    { href: '#roadmap', text: 'Roadmap' },
    { href: '#founders', text: 'Founders' },
  ];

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
    setIsMenuOpen(false); // Close mobile menu on click
  };

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.0001 29.3334C23.3637 29.3334 29.3334 23.3637 29.3334 16.0001C29.3334 8.63643 23.3637 2.66675 16.0001 2.66675C8.63643 2.66675 2.66675 8.63643 2.66675 16.0001C2.66675 21.0123 5.81665 25.3093 10.0001 27.3334C15.8667 25.76 17.3334 25.3334 21.3334 21.3334C25.3334 17.3334 25.76 15.8667 27.3334 10.0001C25.3093 5.81665 21.0123 2.66675 16.0001 2.66675" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="ml-3 text-2xl font-bold text-brand-gray-dark">BeanHealth</span>
          </div>
          
          <div className="hidden lg:flex items-center">
            <nav className="flex items-center space-x-8">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-base font-medium text-brand-gray hover:text-brand-gray-dark transition-colors whitespace-nowrap">{link.text}</a>
              ))}
            </nav>
            <div className="flex items-center space-x-6 ml-8">
              <a href="#cta" onClick={(e) => handleNavClick(e, '#cta')} className="text-base font-medium text-brand-gray hover:text-brand-gray-dark whitespace-nowrap">
                Join Waitlist
              </a>
              <a href="#cta" onClick={(e) => handleNavClick(e, '#cta')} className="px-5 py-2.5 bg-brand-blue text-white rounded-lg text-base font-semibold hover:bg-opacity-90 shadow whitespace-nowrap">
                Request Demo
              </a>
            </div>
          </div>
          
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <CrossIcon className="block h-6 w-6" />
              ) : (
                <MenuIcon className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map(link => (
                 <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="block px-3 py-2 rounded-md text-base font-medium text-brand-gray hover:text-brand-gray-dark hover:bg-gray-50">{link.text}</a>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
             <div className="px-5 flex flex-col items-start space-y-4">
                <a href="#cta" onClick={(e) => handleNavClick(e, '#cta')} className="w-full text-center px-5 py-2.5 bg-brand-blue text-white rounded-lg text-base font-semibold hover:bg-opacity-90 shadow">
                  Request Demo
                </a>
                <a href="#cta" onClick={(e) => handleNavClick(e, '#cta')} className="w-full text-center text-base font-medium text-brand-gray hover:text-brand-gray-dark">
                  Join Waitlist
                </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;