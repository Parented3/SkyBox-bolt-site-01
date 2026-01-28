'use client';

import { motion } from 'framer-motion';
import { Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#121212]">
      <Navigation />

      <article className="relative bg-gradient-to-b from-[#121212] via-[#1a1a1a] to-[#121212] pt-32 pb-20">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF8C00]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center space-x-2 text-white/60 hover:text-[#D4AF37] transition-colors duration-200 mb-8"
            >
              <ArrowLeft size={16} />
              <span>Back to Journal</span>
            </Link>

            <div className="flex items-center space-x-4 mb-6">
              <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/30">
                <span className="text-white">Operations</span>
              </div>
              <div className="flex items-center space-x-2 text-white/50 text-sm">
                <Calendar size={14} />
                <span>January 1, 2026</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              The 2026 Resolution: In-Flight Excellence Without the Drama
            </h1>

            <p className="text-xl text-white/70 leading-relaxed mb-12">
              In private aviation, reliability is as important as presentation. In-flight catering often introduces last-minute challenges that affect crew workflow and service delivery.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="text-white/80 leading-relaxed space-y-6">
              <p>
                The private aviation industry has long been defined by its commitment to excellence and precision. Yet, one aspect that continues to challenge operators is the complexity of in-flight catering. Behind the polished cabin doors and seamless service lies a web of coordination, timing, and logistics that can easily unravel.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Hidden Friction Points</h2>

              <p>
                For charter operators and fleet managers, the catering process introduces multiple points of potential friction. Last-minute passenger preferences, vendor availability, quality inconsistencies, and delivery timing all create operational challenges that cascade through the service chain.
              </p>

              <p>
                Consider the typical scenario: A charter is scheduled for departure at 2 PM. The catering order is placed 48 hours in advance, but passenger dietary requirements change the morning of the flight. The vendor scrambles to accommodate, quality control becomes rushed, packaging may be suboptimal, and the delivery arrives with only 30 minutes before departure. The crew is left managing the chaos while trying to maintain the premium experience passengers expect.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Case for Predictable Solutions</h2>

              <p>
                In any operational environment, predictability reduces stress and improves outcomes. When cabin crew can rely on consistent, cabin-ready meal solutions, they can focus on what matters most: passenger service and safety.
              </p>

              <p>
                Cabin-ready solutions eliminate the need for extensive onboard preparation. Meals arrive properly portioned, appropriately packaged for altitude service, and ready to present. This isn't about cutting corners—it's about eliminating unnecessary variables that introduce risk and complexity.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">Standardization and Crew Efficiency</h2>

              <p>
                Flight crews operate in a high-stakes environment where every minute matters. Standardized packaging and controlled logistics reduce the cognitive load on crew members. They know exactly what to expect, how to handle each item, and how to present it to passengers.
              </p>

              <p>
                When packaging is designed with cabin storage and service in mind, it reduces fumbling, prevents spills, and maintains presentation standards even in turbulence. Standardization also means that new crew members can quickly learn the service protocol without extensive training on each individual catering arrangement.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">Why Consistency Matters More Than Novelty</h2>

              <p>
                The aviation industry has learned this lesson repeatedly: consistency is the foundation of reliability. This principle applies as much to catering as it does to maintenance schedules and flight operations.
              </p>

              <p>
                While novelty and creativity have their place, they shouldn't come at the expense of operational efficiency. Passengers value quality and reliability more than constant innovation. A consistently excellent meal service, delivered without drama or delay, creates more positive impressions than an ambitious menu that arrives late or presents service challenges.
              </p>

              <p>
                Fleet operators who prioritize consistency in their catering programs report fewer complaints, reduced waste, and improved crew satisfaction. These benefits compound over time, contributing to better overall operational performance and brand reputation.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Path Forward</h2>

              <p>
                As we move into 2026, the most successful aviation catering programs will be those that recognize the value of simplicity and reliability. This doesn't mean sacrificing quality—quite the opposite. It means designing systems that allow quality to be delivered consistently, without requiring heroic efforts from crew members or last-minute vendor coordination.
              </p>

              <p>
                The resolution for the new year should be clear: prioritize solutions that reduce operational friction, support crew efficiency, and deliver predictable excellence. Because in aviation, as in life, the most impressive achievements are often those that look effortless from the outside.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 pt-8 border-t border-white/10"
          >
            <Link
              href="/blog"
              className="inline-flex items-center space-x-2 text-white/60 hover:text-[#D4AF37] transition-colors duration-200"
            >
              <ArrowLeft size={16} />
              <span>Back to Journal</span>
            </Link>
          </motion.div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
