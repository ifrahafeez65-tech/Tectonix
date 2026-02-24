import React from 'react';
import { motion } from 'framer-motion';

const ImpactSection = () => {
  const stats = [
    {
      number: "126,000+",
      title: "Developers Trained",
      description: "We don't just follow standards; we set them for the global Flutter community."
    },
    {
      number: "100%",
      title: "Delivery Rate",
      description: "Every project is delivered on time, on budget, and completely bug-free."
    },
    {
      number: "50+",
      title: "Enterprise Deployments",
      description: "Shipped complex solutions across Logistics, Fintech, and E-Commerce sectors."
    }
  ];

  return (
    <section className="w-full py-20 bg-white flex flex-col items-center overflow-hidden">
      
      {/* Top Impact Label with Animation */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mb-6"
      >
        <div className="absolute -top-1.5 -left-2 w-2 h-2 border-t-2 border-l-2 border-red-500"></div>
        <div className="absolute -bottom-1.5 -right-2 w-2 h-2 border-b-2 border-r-2 border-red-500"></div>
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-900 px-2">
          Impact
        </span>
      </motion.div>

      {/* Main Heading Animation */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] tracking-tight">
          We master the complexity,
        </h2>
        <h2 className="text-3xl md:text-4xl font-bold text-[#94a3b8] tracking-tight mt-1">
          and guarantee scale.
        </h2>
      </motion.div>

      {/* Stats Cards Grid (Appears 1 by 1) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-6xl">
        {stats.map((stat, index) => (
          <motion.div 
            key={index} 
            // 1-by-1 appearing logic
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.3 }}
            // index * 0.2 se har card thori der baad aayega
            transition={{ 
              duration: 0.8, 
              delay: index * 0.2, 
              ease: [0.21, 0.47, 0.32, 0.98] 
            }}
            // Hover effect hata diya gaya hai (Static card)
            className="bg-[#f8fafc] p-8 rounded-[32px] flex flex-col justify-between min-h-[220px] border border-slate-50 shadow-sm"
          >
            <div>
              <h3 className="text-4xl font-bold text-[#1a1a1a] mb-3 tracking-tighter">
                {stat.number}
              </h3>
              <h4 className="text-base font-bold text-gray-500 mb-4 tracking-tight">
                {stat.title}
              </h4>
            </div>
            <p className="text-[#64748b] leading-relaxed text-[13px] font-medium">
              {stat.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ImpactSection;