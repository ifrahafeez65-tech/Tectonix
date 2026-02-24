import React from 'react';
// Note: Humne '../Components' use kiya hai kyunki Home folder ke bahar nikal kar Components tak jana hai

import HeroSection from '../Components/HeroSection'; 
import ImpactSection from '../Components/ImpactSection'; 
import ExpertiseSection from '../Components/ExpertiseSection'; 
import LogoSlider from '../Components/LogoSlider'; 
import ProjectSlider from '../Components/ProjectSlider';
import ProjectSection from '../Components/ProjectSection';
import ProcessSection from '../Components/ProcessSection';
import LogoSlider1 from '../Components/LogoSlider1';
import SuccessStory from '../Components/SuccessStory';
import PricingSection from '../Components/PricingSection';
import FaqSection from '../Components/FaqSection';

const Home = () => {
  return (
    <div className="min-h-screen w-full bg-white font-sans overflow-x-hidden">
      
      {/* Main Wrapper */}
      <div className="w-[80%] mx-auto max-w-[1440px] flex flex-col">
      
        
        <main>
          <HeroSection />
          <LogoSlider />
          <ProjectSlider />
          <ImpactSection />
          <ExpertiseSection />
          <LogoSlider1 />
          <ProjectSection />
          <SuccessStory />
          <ProcessSection />  
          <PricingSection />
          <FaqSection />
        </main>
      </div>


      {/* Sticky Button */}
      <button className="fixed bottom-6 right-6 bg-[#121212] text-white px-2 py-3 rounded-[20px] font-semibold flex items-center gap-3 shadow-2xl z-50">
        Become a Partner
        <div className="bg-white/20 rounded-full p-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M17 7H7M17 7V17"/>
          </svg>
        </div>
      </button>

    </div>
  );
};

export default Home;