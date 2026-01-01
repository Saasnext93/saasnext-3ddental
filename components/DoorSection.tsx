
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const DoorSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Smooth out the scroll values
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Animation values
  const leftDoorRotate = useTransform(smoothProgress, [0, 0.7], [0, -110]);
  const rightDoorRotate = useTransform(smoothProgress, [0, 0.7], [0, 110]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.3, 0.6], [1, 1, 0]);
  const doorScale = useTransform(smoothProgress, [0, 0.7], [1, 1.4]);
  const interiorScale = useTransform(smoothProgress, [0.3, 1], [0.8, 1]);
  const interiorBlur = useTransform(smoothProgress, [0.3, 0.7], ["10px", "0px"]);
  
  return (
    <div ref={containerRef} className="h-[250vh] relative z-10">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-[#f0f9ff]">
        
        {/* Interior background reveal - High-quality Reception View */}
        <motion.div 
          className="absolute inset-0 z-0 flex items-center justify-center bg-white"
          style={{ scale: interiorScale, filter: `blur(${interiorBlur})` }}
        >
          <div 
            className="w-full h-full bg-cover bg-center flex items-center justify-center text-center p-6 sm:p-12"
            style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.4), rgba(255,255,255,0.4)), url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000')` }}
          >
            <div className="max-w-3xl">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl sm:text-7xl font-bold text-slate-800 mb-6 tracking-tight"
              >
                Welcome to <span className="text-[#4A90E2]">SaasNxt</span>
              </motion.h1>
              <p className="text-lg sm:text-2xl text-slate-700 mb-8 leading-relaxed font-medium">
                Step into a new era of digital dental excellence. 
                Where technology meets your comfort.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <button className="w-full sm:w-auto bg-[#4A90E2] text-white px-10 py-4 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform text-lg">Explore Clinic</button>
                <button className="w-full sm:w-auto bg-white/80 backdrop-blur-md text-slate-800 px-10 py-4 rounded-full font-bold shadow-md hover:scale-105 transition-transform border border-slate-200 text-lg">View Services</button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3D Door Entrance */}
        <motion.div 
          className="relative w-full h-full perspective-2000 z-10 pointer-events-none"
          style={{ scale: doorScale }}
        >
          <div className="flex w-full h-full preserve-3d">
            
            {/* Left Door */}
            <motion.div 
              className="flex-1 h-full bg-[#FFFFFF] border-r-[1px] border-slate-200 shadow-[40px_0_100px_-20px_rgba(0,0,0,0.15)] relative origin-left"
              style={{ rotateY: leftDoorRotate }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f8fafc] to-[#e2e8f0]" />
              {/* Decorative Frame */}
              <div className="absolute inset-4 border border-slate-100 rounded-sm pointer-events-none" />
              
              {/* Door Handle */}
              <div className="absolute top-1/2 right-8 -translate-y-1/2 flex flex-col items-center">
                 <div className="w-1.5 h-32 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-300 rounded-full shadow-lg" />
                 <div className="w-6 h-6 bg-slate-400 rounded-full mt-[-20px] shadow-inner border border-slate-300" />
              </div>

              <div className="p-8 sm:p-16">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#4A90E2] rounded-2xl flex items-center justify-center shadow-xl">
                  <span className="text-white text-2xl sm:text-3xl font-bold">S</span>
                </div>
              </div>
            </motion.div>

            {/* Right Door */}
            <motion.div 
              className="flex-1 h-full bg-[#FFFFFF] border-l-[1px] border-slate-200 shadow-[-40px_0_100px_-20px_rgba(0,0,0,0.15)] relative origin-right"
              style={{ rotateY: rightDoorRotate }}
            >
              <div className="absolute inset-0 bg-gradient-to-bl from-white via-[#f8fafc] to-[#e2e8f0]" />
              {/* Decorative Frame */}
              <div className="absolute inset-4 border border-slate-100 rounded-sm pointer-events-none" />

              {/* Door Handle */}
              <div className="absolute top-1/2 left-8 -translate-y-1/2 flex flex-col items-center">
                 <div className="w-1.5 h-32 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-300 rounded-full shadow-lg" />
                 <div className="w-6 h-6 bg-slate-400 rounded-full mt-[-20px] shadow-inner border border-slate-300" />
              </div>

              <div className="p-8 sm:p-16 text-right hidden sm:flex flex-col items-end">
                <div className="h-0.5 w-12 bg-[#4A90E2] mb-4 opacity-50" />
                <span className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px]">Excellence in Care</span>
              </div>
            </motion.div>

            {/* Centered Instructions */}
            <motion.div 
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 px-6"
              style={{ opacity: contentOpacity }}
            >
              <div className="bg-white/90 backdrop-blur-xl p-8 sm:p-12 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-white/50 text-center max-w-lg">
                 <span className="text-[#4A90E2] font-bold tracking-widest uppercase text-xs mb-4 block">Premium Oral Health</span>
                 <h2 className="text-3xl sm:text-5xl font-bold text-slate-800 mb-6 leading-tight">Welcome to SaasNxt Dental</h2>
                 <p className="text-slate-500 mb-8 font-medium">Scroll down to step into the future of dentistry.</p>
                 <div className="flex flex-col items-center">
                   <div className="w-6 h-10 border-2 border-slate-200 rounded-full flex justify-center p-1 mb-2">
                     <motion.div 
                        animate={{ y: [0, 12, 0] }} 
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1 h-2 bg-[#4A90E2] rounded-full"
                      />
                   </div>
                   <span className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">Scroll to Enter</span>
                 </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default DoorSection;
