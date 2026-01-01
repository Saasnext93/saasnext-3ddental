
import React from 'react';
import Navbar from './components/Navbar';
import DoorSection from './components/DoorSection';
import PanoramaTour from './components/PanoramaTour';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* 3D Scroll Entrance */}
      <section id="home">
        <DoorSection />
      </section>

      {/* Panoramic Interior Tour */}
      <section id="clinic" className="relative h-screen">
        <PanoramaTour />
      </section>

      {/* Services and Other Sections */}
      <section id="services" className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#4A90E2] font-bold tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4 leading-tight">Comprehensive Care for Every Patient</h2>
              <p className="text-slate-600 text-lg">We combine clinical excellence with a human touch, ensuring your visit is as comfortable as it is effective.</p>
            </div>
            <button className="bg-slate-50 text-slate-800 border border-slate-200 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">View All Services</button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'General Dentistry', desc: 'Routine checkups, cleanings, and preventative care for all ages using AI-assisted diagnostic tools.', icon: '🏥' },
              { title: 'Cosmetic Dentistry', desc: 'Veneers, whitening, and aesthetic bonding for a Hollywood smile that feels completely natural.', icon: '🌟' },
              { title: 'Restorative Care', desc: 'Implants, crowns, and bridges to restore functionality and confidence with precision matching.', icon: '🦷' }
            ].map((s, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-[#f0f9ff] hover:bg-[#e0f2fe] transition-all duration-300 border border-transparent hover:border-[#4A90E2]/20 group shadow-sm hover:shadow-xl hover:-translate-y-2">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-4xl mb-8 shadow-sm group-hover:scale-110 transition-transform">{s.icon}</div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">{s.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">{s.desc}</p>
                <button className="text-[#4A90E2] font-bold flex items-center group-hover:translate-x-2 transition-transform text-sm uppercase tracking-wider">
                  Details <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 sm:py-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 sm:gap-20">
          <div className="md:w-5/12 text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6 leading-tight">Trust the SaasNxt Experience</h2>
            <p className="text-slate-600 mb-10 text-lg leading-relaxed">Join thousands who have discovered that a visit to the dentist can be a high-tech, tranquil, and life-changing experience.</p>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/150?img=${i+10}`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="Patient" />
                ))}
              </div>
              <div className="text-slate-600 font-medium">
                <span className="text-[#4A90E2] font-bold block sm:inline">4.9/5 Average</span> based on 1.2k reviews
              </div>
            </div>
          </div>
          <div className="md:w-7/12 w-full">
            <div className="bg-white p-10 sm:p-14 rounded-[3rem] shadow-2xl relative border border-slate-100">
              <div className="text-[#4A90E2] text-8xl absolute top-4 left-6 opacity-10 font-serif">“</div>
              <p className="text-xl sm:text-2xl text-slate-700 leading-relaxed mb-10 relative z-10 font-medium italic">
                SaasNxt Dental completely changed my perspective on dental care. The clinic is breathtaking, and the team made me feel like royalty. My smile has never been brighter!
              </p>
              <div className="flex items-center space-x-5">
                <img src="https://i.pravatar.cc/150?img=32" className="w-16 h-16 rounded-full border-2 border-[#4A90E2]/20" alt="Author" />
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Jessica Thompson</h4>
                  <p className="text-sm text-[#4A90E2] font-bold uppercase tracking-widest">Invisalign Expert</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-8">
                <div className="w-10 h-10 bg-[#4A90E2] rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <span className="text-2xl font-bold tracking-tight">SaasNxt<span className="text-[#4A90E2]">Dental</span></span>
              </div>
              <p className="text-slate-400 max-w-sm mb-10 text-lg leading-relaxed">Leading the future of dental care with digital workflows, 3D imaging, and patient-centric hospitality.</p>
              <div className="flex space-x-5">
                {['fb', 'ig', 'tw', 'li'].map(s => (
                  <div key={s} className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#4A90E2] cursor-pointer transition-all uppercase text-xs font-bold border border-white/10 hover:border-transparent">{s}</div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-8">Navigation</h4>
              <ul className="space-y-5 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Our Specialists</a></li>
                <li><a href="#" className="hover:text-white transition-colors">New Patient Form</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Financing Plans</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy & Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-8">Location</h4>
              <ul className="space-y-5 text-slate-400">
                <li className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-[#4A90E2] mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span>Modern Innovation Hub, Ste 402<br />Silicon Valley, CA 94025</span>
                </li>
                <li className="flex items-center space-x-3">
                   <svg className="w-5 h-5 text-[#4A90E2]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <span>+1 (800) SAASNXT</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 text-center text-slate-500 text-sm flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© 2025 SaasNxt Dental. All Rights Reserved.</p>
            <div className="flex space-x-6">
               <a href="#" className="hover:text-white transition-colors">Safety Protocols</a>
               <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
