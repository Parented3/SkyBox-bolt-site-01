'use client';

import { motion } from 'framer-motion';
import { Zap, Thermometer, TrendingUp } from 'lucide-react';

const pillars = [
  {
    icon: Zap,
    title: 'Drama-Free Efficiency',
    description: 'Streamlined ordering, precise timing, and flawless execution. Every flight, every\u00A0time.',
  },
  {
    icon: Thermometer,
    title: 'Climate-Controlled Quality',
    description: 'Advanced temperature management ensures every dish arrives in perfect\u00A0condition.',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Solutions',
    description: 'From single charters to entire fleets, our systems scale effortlessly with your\u00A0operations.',
  },
];

export default function PillarsSection() {
  return (
    <section id="difference" className="py-24 bg-gradient-to-b from-[#121212] to-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The SkyBox <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">Difference</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Three pillars that set a new standard for aviation catering{'\u00A0'}excellence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="relative h-full bg-gradient-to-br from-[#1a1a1a] to-[#121212] rounded-3xl p-8 border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#FF8C00] flex items-center justify-center mb-6 shadow-lg shadow-[#D4AF37]/20"
                >
                  <pillar.icon className="text-white" size={32} />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {pillar.title}
                </h3>

                <p className="text-white/70 leading-relaxed">
                  {pillar.description}
                </p>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-3xl"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
