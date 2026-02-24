import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ArrowUpRight,
  FileText,
  Users,
  LayoutGrid,
  MessageCircle,
  Menu,
  X,
  CreditCard
} from 'lucide-react';
import Logo from '../assets/Images/logo.webp';
import { div } from 'framer-motion/client';

const Header = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileCompanyOpen, setIsMobileCompanyOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsMobileCompanyOpen(false);
    setIsHovered(false);
  };

  return (
    <>
      {/* --- FIXED HEADER --- */}
      <header className="fixed top-0 left-0 w-full z-[1000] flex justify-center p-4">
        <div className="relative w-full flex flex-col items-center max-w-4xl">

          {/* --- MAIN NAVIGATION PILL --- */}
          <nav className="bg-[#1e2024] text-white px-5 py-2 rounded-full flex items-center justify-between w-full shadow-2xl border border-white/5 backdrop-blur-md">

            <Link to="/" onClick={closeMenu} className="flex items-center shrink-0">
              <img src={Logo} alt="Logo" className="h-5 md:h-6 w-auto object-contain" />
            </Link>

            {/* DESKTOP NAV LINKS */}
            <div className="hidden md:flex items-center gap-7">
              <Link to="/about" className="text-gray-400 hover:text-white text-[13px] font-medium transition-colors">About</Link>

              <div
                className="relative py-2 flex items-center gap-1 cursor-pointer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <span className={`text-[13px] font-medium transition-colors ${isHovered ? 'text-white' : 'text-gray-400'}`}>Company</span>
                <ChevronDown size={14} className={`transition-transform duration-300 ${isHovered ? 'rotate-180' : ''}`} />
              </div>

              <Link to="/pricing" className="hover:text-white text-gray-400 text-[13px] font-medium transition-colors">Pricing</Link>
              <Link to="/contact" className="hover:text-white text-gray-400 text-[13px] font-medium transition-colors">Contact</Link>

              <div className="flex items-center gap-2">
                <Link to="/projects" className="text-gray-400 hover:text-white text-[13px] font-medium transition-colors">Projects</Link>
                <span className="bg-[#2d2f34] text-[9px] px-2 py-0.5 rounded-full border border-gray-600">New</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link to="/contact" className="hidden sm:flex bg-white text-black px-4 py-1.5 rounded-full text-xs font-bold items-center gap-2 hover:bg-gray-100 transition-all">
                Book a Call <ArrowUpRight size={12} className="text-gray-400" />
              </Link>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-full transition-colors hover:bg-white/10 text-white outline-none"
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>

          {/* --- DESKTOP DROPDOWN (RICH UI) --- */}
          {isHovered && (
            <div>
              <div
                className="hidden md:flex absolute top-16 left-1/2 -translate-x-1/2 w-[620px] bg-white rounded-[32px] shadow-2xl overflow-hidden z-[60] animate-in fade-in slide-in-from-top-2"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="w-[55%] p-8 text-left">
                  <p className="text-[11px] font-bold text-gray-400 mb-6 tracking-widest uppercase">COMPANY</p>
                  <div className="space-y-6">
                    {/* Blog */}
                    <Link to="/" onClick={closeMenu} className="flex items-start gap-4 group text-black">
                      <div className="p-3 border border-gray-100 rounded-xl group-hover:bg-gray-50 text-gray-600 transition-colors"><FileText size={18} /></div>
                      <div><h4 className="font-bold text-gray-800 text-[15px]">Blog</h4><p className="text-[12px] text-gray-400">Latest from the blog</p></div>
                    </Link>
                    {/* About */}
                    <Link to="/about" onClick={closeMenu} className="flex items-start gap-4 group text-black">
                      <div className="p-3 border border-gray-100 rounded-xl group-hover:bg-gray-50 text-gray-600 transition-colors"><Users size={18} /></div>
                      <div><h4 className="font-bold text-gray-800 text-[15px]">About us</h4><p className="text-[12px] text-gray-400">Learn more about us</p></div>
                    </Link>
                    {/* Projects */}
                    <Link to="/projects" onClick={closeMenu} className="flex items-start gap-4 group text-black">
                      <div className="p-3 border border-gray-100 rounded-xl group-hover:bg-gray-50 text-gray-600 transition-colors"><LayoutGrid size={18} /></div>
                      <div><h4 className="font-bold text-gray-800 text-[15px]">Projects</h4><p className="text-[12px] text-gray-400">See our work</p></div>
                    </Link>
                    {/* Contact */}
                    <Link to="/contact" onClick={closeMenu} className="flex items-start gap-4 group text-black">
                      <div className="p-3 border border-gray-100 rounded-xl group-hover:bg-gray-50 text-gray-600 transition-colors"><MessageCircle size={18} /></div>
                      <div><h4 className="font-bold text-gray-800 text-[15px]">Contact us</h4><p className="text-[12px] text-gray-400">Get in touch with us</p></div>
                    </Link>
                  </div>
                </div>
                <div className="w-[45%] bg-[#f8f9fb] p-8 text-left">
                  <p className="text-[11px] font-bold text-gray-400 mb-6 tracking-widest uppercase">PAGES</p>
                  <div className="space-y-5 flex flex-col font-semibold">
                    <Link to="/" onClick={closeMenu} className="text-gray-600 hover:text-black transition-colors">Privacy policy</Link>
                    <Link to="/" onClick={closeMenu} className="text-gray-600 hover:text-black transition-colors">Terms of service</Link>
                    <Link to="/pricing" onClick={closeMenu} className="flex items-center gap-2 text-gray-600">
                      <span className="hover:text-black transition-colors">Pricing</span>
                      <span className="bg-white border border-gray-100 text-[10px] px-2 py-0.5 rounded-full text-gray-400 font-bold">New</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* --- MOBILE MENU --- */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 w-full bg-[#1e2024] rounded-[28px] border border-white/10 shadow-2xl p-4 z-[50] mt-2 animate-in fade-in slide-in-from-top-2 overflow-y-auto max-h-[85vh]">
              <div className="flex flex-col gap-1 text-left">
                <Link to="/about" onClick={closeMenu} className="text-gray-300 text-[15px] font-medium p-4 hover:bg-white/5 rounded-2xl transition-colors">About</Link>

                {/* Mobile Company Section */}
                <div className="flex flex-col">
                  <button
                    onClick={() => setIsMobileCompanyOpen(!isMobileCompanyOpen)}
                    className={`flex items-center justify-between text-[15px] font-medium p-4 rounded-2xl transition-colors ${isMobileCompanyOpen ? 'bg-white text-black' : 'text-gray-300'}`}
                  >
                    Company <ChevronDown size={18} className={`transition-transform duration-300 ${isMobileCompanyOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isMobileCompanyOpen && (
                    <div className="flex flex-col mt-1 bg-white rounded-2xl overflow-hidden shadow-inner">
                      <div className="p-2 flex flex-col gap-1 border-b border-gray-100">
                        {/* Blog */}
                        <Link to="/" onClick={closeMenu} className="flex items-center gap-4 p-4 hover:bg-gray-100 rounded-xl transition-colors">
                          <div className="p-2.5 border border-gray-200 rounded-xl text-gray-600"><FileText size={18} /></div>
                          <div className="text-left">
                            <h4 className="text-gray-800 font-bold text-[14px]">Blog</h4>
                            <p className="text-gray-400 text-[11px]">Latest from the blog</p>
                          </div>
                        </Link>
                        {/* About */}
                        <Link to="/about" onClick={closeMenu} className="flex items-center gap-4 p-4 hover:bg-gray-100 rounded-xl transition-colors">
                          <div className="p-2.5 border border-gray-200 rounded-xl text-gray-600"><Users size={18} /></div>
                          <div className="text-left">
                            <h4 className="text-gray-800 font-bold text-[14px]">About us</h4>
                            <p className="text-gray-400 text-[11px]">Learn more about us</p>
                          </div>
                        </Link>
                        {/* Projects */}
                        <Link to="/projects" onClick={closeMenu} className="flex items-center gap-4 p-4 hover:bg-gray-100 rounded-xl transition-colors">
                          <div className="p-2.5 border border-gray-200 rounded-xl text-gray-600"><LayoutGrid size={18} /></div>
                          <div className="text-left">
                            <h4 className="text-gray-800 font-bold text-[14px]">Projects</h4>
                            <p className="text-gray-400 text-[11px]">See our work</p>
                          </div>
                        </Link>
                        {/* Contact */}
                        <Link to="/contact" onClick={closeMenu} className="flex items-center gap-4 p-4 hover:bg-gray-100 rounded-xl transition-colors">
                          <div className="p-2.5 border border-gray-200 rounded-xl text-gray-600"><MessageCircle size={18} /></div>
                          <div className="text-left">
                            <h4 className="text-gray-800 font-bold text-[14px]">Contact</h4>
                            <p className="text-gray-400 text-[11px]">Talk to us</p>
                          </div>
                        </Link>
                        {/* Pricing */}
                        <Link to="/pricing" onClick={closeMenu} className="flex items-center gap-4 p-4 hover:bg-gray-100 rounded-xl transition-colors">
                          <div className="p-2.5 border border-gray-200 rounded-xl text-gray-600"><CreditCard size={18} /></div>
                          <div className="text-left">
                            <h4 className="text-gray-800 font-bold text-[14px]">Pricing</h4>
                            <p className="text-gray-400 text-[11px]">View our plans</p>
                          </div>
                        </Link>
                      </div>

                      {/* PART 2: Clean List (Privacy, Terms) */}
                      <div className="bg-[#f8f9fb] p-6 flex flex-col gap-5 text-left font-semibold">
                        <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">LEGAL</p>
                        <Link to="/" onClick={closeMenu} className="text-gray-600 text-[14px] hover:text-black transition-colors">Privacy policy</Link>
                        <Link to="/" onClick={closeMenu} className="text-gray-600 text-[14px] hover:text-black transition-colors">Terms of service</Link>
                      </div>
                    </div>
                  )}
                </div>

                <Link to="/pricing" onClick={closeMenu} className="text-gray-300 text-[15px] font-medium p-4 hover:bg-white/5 rounded-2xl">Pricing</Link>
                <Link to="/contact" onClick={closeMenu} className="text-gray-300 text-[15px] font-medium p-4 hover:bg-white/5 rounded-2xl">Contact</Link>

                <Link to="/contact" onClick={closeMenu} className="mt-4 bg-white text-black w-full py-4 rounded-full text-center font-bold flex justify-center items-center gap-2 text-[14px]">
                  Book a Call <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* --- HEADER SPACER --- */}
      <div className="h-24 md:h-28 w-full block"></div>
    </>
  );
};

export default Header;