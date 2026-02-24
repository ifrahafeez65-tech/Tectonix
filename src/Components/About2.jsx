import React from 'react';
import { motion } from 'framer-motion';
import founderImg from '../assets/Images/pic4.png'; // Founder ki image ka path

const About2 = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    // Padding-top (pt) ko kam kar diya gaya hai taaki spacing zyada na ho
    <section className="pt-8 pb-16 bg-white overflow-hidden">
      <div className="w-full flex flex-col items-center text-center">
        
        {/* --- Quote Icon (Red Brackets Style) --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-4"
        >
          <span className="text-[#ff4d4d] text-4xl font-serif">“</span>
        </motion.div>

        {/* --- Quote Text (Size Reduced) --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          className="max-w-4xl px-4"
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-[18px] md:text-[26px] font-bold leading-[1.4] tracking-tight text-[#111827]"
          >
            True innovation happens when engineering meets business strategy. 
            At Tectonix, we stop acting like 'vendors' and start acting like partners. 
            We treat your budget like our own, 
            <span className="text-[#d1d5db]"> and we only build products that are designed to generate real ROI.”</span>
          </motion.h2>
        </motion.div>

        {/* --- Author Profile (Spacing Reduced) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center gap-3 text-left"
        >
          {/* Profile Image */}
          <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100 shadow-sm">
            <img 
              src={founderImg} 
              alt="Taimoor Sikander" 
              className="w-full h-full object-cover grayscale"
            />
          </div>

          {/* Name and Title */}
          <div>
            <h4 className="text-base font-bold text-[#111827] leading-tight">
              Taimoor Sikander
            </h4>
            <p className="text-[12px] font-medium text-[#6b7280]">
              Founder & CEO, Tectonix
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About2;