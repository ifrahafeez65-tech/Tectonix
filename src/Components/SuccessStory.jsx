import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare } from 'lucide-react';

const SuccessResults = () => {
  const [index, setIndex] = useState(0);

  const testimonials = [
    { img: "53", name: "Samuel Abiola", role: "NEXUS GLOBAL", quote: "Communication was flawless with daily updates. It felt like an in-house partner." },
    { img: "47", name: "Sophie Miller", role: "PRODUCT LEAD", quote: "The UI/UX design transformed our brand identity. We finally look like a Global Enterprise." },
    { img: "11", name: "Alex Rivers", role: "TECH CEO", quote: "Their execution speed is unmatched. Truly a banking-grade engineering team." },
    { img: "64", name: "Sarah J.", role: "OPS MANAGER", quote: "Refactoring our system saved us thousands in server costs. Highly recommend." },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const getDirection = (i) => {
    const directions = [
      { x: -50, y: 0 }, 
      { x: 50, y: 0 },  
      { x: 0, y: -50 }, 
    ];
    return directions[i % 3];
  };

  return (
    <section className="w-full bg-white py-12 px-4 md:px-0 font-sans">
      
      {/* --- HEADER SECTION --- */}
      <div className="max-w-[1440px] w-full md:w-[90%] mx-auto text-center mb-10 flex flex-col items-center">
        <div className="relative inline-block px-3 py-1 mb-3">
          <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-red-500"></span>
          <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-red-500"></span>
          <span className="text-[9px] font-bold tracking-[0.2em] text-black uppercase">Our Impact</span>
        </div>
        <h2 className="text-2xl md:text-4xl font-bold text-[#1a1a1a] mb-1 tracking-tight">
          Solutions that drive growth
        </h2>
        <h2 className="text-2xl md:text-4xl font-bold  text-[#94a3b8] tracking-tight">
          Global Partner Success Stories
        </h2>
      </div>

      {/* --- MAIN GRAY WRAPPER --- */}
      <div className="max-w-[1440px] w-full md:w-[90%] mx-auto bg-[#f8f9fb] rounded-[24px] p-6 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Card */}
          <div className="lg:col-span-5 bg-white rounded-[20px] p-8 md:p-10 flex flex-col justify-between shadow-sm border border-gray-50 min-h-[480px]">
            <div>
              <h3 className="text-3xl font-semibold text-black mb-1">3X</h3>
              <p className="text-[10px] font-bold text-gray-400 mb-6 uppercase tracking-widest">Efficiency Improvement</p>
              
              {/* Badi Quotation Mark */}
              <span className="text-5xl text-red-500 font-serif block mb-0 leading-none">“</span>
              
              <p className="text-gray-500 text-[14px] leading-relaxed font-medium">
                "We had a strict deadline to launch our MVP. Tectonix didn't just meet it; they beat it. Their Flutter architecture saved us months of budget."
              </p>
            </div>
            <div className="flex items-center gap-3 mt-8">
              <img src="https://i.pravatar.cc/100?img=11" alt="Robert" className="w-10 h-10 rounded-full border border-gray-100" />
              <div>
                <p className="font-bold text-black text-[11px] uppercase tracking-wide">Robert Sterling</p>
                <p className="text-gray-400 text-[9px] font-bold uppercase tracking-tight">CEO, Logistics</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Top Right Card */}
            <div className="bg-white rounded-[20px] p-8 shadow-sm border border-gray-50 flex flex-col justify-center min-h-[180px]">
              <div className="flex items-center gap-3 mb-3">
                <h4 className="text-3xl font-semibold text-black tracking-tight">100%</h4>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Scale Readiness</span>
              </div>
              <p className="text-gray-500 text-[14px] font-medium leading-relaxed">
                "Our backend was crashing under load. Tectonix refactored the code and optimized our database infrastructure to handle thousands of concurrent transactions perfectly."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[0, 1].map((offset) => {
                const itemIndex = (index + offset) % testimonials.length;
                const isInitial = index === 0;
                return (
                  <div key={offset} className="relative rounded-[20px] min-h-[280px] overflow-hidden bg-white shadow-sm border border-gray-100">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={itemIndex}
                        initial={{ ...getDirection(itemIndex + offset), opacity: 0 }}
                        animate={{ x: 0, y: 0, opacity: 1, backgroundColor: isInitial ? "#ffffff" : "#121212"}}
                        exit={{ opacity: 0, transition: { duration: 0.3 } }}
                        transition={{ duration: 0.7, ease: "circOut" }}
                        className="absolute inset-0 p-8 flex flex-col justify-between"
                      >
                        <div>
                          {/* Badi Quotation Mark */}
                          <span className="text-5xl text-red-500 font-serif block mb-0 leading-none">“</span>
                          
                          <p className={`text-[13px] leading-relaxed font-medium ${isInitial ? "text-gray-500" : "text-gray-300"}`}>
                            {testimonials[itemIndex].quote}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 mt-6">
                          <img src={`https://i.pravatar.cc/100?img=${testimonials[itemIndex].img}`} className={`w-9 h-9 rounded-full border ${isInitial ? "border-gray-200" : "border-gray-800"}`} alt="author" />
                          <div>
                            <p className={`text-[11px] font-bold uppercase ${isInitial ? "text-black" : "text-white"}`}>{testimonials[itemIndex].name}</p>
                            <p className={`text-[8px] font-bold uppercase ${isInitial ? "text-gray-400" : "text-gray-500"}`}>{testimonials[itemIndex].role}</p>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* --- FOOTER (Outside Gray Div) --- */}
      <div className="max-w-[1440px] w-full md:w-[90%] mx-auto mt-8 flex flex-col md:flex-row items-center justify-start gap-6 md:gap-10">
        <p className="text-[#5b6478] text-[14px] font-medium">
          1500 satisfied clients love our services
        </p>

        <div className="flex items-center gap-3">
          <div className="w-[48px] h-[48px] rounded-full border border-gray-200/60 flex items-center justify-center bg-white shadow-sm">
            <MessageSquare size={18} className="text-[#2d3748] fill-[#2d3748]" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <div className="flex text-[#1a1a1a]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={13} fill="currentColor" stroke="none" />
                ))}
              </div>
              <span className="font-bold text-[#1a1a1a] text-[14px]">4.9</span>
            </div>
            <p className="text-[#5b6478] text-[12px] font-medium leading-none mt-1">
              Based on 1.5k reviews
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default SuccessResults;