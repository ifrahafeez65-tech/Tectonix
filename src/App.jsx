import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; // Link add kiya

// Components Import
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/ScrollToTop";

// Pages Import
import Home from './Pages/Home';
import About from './Pages/About';
import Company from './Pages/Company';
import Contact from './Pages/Contact';
import Price from './Pages/Price';
import Project from './Pages/Project';
import ProjectDetails from './Pages/ProjectDetails';

function App() {
  return (
    <Router>
      {/* Page change hone par scroll top par le jane ke liye */}
      <ScrollToTop /> 
      
      <div className="min-h-screen w-full bg-white font-sans overflow-x-hidden flex flex-col">
        <Header />

        <main className="flex-grow">
          <Routes>
            {/* 1. Standard Static Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/company" element={<Company />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/pricing" element={<Price />} /> 
            
            {/* 2. Projects Listing Page */}
            <Route path="/projects" element={<Project />} />

            {/* 3. DYNAMIC ROUTE */}
            <Route path="/projects/:projectId" element={<ProjectDetails />} />
            
            {/* 4. 404 Page */}
            <Route path="*" element={<div className="pt-40 text-center h-screen font-bold text-2xl">Page Not Found</div>} />
          </Routes>
        </main>

        <Footer />

        {/* --- STICKY BUTTON (Link to Contact) --- */}
        <Link 
          to="/contact" 
          className="fixed bottom-6 right-6 bg-[#121212] text-white px-5 py-3 rounded-[20px] font-semibold flex items-center gap-3 shadow-2xl z-[100] hover:scale-105 transition-all active:scale-95 cursor-pointer"
        >
          Become a Partner
          <div className="bg-white/20 rounded-full p-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7V17"/>
            </svg>
          </div>
        </Link>
      </div>
    </Router>
  );
}

export default App;