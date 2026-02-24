import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const processSteps = [
  {
    id: "01",
    title: "Discovery & Feasibility",
    description: "We dive deep into your business logic. We define the user persona, map the features, and validate technical feasibility before writing a single line of code."
  },
  {
    id: "02",
    title: "Architecture & UI/UX",
    description: "We build the visual prototype in Figma and design the database schema. You see exactly how the app will look and function before development begins."
  },
  {
    id: "03",
    title: "Agile Development",
    description: "We code in 2-week sprints. You get regular updates and a testable version of the app every fortnight, so there are never any surprises."
  },
  {
    id: "04",
    title: "Rigorous Testing & QA",
    description: "We stress-test the system for security, speed, and bugs. We ensure your app works flawlessly on iOS, Android, and Web under heavy load."
  },
  {
    id: "05",
    title: "Launch & Partnership",
    description: "We deploy your product and transfer full code ownership. But we don't just leave; we provide 30 days of hyper-care support and offer long-term retainers to help you scale."
  }
];

const ProcessSection = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-24"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700&display=swap');
      `}</style>

      {/* items-center added for mobile, items-start for desktop */}
      <div className="flex flex-col md:flex-row items-center md:items-start max-w-360 mx-auto px-6 md:px-16 relative min-h-screen">
        
        {/* LEFT SIDE - Added text-center and items-center for mobile */}
        <div className="w-full md:w-[45%] md:sticky md:top-24 self-start mb-16 md:mb-0 lg:pl-15.75 z-30 flex flex-col items-center md:items-start text-center md:text-left">
          
          <div className="relative inline-block px-4 py-1 mb-6">
            <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#ff5c35]"></span>
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#ff5c35]"></span>
            <span
              className="font-medium text-[12px] tracking-widest text-black uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Our process
            </span>
          </div>

          <h2
            className="font-bold text-[38px] md:text-[42px] tracking-[-2px] leading-[1.1] text-[#1a1a1a]"
            style={{ fontFamily: "'Satoshi', sans-serif" }}
          >
            The Tectonix <br />
            <span className="text-[#5b6478]">Execution Roadmap.</span>
          </h2>

          <p
            className="mt-5 font-normal text-[15px] md:text-[16px] tracking-[-0.5px] text-[#5b6478] max-w-[320px] leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            A transparent, agile process designed to move from "Rough Idea" to "Market Leader" without the chaos.
          </p>
        </div>

        {/* PROGRESS LINE */}
        <div className="hidden md:flex flex-col items-center relative w-15 self-stretch">
          <div className="absolute top-0 bottom-0 w-px bg-gray-100"></div>
          <motion.div
            className="absolute top-0 w-[1.5px] bg-[#ff5c35] origin-top z-10"
            style={{ scaleY, height: '100%' }}
          />
        </div>

        {/* RIGHT SIDE - Added flex flex-col items-center for mobile centering */}
        <div className="w-full md:w-[50%] md:pr-4 space-y-16 pb-10 flex flex-col items-center md:items-start">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.6 }}
              className="relative flex flex-col items-center md:items-start text-center md:text-left w-full"
            >
              {/* Number Circle - md:absolute keeps it on line for desktop, static centers it for mobile */}
              <div className="md:absolute static mb-4 md:mb-0 md:-left-12 md:-top-1 top-0 w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center z-20 shadow-sm">
                <span
                  className="font-bold text-[13px] text-black"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {step.id}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <h3
                  className="font-bold text-[24px] tracking-[-1px] text-[#1a1a1a] flex items-center justify-center md:justify-start gap-4"
                  style={{ fontFamily: "'Satoshi', sans-serif" }}
                >
                  {step.title}
                  {/* Decorative span hidden on mobile for cleaner centering */}
                  <span className="hidden md:block w-2 h-2 border-t border-r border-[#ff5c35] opacity-20"></span>
                </h3>

                <p
                  className="font-normal text-[15px] tracking-[-0.3px] text-[#5b6478] leading-relaxed max-w-lg"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;