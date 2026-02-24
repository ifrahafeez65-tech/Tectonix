import React from 'react'
import ContactForm from '../Components/ContactForm'

const Contact = () => {
  return (
    /* 
       mx-auto      -> Centers the container
       w-[95%]      -> 95% width on mobile (so it's not too narrow)
       md:w-[85%]   -> 85% width on tablets
       lg:w-[75%]   -> 75% width on desktop
    */
    <div className="w-[95%] md:w-[85%] lg:w-[75%] mx-auto">
      <ContactForm />
    </div>
  )
}

export default Contact