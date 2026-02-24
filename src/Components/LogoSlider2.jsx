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

const LogoSlider2 = () => {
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
    <div className="flex flex-col items-center w-full py-6 bg-[#151619]">
      
      {/* 
          Slider Container: 
          Aik waqt mein 3 images dikhane ke liye width ko restrict kiya hai.
          (130px per logo * 3 logos = 390px)
      */}
      <div className="relative w-full max-w-[390px] h-[54px] mx-auto overflow-hidden">
        
        {/* Fading Edges */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#151619] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#151619] to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling Content */}
        <div className="flex animate-scroll whitespace-nowrap h-full items-center">
          {infiniteLogos.map((logo, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center w-[130px] shrink-0 h-full px-4"
            >
              {logo.url ? (
                <img 
                  src={logo.url} 
                  alt={logo.name} 
                  className="max-h-[26px] w-auto grayscale opacity-40 object-contain hover:opacity-100 transition-opacity"
                />
              ) : (
                <span className="text-gray-500 text-[10px]">{logo.name}</span>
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

export default LogoSlider2;