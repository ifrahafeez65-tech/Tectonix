import React from 'react';
import { motion } from 'framer-motion';

// Local images path
import pic1 from '../assets/Images/pic1.png';
import pic2 from '../assets/Images/pic2.png';
import pic3 from '../assets/Images/pic3.png';

const About1 = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      /* CHANGE: relative aur overflow-hidden yahan ensure kiya hai */
      className="relative py-20 bg-white overflow-hidden"
    >
      {/* --- NEW: Dot Grid Background Pattern --- */}
      <div className="absolute inset-0 z-0 opacity-[0.4]" 
        style={{ 
          backgroundImage: `radial-gradient(#d1d5db 1px, transparent 1px)`, 
          backgroundSize: '24px 24px' 
        }}>
      </div>

      {/* CHANGE: Content ko z-10 diya taaki dots ke upar rahe */}
      <div className="relative z-10 w-full">
        
        {/* --- Top Text Content --- */}
        <div className="text-center mb-16 px-4">
          <motion.div variants={fadeInUp} className="flex justify-center mb-6">
            <div className="relative px-6 py-2">
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#ff4d4d]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#ff4d4d]"></div>
              <span className="text-[13px] font-medium tracking-tight text-[#4b5563] font-sans">
                About us
              </span>
            </div>
          </motion.div>

          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-[#111827] leading-tight tracking-tight">
            We take pride in delivering
          </motion.h2>
          <motion.h3 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-[#6b7280] leading-tight tracking-tight">
            Exceptional results
          </motion.h3>

          <motion.p variants={fadeInUp} className="max-w-2xl mx-auto mt-6 text-sm md:text-base text-[#6b7280] leading-relaxed font-normal">
            We help businesses across all industries innovate and scale. With a focus on modern design and robust architecture, we build the digital foundation your company needs to thrive in a competitive market.
          </motion.p>
        </div>

        {/* --- Image Grid Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch px-4">
          <motion.div variants={fadeInUp} className="w-full">
            <img 
              src={pic1} 
              alt="Main Feature" 
              className="w-full h-[250px] md:h-[650px] object-cover object-top rounded-[2.5rem] md:rounded-[40px] grayscale transition-all duration-700 hover:grayscale-0"
            />
          </motion.div>

          <div className="flex flex-col gap-6">
            <motion.div variants={fadeInUp} className="w-full">
              <img 
                src={pic2} 
                alt="Secondary" 
                className="w-full h-[250px] md:h-[313px] object-cover rounded-[2.5rem] md:rounded-[40px] grayscale transition-all duration-700 hover:grayscale-0"
              />
            </motion.div>

            <motion.div variants={fadeInUp} className="w-full">
              <img 
                src={pic3} 
                alt="Tertiary" 
                className="w-full h-[250px] md:h-[313px] object-cover rounded-[2.5rem] md:rounded-[40px] grayscale transition-all duration-700 hover:grayscale-0"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About1;