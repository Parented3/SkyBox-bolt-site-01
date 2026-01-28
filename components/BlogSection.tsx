'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';

const blogPosts = [
  {
    title: 'The Future of In-Flight Dining',
    excerpt: 'Exploring how premium aviation catering is revolutionizing the private charter experience with Michelin-inspired\u00A0cuisine.',
    image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: 'Jan 10, 2026',
    readTime: '5 min read',
    category: 'Innovation',
  },
  {
    title: 'Operational Efficiency for Fleet Managers',
    excerpt: 'Discover proven strategies to reduce catering costs by 30% while maintaining five-star service\u00A0standards.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: 'Jan 8, 2026',
    readTime: '7 min read',
    category: 'Operations',
  },
  {
    title: 'Sustainable Aviation Catering',
    excerpt: 'How climate-controlled logistics and eco-friendly packaging are shaping the future of aviation\u00A0dining.',
    image: '/images/windmills.png',
    date: 'Jan 5, 2026',
    readTime: '6 min read',
    category: 'Sustainability',
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-gradient-to-b from-[#1a1a1a] to-[#121212]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Insights & <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">Innovation</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Stay informed with the<br />
            latest trends and best practices<br />
            in aviation catering
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group bg-gradient-to-br from-[#1a1a1a] to-[#121212] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/10"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] rounded-full text-xs font-semibold text-white">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-4 text-white/50 text-xs mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="text-white/70 leading-relaxed mb-4 text-sm">
                  {post.excerpt}
                </p>

                <Link
                  href="/blog"
                  className="inline-flex items-center space-x-2 text-[#D4AF37] hover:text-[#FF8C00] transition-colors duration-300 text-sm font-semibold"
                >
                  <span>Read More</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/blog">
            <button className="px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/5 hover:border-[#D4AF37]/50 transition-all duration-300">
              View All Articles
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
