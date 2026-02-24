import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectsData } from '../data/ProjectsData';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);

  const data = projectsData.find(p => p.id === projectId);

  useEffect(() => { window.scrollTo(0, 0); }, [projectId]);

  if (!data) return <div className="py-40 text-center">Project Not Found</div>;

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" }
    })
  };

  return (
    <div className="w-full bg-white selection:bg-gray-100">
      
      {/* SECTION 1: HERO */}
      <div className="relative z-10 w-[94%] md:w-[85%] lg:w-[75%] mx-auto pt-20 pb-10">
        <motion.div custom={0} initial="hidden" animate="visible" variants={fadeIn}>
          <Link to="/projects" className="flex items-center text-gray-400 hover:text-black mb-4 text-[11px] font-medium w-fit group">
            <div className="w-5 h-5 rounded-full border border-gray-100 flex items-center justify-center mr-2 group-hover:border-black transition-colors">
              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            </div>
            Back to projects
          </Link>
        </motion.div>

        <div className="bg-white border border-gray-200 rounded-[40px] px-8 py-8 md:px-12 md:py-10 shadow-sm">
          <div className="max-w-2xl mb-6 text-left">
            <motion.h1 custom={1} initial="hidden" animate="visible" variants={fadeIn} className="text-[24px] md:text-[32px] font-bold text-gray-900 mb-2 tracking-tighter">{data.title}</motion.h1>
            <motion.p custom={2} initial="hidden" animate="visible" variants={fadeIn} className="text-gray-400 text-[14px] leading-relaxed mb-4 tracking-tight">{data.description}</motion.p>
            <motion.a href={data.visitLink} target="_blank" rel="noopener noreferrer" custom={3} initial="hidden" animate="visible" variants={fadeIn} className="flex items-center px-4 py-2 border border-gray-200 rounded-full text-[11px] font-bold text-gray-500 hover:bg-gray-50 transition-all w-fit">
              Visit website
              <div className="ml-1.5 bg-gray-50 rounded-full p-1">
                <svg className="w-2.5 h-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              </div>
            </motion.a>
          </div>

          <motion.div custom={4} initial="hidden" animate="visible" variants={fadeIn} className="w-full flex items-center justify-center mb-10 overflow-hidden bg-white">
             <img src={data.heroImage} alt="Hero" className="w-full h-auto max-h-[520px] object-cover rounded-[30px]" />
          </motion.div>

          <motion.div custom={5} initial="hidden" animate="visible" variants={fadeIn} className="grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-gray-50 pt-8">
            {[
              { label: 'CLIENT', val: data.client, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /> },
              { label: 'SERVICE PROVIDED', val: data.services, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM15 15.5H15.01M18 15.5H18.01M21 15.5H21.01M15 18.5H15.01M18 18.5H18.01M21 18.5H21.01" /> },
              { label: 'TIMELINE', val: data.timeline, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /> }
            ].map((pill, idx) => (
              <motion.div key={idx} custom={idx + 6} initial="hidden" animate="visible" variants={fadeIn} className="bg-[#f7f8fa] px-6 py-4 rounded-[30px] flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                   <svg className="w-6 h-6 text-[#5e6987]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">{pill.icon}</svg>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-bold text-[#7a84a3] uppercase tracking-wider mb-0.5">{pill.label}</span>
                  <span className="text-[14px] font-bold text-gray-900 leading-tight">{pill.val}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* SECTION 2: CHALLENGE */}
      <section className="w-full bg-white py-20 overflow-hidden">
        <div className="w-[94%] md:w-[85%] lg:w-[75%] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-16 px-4">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeIn} className="text-[24px] md:text-[32px] font-bold text-gray-900 mb-5 tracking-tight">{data.challengeTitle}</motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeIn} className="text-gray-400 text-[14px] md:text-[15px] leading-relaxed">{data.challengeDescription}</motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.challengeImages?.map((img, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 2} variants={fadeIn} className="rounded-[30px] aspect-[4/3] overflow-hidden shadow-sm">
                <img src={img} alt="Challenge" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SOLUTION - TEXT AT TOP (MODIFIED WIDTH & ALIGNMENT) */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="w-[94%] md:w-[85%] lg:w-[75%] mx-auto">
          
          <div className="max-w-2xl mx-auto text-center mb-12 px-4">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeIn} className="text-[26px] md:text-[32px] font-bold text-[#1a1a1a] mb-6 tracking-tight">
              {data.solutionTitle}
            </motion.h2>
          </div>

          {/* Screenshot Content - Narrower on desktop, Centered on mobile */}
          <div className="max-w-[100%] md:max-w-2xl lg:max-w-xl mx-auto px-6 mb-20 text-center md:text-left">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeIn}>
              <p className="text-[#5e6987] text-[15px] md:text-[16px] leading-relaxed mb-8">
                By prioritizing <span className="font-bold text-gray-900">Clean Architecture</span>, we extended the H24 ecosystem beyond the app store. We launched a fully responsive Landing Page using <span className="font-bold text-gray-900">Flutter Web</span>, sharing 80% of the business logic with the mobile app. This ensured a unified brand experience and reduced development time by half.
              </p>

              <ul className="space-y-5 mb-16 list-none md:list-none inline-block md:block">
                {[
                  { bold: "40% Reduction", rest: "in \"Time-to-Cart\" for emergency prescriptions." },
                  { bold: "Seamless Web-to-App", rest: "user acquisition funnel via the new landing page." },
                  { bold: "Future-Ready:", rest: "The backend is pre-configured to ingest doctor scheduling and hospital bed availability, laying the foundation for a complete digital health authority." }
                ].map((item, idx) => (
                  <li key={idx} className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3 text-[#5e6987] text-[15px] md:text-[16px]">
                    <span className="hidden md:inline text-gray-900 mt-1.5">•</span>
                    <span><span className="font-bold text-gray-900">{item.bold}</span> {item.rest}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Testimonial Quote - Border only on desktop */}
            {data.testimonial && (
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} variants={fadeIn} 
                className="pl-0 md:pl-8 border-l-0 md:border-l-[3px] border-black mt-16"
              >
                <p className="text-[18px] md:text-[22px] font-medium text-gray-800 italic leading-relaxed mb-6">
                  "{data.testimonial.quote}"
                </p>
                <p className="text-[14px] md:text-[16px] font-bold text-gray-900 tracking-tight">
                  — {data.testimonial.author}
                </p>
              </motion.div>
            )}
          </div>

          {/* Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.solutionImages?.map((img, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 4} variants={fadeIn} className={`${i===2 ? 'md:col-span-2' : ''} rounded-2xl overflow-hidden aspect-4/3 md:aspect-auto shadow-sm`}>
                <img src={img} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Solution" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: MORE PROJECTS */}
      <section className="relative w-full bg-white py-20 border-t border-gray-50">
        <div className="relative z-10 w-[94%] md:w-[85%] lg:w-[75%] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8 mb-16">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeIn} className="text-[22px] md:text-[34px] font-bold text-[#1a1a1a] tracking-tight">See more projects.</motion.h2>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeIn}>
              <Link to="/projects" className="px-6 py-3 md:px-8 md:py-4 rounded-full border border-gray-200 text-[13px] md:text-[14px] font-bold hover:border-black transition-all">View all projects</Link>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projectsData.filter(p => p.id !== projectId).slice(0, 2).map((proj, idx) => (
              <motion.div key={proj.id} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={idx + 2} variants={fadeIn}>
                <Link to={`/projects/${proj.id}`} className="relative block rounded-[40px] border border-gray-100 p-6 group transition-all hover:shadow-xl hover:border-gray-200"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                  }}
                  onMouseEnter={() => setHoveredCard(proj.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {hoveredCard === proj.id && (
                    <div className="absolute pointer-events-none z-50 hidden lg:flex items-center justify-center w-27.5 h-11 bg-black text-white rounded-full text-[13px] font-bold shadow-2xl"
                      style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px`, transform: 'translate(-50%, -50%)' }}>View Project</div>
                  )}
                  <div className="aspect-4/3 rounded-[30px] overflow-hidden">
                    <img src={proj.heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={proj.title} />
                  </div>
                  <div className="py-6 flex justify-between items-center text-left">
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-bold text-gray-900 tracking-tight">{proj.title}</h3>
                      <div className="flex items-center gap-1.5 mt-1">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
                        <p className="text-gray-400 text-[13px] md:text-[14px]">{proj.categories}</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
                      <svg className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetails;