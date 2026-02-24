import React from 'react';
import { motion } from 'framer-motion';

// Local images path
import pic10 from '../assets/pic7.png'; 
import pic11 from '../assets/Images/pic8.png';
import pic12 from '../assets/Images/pic9.png';

const Pricing2 = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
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
      className="pb-16 bg-white overflow-hidden"
    >
      {/* Grid wrapper with side margins and smaller gap */}
      <div className="w-[94%] md:w-[92%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        
        {/* --- Card 1: 8X Heading --- */}
        <motion.div variants={fadeInUp} className="border border-gray-100 rounded-[2rem] p-5 md:p-7 flex flex-col bg-white shadow-sm hover:border-gray-200 transition-all">
          <div className="mb-2">
            <h2 className="text-[22px] md:text-[28px] font-bold text-[#0F1115] leading-[1.1]">
              8X <span className="font-semibold text-[#797F8E] text-[16px] md:text-[20px]">Increase in conversion rate</span>
            </h2>
          </div>
          
          <span className="text-[#ff4d4d] text-3xl font-serif block mb-1">“</span>
          <p className="text-[12px] md:text-[13px] text-[#797F8E] leading-relaxed mb-4 italic">
            "We needed a modern, high-converting website, and the Bravio team delivered beyond expectations. Their design and SEO expertise helped us increase conversion rate by 800%."
          </p>
          
          <div className="flex items-center justify-between pt-3 border-t border-gray-50">
            <div className="flex items-center gap-2">
              {/* FIXED: Removed grayscale */}
              <img src={pic10} alt="User" className="w-9 h-9 rounded-full object-cover" />
              <div>
                <h4 className="text-[13px] font-bold text-[#0F1115] leading-tight">David Callahan</h4>
                <p className="text-[10px] text-[#797F8E]">Marketing Director, Spotify</p>
              </div>
            </div>
            <div className="w-4 h-4 text-[#797F8E] opacity-30">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.49 17.306c-.215.353-.673.465-1.026.25-2.85-1.742-6.438-2.136-10.665-1.17-.404.093-.808-.16-.9-.564-.093-.404.16-.808.564-.9 4.636-1.06 8.588-.616 11.776 1.332.353.215.465.673.25 1.026zm1.464-3.26c-.27.44-.847.583-1.287.313-3.262-2.004-8.23-2.585-12.086-1.414-.495.15-1.018-.13-1.168-.624-.15-.495.13-1.018.624-1.168 4.41-1.338 9.894-.685 13.604 1.595.44.27.583.847.313 1.287zm.126-3.41c-3.913-2.324-10.366-2.54-14.126-1.398-.6.182-1.236-.16-1.418-.76-.182-.6.16-1.236.76-1.418 4.318-1.31 11.446-1.053 15.955 1.625.54.32.72 1.013.4 1.553-.32.54-1.013.72-1.553.4z"/></svg>
            </div>
          </div>
        </motion.div>

        {/* --- Card 2 --- */}
        <motion.div variants={fadeInUp} className="border border-gray-100 rounded-[2rem] p-5 md:p-7 flex flex-col bg-white shadow-sm hover:border-gray-200 transition-all">
          <span className="text-[#ff4d4d] text-3xl font-serif block mb-1">“</span>
          <p className="text-[12px] md:text-[13px] text-[#797F8E] leading-relaxed mb-4 italic">
            "From branding to website design, every detail was meticulously handled. The team’s expertise helped us launch faster, and the results have been phenomenal! Highly recommend."
          </p>
          
          <div className="flex items-center gap-2 pt-3 border-t border-gray-50">
            {/* FIXED: Removed grayscale */}
            <img src={pic11} alt="User" className="w-9 h-9 rounded-full object-cover" />
            <div>
              <h4 className="text-[13px] font-bold text-[#0F1115] leading-tight">Sarah Mitchell</h4>
              <p className="text-[10px] text-[#797F8E]">Marketing Director, Google</p>
            </div>
          </div>
        </motion.div>

        {/* --- Card 3 --- */}
        <motion.div variants={fadeInUp} className="border border-gray-100 rounded-[2rem] p-5 md:p-7 flex flex-col bg-white shadow-sm hover:border-gray-200 transition-all">
          <span className="text-[#ff4d4d] text-3xl font-serif block mb-1">“</span>
          <p className="text-[12px] md:text-[13px] text-[#797F8E] leading-relaxed mb-4 italic">
            "We needed a modern, high-converting website, and the Bravio team delivered beyond expectations. Their design and SEO expertise helped us increase conversion rate by 800%."
          </p>
          
          <div className="flex items-center gap-2 pt-3 border-t border-gray-50">
            {/* FIXED: Removed grayscale */}
            <img src={pic12} alt="User" className="w-9 h-9 rounded-full object-cover" />
            <div>
              <h4 className="text-[13px] font-bold text-[#0F1115] leading-tight">Danielle Reyes</h4>
              <p className="text-[10px] text-[#797F8E]">Founder, Ember & Co</p>
            </div>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Pricing2;