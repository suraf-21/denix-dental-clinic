// src/components/Featured.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Handshake, Microscope } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const features = [
  { icon: User, title: 'Experienced Dentists', desc: '3000+ successful treatments', color: 'blue' },
  { icon: Shield, title: 'Painless Treatment', desc: 'Advanced anesthesia techniques', color: 'cyan' },
  { icon: Handshake, title: 'Guaranteed Results', desc: '100% satisfaction guaranteed', color: 'indigo' },
  { icon: Microscope, title: 'Modern Equipment', desc: 'CEREC, Laser dentistry', color: 'purple' },
];

const Featured = () => {
  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-100 to-blue-200 text-blue-600',
      cyan: 'from-cyan-100 to-cyan-200 text-cyan-600',
      indigo: 'from-indigo-100 to-indigo-200 text-indigo-600',
      purple: 'from-purple-100 to-purple-200 text-purple-600',
    };
    return colors[color] || colors.blue;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Complete Care on Your Schedule
          </h2>
          <p className="mt-4 text-gray-600 text-lg">Bringing Life to Your Smile</p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className={`bg-gradient-to-br ${getColorClasses(feature.color)} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <feature.icon className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-500">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;