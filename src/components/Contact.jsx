// src/components/Contact.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Calendar,
  MessageSquare,
  User,
  Smartphone,
  ChevronRight,
  Shield,
  ThumbsUp,
  Sparkles,
  MapPin,
  Award,
  Star,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: new Date(),
    time: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);

  const timeSlots = [
    { value: '9:00 AM', label: 'Morning 9:00 AM', available: true },
    { value: '10:00 AM', label: 'Morning 10:00 AM', available: true },
    { value: '11:00 AM', label: 'Late Morning 11:00 AM', available: true },
    { value: '12:00 PM', label: 'Noon 12:00 PM', available: true },
    { value: '2:00 PM', label: 'Afternoon 2:00 PM', available: true },
    { value: '3:00 PM', label: 'Afternoon 3:00 PM', available: true },
    { value: '4:00 PM', label: 'Late Afternoon 4:00 PM', available: true },
    { value: '5:00 PM', label: 'Evening 5:00 PM', available: true },
    { value: '6:00 PM', label: 'Evening 6:00 PM', available: false },
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    if (!formData.time) {
      newErrors.time = 'Please select a preferred time slot';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: new Date(),
        time: '',
        message: ''
      });
      
      // Clear success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const getSelectedTimeLabel = () => {
    const selected = timeSlots.find(slot => slot.value === formData.time);
    return selected ? selected.label : 'Select preferred time';
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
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
            <Sparkles className="w-4 h-4" />
            Book Your Visit
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Schedule Your{' '}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Appointment
            </span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Ready for a healthier smile? Book your appointment today and experience premium dental care
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Side - Info Cards */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              {/* Main Info Card */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-700" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 group-hover:scale-150 transition-transform duration-700" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <Shield className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-sm opacity-80">Premium Dental Care</p>
                      <p className="text-2xl font-bold">Denix Clinic</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                      <Phone className="w-5 h-5" />
                      <div>
                        <p className="text-xs opacity-70">Emergency Contact</p>
                        <p className="font-semibold">+91 6291 234 567</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                      <Mail className="w-5 h-5" />
                      <div>
                        <p className="text-xs opacity-70">Email Us</p>
                        <p className="font-semibold">care@denixdental.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                      <MapPin className="w-5 h-5" />
                      <div>
                        <p className="text-xs opacity-70">Visit Us</p>
                        <p className="font-semibold">123 Healthcare Ave, Medical District</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                      <Clock className="w-5 h-5" />
                      <div>
                        <p className="text-xs opacity-70">Working Hours</p>
                        <p className="font-semibold">Monday - Saturday: 9AM - 8PM</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/20">
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="w-4 h-4" />
                      <p className="text-sm">98% patient satisfaction</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits Cards */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-bold text-gray-800">Free Consultation</h4>
                  <p className="text-xs text-gray-500 mt-1">First visit absolutely free</p>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="font-bold text-gray-800">Flexible Timing</h4>
                  <p className="text-xs text-gray-500 mt-1">Weekend appointments available</p>
                </motion.div>
              </div>

              {/* Trust Badges */}
              <div className="bg-white rounded-2xl p-4 shadow-md">
                <div className="flex items-center justify-around">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-800">5000+</p>
                    <p className="text-xs text-gray-500">Happy Patients</p>
                  </div>
                  <div className="w-px h-10 bg-gray-200" />
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-800">15+</p>
                    <p className="text-xs text-gray-500">Expert Dentists</p>
                  </div>
                  <div className="w-px h-10 bg-gray-200" />
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-800">24/7</p>
                    <p className="text-xs text-gray-500">Emergency Care</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Side - Appointment Form */}
          <AnimatedSection delay={0.4}>
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-gray-100">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-xl">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Book an Appointment</h3>
                  <p className="text-xs text-gray-500">Fill the form below to schedule your visit</p>
                </div>
              </div>
              
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl flex items-center gap-3"
                  >
                    <div className="bg-green-500 rounded-full p-1">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-green-800">Appointment Request Submitted!</p>
                      <p className="text-sm text-green-600">We'll contact you within 2 hours to confirm your slot.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="space-y-4">
                {/* Name Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 ${
                      errors.name 
                        ? 'border-red-400 focus:ring-red-200 focus:border-red-400' 
                        : 'border-gray-200 focus:border-blue-400 focus:ring-blue-200'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" />
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 ${
                      errors.email 
                        ? 'border-red-400 focus:ring-red-200 focus:border-red-400' 
                        : 'border-gray-200 focus:border-blue-400 focus:ring-blue-200'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Smartphone className="w-3.5 h-3.5" />
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10 digit mobile number"
                    className={`w-full px-4 py-3 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 ${
                      errors.phone 
                        ? 'border-red-400 focus:ring-red-200 focus:border-red-400' 
                        : 'border-gray-200 focus:border-blue-400 focus:ring-blue-200'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Date Picker - Improved */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <DatePicker
                      selected={formData.date}
                      onChange={(date) => setFormData({ ...formData, date })}
                      minDate={new Date()}
                      maxDate={new Date(new Date().setMonth(new Date().getMonth() + 3))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all cursor-pointer"
                      dateFormat="EEEE, MMMM d, yyyy"
                      placeholderText="Select a date"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Available: Monday to Saturday (Closed Sunday)
                  </p>
                </div>

                {/* Time Dropdown - Enhanced */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Preferred Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsTimeDropdownOpen(!isTimeDropdownOpen)}
                      className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between transition-all duration-200 ${
                        errors.time 
                          ? 'border-red-400 focus:ring-red-200' 
                          : 'border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200'
                      } ${formData.time ? 'text-gray-800' : 'text-gray-400'}`}
                    >
                      <span>{getSelectedTimeLabel()}</span>
                      {isTimeDropdownOpen ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                    
                    <AnimatePresence>
                      {isTimeDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute z-20 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden"
                        >
                          <div className="max-h-64 overflow-y-auto">
                            {timeSlots.map((slot) => (
                              <button
                                key={slot.value}
                                type="button"
                                disabled={!slot.available}
                                onClick={() => {
                                  if (slot.available) {
                                    setFormData({ ...formData, time: slot.value });
                                    setIsTimeDropdownOpen(false);
                                    if (errors.time) setErrors({ ...errors, time: '' });
                                  }
                                }}
                                className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between ${
                                  formData.time === slot.value ? 'bg-blue-50 text-blue-600' : ''
                                } ${!slot.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                              >
                                <div>
                                  <p className={`font-medium ${formData.time === slot.value ? 'text-blue-600' : 'text-gray-700'}`}>
                                    {slot.label}
                                  </p>
                                  {slot.available && (
                                    <p className="text-xs text-gray-400">Available</p>
                                  )}
                                </div>
                                {formData.time === slot.value && (
                                  <CheckCircle className="w-4 h-4 text-blue-600" />
                                )}
                                {!slot.available && (
                                  <span className="text-xs text-red-400">Booked</span>
                                )}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  {errors.time && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.time}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-1">
                    ⏰ Morning: 9AM-12PM | Afternoon: 2PM-6PM
                  </p>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    Additional Notes
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows="3"
                    placeholder="Any specific concerns or preferred doctor?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <span>Book Appointment</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </motion.button>

                <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                  <Shield className="w-3 h-3" />
                  Your information is secure and confidential
                </p>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;