'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ExperienceSection() {
  return (
    <section id="elevate" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://cdn.pixabay.com/vimeo/437618398/aerial-39894.mp4?width=1280&hash=ed5f5c5a5a0c3a2e4e8b8f6e8d3e6f7b4e3c6f7e" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[#0a0a0a]/30"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">
              Elevate Every Flight
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-white leading-relaxed max-w-4xl mx-auto">
            Experience the seamless fusion of gourmet excellence and operational precision. We bring the Michelin-inspired kitchen directly to your cabin, ensuring every journey is as effortless as it&nbsp;is&nbsp;exquisite.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link href="/menu">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white rounded-full font-semibold text-lg shadow-lg shadow-[#D4AF37]/30 hover:shadow-2xl hover:shadow-[#D4AF37]/40 transition-all duration-300"
              >
                Explore the Menu
              </motion.button>
            </Link>

            <Link href="https://flyepicjet.com/" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white rounded-full font-semibold text-lg hover:bg-gradient-to-r hover:from-[#D4AF37] hover:to-[#FF8C00] hover:border-transparent hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all duration-300"
              >
                Our Partnership
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
