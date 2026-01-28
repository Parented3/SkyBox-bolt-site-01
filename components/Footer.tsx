'use client';

import { motion } from 'framer-motion';
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">Contact</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Ready to elevate your aviation catering experience?<br />
            Get in touch with us today.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-4 mb-4">
              <img
                src="/images/skybox-logo-navigation.png"
                alt="SkyBox On Board"
                className="h-8 w-auto"
              />
              <div className="text-white/30">×</div>
              <Link href="https://flyepicjet.com/" target="_blank" className="hover:opacity-80 transition-opacity duration-200">
                <img
                  src="/images/epicjet_logo_on_black.png"
                  alt="EpicJet"
                  className="h-7 w-auto"
                />
              </Link>
            </div>
            <p className="text-white/70 mb-2 leading-relaxed">
              Elevating aviation catering with premium cuisine and zero drama.
            </p>
            <p className="text-white/50 text-xs mb-6 italic">
              SkyBox On Board is a premium service provided by Epic Jet.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-110"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-110"
              >
                <Instagram size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#menu" className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200">
                  Catering Menu
                </Link>
              </li>
              <li>
                <Link href="/#fleet-solutions" className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200">
                  Fleet Solutions
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200">
                  Charter Services
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors duration-200">
                  Custom Menus
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="text-[#D4AF37] flex-shrink-0 mt-1" size={16} />
                <span className="text-white/70 text-sm">bw@flyepicjet.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="text-[#D4AF37] flex-shrink-0 mt-1" size={16} />
                <span className="text-white/70 text-sm">+1 (508) 221-3292</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-[#D4AF37] flex-shrink-0 mt-1" size={16} />
                <span className="text-white/70 text-sm">Available Nationwide</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-white font-semibold mb-4">Blog</h3>
            <p className="text-white/70 text-sm mb-4">
              Culinary insights and fleet optimization strategies.
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]/50 transition-colors duration-200"
              />
              <Link href="/blog">
                <button className="w-full px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white rounded-full font-semibold hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-300 transform hover:scale-105">
                  The Skybox Journal
                </button>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/50 text-sm">
              © 2025 SkyBox On Board. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-white/50 hover:text-[#D4AF37] transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-white/50 hover:text-[#D4AF37] transition-colors duration-200">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-white/50 hover:text-[#D4AF37] transition-colors duration-200">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
