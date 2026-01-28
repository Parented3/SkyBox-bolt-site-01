'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-[#121212] pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-8"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            >
              Elevate Every Flight.{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">
                Premium Cuisine
              </span>
              , Zero Drama.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-2xl"
            >
              The new standard in cabin-ready catering for charter and fleet{'\u00A0'}operators.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/#fleet-solutions">
                <button className="group px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request Pricing</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
                </button>
              </Link>
              <Link href="/menu">
                <button className="group px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold text-lg hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#FF8C00] hover:border-transparent hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                  View Menu
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center space-x-8 pt-8"
            >
              <div>
                <div className="text-3xl font-bold text-white">30%</div>
                <div className="text-sm text-white/60">Cost Savings</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div>
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-sm text-white/60">Support</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div>
                <div className="text-3xl font-bold text-white">100+</div>
                <div className="text-sm text-white/60">Menu Items</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-[#D4AF37]/20 border border-[#D4AF37]/20">
              <div className="absolute inset-0 bg-gradient-to-br from-[#121212] via-[#1a1a1a] to-[#121212]"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 to-[#FF8C00]/10"></div>
              <img
                src="/images/flight-attendant-skybox-lunch.jpg"
                alt="Flight attendant presenting premium SkyBox catering service"
                className="relative w-full h-full object-contain p-4"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gradient-to-br from-[#D4AF37] to-[#FF8C00] rounded-full blur-3xl opacity-40"></div>
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-gradient-to-br from-[#FF8C00] to-[#D4AF37] rounded-full blur-3xl opacity-40"></div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
    </section>
  );
}
