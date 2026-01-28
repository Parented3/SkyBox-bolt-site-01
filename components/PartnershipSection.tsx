'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function PartnershipSection() {
  return (
    <section id="operations" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-[#FF8C00]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-[#D4AF37]/20 to-[#FF8C00]/20 border border-[#D4AF37]/30 rounded-full text-[#D4AF37] text-sm font-semibold mb-6">
            SKYBOX BRAND IDENTITY, PACKAGING DESIGN
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Powered by{' '}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-12">
            SkyBox On Board is proudly operated by EPICjet, bringing decades of aviation expertise to every{'\u00A0'}flight.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <Link
            href="https://flyepicjet.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-2xl hover:shadow-[#D4AF37]/20">
              <img
                src="/images/image.png"
                alt="Private jet at sunset reflecting on runway"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#121212]/80 via-[#121212]/60 to-[#121212]/80 group-hover:from-[#121212]/70 group-hover:to-[#121212]/70 transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-[#FF8C00]/30 mix-blend-overlay group-hover:opacity-100 opacity-70 transition-opacity duration-300"></div>

              <div className="relative aspect-video flex items-center justify-center p-12">
                <div className="text-center">
                  <div className="inline-flex items-center space-x-6 mb-8">
                    <div className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">
                      SkyBox
                    </div>
                    <div className="text-white/30 text-3xl">×</div>
                    <div className="text-4xl md:text-6xl font-bold">
                      <span className="text-white">EPIC</span><span className="text-white group-hover:text-[#4A90E2] transition-colors duration-300">jet</span>
                    </div>
                  </div>

                  <p className="text-white/80 text-lg mb-6 max-w-2xl mx-auto">
                    Experience the perfect synergy of gourmet catering and world-class aviation{'\u00A0'}services
                  </p>

                  <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full group-hover:bg-gradient-to-r group-hover:from-[#D4AF37] group-hover:to-[#FF8C00] transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-[#D4AF37]/30 group-hover:scale-105">
                    <span className="text-white font-semibold">Discover EPICjet</span>
                    <ArrowRight className="text-white group-hover:translate-x-1 transition-transform duration-300" size={20} />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-[#D4AF37] to-[#FF8C00] rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-[#FF8C00] to-[#D4AF37] rounded-full blur-3xl opacity-50"></div>
            </div>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-8 mt-16"
        >
          {[
            {
              title: 'Premium Fleet',
              description: 'Access to EPICjet\'s extensive network of luxury\u00A0aircraft',
            },
            {
              title: 'Expert Service',
              description: 'Decades of aviation excellence combined with culinary\u00A0mastery',
            },
            {
              title: 'Seamless Integration',
              description: 'End-to-end charter and catering\u00A0solutions',
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="text-center"
            >
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-white/60">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
