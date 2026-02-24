import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Navigation ke liye import

const faqData = [
  {
    question: "Will I own the source code and Intellectual Property (IP)?",
    answer: "Absolutely. Upon final payment, 100% of the source code, design assets, and intellectual property rights are legally transferred to you. You are the sole owner of your platform, and we can even set up a code escrow for enterprise peace of mind."
  },
  {
    question: "Why do your MVPs start at $4,999 when freelancers charge less?",
    answer: "Our MVPs are engineered for scale, not just 'built'. You get a dedicated team, bank-grade security, and a product that can handle thousands of users from day one, whereas freelancer code often needs a complete rewrite to scale."
  },
  {
    question: "How often will I see progress? Will I be kept in the dark?",
    answer: "Transparency is our core. We work in 2-week sprints. You'll have access to a live staging environment and regular demo calls so you can see your product growing in real-time."
  },
  {
    question: "What happens after the app is launched? Do you disappear?",
    answer: "Not at all. We provide 30 days of hyper-care support post-launch for free. After that, we offer long-term maintenance retainers to help you scale and add new features."
  },
  {
    question: "What technology stack do you use and why?",
    answer: "We primarily use React Native, Flutter, and Node.js. This allows us to build high-performance, cross-platform apps quickly without compromising on the native experience."
  },
  {
    question: "My idea is unique. Will you sign a Non-Disclosure Agreement (NDA)?",
    answer: "Yes, we prioritize your privacy. We sign an NDA before any project-related discussions to ensure your intellectual property and business logic remain strictly confidential."
  }
];

const FaqSection2 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate(); // Hook initialize kiya

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" }
    })
  };

  return (
    <section className="bg-white py-10 px-4 md:px-10 overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700;900&display=swap');
        .font-satoshi { font-family: 'Satoshi', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* Main Container */}
      <div className="max-w-[1440px] mx-auto bg-[#F9FAFB] rounded-[15px] p-8 md:p-16 grid grid-cols-1 lg:grid-cols-[40%_60%] gap-10 items-start shadow-sm border border-gray-50">
        
        {/* --- LEFT SIDE: HEADING & CTA --- */}
        <div className="lg:sticky space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeInUp}
            className="flex flex-col items-center lg:items-start"
          >
            {/* FAQ Tag */}
            <div className="relative inline-block px-4 py-1 mb-3">
              <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#ff5c35]"></span>
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#ff5c35]"></span>
              <span className="font-inter font-medium text-[11px] tracking-widest text-black uppercase">FAQs</span>
            </div>

            <h2 className="font-satoshi font-bold text-[20px] md:text-[32px] tracking-[-1px] leading-[1.1] text-[#1a1a1a]">
              Have questions, <br />
              <span className="text-[#5b6478]">We got answers.</span>
            </h2>
            <p className="mt-4 font-inter font-normal text-[10px] md:text-[13px] text-[#5b6478] max-w-[280px] leading-relaxed mx-auto lg:mx-0">
              Everything you need to know about our process and results.
            </p>
          </motion.div>

          {/* Contact CTA Card */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeInUp}
            className="bg-[#FFFFFF] rounded-[20px] p-6 max-w-[320px] w-full shadow-sm border border-gray-100/50"
          >
            <h4 className="font-satoshi font-bold text-[18px] mb-2 text-[#1a1a1a]">Can't find it?</h4>
            <p className="font-inter text-[13px] text-[#5b6478] mb-4">
              Get in touch with our friendly support team!
            </p>
            <div className="flex justify-center lg:justify-start">
              <button 
                onClick={() => navigate('/contact')}
                className="flex items-center gap-2 bg-[#F9FAFB] border border-gray-100 px-5 py-2 rounded-full font-inter font-medium text-[13px] shadow-sm hover:shadow-md transition-all group cursor-pointer"
              >
                Contact us
                <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                  <ArrowUpRight size={10} className="text-black" />
                </div>
              </button>
            </div>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: ACCORDIONS --- */}
        <div className="space-y-0">
          {faqData.map((item, index) => (
            <motion.div
              key={index}
              initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index} variants={fadeInUp}
              className="w-full border-b border-gray-200/60 first:border-t"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
                className="w-full py-5 flex items-start justify-between text-left group transition-all"
              >
                <span className={`font-satoshi font-semibold text-[14px] md:text-[16px] tracking-tight leading-snug transition-colors ${activeIndex === index ? 'text-[#3d3c3c]' : 'text-[#1a1a1a]'}`}>
                  {item.question}
                </span>
                <span className="mt-1 shrink-0 bg-white p-1.5 rounded-lg border border-gray-100 group-hover:bg-gray-50 transition-colors">
                  {activeIndex === index ? (
                    <Minus size={16} className="text-black" />
                  ) : (
                    <Plus size={16} className="text-gray-400" />
                  )}
                </span>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="font-inter text-[12px] md:text-[13px] text-[#5b6478] leading-relaxed pb-5 pr-8">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FaqSection2;