'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    id: 'tracking',
    text: 'Real-time order tracking',
    highlight: { x: 50, y: 280, width: 300, height: 80 }
  },
  {
    id: 'dashboard',
    text: 'Centralized fleet dashboard',
    highlight: { x: 50, y: 100, width: 300, height: 150 }
  },
  {
    id: 'analytics',
    text: 'Cost analytics & reporting',
    highlight: { x: 280, y: 300, width: 200, height: 100 }
  },
  {
    id: 'integration',
    text: 'Seamless POS integration',
    highlight: { x: 400, y: 250, width: 200, height: 150 }
  },
  {
    id: 'customization',
    text: 'Customizable menu planning',
    highlight: { x: 450, y: 300, width: 180, height: 120 }
  }
];

export default function CostEffectiveSection() {
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  return (
    <section id="fleet-solutions" className="py-24 bg-gradient-to-b from-[#1a1a1a] to-[#121212] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Dashboard Image in Glassmorphism Card */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 p-2 shadow-2xl shadow-black/40">
              {/* Image Container */}
              <div className="relative aspect-video rounded-[20px] overflow-hidden bg-[#0a0a0a]">
                <Image
                  src="/images/image copy copy.png"
                  alt="Fleet Management Dashboard showing cost reduction analytics"
                  fill
                  className="object-contain"
                  quality={100}
                  priority
                  unoptimized
                />

                {/* Interactive Highlight Overlays */}
                {hoveredFeature && features.find(f => f.id === hoveredFeature) && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    <div
                      className="absolute bg-[#D4AF37]/20 border-2 border-[#D4AF37] rounded-lg shadow-lg shadow-[#D4AF37]/50"
                      style={{
                        left: `${features.find(f => f.id === hoveredFeature)?.highlight.x}px`,
                        top: `${features.find(f => f.id === hoveredFeature)?.highlight.y}px`,
                        width: `${features.find(f => f.id === hoveredFeature)?.highlight.width}px`,
                        height: `${features.find(f => f.id === hoveredFeature)?.highlight.height}px`,
                      }}
                    />
                  </motion.div>
                )}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#D4AF37]/20 to-[#FF8C00]/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-[#FF8C00]/20 to-[#D4AF37]/20 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Header with Gradient Text */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="bg-gradient-to-r from-[#D4AF37] via-[#F4C430] to-[#FF8C00] bg-clip-text text-transparent">
                  Cost-Effective Excellence
                </span>
              </h2>
              <p className="text-xl text-white/70 leading-relaxed">
                Maximize value without compromising quality. Our fleet management platform delivers{' '}
                <span className="font-bold text-white text-2xl">up to 30% savings</span> through intelligent ordering and waste{'\u00A0'}reduction.
              </p>
            </div>

            {/* Interactive Feature List */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredFeature(feature.id)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className="flex items-center gap-4 group cursor-pointer p-3 rounded-xl hover:bg-white/5 transition-all duration-300"
                >
                  {/* Custom Gold Checkmark */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    hoveredFeature === feature.id
                      ? 'bg-gradient-to-br from-[#D4AF37] to-[#FF8C00] scale-110 shadow-lg shadow-[#D4AF37]/50'
                      : 'bg-gradient-to-br from-[#D4AF37]/80 to-[#FF8C00]/80'
                  }`}>
                    <Check className="text-white" size={18} strokeWidth={3} />
                  </div>

                  <span className={`text-lg transition-all duration-300 ${
                    hoveredFeature === feature.id
                      ? 'text-white font-semibold translate-x-1'
                      : 'text-white/80'
                  }`}>
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {/* Request Pricing Button */}
              <motion.a
                href="mailto:bw@flyepicjet.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white font-semibold rounded-full shadow-lg shadow-[#D4AF37]/30 hover:shadow-xl hover:shadow-[#D4AF37]/40 transition-all duration-300 text-center"
              >
                Request Pricing
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
