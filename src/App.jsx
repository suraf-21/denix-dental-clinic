// src/App.jsx
import React, { useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Featured from './components/Featured';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactWidget from './components/ContactWidget';
import { ArrowUp } from 'lucide-react';

function App() {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const img = new Image();
    img.src = '/hero-girl.jpg';
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-50" />
      
      <Navbar />
      <Hero />
      
      {/* Section Divider */}
      <div className="relative">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
          <svg className="relative block w-full h-12" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff" opacity="0.8"></path>
          </svg>
        </div>
      </div>

      <main className="relative z-10">
        <About />
        <div className="section-wave py-8">
          <Services />
        </div>
        <Featured />
        <Testimonials />
        <Contact />
      </main>
      
      <Footer />
      
      {/* Contact Widget */}
      <ContactWidget />
      
      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: scrollYProgress.get() > 0.2 ? 1 : 0, scale: scrollYProgress.get() > 0.2 ? 1 : 0 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-6 z-40 bg-gradient-to-r from-blue-500 to-blue-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </div>
  );
}

export default App;