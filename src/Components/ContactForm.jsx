import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Building2, 
  Phone, 
  ChevronDown, 
  MessageSquare, 
  Send, 
  MapPin, 
  Clock,
  ArrowUpRight 
} from 'lucide-react';

const ContactForm = () => {
  // Animation Settings
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    /* 
       mt-20: Mobile par top margin
       lg:mt-40: Large screens (Desktop) par zyada top margin
       pb-16: Bottom padding
    */
    <section className="w-[95%] lg:w-[80%] mx-auto mt-40 lg:mt-40 pb-16 font-sans text-[#1a1a1a]">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
      >
        
        {/* LEFT COLUMN */}
        <div className="flex flex-col justify-start text-center lg:text-left">
          
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-4 flex justify-center lg:justify-start">
            <div className="relative px-3 py-1">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-red-500"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-red-500"></div>
              <span className="text-[12px] font-bold tracking-widest text-gray-700 uppercase">
                Book a call
              </span>
            </div>
          </motion.div>
          
          {/* Main Heading */}
          <motion.h1 variants={itemVariants} className="text-3xl md:text-5xl font-bold leading-[1.1] mb-5 tracking-tight">
            Let's collaborate
          </motion.h1>
          
          {/* Description */}
          <motion.p variants={itemVariants} className="text-[14px] md:text-[16px] text-gray-500 mb-15 max-w-md mx-auto lg:mx-0 leading-relaxed">
            Reach out and let's explore how we can bring your ideas to life. 
            Whether you're ready to begin or just have questions.
          </motion.p>

          {/* Contact Details */}
          <motion.div variants={itemVariants} className="space-y-3 mb-10">
            <p className="text-[18px] md:text-[20px] font-bold text-gray-800">+44-(7456)-285429</p>
            <h2 className="text-[22px] md:text-[28px] font-bold text-[#111111] break-words">
                hello@tectonix.digital
            </h2>
            <p className="text-[13px] text-gray-400 max-w-xs mx-auto lg:mx-0 leading-snug">
              Email us, call us, or message on WhatsApp. We're here to help!
            </p>
          </motion.div>

          {/* Socials */}
          <motion.div variants={itemVariants} className="flex flex-col items-center lg:items-start space-y-3 font-semibold text-[14px]">
            <a href="#" className="flex items-center gap-1 hover:text-red-500 transition-colors">Facebook <ArrowUpRight size={13}/></a>
            <a href="#" className="flex items-center gap-1 hover:text-red-500 transition-colors">WhatsApp <ArrowUpRight size={13}/></a>
            <a href="#" className="flex items-center gap-1 hover:text-red-500 transition-colors">LinkedIn <ArrowUpRight size={13}/></a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Form */}
        <motion.div variants={itemVariants} className="bg-white p-2 rounded-3xl">
          <form className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input type="text" placeholder="Name" className="w-full pl-11 pr-4 py-3.5 border border-gray-100 rounded-xl focus:outline-none focus:border-red-200 bg-gray-50/50 text-sm" />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input type="email" placeholder="Email" className="w-full pl-11 pr-4 py-3.5 border border-gray-100 rounded-xl focus:outline-none focus:border-red-200 bg-gray-50/50 text-sm" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="text" placeholder="Company" className="w-full pl-11 pr-4 py-3.5 border border-gray-100 rounded-xl focus:outline-none focus:border-red-200 bg-gray-50/50 text-sm" />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="text" placeholder="Phone" className="w-full pl-11 pr-4 py-3.5 border border-gray-100 rounded-xl focus:outline-none focus:border-red-200 bg-gray-50/50 text-sm" />
              </div>
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-4 top-5 text-gray-400" size={16} />
              <textarea placeholder="Message" rows="4" className="w-full pl-11 pr-4 py-3.5 border border-gray-100 rounded-xl focus:outline-none focus:border-red-200 bg-gray-50/50 text-sm resize-none"></textarea>
            </div>

            <button className="w-full bg-[#111111] text-white py-4 rounded-full flex items-center justify-center gap-2 font-bold text-[15px]  shadow-lg shadow-gray-200">
              Send Message <Send size={16} />
            </button>
          </form>

          {/* Address Info */}
          <div className="mt-8 pt-6 border-t border-gray-50 space-y-5">
            <div className="flex items-start gap-4">
              <div className="bg-red-50 p-2.5 rounded-xl shrink-0">
                <MapPin className="text-red-500" size={18} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase">Address</p>
                <p className="text-[13px] font-bold text-gray-700">61 Bridge Street, Kington, UK</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-red-50 p-2.5 rounded-xl shrink-0">
                <Clock className="text-red-500" size={18} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase">Hours</p>
                <p className="text-[13px] font-bold text-gray-700">Mon - Fri: 9 AM – 6 PM</p>
              </div>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default ContactForm;