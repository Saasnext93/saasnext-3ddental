
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-[#4A90E2] rounded-xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-800">
            SaasNxt<span className="text-[#4A90E2]">Dental</span>
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'Clinic', 'Services', 'Testimonials'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-600 hover:text-[#4A90E2] font-medium transition-colors">
              {item}
            </a>
          ))}
          <button className="bg-[#7ED321] text-white px-6 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
            Book Appointment
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-800 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white border-t transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-64 py-6 shadow-xl' : 'max-h-0'}`}>
        <div className="flex flex-col items-center space-y-4">
          {['Home', 'Clinic', 'Services', 'Testimonials'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-slate-600 font-medium">
              {item}
            </a>
          ))}
          <button className="bg-[#4A90E2] text-white px-8 py-2 rounded-full font-bold">Book Now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
