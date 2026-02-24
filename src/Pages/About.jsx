import React from 'react'
import About1 from '../Components/About1'
import About2 from '../Components/About2'
import About3 from '../Components/About3'
import About4 from '../Components/About4'
import About5 from '../Components/About5'
import FaqSection2 from '../Components/FaqSection2'

const About = () => {
  return (
    <div>
      {/* 1. Main Content Wrapper (Restricted Width) */}
      <div className="w-[95%] md:w-[85%] lg:w-[75%] mx-auto">
        <About1 />
        <About2 />
        <About3 />
        <About4 />
        <About5 />
      </div>

      {/* 2. FAQ Section Wrapper (100% Full Width) */}
      <div className="w-full">
        <FaqSection2 />
      </div>
    </div>
  )
}

export default About