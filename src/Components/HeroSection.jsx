import React from 'react';
import { ArrowUpRight, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // Navigation ke liye import

// Reusable Compact Triple Stacked Card
const StackedCard = ({ text, author, containerClass, mainRotation, delay }) => (
  <motion.div 
    initial={{ opacity: 0, x: containerClass.includes('left') ? -50 : 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay: delay, ease: "easeOut" }}
    className={`hidden xl:block absolute z-20 ${containerClass}`}
  >
    <div className="relative w-[210px] h-[160px]">
      <div className="absolute inset-0 bg-white border border-slate-100 rounded-[28px] transform -translate-x-2.5 -translate-y-2 -rotate-2 opacity-30 shadow-sm"></div>
      <div className="absolute inset-0 bg-white border border-slate-100 rounded-[28px] transform translate-x-2.5 translate-y-2 rotate-2 opacity-50 shadow-sm"></div>
      <div className={`relative w-full h-full bg-white p-5 border border-slate-50 rounded-[28px] shadow-xl transform ${mainRotation} flex flex-col justify-between`}>
         <span className="absolute top-2 right-4 text-xl text-slate-200 font-serif leading-none opacity-80">”</span>
         <p className="text-[10.5px] text-slate-500 leading-tight font-medium italic mt-1">
           "{text}"
         </p>
         <p className="text-[9.5px] font-bold text-slate-800 tracking-wide uppercase">
           — {author}
         </p>
      </div>
    </div>
  </motion.div>
);

const HeroSection = () => {
  const navigate = useNavigate(); // Hook initialize kiya

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.15, duration: 0.6, ease: "easeOut" }
    })
  };

  return (
    <div className="relative w-full bg-white flex flex-col items-center pt-24 overflow-hidden font-sans">
      
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.2]" 
           style={{ backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-col items-center text-center w-full">
        
        {/* Badge */}
        <motion.div 
          variants={fadeInUp} initial="hidden" animate="visible" custom={1}
          className="flex items-center gap-2 bg-[#f9fdfb] border border-[#eef7f2] rounded-full px-4 py-1.5 mb-8 shadow-sm"
        >
          <div className="flex items-center gap-1.5 text-[#10b981] text-[9px] font-bold uppercase tracking-widest">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-30 scale-[3.5]"></span>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10b981]"></span>
            </span>
            Accepting Partners
          </div>
          <div className="w-[1px] h-3 bg-gray-100 mx-1"></div>
          <button 
            onClick={() => navigate('/contact')}
            className="text-gray-400 text-[9px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-black transition-colors"
          >
            Join Now <ArrowUpRight size={10} />
          </button>
        </motion.div>

        {/* --- MAIN HEADLINE --- */}
        <motion.h1 
          variants={fadeInUp} initial="hidden" animate="visible" custom={2}
          className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight leading-[1.2] mb-6 max-w-4xl px-4"
        >
          Build Your Vision 
          <span className="inline-flex items-center justify-center bg-[#fff5f5] border border-[#ffe3e3] rounded-xl px-1 mx-2 align-middle h-10 w-10 md:h-11 md:w-11 transform rotate-6 shadow-sm">
            <span className="text-[#df3939] text-xl md:text-2xl">⚡</span>
          </span>
          With <br /> Total 
          <div className="inline-flex items-center mx-2.5 align-middle relative h-10 w-16 md:h-11 md:w-20">
            <div className="absolute left-0 bg-[#f0f7ff] border border-[#e0efff] rounded-lg p-1.5 transform -rotate-12 shadow-sm z-10">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" alt="Flutter" className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="absolute left-6 md:left-8 bg-[#fff5f5] border border-[#ffe3e3] rounded-lg p-1.5 transform rotate-12 shadow-md z-20">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" className="w-5 h-5 md:w-6 md:h-6" />
            </div>
          </div>
          Confidence.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p 
          variants={fadeInUp} initial="hidden" animate="visible" custom={3}
          className="text-gray-400 text-sm md:text-base max-w-md mb-12 font-normal leading-relaxed px-6"
        >
          We don't do cookie-cutter templates. We engineer tailored solutions for founders who demand excellence.
        </motion.p>

        {/* --- BUTTONS --- */}
        <motion.div 
          variants={fadeInUp} initial="hidden" animate="visible" custom={4}
          className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-16 px-6 w-full max-w-[400px] sm:max-w-none"
        >
          {/* Success Stories -> Contact Page */}
          <button 
            onClick={() => navigate('/contact')}
            className="bg-[#121212] text-white w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-md group"
          >
            <div className="bg-[#262626] p-1.5 rounded-full flex items-center justify-center transition-colors group-hover:bg-[#333]">
              <BarChart2 size={16} className="text-gray-300" />
            </div>
            Success Stories
          </button>

          {/* Estimate My Project -> Pricing Page */}
          <button 
            onClick={() => navigate('/pricing')}
            className="bg-white border border-[#d1e1f1] text-[#4d5765] w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-bold flex items-center justify-center gap-3 hover:bg-gray-50 transition-all shadow-sm group"
          >
            Estimate My Project 
            <div className="bg-[#f3f6f9] p-1.5 rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ebf0f5]">
              <ArrowUpRight size={16} className="text-[#4d5765]" />
            </div>
          </button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div 
          variants={fadeInUp} initial="hidden" animate="visible" custom={5}
          className="flex flex-col items-center gap-2 mb-20"
        >
          <div className="flex -space-x-2.5">
             {[1, 2, 3].map((i) => (
               <img key={i} className="w-9 h-9 rounded-full border-2 border-white object-cover shadow-sm" src={`https://i.pravatar.cc/100?img=${i + 65}`} alt="User" />
             ))}
             <div className="w-9 h-9 rounded-full border-2 border-white bg-gray-50 flex items-center justify-center text-[9px] font-bold text-gray-400">+2K</div>
          </div>
          <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mt-1">From 1.5K reviews</p>
        </motion.div>
      </div>

      {/* --- Floating Testimonials --- */}
      <StackedCard 
        containerClass="left-0 2xl:left-6 top-[35%]"
        mainRotation="-rotate-3"
        text="Finally, a team that actually listens. No ghosting, just flawless launch."
        author="Founder, SaaS"
        delay={1.2}
      />

      <StackedCard 
        containerClass="right-0 2xl:right-6 top-[30%]"
        mainRotation="rotate-3"
        text="Tectonix fixed the code and saved our startup from disaster."
        author="CEO, Fintech"
        delay={1.4}
      />

    </div>
  );
};

export default HeroSection;