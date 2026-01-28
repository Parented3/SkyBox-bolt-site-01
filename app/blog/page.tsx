'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const blogPosts = [
  {
    id: 'in-flight-excellence-without-drama',
    category: 'Operations',
    title: 'The 2026 Resolution: In-Flight Excellence Without the Drama',
    date: 'January 1, 2026',
    excerpt: 'In private aviation, reliability is as important as presentation. In-flight catering often introduces last-minute challenges that affect crew workflow and service delivery.',
  },
  {
    id: 'packaging-matters-at-altitude',
    category: 'Culinary',
    title: 'The Art of the Box: Why Packaging Matters at Altitude',
    date: 'January 8, 2026',
    excerpt: 'In aviation, packaging is not decoration — it\'s part of the service system.',
  },
  {
    id: 'flavor-at-altitude',
    category: 'Culinary',
    title: 'Flavor at Altitude: What Changes in the Air',
    date: 'January 15, 2026',
    excerpt: 'Taste perception changes in pressurized cabins, affecting how food is experienced in flight.',
  },
  {
    id: 'operational-efficiency-fleet-catering',
    category: 'Operations',
    title: 'Operational Efficiency in Fleet Catering',
    date: 'January 22, 2026',
    excerpt: 'Modern fleet operations increasingly rely on visibility, planning, and standardized systems.',
  },
  {
    id: 'skybox-epic-jet-partnership',
    category: 'Partnerships',
    title: 'SkyBox On Board and Epic Jet: A Service Alignment',
    date: 'January 29, 2026',
    excerpt: 'Service partnerships work best when operational standards are aligned.',
  },
];

const categoryColors = {
  Operations: 'from-blue-500/20 to-blue-600/20 border-blue-500/30',
  Culinary: 'from-[#D4AF37]/20 to-[#FF8C00]/20 border-[#D4AF37]/30',
  Partnerships: 'from-green-500/20 to-emerald-600/20 border-green-500/30',
};

export default function Blog() {
  return (
    <main className="min-h-screen bg-[#121212]">
      <Navigation />

      <section className="relative min-h-screen bg-gradient-to-b from-[#121212] via-[#1a1a1a] to-[#121212] pt-32 pb-20">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF8C00]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              The SkyBox <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">Journal</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">Culinary insights and fleet optimization strategies from the world of private aviation.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Link href={`/blog/${post.id}`}>
                  <div className="h-full bg-gradient-to-br from-[#1a1a1a] to-[#121212] rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/10">
                    <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 bg-gradient-to-r ${categoryColors[post.category as keyof typeof categoryColors]} border`}>
                      <span className="text-white">{post.category}</span>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-[#D4AF37] transition-colors duration-300">
                      {post.title}
                    </h2>

                    <p className="text-white/60 text-sm mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-white/50 text-xs">{post.date}</span>
                      <div className="flex items-center space-x-2 text-[#D4AF37] text-sm font-medium group-hover:space-x-3 transition-all duration-300">
                        <span>Read More</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-16"
          >
            <Link
              href="/"
              className="text-white/60 hover:text-[#D4AF37] transition-colors duration-200"
            >
              ← Back to Home
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
