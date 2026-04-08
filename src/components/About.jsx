// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Shield, MapPin, Award, Users, Calendar } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const About = () => {
  const features = [
    { icon: Stethoscope, title: 'Friendly Clinic', desc: 'Warm, welcoming environment for your comfort' },
    { icon: Shield, title: 'Modern Dentistry', desc: 'State-of-the-art technology and painless treatments' },
    { icon: Award, title: 'Expert Team', desc: 'Highly skilled dental professionals' },
    { icon: Users, title: 'Patient First', desc: 'Personalized care for every patient' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold mb-4"
          >
            About Us
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Denix Dental Clinic
            </span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            We're passionate about transforming smiles and improving lives through exceptional dental care.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-blue-50 transition-all duration-300 group cursor-pointer"
                >
                  <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-xl text-white group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600 mt-1">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
              
              <motion.a
                href="#"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 text-blue-600 font-semibold mt-4 cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                View on Google Map
              </motion.a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4} className="relative">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=500&fit=crop"
                alt="Dental Clinic"
                className="rounded-2xl shadow-2xl relative z-10 w-full object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4 z-20">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Calendar className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Book Your Visit</p>
                    <p className="text-sm text-gray-500">Free Consultation</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;