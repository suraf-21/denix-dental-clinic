// src/components/Services.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  Smile, 
  Brush, 
  Scissors, 
  Droplets,
  Sparkles,
  Bone,
  Shield,
  Star,
  ArrowRight,
  Clock,
  CheckCircle,
  Award,
  Zap,
  Heart,
  ThumbsUp
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';

// Custom Tooth icon
const ToothIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4.5C8 4.5 6 7 6 9c0 3 2 8 6 8s6-5 6-8c0-2-2-4.5-6-4.5z" />
    <path d="M8 9c0-1 1-2 2-2" />
    <path d="M16 9c0-1-1-2-2-2" />
  </svg>
);

const services = [
  { 
    icon: ToothIcon, 
    name: 'Root Canal Treatment', 
    desc: 'Painless RCT with modern technology and advanced anesthesia techniques',
    features: ['Painless procedure', 'Single visit option', 'Laser assisted treatment'],
    duration: '60-90 mins',
    popular: true,
    color: 'blue'
  },
  { 
    icon: Scissors, 
    name: 'Oral Surgery', 
    desc: 'Expert surgical procedures including wisdom tooth removal and corrective jaw surgery',
    features: ['Wisdom tooth extraction', 'Dental implants', 'Jaw correction surgery'],
    duration: '90-120 mins',
    popular: false,
    color: 'indigo'
  },
  { 
    icon: Smile, 
    name: 'Smile Designing', 
    desc: 'Transform your smile with veneers, bonding, and complete smile makeovers',
    features: ['Porcelain veneers', 'Dental bonding', 'Gum contouring'],
    duration: '2-3 visits',
    popular: true,
    color: 'purple'
  },
  { 
    icon: Activity, 
    name: 'Orthodontics', 
    desc: 'Straighten your teeth with traditional braces or invisible aligners',
    features: ['Metal braces', 'Ceramic braces', 'Clear aligners'],
    duration: '12-24 months',
    popular: false,
    color: 'emerald'
  },
  { 
    icon: Brush, 
    name: 'Teeth Whitening', 
    desc: 'Professional bleaching treatment for a brighter, confident smile',
    features: ['In-office whitening', 'Take-home kits', 'Immediate results'],
    duration: '60 mins',
    popular: true,
    color: 'amber'
  },
  { 
    icon: Bone, 
    name: 'Dental Implants', 
    desc: 'Permanent tooth replacement solution that looks and feels natural',
    features: ['Titanium implants', 'Same-day crowns', 'Long-lasting solution'],
    duration: '3-6 months',
    popular: false,
    color: 'rose'
  },
  { 
    icon: Droplets, 
    name: 'Prosthetics', 
    desc: 'Custom-made dentures and bridges for missing teeth restoration',
    features: ['Full dentures', 'Partial dentures', 'Dental bridges'],
    duration: '2-3 weeks',
    popular: false,
    color: 'violet'
  },
  { 
    icon: Sparkles, 
    name: 'Cosmetic Dentistry', 
    desc: 'Enhance your smile with advanced cosmetic procedures',
    features: ['Dental bonding', 'Inlays & Onlays', 'Gum reshaping'],
    duration: '60-90 mins',
    popular: false,
    color: 'fuchsia'
  },
];

const colorGradients = {
  blue: 'from-blue-500 to-blue-700',
  indigo: 'from-indigo-500 to-indigo-700',
  purple: 'from-purple-500 to-purple-700',
  emerald: 'from-emerald-500 to-emerald-700',
  amber: 'from-amber-500 to-amber-700',
  rose: 'from-rose-500 to-rose-700',
  violet: 'from-violet-500 to-violet-700',
  fuchsia: 'from-fuchsia-500 to-fuchsia-700',
};

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredServices = filter === 'all' 
    ? services 
    : services.filter(s => {
        if (filter === 'cosmetic') return ['Smile Designing', 'Teeth Whitening', 'Cosmetic Dentistry'].includes(s.name);
        if (filter === 'surgical') return ['Oral Surgery', 'Dental Implants'].includes(s.name);
        if (filter === 'restorative') return ['Root Canal Treatment', 'Prosthetics'].includes(s.name);
        return true;
      });

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full opacity-20 blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-100 to-purple-100 rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-4 shadow-lg"
          >
            <Zap className="w-4 h-4" />
            Our Premium Services
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Comprehensive{' '}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              Dental Care
            </span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Experience world-class dental treatments with cutting-edge technology and personalized care
          </p>
          
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter('all')}
              className={`px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-300 ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              All Services
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter('cosmetic')}
              className={`px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-300 ${
                filter === 'cosmetic'
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Cosmetic Dentistry
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter('surgical')}
              className={`px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-300 ${
                filter === 'surgical'
                  ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Surgical Dentistry
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter('restorative')}
              className={`px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-300 ${
                filter === 'restorative'
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Restorative Dentistry
            </motion.button>
          </div>
        </AnimatedSection>

        {/* Stats Bar */}
        <AnimatedSection delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { number: '5000+', label: 'Happy Patients', icon: Smile },
              { number: '98%', label: 'Success Rate', icon: Award },
              { number: '15+', label: 'Expert Dentists', icon: Shield },
              { number: '24/7', label: 'Emergency Care', icon: Clock },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-4 text-center shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{stat.number}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedService(service)}
              className="group cursor-pointer"
            >
              <div className="relative h-full bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      Most Requested
                    </div>
                  </div>
                )}
                
                {/* Card Content */}
                <div className="p-6">
                  {/* Icon with gradient background */}
                  <div className={`bg-gradient-to-br ${colorGradients[service.color]} w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {service.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {service.desc}
                  </p>
                  
                  {/* Features */}
                  <div className="space-y-1.5 mb-4">
                    {service.features.slice(0, 2).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle className={`w-3.5 h-3.5 text-${service.color}-500`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                    {service.features.length > 2 && (
                      <p className="text-xs text-blue-500">+{service.features.length - 2} more services</p>
                    )}
                  </div>
                  
                  {/* Duration */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-400">Treatment Duration</p>
                        <p className="text-sm font-semibold text-gray-700">{service.duration}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Learn More Link */}
                  <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className={`text-sm font-semibold text-${service.color}-600`}>Learn More</span>
                    <ArrowRight className={`w-4 h-4 text-${service.color}-600 group-hover:translate-x-1 transition-transform`} />
                  </div>
                </div>
                
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/0 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <AnimatedSection delay={0.3}>
          <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
            
            <div className="relative z-10 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Why Choose Denix Dental Care?</h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                We combine expertise, technology, and compassion to deliver exceptional dental care
              </p>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Shield, title: 'ISO Certified', desc: 'International quality standards' },
                  { icon: Award, title: 'Award Winning', desc: 'Best dental clinic 2024' },
                  { icon: Clock, title: 'Same Day Crown', desc: 'CEREC technology' },
                  { icon: Smile, title: 'Painless Care', desc: 'Advanced anesthesia techniques' },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center hover:bg-white/20 transition-all duration-300"
                  >
                    <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-xs text-blue-100">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Free Consultation Banner */}
        <AnimatedSection delay={0.4}>
          <div className="mt-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 shadow-lg overflow-hidden relative">
            <div className="absolute inset-0 bg-white/10 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-white/90 text-sm">We Care About Your Smile</p>
                  <p className="text-white text-xl font-bold">Free Initial Consultation</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-white/90 text-sm">Book Your Appointment Today</p>
                  <p className="text-white text-lg font-semibold">Call: +91 6291 234 567</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Book Now
                </motion.button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl"
            >
              <div className={`bg-gradient-to-br ${colorGradients[selectedService.color]} w-20 h-20 rounded-2xl flex items-center justify-center mb-5`}>
                <selectedService.icon className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedService.name}</h3>
              <p className="text-gray-600 mb-4">{selectedService.desc}</p>
              
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">Key Features:</h4>
                <ul className="space-y-2">
                  {selectedService.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600">
                      <CheckCircle className={`w-4 h-4 text-${selectedService.color}-500`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-400">Estimated Duration</p>
                  <p className="text-lg font-semibold text-gray-800">{selectedService.duration}</p>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedService(null);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold"
                >
                  Book Appointment
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedService(null)}
                  className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;