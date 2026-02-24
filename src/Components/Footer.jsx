import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Navigation ke liye import
import LogoSlider2 from './LogoSlider2'; 
import Footer2 from './Footer2'; 

const Footer = () => {
  const navigate = useNavigate(); // Hook initialize kiya

  return (
    <div className="w-full flex justify-center pb-6 bg-white font-inter">
      {/* 
          Main Container: 
          Footer2 ko iske andar call karne ke liye pb-20 ko kam kar ke pb-0 kiya 
          taaki dono components ke darmiyan gap na rahe.
      */}
      <footer className="relative w-[98%] bg-[#151619] rounded-[30px] md:rounded-[50px] overflow-hidden pt-16 pb-0">
        
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-radial-gradient from-blue-500/5 to-transparent pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          
          {/* --- TOP CTA SECTION --- */}
          <div className="text-center mb-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative inline-block px-3 py-0.5 mb-6">
                <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t-2 border-l-2 border-[#ff5c35]"></span>
                <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t-2 border-r-2 border-[#ff5c35]"></span>
                <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b-2 border-l-2 border-[#ff5c35]"></span>
                <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b-2 border-r-2 border-[#ff5c35]"></span>
                <span className="text-[9px] text-gray-400 uppercase tracking-[0.3em] font-medium">Book a call</span>
              </div>

              <h2 className="text-[24px] md:text-[30px] font-bold text-white leading-[1.2] max-w-2xl mx-auto mb-4 tracking-tight">
                Join 1500+ professionals <br />
                elevating their brand
              </h2>
              
              <p className="text-[12px] md:text-[14px] text-gray-400 font-normal max-w-lg mx-auto leading-relaxed">
                Schedule a free discovery call with us to talk strategy, goals, and how we can help you grow.
              </p>
            </motion.div>
          </div>

          {/* --- LOGO SLIDER --- */}
          <div className="w-full mb-2">
            <LogoSlider2 />
          </div>

          {/* --- BUTTON & SLOTS --- */}
          <div className="flex flex-col items-center mt-2 mb-12">
              {/* onClick handler add kiya gaya contact page ke liye */}
              <button 
                onClick={() => navigate('/contact')}
                className="px-6 py-2.5 bg-white text-black rounded-full text-[13px] font-bold shadow-lg hover:bg-gray-100 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
              >
                Book an intro call
                <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center">
                  <ArrowUpRight size={12} className="text-black" />
                </div>
              </button>

              <div className="flex items-center justify-center gap-1.5 mt-4">
                <div className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400"></span>
                </div>
                <span className="text-[10px] text-gray-500">Only 2 open slots available</span>
              </div>
          </div>
        </div>

        {/* --- FOOTER 2 CALL (Links & Grid) --- */}
        <div className="relative z-20">
          <Footer2 />
        </div>

      </footer>
    </div>
  );
};

export default Footer;