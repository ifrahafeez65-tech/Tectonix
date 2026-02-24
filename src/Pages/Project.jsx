import React from 'react';
import ProjectSection from '../Components/ProjectSection';

const Project = () => {
  return (
    /* 
       pt-20        -> Padding top
       w-[95%]      -> 95% width on mobile (default)
       md:w-[85%]   -> 85% width on tablets
       lg:w-[75%]   -> 75% width on desktop
       mx-auto      -> Centers the container horizontally
    */
    <div className="pt-20 w-[95%] md:w-[85%] lg:w-[75%] mx-auto">
      <ProjectSection />
    </div>
  );
};

export default Project;