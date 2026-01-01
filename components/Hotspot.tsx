
import React, { useState } from 'react';
import { Service } from '../types';

interface HotspotProps {
  service: Service;
}

const Hotspot: React.FC<HotspotProps> = ({ service }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="absolute z-20 cursor-pointer"
      style={{ left: `${service.x}%`, top: `${service.y}%` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered(!isHovered)}
    >
      <div className="relative group">
        {/* Animated Pulse Ring */}
        <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-75"></div>
        
        {/* Hotspot Icon */}
        <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-2xl flex items-center justify-center text-xl sm:text-2xl transition-all duration-300 transform ${isHovered ? 'scale-125 bg-[#4A90E2] text-white' : 'scale-100'}`}>
          <span className={isHovered ? 'filter brightness-200' : ''}>{service.icon}</span>
        </div>

        {/* Info Card Pop-up */}
        <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-[80vw] sm:w-72 bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-2xl transition-all duration-500 origin-bottom ${isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-90 pointer-events-none'}`}>
          <div className="text-[#4A90E2] font-bold text-xl mb-2">{service.title}</div>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">{service.description}</p>
          <div className="pt-4 border-t border-slate-100 flex items-center text-[#7ED321] text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
            Book Consultation
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          {/* Arrow */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white/95"></div>
        </div>
      </div>
    </div>
  );
};

export default Hotspot;
