import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Send } from 'lucide-react';
// Logo import
import logo from '../assets/Images/logo.webp'; 

const Footer2 = () => {
  // Company links data for easier mapping
  const companyLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Projects', path: '/projects' },
  ];

  return (
    <div className="relative w-full bg-[#151619] pt-10 font-inter z-20 overflow-hidden">
      
      {/* TOP BLUR EFFECT */}
      <div className="absolute top-0 left-0 w-full h-24 " />

      {/* Content Container */}
      <div className="w-[90%] lg:w-[50%] mx-auto px-4 relative z-20">
        
        {/* GRID SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6">
          
          {/* Column 1: Logo & Info */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
            <Link to="/" className="cursor-pointer">
              <img 
                src={logo} 
                alt="Tectonix Logo" 
                className="h-5 w-auto object-contain opacity-80" 
              />
            </Link>
            {/* Mobile: 12px, Desktop: 10px */}
            <p className="text-[12px] lg:text-[10px] text-gray-400 leading-relaxed max-w-[240px] lg:max-w-[200px]">
              Strategic web design, and campaigns tailored to drive result and conversions.
            </p>
          </div>

          {/* Column 2: Company */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h4 className="text-[13px] lg:text-[11px] text-white font-bold mb-4 tracking-widest uppercase">Company</h4>
            <nav className="flex flex-col space-y-2">
              {companyLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="text-[12px] lg:text-[10px] text-gray-400 hover:text-white transition-colors uppercase cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Socials */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h4 className="text-[13px] lg:text-[11px] text-white font-bold mb-4 tracking-widest uppercase">Socials</h4>
            <nav className="flex flex-col space-y-2">
              {['Facebook', 'WhatsApp', 'LinkedIn'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="text-[12px] lg:text-[10px] text-gray-400 hover:text-white transition-colors flex items-center gap-1 group uppercase cursor-pointer"
                >
                  {social} 
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity lg:w-2.5 lg:h-2.5" />
                </a>
              ))}
            </nav>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h4 className="text-[13px] lg:text-[11px] text-white font-bold mb-4 tracking-widest uppercase">Newsletter</h4>
            <div className="relative flex items-center w-full max-w-[240px] lg:max-w-[200px]">
              <input 
                type="email" 
                placeholder="Enter email..."
                className="w-full bg-white/[0.03] border border-white/10 rounded-full px-4 py-2.5 lg:py-2 text-[12px] lg:text-[10px] text-white focus:outline-none focus:border-white/20 transition-all placeholder:text-gray-600"
              />
              <button className="absolute right-1 w-7 h-7 lg:w-6 lg:h-6 bg-[#ff4d4d] rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-all cursor-pointer">
                <Send size={12} className="lg:w-2.5 lg:h-2.5" />
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM ROW (Copyright & Legal) */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col items-center gap-4 text-center">
          
          <div className="text-[10px] lg:text-[9px] text-gray-500 tracking-[0.2em] uppercase px-4 leading-loose">
            © 2026 TECTONIX DIGITAL AGENCY REGISTERED IN ENGLAND & WALES
          </div>

          <div className="flex gap-8 mb-10">
            <Link to="/" className="text-[11px] lg:text-[9px] text-gray-500 hover:text-white transition-colors uppercase tracking-widest cursor-pointer">
              Privacy Policy
            </Link>
            <Link to="/" className="text-[11px] lg:text-[9px] text-gray-500 hover:text-white transition-colors uppercase tracking-widest cursor-pointer">
              Terms of Service
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Footer2;