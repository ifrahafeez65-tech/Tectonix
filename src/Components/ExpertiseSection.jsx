import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // Navigation hook
import bgImage from '../assets/Images/bg.png'; 

import { 
  ArrowUpRight, Layout, CreditCard, Globe, BarChart3, 
  Truck, ShoppingBag, Activity, CheckCircle2, Circle
} from 'lucide-react';

const ExpertiseSection = () => {
  const navigate = useNavigate();

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } 
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <section className="w-full py-20 px-4 md:px-10 bg-white font-sans overflow-hidden">
      <motion.div 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        variants={container}
        className="w-full max-w-[1440px] mx-auto mb-16 text-center md:text-left flex flex-col items-center md:items-start"
      >
        <motion.div variants={fadeUp} className="relative inline-block mb-4">
          <div className="absolute -top-1 -left-2 w-2 h-2 border-t-2 border-l-2 border-red-500"></div>
          <div className="absolute -bottom-1 -right-2 w-2 h-2 border-b-2 border-r-2 border-red-500"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-900 px-2">Our Expertise</span>
        </motion.div>
        
        <motion.h2 variants={fadeUp} className="text-2xl md:text-4xl font-bold text-[#1a1a1a] tracking-tight text-left">
          From ideas into high-impact solutions
        </motion.h2>
        <motion.h2 variants={fadeUp} className="text-2xl md:text-4xl font-bold text-[#94a3b8] tracking-tight text-left">
          That inspires and convert
        </motion.h2>
      </motion.div>

      <div className="w-full max-w-[1440px] mx-auto bg-[#f8f9fb] rounded-[50px] p-4 md:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={container}
            className="lg:col-span-4 bg-white rounded-[30px] p-8 flex flex-col items-center md:items-start text-center md:text-left relative overflow-hidden shadow-sm min-h-[420px]"
          >
            <div className="relative z-10 w-full text-left">
                <motion.h3 variants={fadeUp} className="text-[28px] font-bold text-gray-900 mb-3 leading-tight">
                    Mobile app architecture
                </motion.h3>
                <motion.p variants={fadeUp} className="text-slate-500 text-sm leading-relaxed max-w-full mb-6">
                    Native performance on iOS and Android using a single codebase. We build banking-grade applications.
                </motion.p>
            </div>
            <motion.div variants={fadeUp} className="mt-auto flex justify-center items-end">
              <img src={bgImage} className="w-[80%] max-h-[200px] h-auto object-contain translate-y-2" alt="Mobile architecture" />
            </motion.div>
          </motion.div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            <motion.div 
              initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={container}
              className="bg-white rounded-[40px] p-10 shadow-sm flex-1 text-center md:text-left flex flex-col items-center md:items-start"
            >
              <motion.h3 variants={fadeUp} className="text-2xl font-bold text-gray-900 mb-6 text-left">Web platforms & SaaS</motion.h3>
              <motion.div variants={container} className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                <Tag variants={fadeUp} icon={<Layout size={14}/>} label="SaaS" />
                <Tag variants={fadeUp} icon={<CreditCard size={14}/>} label="Fintech" />
                <Tag variants={fadeUp} icon={<Globe size={14}/>} label="Web Portals" />
                <Tag variants={fadeUp} icon={<BarChart3 size={14}/>} label="CRM" />
              </motion.div>
              <motion.p variants={fadeUp} className="text-gray-500 text-sm mb-6 text-left">We engineer web systems that handle heavy traffic.</motion.p>
              <motion.div variants={container} className="flex flex-wrap justify-center md:justify-start gap-2">
                <Tag variants={fadeUp} icon={<BarChart3 size={14}/>} label="Dashboards" />
                <Tag variants={fadeUp} icon={<Truck size={14}/>} label="Delivery" />
                <Tag variants={fadeUp} icon={<ShoppingBag size={14}/>} label="E-Commerce" />
                <Tag variants={fadeUp} icon={<Activity size={14}/>} label="HealthTech" />
              </motion.div>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }} variants={container}
              className="bg-white rounded-[40px] p-8 flex flex-col md:flex-row justify-between items-center shadow-sm"
            >
              <motion.button 
                onClick={() => navigate('/contact')}
                variants={fadeUp} 
                className="border border-gray-200 text-gray-800 px-6 py-3 rounded-full font-bold flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Book a call <ArrowUpRight size={18} className="text-gray-400" />
              </motion.button>
              <motion.div variants={container} className="w-full md:w-64 bg-gray-50 p-5 rounded-3xl border border-gray-100 mt-6 md:mt-0 text-left">
                <motion.h4 variants={fadeUp} className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Design Deliverables</motion.h4>
                <div className="space-y-2">
                  <DeliverableItem variants={fadeUp} label="User Journey Mapping" checked />
                  <DeliverableItem variants={fadeUp} label="Wireframing & Arch." checked />
                  <DeliverableItem variants={fadeUp} label="Figma Design Systems" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={container}
            className="lg:col-span-8 bg-white rounded-[40px] pt-6 px-10 shadow-sm flex flex-col items-center md:items-start text-center md:text-left overflow-hidden relative min-h-[280px]"
          >
            <div className="mb-4 w-full text-left">
              <motion.h3 variants={fadeUp} className="text-2xl font-bold text-gray-900 mb-2">Rapid MVP design & development.</motion.h3>
              <motion.p variants={fadeUp} className="text-gray-400 text-xs leading-relaxed max-w-xl mx-auto md:mx-0">
                Need to launch fast? We deliver functional Mobile or Web MVPs in 4-6 weeks to help you test the market.
              </motion.p>
            </div>
            <motion.div variants={fadeUp} className="w-full border-t border-x border-gray-100 rounded-t-[24px] bg-white flex h-full text-left">
                <div className="w-1/3 border-r border-gray-100 p-4">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 rounded-full bg-[#ff5f56] flex items-center justify-center text-white font-bold text-base leading-none">*</div>
                        <div>
                            <p className="text-[11px] font-bold text-gray-900">Marketo.</p>
                            <p className="text-[8px] text-gray-400">Ecom Solutions</p>
                        </div>
                    </div>
                </div>
                <div className="w-2/3 p-4">
                    <div className="flex gap-3 border-b border-gray-50 pb-1">
                        <span className="text-[8px] font-bold text-gray-800 border-b-2 border-black pb-1">All apps</span>
                        <span className="text-[8px] font-bold text-gray-300">Connected</span>
                    </div>
                </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={container}
            className="lg:col-span-4 bg-[#0d0d0d] rounded-[40px] p-8 text-white flex flex-col items-center md:items-start text-center md:text-left justify-between relative overflow-hidden min-h-[280px]"
          >
            <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 0.8px, transparent 0.8px)', backgroundSize: '18px 18px' }}></div>
            <motion.h3 variants={fadeUp} className="text-[22px] font-bold leading-[1.2] relative z-10 text-left">
              Enterprise Stability, Clean Architecture, <span className="text-gray-400">Unstoppable</span> <span className="text-gray-600">Growth</span>
            </motion.h3>
            <motion.button 
              onClick={() => navigate('/contact')}
              variants={fadeUp} 
              className="bg-white text-black pl-5 pr-1.5 py-1.5 rounded-full font-bold flex items-center gap-3 w-fit relative z-10 group text-xs transition-transform hover:scale-105 cursor-pointer"
            >
              Book a call 
              <span className="bg-gray-100 p-1.5 rounded-full group-hover:bg-gray-200 transition-colors">
                <ArrowUpRight size={14} />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Tag = ({ icon, label, variants }) => (
  <motion.div variants={variants} className="flex items-center gap-2 bg-[#f3f4f6] px-3 py-1.5 rounded-full text-gray-700 text-[11px] font-bold">
    {icon} {label}
  </motion.div>
);

const DeliverableItem = ({ label, checked, variants }) => (
  <motion.div variants={variants} className="flex items-center justify-between gap-2">
    <span className={`text-[11px] font-semibold ${checked ? 'text-gray-800' : 'text-gray-300'}`}>{label}</span>
    {checked ? <CheckCircle2 size={14} className="text-red-500" /> : <Circle size={14} className="text-gray-200" />}
  </motion.div>
);

export default ExpertiseSection;