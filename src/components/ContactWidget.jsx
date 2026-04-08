// src/components/ContactWidget.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  X,
  ChevronRight,
  Send,
  CheckCircle,
  Sparkles,
  Smile,
  Star,
  Heart
} from 'lucide-react';
import DatePicker from 'react-datepicker';

const ContactWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showWelcomeMessage, setShowWelcomeMessage] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: new Date(),
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Auto-hide welcome message after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcomeMessage(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  const validateQuickForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name required';
    if (!formData.email.trim()) newErrors.email = 'Email required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = '10 digits required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!validateQuickForm()) return;
    
    setLoading(true);
    setTimeout(() => {
      setShowSuccess(true);
      setLoading(false);
      setFormData({ name: '', email: '', phone: '', date: new Date(), message: '' });
      setTimeout(() => {
        setShowSuccess(false);
        setIsOpen(false);
      }, 3000);
    }, 1000);
  };

  const quickMessages = [
    { icon: Smile, text: "🦷 Need a dental checkup?", color: "text-blue-500" },
    { icon: Sparkles, text: "✨ Free consultation on first visit!", color: "text-purple-500" },
    { icon: Heart, text: "❤️ We care about your smile!", color: "text-red-500" },
  ];

  const contactMethods = [
    { icon: Phone, label: 'Call Us', value: '+91 6291 234 567', action: 'tel:+916291234567', color: 'bg-green-500' },
    { icon: MessageCircle, label: 'WhatsApp', value: '+91 6291 234 567', action: 'https://wa.me/916291234567', color: 'bg-green-600' },
    { icon: Mail, label: 'Email Us', value: 'care@denixdental.com', action: 'mailto:care@denixdental.com', color: 'bg-blue-500' },
    { icon: MapPin, label: 'Visit Us', value: '123 Healthcare Ave', action: '#', color: 'bg-purple-500' },
  ];

  return (
    <>
      {/* Floating Widget Button */}
      <div className="fixed bottom-6 right-6 z-[9999]">
        {/* Welcome Message Bubble */}
        <AnimatePresence>
          {showWelcomeMessage && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-20 right-0 mb-2 w-80"
            >
              <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-2xl p-5 border border-blue-100 relative">
                {/* Speech bubble arrow */}
                <div className="absolute bottom-[-8px] right-6 w-4 h-4 bg-gradient-to-br from-white to-blue-50 border-r border-b border-blue-100 transform rotate-45" />
                
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2.5 rounded-full shadow-lg flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1 mb-2">
                      <p className="text-base font-bold text-gray-800">Welcome to Denix! 👋</p>
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Your smile is our priority! 🦷<br />
                      Get expert dental care with modern technology.
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => {
                          setShowWelcomeMessage(false);
                          setIsOpen(true);
                        }}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:shadow-md transition-all flex items-center gap-1"
                      >
                        Book Now <ChevronRight className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => setShowWelcomeMessage(false)}
                        className="text-gray-500 hover:text-gray-700 text-xs"
                      >
                        Maybe later
                      </button>
                    </div>
                  </div>
                  {/* X button - Clearly visible */}
                  <button
                    onClick={() => setShowWelcomeMessage(false)}
                    className="bg-gray-200 hover:bg-gray-300 rounded-full p-1.5 transition-colors flex-shrink-0"
                    aria-label="Close"
                  >
                    <X className="w-3.5 h-3.5 text-gray-600" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Widget Button - Always visible */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative group block"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />
          <div className="relative bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-full shadow-2xl">
            {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
            {!isOpen && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />}
          </div>
        </motion.button>

        {/* Widget Content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-20 right-0 mb-2 w-[380px] sm:w-[400px]"
            >
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="bg-white/20 p-2 rounded-xl">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold">Need Help?</h3>
                        <p className="text-xs text-blue-100">We're here for you</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="text-white/70 hover:text-white transition-colors bg-white/10 rounded-full p-1.5"
                      aria-label="Close"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Quick Messages Row */}
                <div className="px-4 pt-4 pb-2 border-b border-gray-100">
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {quickMessages.map((msg, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => {
                          setFormData({ ...formData, message: msg.text });
                          setActiveTab('chat');
                        }}
                        className="flex-shrink-0 px-3 py-1.5 bg-gray-100 rounded-full text-xs text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-1"
                      >
                        <span className="text-sm">{msg.text.split(' ')[0]}</span>
                        <span className="truncate max-w-[100px]">{msg.text.substring(msg.text.indexOf(' ') + 1)}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-100">
                  {[
                    { id: 'chat', label: 'Quick Chat', icon: MessageCircle },
                    { id: 'call', label: 'Contact', icon: Phone },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Content */}
                <div className="p-4 max-h-[450px] overflow-y-auto">
                  {activeTab === 'chat' ? (
                    <form onSubmit={handleQuickSubmit} className="space-y-3">
                      {showSuccess && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <p className="text-xs text-green-600">Request sent! We'll call you soon.</p>
                        </motion.div>
                      )}

                      <div>
                        <input
                          type="text"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full px-3 py-2 text-sm rounded-lg border ${
                            errors.name ? 'border-red-400' : 'border-gray-200'
                          } focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                        />
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <input
                          type="email"
                          placeholder="Email address"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full px-3 py-2 text-sm rounded-lg border ${
                            errors.email ? 'border-red-400' : 'border-gray-200'
                          } focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <input
                          type="tel"
                          placeholder="Phone number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full px-3 py-2 text-sm rounded-lg border ${
                            errors.phone ? 'border-red-400' : 'border-gray-200'
                          } focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                      </div>

                      <div>
                        <DatePicker
                          selected={formData.date}
                          onChange={(date) => setFormData({ ...formData, date })}
                          minDate={new Date()}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200 cursor-pointer"
                          placeholderText="Preferred date"
                          dateFormat="MMM d, yyyy"
                        />
                      </div>

                      <textarea
                        placeholder="Tell us about your concern..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows="2"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none"
                      />

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Request
                          </>
                        )}
                      </motion.button>
                    </form>
                  ) : (
                    <div className="space-y-3">
                      {contactMethods.map((method, idx) => (
                        <motion.a
                          key={idx}
                          href={method.action}
                          target={method.label === 'Call Us' || method.label === 'Email Us' ? '_self' : '_blank'}
                          whileHover={{ x: 5 }}
                          className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 group cursor-pointer"
                        >
                          <div className={`${method.color} p-2 rounded-lg text-white`}>
                            <method.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-gray-500">{method.label}</p>
                            <p className="text-sm font-medium text-gray-800">{method.value}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                      ))}

                      {/* Working Hours */}
                      <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-blue-600" />
                          <p className="text-xs font-semibold text-blue-800">Working Hours</p>
                        </div>
                        <p className="text-xs text-blue-700">Mon-Sat: 9:00 AM - 8:00 PM</p>
                        <p className="text-xs text-blue-700">Sunday: Closed</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-3 bg-gray-50 border-t border-gray-100">
                  <p className="text-center text-xs text-gray-400">
                    Response within 2 hours
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ContactWidget;