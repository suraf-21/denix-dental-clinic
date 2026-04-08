// src/components/Testimonials.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const testimonials = [
  { name: 'Nasrin Mondal', text: 'Clean environment and modern chamber. Dr. Mondal is very humble and knowledgeable. Highly recommended!', rating: 5, role: 'Patient' },
  { name: 'Nuruddin Mondal', text: 'The best destination for your dental health. Advanced treatment with care.', rating: 5, role: 'Patient' },
  { name: 'Dr. Soham Ghosh', text: 'Polite, well mannered Doctor with excellent clinical skills. Highly recommended for state of the art dental care.', rating: 5, role: 'Dental Professional' },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1 shadow-sm mb-4">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-semibold text-gray-700">Patient Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            What Our Patients Say
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-xl relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-blue-100" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-600 italic leading-relaxed">{testimonial.text}</p>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="font-bold text-gray-800">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <p className="text-gray-600">
            See more reviews on our{' '}
            <a href="#" className="text-blue-600 hover:underline font-semibold">Facebook Page</a>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Testimonials;