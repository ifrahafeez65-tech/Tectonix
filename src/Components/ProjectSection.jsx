import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/ProjectsData'; // Make sure path is correct

const ProjectCard = ({ project }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  return (
    <Link
      to={`/projects/${project.id}`}
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setIsHovered(false)}
      className="relative block w-full rounded-none md:rounded-[40px] border-b md:border border-gray-100 bg-white p-4 md:p-6 group cursor-pointer transition-all duration-300"
    >
      {/* Floating "View Project" Cursor */}
      <div
        className={`absolute pointer-events-none z-50 hidden lg:flex items-center justify-center 
          w-[110px] h-[44px] bg-black text-white rounded-full 
          text-[13px] font-bold transition-all duration-300 ease-out
          ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        View Project
      </div>

      {/* Project Image */}
      <div className="w-full aspect-[16/10] md:aspect-[4/3] bg-[#f8f9fa] rounded-[20px] md:rounded-[30px] overflow-hidden flex items-center justify-center relative">
        <img
          src={project.heroImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
        />
      </div>

      {/* Project Info */}
      <div className="py-6 flex justify-between items-center relative z-10 text-left">
        <div>
          <h3 className="text-[20px] md:text-[24px] text-[#1a1a1a] tracking-tight font-bold">
            {project.title}
          </h3>
          <p className="text-[12px] md:text-[14px] text-[#717171] mt-1 font-medium">
            {project.categories}
          </p>
        </div>

        {/* Arrow Button */}
        <div className="w-[44px] h-[44px] md:w-[50px] md:h-[50px] rounded-full border border-gray-200 flex items-center justify-center transition-all duration-300 group-hover:bg-black group-hover:text-white">
          <svg className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </div>
      </div>
    </Link>
  );
};

const ProjectSection = () => {
  return (
    <section className="w-full bg-white py-16">
      <div className="w-full px-4 md:px-10 lg:px-16">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end mb-16 gap-8 text-center lg:text-left">
          <div className="max-w-2xl flex flex-col items-center lg:items-start">
            <div className="relative inline-block mb-6">
              <span className="absolute -top-1 -left-2 w-2 h-2 border-t-2 border-l-2 border-[#ff5c35]"></span>
              <span className="absolute -bottom-1 -right-2 w-2 h-2 border-b-2 border-r-2 border-[#ff5c35]"></span>
              <span className="text-[10px] font-bold tracking-widest text-black uppercase px-2">
                Our work
              </span>
            </div>

            <h2 className="text-[20px] md:text-[30px] leading-[1.1] tracking-[-0.04em] text-[#1a1a1a] font-bold text-left">
              How we've helped other businesses.
            </h2>
          </div>

          <Link to="/projects" className="flex items-center gap-3 px-8 py-4 rounded-full border border-gray-200 hover:border-black transition-all text-[14px] font-bold cursor-pointer">
            View all projects
            <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </div>
          </Link>
        </div>

        {/* Grid - Showing 6 projects (3 rows of 2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {projectsData.slice(0, 6).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;