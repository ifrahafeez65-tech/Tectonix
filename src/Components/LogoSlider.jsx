import React from 'react';

/** 
 * Keep your current imports exactly as they are.
 */
import demureLogo from '../assets/Images/demure.png';
import truckersLogo from '../assets/Images/truckers.png';
import help24Logo from '../assets/Images/help24.png';
import fooduLogo from '../assets/Images/foodu.png';
import teamChosenLogo from '../assets/Images/team-chosen.png';
import mafrooshLogo from '../assets/Images/mafroosh.png';

const LogoSlider = () => {
  const logos = [
    { name: 'Demure', url: demureLogo },
    { name: 'TRUCKERS', url: truckersLogo },
    { name: 'Help24', url: help24Logo },
    { name: 'Foodu', url: fooduLogo },
    { name: 'TEAM CHOSEN', url: teamChosenLogo },
    { name: 'mafroosh', url: mafrooshLogo },
  ];

  const infiniteLogos = [...logos, ...logos];

  return (
    /* Top space kam karne ke liye pt-2 use kiya hai */
    <div className="flex flex-col items-center w-full pt-2 pb-10 bg-white">
      {/* Title with exact specs */}
      <h2 className="text-[#5b748d] text-[12px] leading-[16px] tracking-[-0.2px] uppercase mb-4 text-center font-medium">
        DELIVERING SCALABLE DIGITAL PRODUCTS
      </h2>

      {/* Slider Container with exact dimensions */}
      <div className="relative w-[642px] h-[54px] mx-auto overflow-hidden">
        
        {/* Fading Edges */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* 
            Scrolling Logos:
        */}
        <div className="flex animate-scroll whitespace-nowrap h-full items-center pointer-events-none">
          {infiniteLogos.map((logo, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center w-[160px] px-5 shrink-0 h-full"
            >
              {logo.url ? (
                <img 
                  src={logo.url} 
                  alt={logo.name} 
                  className="max-h-[30px] w-auto grayscale opacity-50 object-contain"
                />
              ) : (
                <span className="text-gray-400 text-[10px]">{logo.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-scroll {
          animation: scroll 40s linear infinite;
          display: flex;
          width: max-content;
        }
      `}</style>
    </div>
  );
};

export default LogoSlider;