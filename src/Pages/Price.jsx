import React from 'react';
import Pricing1 from '../Components/Pricing1';
import PricingSection from '../Components/PricingSection';
import Pricing2 from '../Components/Pricing2';
import FaqSection2 from '../Components/FaqSection2';

const Price = () => {
  return (
    /* 
       w-[95%]       -> Mobile: 95% width
       md:w-[85%]    -> Tablet: 85% width
       lg:w-[75%]    -> Desktop: 75% width
       mx-auto       -> Center horizontally
    */
    <div className="w-[95%] md:w-[85%] lg:w-[75%] mx-auto">
      <Pricing1 />
      <PricingSection />
      <Pricing2 />
      <FaqSection2 /> 
    </div>
  );
};

export default Price;