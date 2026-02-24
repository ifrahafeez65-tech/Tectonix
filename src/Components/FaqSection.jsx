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

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate(); // Hook initialize kiya

  // Animation Variant
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" }
    })
  };

  return (
    <section className="bg-white py-20 px-6 md:px-16 overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700;900&display=swap');
        .font-satoshi { font-family: 'Satoshi', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[40%_60%] gap-10 md:gap-9 items-start">
        
        {/* --- LEFT SIDE: HEADING & CTA --- */}
        <div className="lg:sticky space-y-8 ">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeInUp}
          >
            {/* FAQ Tag */}
            <div className="relative inline-block px-4 py-1 mb-3">
              <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#ff5c35]"></span>
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#ff5c35]"></span>
              <span className="font-inter font-medium text-[12px] tracking-widest text-black uppercase">FAQs</span>
            </div>

            <h2 className="font-satoshi font-bold text-[20px] md:text-[34px] tracking-[-1.5px] leading-[1.1] text-[#1a1a1a]">
              Have questions, <br />
              <span className="text-[#5b6478]">We got answers.</span>
            </h2>
            <p className="mt-5 font-inter font-normal text-[10px] md:text-[13px] text-[#5b6478] max-w-[320px] leading-relaxed">
              Everything you need to know about our process, and how we deliver results.
            </p>
          </motion.div>

          {/* Contact CTA Card */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeInUp}
            className="bg-[#f8f9fa] rounded-[20px] p-4 max-w-[390px]"
          >
            <h4 className="font-satoshi font-bold text-[20px] mb-2 text-[#1a1a1a]">Can't find your answer?</h4>
            <p className="font-inter text-[14px] text-[#5b6478] mb-2">
              Get in touch with our support team, they are friendly!
            </p>
            {/* Added onClick to navigate to contact page */}
            <button 
              onClick={() => navigate('/contact')}
              className="flex items-center gap-2 bg-white border border-gray-100 px-6 py-2.5 rounded-full font-inter font-medium text-[14px] shadow-sm hover:shadow-md transition-all group cursor-pointer"
            >
              Contact us
              <div className="w-5 h-5 bg-gray-50 rounded-full flex items-center justify-center transition-colors group-hover:bg-gray-100">
                <ArrowUpRight size={12} className="text-black" />
              </div>
            </button>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: ACCORDIONS --- */}
        <div className="space-y-0">
          {faqData.map((item, index) => (
            <motion.div
              key={index}
              initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index} variants={fadeInUp}
              className="w-[95%] border-b border-gray-100 first:border-t"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
                className="w-[90%] py-6 flex items-start justify-between text-left group transition-all"
              >
                <span className={`font-satoshi font-semibold text-[14px] md:text-[16px] tracking-tight leading-snug transition-colors ${activeIndex === index ? 'text-[#3d3c3c]' : 'text-[#1a1a1a]'}`}>
                  {item.question}
                </span>
                <span className=" mt-1 shrink-0 bg-[#f8f9fa] p-1.5 rounded-lg group-hover:bg-gray-100 transition-colors">
                  {activeIndex === index ? (
                    <Minus size={18} className="text-black" />
                  ) : (
                    <Plus size={18} className="text-gray-400" />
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
                    <p className="font-inter text-[12px] md:text-[13px] text-[#5b6478] leading-relaxed pb-4 pr-10">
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

export default FaqSection;