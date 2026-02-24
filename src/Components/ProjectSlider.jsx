import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/ProjectsData';



const ProjectCard = ({ project }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <Link
      to={`/projects/${project.id}`}
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setIsHovered(false)}
      /* overflow-hidden yahan se hata diya hai taake cursor popup bahar bhi dikhay */
      className="inline-block shrink-0 w-[280px] sm:w-[360px] lg:w-[480px] h-auto relative no-underline cursor-pointer rounded-[24px] sm:rounded-[32px] border border-gray-200 bg-white group transition-all"
    >

      {/* View Project Cursor Popup - Iska Z-index barha diya hai taake ye sab ke upar rahay */}
      <div
        className={`hidden lg:flex absolute pointer-events-none z-[100] items-center justify-center 
          w-[110px] h-[44px] bg-black text-white rounded-full 
          text-[13px] font-medium shadow-2xl transition-all duration-300 ease-out
          ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)',
          transitionProperty: 'opacity, transform, scale',
        }}
      >
        View Project
      </div>

      {/* Image Container - overflow-hidden sirf yahan rakha hai taake image boundaries mein rahay */}
      <div className="p-3 sm:p-4 relative z-10">
        <div className="w-full h-[200px] sm:h-[260px] lg:h-[320px] bg-[#f8f9fa] rounded-[20px] sm:rounded-[24px] overflow-hidden">
          {project.heroImage ? (
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              onError={(e) => { e.target.src = "https://via.placeholder.com/500x320?text=Image+Not+Found" }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">Loading...</div>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="px-4 sm:px-6 pb-8 pt-4 flex flex-wrap sm:flex-nowrap justify-between items-end gap-2 whitespace-normal relative z-10">
        <div className="max-w-full sm:max-w-[65%]">
          <h3 className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#1a1a1a] leading-tight m-0 uppercase tracking-tight font-bold"
            style={{ fontFamily: "'Satoshi', sans-serif" }}>
            {project.title}
          </h3>

          <p className="text-[11px] sm:text-[13px] text-[#717171] mt-3 sm:mt-4"
            style={{ fontFamily: "'Inter', sans-serif" }}>
            {project.categories}
          </p>
        </div>

        <div className="text-left sm:text-right pb-0.5 shrink-0">
          <p className="text-[11px] sm:text-[13px] text-[#717171] leading-tight whitespace-nowrap"
            style={{ fontFamily: "'Inter', sans-serif" }}>
            <span className="text-black font-bold mr-1">{project.timeline}</span>
            to complete
          </p>
        </div>
      </div>
    </Link>
  );
};

const ProjectSlider = () => {
  // Infinite scroll ke liye projects array ko triple kar diya
  const infiniteProjects = [...projectsData, ...projectsData, ...projectsData];

  return (
    <div className="relative w-full py-10 sm:py-20 bg-white overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700&display=swap');

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(var(--scroll-distance)); } 
        }

        .animate-scroll {
          animation: scroll 60s linear infinite;
          /* Mobile spacing math */
          --scroll-distance: calc(-304px * ${projectsData.length}); 
        }

        @media (min-width: 640px) {
          .animate-scroll {
            /* SM spacing math */
            --scroll-distance: calc(-400px * ${projectsData.length});
          }
        }
        @media (min-width: 1024px) {
          .animate-scroll {
            /* LG spacing math */
            --scroll-distance: calc(-520px * ${projectsData.length});
          }
        }

        .animate-scroll:hover {
          animation-play-state: running;
        }
      `}</style>

      <div className="flex animate-scroll whitespace-nowrap gap-6 sm:gap-10 px-5">
        {infiniteProjects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectSlider;