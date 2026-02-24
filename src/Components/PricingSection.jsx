import React, { useState } from 'react';
import { motion } from 'framer-motion'; 
import { useNavigate } from 'react-router-dom'; // Navigation ke liye import
import { 
  Check, Rocket, Zap, Shield, Info, ArrowUpRight, Globe, 
  Smartphone, Layout, UserCircle, Sparkles, Database, Store, Clock,
  Users, Code2, Calendar, Cpu, Infinity, RefreshCw, FileLock2,
  Brain, BarChart3, CreditCard, HeartPulse
} from 'lucide-react';

const PricingSection = () => {
  const [isAccelerated, setIsAccelerated] = useState(false);
  const [isMarketingAdded, setIsMarketingAdded] = useState(false); // Naya state add kiya
  const navigate = useNavigate(); // Hook initialize kiya

  // Animation variants
  const fadeInVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  };

  return (
    <div className="w-full py-12 md:py-20 font-inter overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700;900&display=swap');
                 
        .font-satoshi { font-family: 'Satoshi', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }

        @keyframes blink-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.9); }
        }
        .animate-blink {
          animation: blink-dot 1.5s ease-in-out infinite;
        }
      `}</style>

      {/* --- GRAY CONTAINER --- */}
      <section className="bg-[#f8f9fa] py-10 md:py-16 px-4 md:px-4 lg:px-10 w-[100%] md:w-[90%] mx-auto overflow-hidden rounded-[40px]">
        
        {/* --- PRICING CARDS GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-start">
          
          {/* COLUMN 1: MVP Card */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeInVariant}
            className="flex flex-col gap-6"
          >
            <div className="bg-white border border-gray-100 rounded-[20px] p-5 md:p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow text-left">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mb-4">
                <Rocket className="w-5 h-5 text-gray-700" />
              </div>
              <h3 className="font-satoshi font-bold text-[22px] text-[#1a1a1a] mb-2">MVP Launchpad</h3>
              <p className="text-[13px] text-[#5b6478] mb-5 leading-relaxed">
                Rapidly validate ideas with a native mobile build.
              </p>
              <div className="mb-5">
                {/* Price dynamic ho gayi hai yahan */}
                <span className="font-satoshi font-bold text-[28px] text-[#1a1a1a]">
                    {isMarketingAdded ? '$5999+' : '$4999+'}
                </span>
                <span className="text-[13px] text-gray-400 ml-2">Fixed</span>
              </div>
              <hr className="mb-5 border-gray-50" />
              <ul className="space-y-3 mb-6">
                <PricingFeature icon={<Smartphone size={14}/>} text="Native iOS & Android App" />
                <PricingFeature icon={<Layout size={14}/>} text="Super Admin Panel (CMS)" />
                <PricingFeature icon={<UserCircle size={14}/>} text="User Authentication & Database" />
                <PricingFeature icon={<Zap size={14}/>} text="Essential Integrations" />
                <PricingFeature icon={<Sparkles size={14}/>} text="Standard UI/UX Kit" hasInfo />
                <PricingFeature icon={<Database size={14}/>} text="Firebase Backend Setup" />
                <PricingFeature icon={<Store size={14}/>} text="App/Play Store Submission" />
                <PricingFeature icon={<Clock size={14}/>} text="4-5 Weeks" isTime />
              </ul>
              <button 
                onClick={() => navigate('/contact')}
                className="w-full py-3.5 bg-[#111] text-white rounded-full font-medium text-[14px] hover:bg-black transition-all cursor-pointer"
              >
                Get Started Now
              </button>
            </div>

            {/* CARD 4: Marketing Website */}
            <div className="w-full bg-[#f8f9fa] border-[0.5px] border-dashed border-slate-300 rounded-[20px] p-3 shadow-sm flex flex-col text-left">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-white border border-slate-100 rounded-xl flex items-center justify-center shadow-sm shrink-0">
                    <Globe className="w-4.5 h-4.5 text-slate-900" />
                  </div>
                  <span className="font-satoshi font-bold text-[15px] text-slate-900 leading-tight">+ Marketing Website</span>
                </div>
                <span className="font-bold text-[15px] text-slate-900">+$1k</span>
              </div>
              <p className="text-[12.5px] text-slate-500 mb-4 leading-snug">
                A high-converting landing page to showcase your app and download links.
              </p>
              <button 
                onClick={() => setIsMarketingAdded(!isMarketingAdded)}
                className={`w-full py-2 border rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                    isMarketingAdded 
                    ? 'bg-black text-white border-black' 
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {isMarketingAdded ? 'Remove' : 'Add'}
              </button>
            </div>
          </motion.div>

          {/* CARD 2: Growth Ecosystem */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            variants={fadeInVariant}
            className="bg-white border border-gray-200 rounded-[20px] p-6 md:p-7 flex flex-col shadow-lg relative overflow-hidden ring-1 ring-black/5 text-left"
          >
            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mb-5">
              <Zap className="w-5 h-5 text-gray-700" />
            </div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h3 className="font-satoshi font-bold text-[22px] text-[#1a1a1a]">Growth Ecosystem</h3>
              <span className="bg-red-50 text-red-500 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase flex items-center gap-1">
                <Zap size={10} fill="currentColor" /> Popular
              </span>
            </div>
            <p className="text-[13px] text-[#5b6478] mb-5 leading-relaxed">
              End-to-end ecosystem for high-growth SaaS.
            </p>
            <div className="mb-5 font-satoshi font-bold text-[28px] text-[#1a1a1a]">
              {isAccelerated ? '$17999+' : '$14999+'}
            </div>
            <hr className="mb-6 border-gray-50" />
            <ul className="space-y-4 mb-8">
              <PricingFeature icon={<Brain size={14}/>} text="Complex Custom Logic" hasInfo />
              <PricingFeature icon={<Layout size={14}/>} text="App + Web App + Admin" />
              <PricingFeature icon={<BarChart3 size={14}/>} text="Advanced Analytics Dashboard" />
              <PricingFeature icon={<CreditCard size={14}/>} text="Payment Infrastructure" hasInfo />
              <PricingFeature icon={<HeartPulse size={14}/>} text="30 Days Hyper-Care Support" hasInfo />
            </ul>
            
            <div 
              onClick={() => setIsAccelerated(!isAccelerated)}
              className="mb-6 p-4 bg-gray-50 rounded-2xl flex items-center justify-between border border-gray-100 cursor-pointer select-none"
            >
              <div className="flex items-center gap-3">
                  <div className={`w-9 h-4.5 rounded-full relative transition-colors duration-300 ${isAccelerated ? 'bg-green-500' : 'bg-gray-200'}`}>
                      <div className={`absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full shadow-sm transition-all duration-300 ${isAccelerated ? 'left-5' : 'left-0.5'}`}></div>
                  </div>
                  <span className="text-[12px] font-medium">Accelerate: <span className="text-gray-400">x2</span></span>
              </div>
              <span className="text-[12px] font-bold text-gray-500">+$3k</span>
            </div>

            <button 
              onClick={() => navigate('/contact')}
              className="w-full py-4 bg-[#111] text-white rounded-full font-medium text-[14px] hover:bg-black transition-all cursor-pointer"
            >
              Get Started Now
            </button>
          </motion.div>

          {/* CARD 3: Custom */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={3}
            variants={fadeInVariant}
            className="bg-[#111] text-white rounded-[20px] p-6 md:p-7 flex flex-col shadow-2xl text-left"
          >
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-5">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h3 className="font-satoshi font-bold text-[22px]">Custom</h3>
              <span className="bg-green-500/10 text-green-400 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-blink"></div> Limited availability
              </span>
            </div>
            <p className="text-[13px] text-gray-400 mb-5 leading-relaxed">
              Bank-grade architecture for massive scale.
            </p>
            <div className="mb-5">
              <span className="text-[12px] text-gray-500 mr-2">Starts at</span>
              <span className="font-satoshi font-bold text-[28px]">$25000+</span>
            </div>
            <hr className="mb-6 border-white/10" />
            <ul className="space-y-3 mb-8">
              <PricingFeature icon={<Users size={14}/>} text="Dedicated team of experts" isDark />
              <PricingFeature icon={<Code2 size={14}/>} text="End-to-End Development" isDark />
              <PricingFeature icon={<Calendar size={14}/>} text="Custom Timeline & Scope" isDark />
              <PricingFeature icon={<Cpu size={14}/>} text="High-Concurrency (1M+ Users)" hasInfo isDark />
              <PricingFeature icon={<Zap size={14}/>} text="Essential Integrations" isDark />
              <PricingFeature icon={<Infinity size={14}/>} text="Unlimited Requests" hasInfo isDark />
              <PricingFeature icon={<RefreshCw size={14}/>} text="Automated CI/CD Pipelines" isDark />
              <PricingFeature icon={<FileLock2 size={14}/>} text="Full IP Transfer & Escrow" hasInfo isDark />
              <PricingFeature icon={<Clock size={14}/>} text="24/7 Support Retainer" isDark />
            </ul>
            <button 
              onClick={() => navigate('/contact')}
              className="w-full py-4 bg-white text-black rounded-full font-medium text-[14px] hover:bg-gray-100 transition-all cursor-pointer"
            >
              Request Quote
            </button>
          </motion.div>
        </div>

        {/* --- BOTTOM CTA SECTION --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={4}
          variants={fadeInVariant}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto mt-6 text-left"
        >
          <div className="bg-white border border-gray-100 rounded-[20px] p-5 md:p-6 flex flex-col justify-between shadow-sm">
            <div>
              <h4 className="font-satoshi font-bold text-[19px] mb-2 text-[#1a1a1a]">Engineered for Scale</h4>
              <p className="text-[13.5px] text-[#5b6478] leading-relaxed">
                We were stuck on complex booking logic. Tectonix solved it and built a platform that scales effortlessly.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?u=taimoor" alt="User" className="w-9 h-9 rounded-full object-cover border border-gray-100" />
              <div>
                <p className="font-bold text-[12.5px] text-[#1a1a1a]">Taimoor Sikander</p>
                <p className="text-[11px] text-gray-400">Founder & CEO, Find Worker</p>
              </div>
            </div>
          </div>

          <div className="bg-[#111] text-white rounded-[20px] p-5 md:p-6 flex flex-col justify-between items-start shadow-xl">
            <div>
              <h4 className="font-satoshi font-bold text-[19px] mb-2">Can't decide? Let's talk</h4>
              <p className="text-[13.5px] text-gray-400 leading-relaxed max-w-md text-left">
                Unsure about the right tech stack? Let's design a custom engineering roadmap tailored to your goals.
              </p>
            </div>
            <button 
              onClick={() => navigate('/contact')}
              className="mt-4 flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full font-medium text-[13.5px] hover:bg-gray-100 transition-all group cursor-pointer"
            >
              Book a call
              <div className="w-4.5 h-4.5 bg-gray-100 rounded-full flex items-center justify-center ml-0.5 group-hover:bg-white transition-colors">
                  <ArrowUpRight size={11} className="text-black" />
              </div>
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

const PricingFeature = ({ icon, text, hasInfo = false, isTime = false, isDark = false }) => (
  <li className="flex items-start justify-between group gap-2">
    <div className="flex items-center gap-3">
      <div className={`shrink-0 flex items-center justify-center ${isDark ? 'text-gray-400' : 'text-[#5b6478]'}`}>
        {icon}
      </div>
      <span className={`text-[13px] ${isDark ? 'text-gray-300' : 'text-[#5b6478]'} font-medium`}>{text}</span>
    </div>
    {hasInfo && <Info size={12} className={`${isDark ? 'text-gray-600' : 'text-gray-300'} cursor-pointer shrink-0 mt-0.5`} />}
  </li>
);

export default PricingSection;