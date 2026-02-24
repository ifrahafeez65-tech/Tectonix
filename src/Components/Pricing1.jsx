import React from 'react';
import { motion } from 'framer-motion';

const Pricing1 = () => {
  // Animation Variants for 1-by-1 appearance
  const fadeInUp = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer}
      /* 
         my-20: Mobile par top/bottom margin
         lg:my-40: Large screen par zyada top/bottom margin
         py-16: Padding taake content background ke andar rahe
      */
      className="relative my-10 lg:my-20 py-16 bg-white overflow-hidden"
    >
      {/* --- Dot Grid Background Pattern --- */}
      <div className="absolute inset-0 z-0 opacity-[0.3]" 
        style={{ 
          backgroundImage: `radial-gradient(#d1d5db 1px, transparent 1px)`, 
          backgroundSize: '24px 24px' 
        }}>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center text-center px-4">
        
        {/* --- Badge with Red Corners --- */}
        <motion.div variants={fadeInUp} className="flex justify-center mb-5">
          <div className="relative px-6 py-1.5">
            <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#ff4d4d]"></div>
            <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#ff4d4d]"></div>
            
            <span className="text-[12px] font-medium tracking-tight text-[#4b5563]">
              Pricing plans
            </span>
          </div>
        </motion.div>

        {/* --- Headings --- */}
        <motion.h2 
          variants={fadeInUp} 
          className="text-[26px] md:text-[42px] font-bold text-[#111827] leading-tight tracking-tight"
        >
          Flexible Pricing built to
        </motion.h2>
        
        <motion.h3 
          variants={fadeInUp} 
          className="text-[26px] md:text-[42px] font-bold text-[#6b7280] leading-tight tracking-tight"
        >
          Scale Businesses
        </motion.h3>

        {/* --- Sub-description --- */}
        <motion.p 
          variants={fadeInUp} 
          className="max-w-md mx-auto mt-6 text-[14px] md:text-[15px] text-[#6b7280] leading-relaxed font-normal"
        >
          Choose from tailored packages that fits your business goals and timeline.
        </motion.p>

      </div>
    </motion.section>
  );
};

export default Pricing1;