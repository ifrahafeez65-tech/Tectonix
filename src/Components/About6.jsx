import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, Building2, Phone, Briefcase, 
  MessageSquare, Send, MapPin, Globe, ArrowUpRight 
} from 'lucide-react';

const About6 = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      className="relative py-12 bg-white overflow-hidden"
    >
      {/* --- Dot Grid Background Pattern --- */}
      <div className="absolute inset-0 z-0 opacity-[0.2]" 
        style={{ 
          backgroundImage: `radial-gradient(#d1d5db 1px, transparent 1px)`, 
          backgroundSize: '24px 24px' 
        }}>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* --- LEFT COLUMN (Centered on Mobile) --- */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Badge: mx-auto for mobile centering */}
          <motion.div variants={fadeInUp} className="relative w-fit px-4 py-1 mb-4 mx-auto lg:mx-0">
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#ff4d4d]"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#ff4d4d]"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#797F8E]">Book a call</span>
          </motion.div>

          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-semibold text-[#0F1115] mb-4">
            Let's collaborate
          </motion.h2>

          <motion.p variants={fadeInUp} className="text-[#797F8E] text-[13px] max-w-sm leading-relaxed mb-8 mx-auto lg:mx-0">
            Reach out and let's explore how we can bring your ideas to life. Whether you're ready to begin or just have questions.
          </motion.p>

          <motion.div variants={fadeInUp} className="space-y-1 mb-10">
            <p className="text-[16px] md:text-[18px] font-semibold text-[#0F1115]">+44-(7456)-285429</p>
            <h3 className="text-[20px] md:text-[24px] font-bold text-[#0F1115]">hello@tectonix.digital</h3>
            <p className="text-[12px] text-[#797F8E] max-w-xs leading-relaxed mt-2 mx-auto lg:mx-0">
              Reach out via email, call or WhatsApp, we are happy to assist you!
            </p>
          </motion.div>

          {/* Social Links: items-center for mobile */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center lg:items-start gap-3">
            {['Facebook', 'WhatsApp', 'Linked in'].map((social) => (
              <a key={social} href="#" className="flex items-center gap-2 text-[12px] font-semibold text-[#0F1115] hover:text-[#ff4d4d] transition-colors w-fit">
                <ArrowUpRight size={14} />
                {social}
              </a>
            ))}
          </motion.div>
        </div>

        {/* --- RIGHT COLUMN: FORM & INFO --- */}
        <div className="space-y-6">
          <motion.form variants={fadeInUp} className="space-y-3">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
              <input type="text" placeholder="Name" className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-100 focus:border-[#ff4d4d] focus:outline-none text-[13px] transition-all" />
            </div>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-sm">@</span>
              <input type="email" placeholder="Email" className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-100 focus:border-[#ff4d4d] focus:outline-none text-[13px] transition-all" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                <input type="text" placeholder="Company" className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-100 focus:border-[#ff4d4d] focus:outline-none text-[13px] transition-all" />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                <input type="text" placeholder="Phone" className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-100 focus:border-[#ff4d4d] focus:outline-none text-[13px] transition-all" />
              </div>
            </div>

            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
              <select className="w-full pl-10 pr-10 py-3 rounded-full border border-gray-100 focus:border-[#ff4d4d] focus:outline-none text-[13px] appearance-none bg-white text-gray-400">
                <option>Select a budget...</option>
                <option>$5k - $10k</option>
                <option>$10k - $25k</option>
              </select>
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-4 top-4 text-gray-300" size={16} />
              <textarea placeholder="Message..." rows="3" className="w-full pl-10 pr-4 py-3 rounded-[1.5rem] border border-gray-100 focus:border-[#ff4d4d] focus:outline-none text-[13px] transition-all resize-none"></textarea>
            </div>

            <button className="w-full bg-[#111827] text-white py-3.5 rounded-full font-semibold text-[14px] flex items-center justify-center gap-2 hover:bg-black transition-all active:scale-[0.98] mt-2">
              Send Message <Send size={14} />
            </button>
          </motion.form>

          {/* Info Details: Centered on mobile */}
          <div className="space-y-4 pt-2 flex flex-col items-center lg:items-start">
             <motion.div variants={fadeInUp} className="flex flex-col items-center md:flex-row md:items-start text-center md:text-left gap-3">
                <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                  <MapPin className="text-[#ff4d4d]" size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#797F8E] uppercase tracking-wider">Address</p>
                  <p className="text-[13px] font-semibold text-[#0F1115]">HR5 3DJ, Kington, United Kingdom</p>
                </div>
             </motion.div>

             <motion.div variants={fadeInUp} className="flex flex-col items-center md:flex-row md:items-start text-center md:text-left gap-3">
                <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                  <Globe className="text-[#ff4d4d]" size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#797F8E] uppercase tracking-wider">Hours</p>
                  <p className="text-[13px] font-semibold text-[#0F1115]">Mon-Fri: 9:00 AM — 6:00 PM</p>
                </div>
             </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About6;