import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

// Local images path
import pic1 from '../assets/Images/pic4.png';
import pic2 from '../assets/Images/pic5.png';
import pic3 from '../assets/Images/pic6.png';

const About3 = () => {
  const teamMembers = [
    { name: "Taimoor Sikander", role: "Founder, CEO", img: pic1 },
    { name: "Zain ul Irfan", role: "Chief Marketing Officer", img: pic2 },
    { name: "Uzair Qamar", role: "CTO, Lead Developer", img: pic3 }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="pt-8 pb-16 bg-white overflow-hidden">
      <div className="w-full">
        
        {/* --- Header Section (Mobile Centered) --- */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
          {/* text-center (mobile) and md:text-left (desktop) added */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="relative px-6 py-1.5 mb-4">
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#ff4d4d]"></div>
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#ff4d4d]"></div>
              <span className="text-[12px] font-semibold tracking-tight text-[#333]">Our team</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#111827]">Meet the team</h2>
          </div>
          
          {/* text-center (mobile) and md:text-left (desktop) added */}
          <p className="max-w-md text-[13px] md:text-sm text-gray-500 leading-relaxed text-center md:text-left mx-auto md:mx-0">
            We're a team of designers, strategists, and builders driven by curiosity and craft. Every project we take on is powered by collaboration, diverse perspectives, and a shared mission to deliver real results.
          </p>
        </div>

        {/* --- Team Cards Container --- */}
        <div className="bg-[#f9fafb] rounded-[3rem] p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="bg-white rounded-[2.5rem] p-2 shadow-sm group transition-all duration-300"
              >
                {/* Image Div - Width/Height Reduced as per previous request */}
                <div className="relative overflow-hidden rounded-[2rem] mt-2 mb-5 aspect-square bg-gray-100 w-[90%] mx-auto">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale transition-all duration-700 ease-in-out group-hover:grayscale-0"
                  />
                  
                  {/* Social Icons Overlay */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full flex gap-4 text-white">
                      <Facebook size={14} className="cursor-pointer hover:text-[#ff4d4d] transition-colors" />
                      <Instagram size={14} className="cursor-pointer hover:text-[#ff4d4d] transition-colors" />
                      <Linkedin size={14} className="cursor-pointer hover:text-[#ff4d4d] transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Text Section (Already centered) */}
                <div className="text-center pb-4">
                  <h4 className="text-[18px] font-bold text-[#111827]">{member.name}</h4>
                  <p className="text-[13px] font-medium text-[#9ca3af]">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About3;