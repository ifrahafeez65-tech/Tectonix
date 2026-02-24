import help24Img from '../assets/Images/findworker.png'; 
import hairImg from '../assets/Images/hair.png';        
import redImg from '../assets/Images/red.png';          
import img20 from '../assets/Images/img20.png';         
import shoesImg from '../assets/Images/shoes.png';      
import food1Img from '../assets/Images/food1.png';      
import help24Challange1 from '../assets/Images/help24chellange1.png';
import help24Challange2 from '../assets/Images/help24chellange2.png';
import helpsolution1 from '../assets/Images/helpsolution1.png';
import helpsolution2 from '../assets/Images/helpsolution2.png';
import helpsolution3 from '../assets/Images/helpsolution3.png';
import findworkerChallange1 from '../assets/Images/fwchellange1.png';
import findworkerChallange2 from '../assets/Images/fwchellange2.png';
import findworkerSolution1 from '../assets/Images/fwsolution1.png';
import findworkerSolution2 from '../assets/Images/fwsolution2.png';
import findworkerSolution3 from '../assets/Images/fwsolution3.png';
import fanarchChallange1 from '../assets/Images/fanarchchellange1.png';
import fanarchChallange2 from '../assets/Images/fanarchchellange2.png';
import fanarchSolution1 from '../assets/Images/fanarchsolution1.png';
import fanarchSolution2 from '../assets/Images/fanarchsolution2.png';
import fanarchSolution3 from '../assets/Images/fanarchsolution3.png';
import ayatum from '../assets/Images/ayatum.png';
import ayatumChallange1 from '../assets/Images/ayatumchellange1.webp';
import ayatumChallange2 from '../assets/Images/ayatumchellange2.webp';
import ayatumSolution1 from '../assets/Images/ayatumsolution1.webp';
import ayatumSolution2 from '../assets/Images/ayatumsolution2.webp';
import ayatumSolution3 from '../assets/Images/ayatumsolution3.webp';
import fooduchallange1 from '../assets/Images/fooduchellange1.png';
import fooduchallange2 from '../assets/Images/fooduchellange2.png';
import foodusolution1 from '../assets/Images/foodusolution1.png';
import foodusolution2 from '../assets/Images/foodusolution2.png';
import foodusolution3 from '../assets/Images/foodusolution3.png';
import ecommerce from '../assets/Images/ecommerce.webp';
import echallenge1 from '../assets/Images/echallenge1.png';
import echallenge2 from '../assets/Images/echallenge2.png';
import esolution1 from '../assets/Images/esolution.png';
import esolution2 from '../assets/Images/esolution1.png';
import esolution3 from '../assets/Images/esolution2.png';

export const projectsData = [
  {
    id: "help-24",
    title: "Help 24",
    categories: "HealthTech • Marketplace • SaaS",
    description: "We engineered a high-precision healthcare delivery ecosystem that connects users with on-duty pharmacies in real-time, solving critical latency gaps via a unified Flutter codebase for Mobile and Web.",
    visitLink: "https://help24.com",
    heroImage: help24Img,
    client: "Help24 Healthcare",
    services: "Marketplace Design, SaaS Development",
    timeline: "14 Weeks",
    challengeTitle: "The Availability Blindspot",
    challengeDescription: "In the pharmaceutical sector, timing is not a luxury—it is a necessity. The existing market suffered from a 'latency gap.' Users needing urgent medication during off-hours were met with outdated directories and static maps that failed to distinguish between closed storefronts and 'On-Duty' pharmacies. We identified a critical need for a platform that bridged hyper-local availability with military-grade data security.",
    challengeImages: [help24Challange1, help24Challange2],
    solutionTitle: "Omnichannel Impact & Future Vision.",
    features: [
      { title: "Smart Booking", text: "Real-time scheduling with local labs." },
      { title: "Health Dashboard", text: "Centralized storage for all medical reports." }
    ],
    solutionImages: [helpsolution1, helpsolution2, helpsolution3],
    testimonial: {
      quote: "Tectonix didn't just build an app; they engineered a lifeline. Their deep understanding of the pharmaceutical 'latency gap' and ability to translate complex logistics into a seamless, secure user experience was visionary. They are not just developers; they are strategic partners.",
      author: "Joel, Founder & CEO of H24"
    }
  },
  {
    id: "find-worker",
    title: "Find Worker",
    categories: "Service Marketplace • SaaS",
    description: "A robust service marketplace connecting local service providers with homeowners through a trusted ecosystem, built to bridge the gap between blue-collar expertise and urban demand.",
    visitLink: "https://findworker.pk",
    heroImage: hairImg,
    client: "Workly Global",
    services: "Marketplace Design, SaaS Development",
    timeline: "16 Weeks",
    challengeTitle: "Simplifying Local Hiring & Trust.",
    challengeDescription: "The fragmented informal labor market suffered from a lack of accountability and standardized pricing. Homeowners struggled to find verified professionals, while skilled workers lacked a digital presence to showcase their expertise. We needed to build a 'Trust Engine' that validated identities while providing a seamless booking flow for over 50+ service categories.",
    challengeImages: [findworkerChallange2, findworkerChallange1],
    solutionTitle: "The Trust Ecosystem & Verification.",
    features: [
      { title: "Quick Match", text: "Match with verified workers in under 5 minutes." },
      { title: "Escrow Pay", text: "Secure payment release only after job completion." }
    ],
    solutionImages: [findworkerSolution1, findworkerSolution2, findworkerSolution3],
    testimonial: {
      quote: "The team transformed a chaotic hiring process into a streamlined digital experience. Their focus on the 'Trust Ecosystem' helped us increase our user retention by 40% in the first quarter.",
      author: "Arsalan, COO of Workly Global"
    }
  },
  {
    id: "fanarch",
    title: "FanArch",
    categories: "Social Platform • Creator Economy",
    description: "A premium platform for professional athletes and creators to build custom brands, blending high-end e-commerce with exclusive fan engagement tools.",
    visitLink: "https://fanarch.com",
    heroImage: img20,
    client: "FanArch Inc.",
    services: "Product Strategy, Full-Stack Development",
    timeline: "20 Weeks",
    challengeTitle: "Empowering Talent-Led Brands.",
    challengeDescription: "Existing e-commerce platforms offered generic templates that failed to capture the unique persona of world-class athletes. FanArch required a modular 'Brand Engine' that allowed athletes to launch custom storefronts, manage limited-edition drops, and analyze fan engagement data without needing a technical background.",
    challengeImages: [fanarchChallange1, fanarchChallange2],
    solutionTitle: "Custom Brand Engine & Fan Analytics.",
    features: [
      { title: "Brand Builder", text: "Modular components for high-conversion storefronts." },
      { title: "Fan Insights", text: "Deep behavior analytics to optimize product drops." }
    ],
    solutionImages: [fanarchSolution1, fanarchSolution2, fanarchSolution3],
    testimonial: {
      quote: "They understood that for an athlete, the brand is everything. The platform they built is sleek, fast, and handles high-traffic drops during game nights without a hitch.",
      author: "Viktor, Head of Digital Growth"
    }
  },
  {
    id: "ayatum",
    title: "Ayatum",
    categories: "Education • SaaS • LMS",
    description: "A comprehensive EdTech ecosystem offering HD video lectures and interactive learning modules designed to make remote education feel personal and immersive.",
    visitLink: "https://ayatum.com",
    heroImage: ayatum,
    client: "Ayatum Education",
    services: "Product Design, LMS Development",
    timeline: "12 Weeks",
    challengeTitle: "Making Remote Learning Engaging.",
    challengeDescription: "Traditional learning management systems often felt like static document repositories, leading to high student dropout rates. The challenge was to create a 'Virtual Classroom' that combined high-definition video streaming with low-latency interactive quizzes and real-time student-teacher feedback loops.",
    challengeImages: [ayatumChallange1, ayatumChallange2],
    solutionTitle: "The Virtual Classroom Engine.",
    features: [
      { title: "Immersive Player", text: "Custom video player with multi-bitrate HD streaming." },
      { title: "Progress Tracking", text: "Gamified visual progress bars for student motivation." }
    ],
    solutionImages: [ayatumSolution1, ayatumSolution2, ayatumSolution3],
    testimonial: {
      quote: "Ayatum has redefined how our students consume content. The immersive player and tracking tools have made remote learning more effective than traditional classrooms.",
      author: "Dr. Sarah, Academic Director"
    }
  },
  {
    id: "foodu",
    title: "Foodu",
    categories: "Food Delivery • Logistics • SaaS",
    description: "A high-performance food delivery platform designed to empower local restaurants with direct-to-consumer logistics and real-time fleet management.",
    visitLink: "https://foodu.pk",
    heroImage: food1Img,
    client: "Foodu Logistics",
    services: "Logistics SaaS, Mobile Development",
    timeline: "14 Weeks",
    challengeTitle: "Optimizing Last-Mile Delivery.",
    challengeDescription: "Aggregator commissions were eating into local restaurant profits, while delivery delays were ruining customer experiences. We set out to build a proprietary logistics engine that optimized rider routes in real-time and provided restaurants with a 'Direct-to-Consumer' channel to reclaim their margins.",
    challengeImages: [fooduchallange1, fooduchallange2],
    solutionTitle: "Direct-to-Consumer Logistics & Routing.",
    features: [
      { title: "Real-time Tracking", text: "Precise GPS tracking for both customers and admins." },
      { title: "Order Hub", text: "Centralized kitchen management for multi-branch outlets." }
    ],
    solutionImages: [foodusolution1, foodusolution2, foodusolution3],
    testimonial: {
      quote: "Foodu allowed our restaurant group to bypass third-party apps and take control of our own delivery. The routing algorithm is a game-changer for our efficiency.",
      author: "Ahmed, Founder of Foodu Logistics"
    }
  },
  {
    id: "ecommerce",
    title: "Truckers",
    categories: "Logistics • Fintech • Marketplace",
    description: "A digital freight marketplace that revolutionizes heavy logistics by connecting fleet owners with shippers through a secure, automated matching engine.",
    visitLink: "https://truckers.pk",
    heroImage: ecommerce,
    client: "Truckers Global",
    services: "Fleet SaaS, Fintech Integration",
    timeline: "18 Weeks",
    challengeTitle: "Digitizing Heavy Logistics.",
    challengeDescription: "The heavy trucking industry was plagued by manual booking, lack of price transparency, and inefficient empty-return trips. We were tasked with digitizing a traditionally offline industry, creating a 'Load-Matching' algorithm that optimizes truck capacity while integrating fintech solutions for instant driver payments.",
    challengeImages: [echallenge1, echallenge2],
    solutionTitle: "Automated Dispatch & Fuel Management.",
    features: [
      { title: "Fuel Cards", text: "Digitally controlled spending limits for fleet drivers." },
      { title: "Load Matching", text: "Automated truck-to-load matching based on proximity." }
    ],
    solutionImages: [esolution1, esolution2, esolution3],
    testimonial: {
      quote: "By digitizing our fleet operations, Truckers.pk has reduced our idle time by 35%. The integration of fuel cards and automated matching is exactly what the industry needed.",
      author: "Zia, Operations Manager"
    }
  }
];