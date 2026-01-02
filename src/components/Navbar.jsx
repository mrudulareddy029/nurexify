import React, { useState } from 'react';
// Import the logo image
import logo from '../assets/image.png'; // Ensure this path is correct

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="relative overflow-hidden bg-white">
      <nav className="relative z-10 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          
          {/* --- Logo --- */}
          <div className="flex items-center">
            <a href="/">
              {/* Replaced text with image */}
              <img 
                src={logo} 
                alt="NUREXIFY Logo" 
                className="h-10 w-auto cursor-pointer" // Adjust height as needed
              />
            </a>
          </div>

          {/* --- Desktop Navigation --- */}
          <div className="hidden items-center space-x-8 md:flex">
            <a className="text-sm font-medium tracking-wide text-gray-700 transition-colors hover:text-blue-600" href="/#services">Services</a>
            <a className="text-sm font-medium tracking-wide text-gray-700 transition-colors hover:text-blue-600" href="/#success-stories">Success Stories</a>
            <a className="text-sm font-medium tracking-wide text-gray-700 transition-colors hover:text-blue-600" href="/#trainers">Meet Our Team</a>
            <a className="text-sm font-medium tracking-wide text-gray-700 transition-colors hover:text-blue-600" href="/#promoters">Promoters</a>
            <a className="text-sm font-medium tracking-wide text-gray-700 transition-colors hover:text-blue-600" href="/#solutions">Solutions</a>
            <a className="text-sm font-medium tracking-wide text-gray-700 transition-colors hover:text-blue-600" href="/#contact">Contact</a>
          </div>
          
          {/* ... rest of the component (Desktop Right Actions, Mobile Actions, Mobile Menu) ... */}
          {/* --- Desktop Right Actions (Language + CTA) --- */}
          <div className="hidden items-center space-x-3 md:flex">
            
            {/* Language Select */}
            <div className="relative">
              <label className="sr-only" htmlFor="language-select">Language</label>
              <select 
                id="language-select" 
                className="cursor-pointer appearance-none rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8"
                defaultValue="en"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
                <option value="hi">हिन्दी</option>
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </span>
            </div>

            {/* CTA Button */}
            <a href="/#contact">
              <button className="transform rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 text-sm font-medium tracking-wide text-white transition duration-300 hover:scale-95 hover:shadow-lg">
                Book A Demo
              </button>
            </a>
          </div>

          {/* --- Mobile Right Actions (Language + Menu Toggle) --- */}
          <div className="flex items-center space-x-3 md:hidden">
            
            {/* Mobile Language Select */}
            <div className="relative">
              <label className="sr-only" htmlFor="language-select-mobile">Language</label>
              <select 
                id="language-select-mobile" 
                className="cursor-pointer appearance-none rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition-colors hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-7"
                defaultValue="en"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
                <option value="hi">हिन्दी</option>
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-gray-400">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </span>
            </div>

            {/* Hamburger Button */}
            <button 
              type="button" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:border-blue-500 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400" 
              aria-label="Open navigation menu" 
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16"></path>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* --- Mobile Menu Dropdown --- */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0 pointer-events-none'}`}>
          <div className="rounded-3xl border border-gray-100 bg-white shadow-xl">
            <div className="space-y-1 px-6 py-4">
              <a className="block rounded-xl px-4 py-3 text-sm font-semibold tracking-wide text-gray-700 transition hover:bg-gray-100 hover:text-blue-600" href="/#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
              <a className="block rounded-xl px-4 py-3 text-sm font-semibold tracking-wide text-gray-700 transition hover:bg-gray-100 hover:text-blue-600" href="/#success-stories" onClick={() => setIsMobileMenuOpen(false)}>Success Stories</a>
              <a className="block rounded-xl px-4 py-3 text-sm font-semibold tracking-wide text-gray-700 transition hover:bg-gray-100 hover:text-blue-600" href="/#trainers" onClick={() => setIsMobileMenuOpen(false)}>Meet Our Team</a>
              <a className="block rounded-xl px-4 py-3 text-sm font-semibold tracking-wide text-gray-700 transition hover:bg-gray-100 hover:text-blue-600" href="/#promoters" onClick={() => setIsMobileMenuOpen(false)}>Promoters</a>
              <a className="block rounded-xl px-4 py-3 text-sm font-semibold tracking-wide text-gray-700 transition hover:bg-gray-100 hover:text-blue-600" href="/#solutions" onClick={() => setIsMobileMenuOpen(false)}>Solutions</a>
              <a className="block rounded-xl px-4 py-3 text-sm font-semibold tracking-wide text-gray-700 transition hover:bg-gray-100 hover:text-blue-600" href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            </div>
            <div className="border-t border-gray-100 px-6 py-4">
              <a href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-lg transition hover:shadow-xl">
                  Book A Demo
                </button>
              </a>
            </div>
          </div>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;