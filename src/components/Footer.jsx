// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Smile, Github, Linkedin, Mail, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-400 to-blue-600 p-2 rounded-xl">
              <Smile className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-lg">Denix</p>
              <p className="text-xs text-gray-400">Premium Dental Care</p>
            </div>
          </div>
          
          <p className="text-gray-400 text-sm text-center">
            © 2024 Denix Dental Clinic. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            <motion.a whileHover={{ y: -3 }} href="#" className="text-gray-400 hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a whileHover={{ y: -3 }} href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </motion.a>
            <motion.a whileHover={{ y: -3 }} href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </motion.a>
            <motion.a whileHover={{ y: -3 }} href="#" className="text-gray-400 hover:text-white transition-colors">
              <Mail className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for beautiful smiles
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;