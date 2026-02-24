import React from 'react';
import { motion } from 'framer-motion';

// Local images path
import pic7 from '../assets/pic7.png';
import pic8 from '../assets/Images/pic8.png';
import pic9 from '../assets/Images/pic9.png';

const About4 = () => {
  const awards = [
    { name: "YouTube Silver Creator Award", desc: "Official recognition from Google for surpassing 100,000+ subscribers and educating the global developer community.", year: "2024" },
    { name: "Top Rated Plus Excellence", desc: "Awarded for maintaining a 100% Client Satisfaction Score across 50+ Enterprise projects.", year: "2023" },
    { name: "Best Mobile Architecture", desc: "Honored for engineering high-performance, banking-grade Flutter applications for Fintech.", year: "2023" },
    { name: "Startup Impact Award", desc: "Recognized for helping founders scale from \"Idea\" to \"Market Leader\" with scalable tech stacks.", year: "2022" },
  ];

  const testimonials = [
    { text: "\"Our previous dev team left us with a crashing app and spaghetti code. Tectonix took over, refactored the entire backend in Node.js, and launched our MVP in just 6 weeks.\"", name: "James Sterling", role: "Founder, SkyRose Media", img: pic7 },
    { text: "\"We needed a complex custom wallet system to bypass high App Store fees. Tectonix engineered a secure credit logic that saved us 30% in revenue immediately.\"", name: "Sarah Jenkins", role: "CEO, FinCore Solutions", img: pic8 },
    { text: "\"I was worried about outsourcing, but Tectonix felt like an in-house team. They understood our business model and delivered a banking-grade application ahead of schedule.\"", name: "Michael Adebayo", role: "Co-Founder, FanArch", img: pic9 },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="pt-4 pb-16 bg-white overflow-hidden">
      <div className="w-full">
        
        {/* --- Awards Section --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={container}
          className="mb-12"
        >
          {/* Top Heading Centered for Mobile */}
          <motion.div variants={item} className="flex flex-col items-center md:items-start text-center md:text-left mb-8">
            <div className="relative px-3 py-1.5 mb-6">
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#ff4d4d]"></div>
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#ff4d4d]"></div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#797F8E]">Achievements</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0F1115]">Awards</h2>
          </motion.div>

          {/* Table Headers (Hidden on Mobile) */}
          <motion.div variants={item} className="hidden md:grid grid-cols-12 pb-3 border-b border-gray-100 text-[11px] font-bold uppercase tracking-widest text-[#797F8E]">
            <div className="col-span-4">Name of the award</div>
            <div className="col-span-6">Description</div>
            <div className="col-span-2 text-right">Year</div>
          </motion.div>

          {/* Award Rows - CENTERED on Mobile */}
          {awards.map((award, index) => (
            <motion.div 
              key={index} 
              variants={item}
              className="grid grid-cols-1 md:grid-cols-12 py-6 border-b border-gray-50 items-center md:items-start gap-3 md:gap-0 text-center md:text-left"
            >
              <div className="md:col-span-4 text-[16px] font-bold text-[#0F1115]">
                {award.name}
              </div>
              <div className="md:col-span-6 text-[13px] text-[#797F8E] leading-relaxed md:pr-8">
                {award.desc}
              </div>
              <div className="md:col-span-2 text-[14px] font-bold text-[#0F1115] text-center md:text-right">
                {award.year}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Testimonials Grid --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={container}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              variants={item}
              className="border border-gray-100 rounded-[1.5rem] p-6 flex flex-col justify-between hover:border-gray-200 transition-all duration-300 min-h-0 md:min-h-[260px]"
            >
              <div className="text-center md:text-left">
                <span className="text-[#ff4d4d] text-3xl font-serif leading-none block mb-3">“</span>
                <p className="text-[13px] text-[#797F8E] leading-relaxed mb-6 italic">
                  {testimonial.text}
                </p>
              </div>
              
              <div className="flex items-center justify-center md:justify-start gap-3">
                <img 
                  src={testimonial.img} 
                  alt={testimonial.name} 
                  className="w-10 h-10 rounded-full object-cover grayscale" 
                />
                <div className="text-left">
                  <h4 className="text-[14px] font-bold text-[#0F1115] leading-tight">{testimonial.name}</h4>
                  <p className="text-[11px] text-[#797F8E] font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About4;