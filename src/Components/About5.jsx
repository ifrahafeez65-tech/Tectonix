import React from 'react';
import { motion } from 'framer-motion';
import { Frown, Smile, XCircle, Users, Layers, Code2, ShieldCheck, Handshake, Eye } from 'lucide-react';

const About5 = () => {
  const traditionalList = [
    "Your project is secretly handed off to junior interns or cheap subcontractors.",
    "Spaghetti Code & Bugs",
    "Messy, undocumented code that breaks when you try to add new features.",
    "Once they get paid, they vanish, leaving you with no support.",
    "Disappear After Launch",
    "Hidden Costs & Delays"
  ];

  const tectonixList = [
    { text: "Work directly with the same senior engineers who educate 100k+ developers on YouTube.", icon: <Users size={16} /> },
    { text: "Scalable Architecture", icon: <Layers size={16} /> },
    { text: "Clean, documented Flutter & Node.js code built to handle millions of users from Day 1.", icon: <Code2 size={16} /> },
    { text: "We provide post-launch support, server monitoring, and scaling strategies.", icon: <ShieldCheck size={16} /> },
    { text: "Long-Term Partnership", icon: <Handshake size={16} /> },
    { text: "Transparent Delivery", icon: <Eye size={16} /> }
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.1, // Har element ke darmiyan gap
        delayChildren: 0.2    // Component viewport mein aane ke kitni der baad shuru ho
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    // initial="hidden" whileInView="visible" ensures animation triggers on scroll
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }} // 20% visible hone par trigger hoga
      variants={containerVariants}
      className="pt-2 pb-16 bg-white overflow-hidden"
    >
      <div className="w-full">
        
        {/* --- Header Section --- */}
        <motion.div variants={itemVariants} className="text-center mb-10 px-4">
          <div className="flex justify-center mb-4">
            <div className="relative px-6 py-1.5">
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#ff4d4d]"></div>
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#ff4d4d]"></div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#797F8E]">Why us</span>
            </div>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0F1115] mb-3">Why work with us?</h2>
          <p className="text-[13px] md:text-[14px] text-[#797F8E]">Find out why Tectonix is better than most agencies.</p>
        </motion.div>

        {/* --- Comparison Container --- */}
        <div className="bg-[#f9fafb] rounded-[2.5rem] p-4 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            
            {/* Left Side: Traditional Agencies */}
            <motion.div 
              variants={itemVariants}
              className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-8 justify-center md:justify-start">
                <Frown className="text-[#9ca3af]" size={20} />
                <h3 className="text-[16px] md:text-[18px] font-bold text-[#797F8E]">Traditional Agencies / Freelancers</h3>
              </div>
              
              <div className="space-y-5">
                {traditionalList.map((line, index) => (
                  <motion.div key={index} variants={itemVariants} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0">
                    <XCircle className="text-[#9ca3af] mt-0.5 shrink-0" size={15} />
                    <p className="text-[12px] md:text-[13px] text-[#797F8E] leading-relaxed font-medium">{line}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Side: Tectonix Digital */}
            <motion.div 
              variants={itemVariants}
              className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-8 justify-center md:justify-start">
                <Smile className="text-[#0F1115]" size={20} />
                <h3 className="text-[16px] md:text-[18px] font-bold text-[#0F1115]">Tectonix Digital</h3>
              </div>
              
              <div className="space-y-5">
                {tectonixList.map((line, index) => (
                  <motion.div key={index} variants={itemVariants} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0">
                    <span className="text-[#ff4d4d] mt-0.5 shrink-0">{line.icon}</span>
                    <p className="text-[12px] md:text-[13px] text-[#0F1115] leading-relaxed font-bold">{line.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </motion.section>
  );
};

export default About5;