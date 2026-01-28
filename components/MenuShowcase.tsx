'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import Link from 'next/link';

const menuItems = [
  {
    name: 'Wagyu Beef Tenderloin',
    description: 'Pan-seared to perfection with truffle reduction and seasonal vegetables',
    category: 'Main Course',
    image: '/images/firefly_gemini_flash_create_a_hyper-realistic_image_of_just_the_skybox_in-flight_meal._use_130_steps,_a_cf_768950_(1).png',
  },
  {
    name: 'Atlantic Lobster Thermidor',
    description: 'Succulent lobster in a rich cognac cream sauce, gratinéed to golden perfection',
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Artisan Charcuterie Selection',
    description: 'Curated European meats, aged cheeses, and house-made accompaniments',
    category: 'Appetizer',
    image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Premium Sushi Bento',
    description: 'Artfully arranged selection of fresh nigiri and maki rolls with wasabi and pickled ginger',
    category: 'Main Course',
    image: '/images/firefly_gemini_flash_create_a_hyper-realistic_image_of_just_the_skybox_in-flight_meal._use_130_steps,_a_cf_768950.png',
  },
  {
    name: 'The SkyBox Signature',
    description: 'Hand-crafted petite sandwich, seasonal garden salad, and artisan cheese board. Served with fresh grapes and a signature sweet finale.',
    category: 'Main Course',
    image: '/images/skybox-sandwich-box.png',
  },
  {
    name: 'Chocolate Soufflé',
    description: 'Valrhona dark chocolate soufflé with raspberry coulis and vanilla ice cream',
    category: 'Dessert',
    image: 'https://images.pexels.com/photos/1055270/pexels-photo-1055270.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Premium Champagne Service',
    description: 'Curated selection of vintage champagnes and sparkling wines, expertly served chilled',
    category: 'Beverage',
    image: '/images/wine-shot.png',
  },
];

export default function MenuShowcase() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollPosition =
        scrollContainerRef.current.scrollLeft +
        (direction === 'left' ? -scrollAmount : scrollAmount);

      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="menu" className="py-24 bg-[#1a1a1a] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-transparent to-[#121212] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Culinary <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">Excellence</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Michelin-inspired cuisine, expertly crafted for the{'\u00A0'}skies
          </p>
        </motion.div>

        <div className="relative">
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white flex items-center justify-center shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white flex items-center justify-center shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all duration-300 hover:scale-110"
          >
            <ChevronRight size={24} />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {menuItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="group flex-shrink-0 w-80 bg-gradient-to-br from-[#1a1a1a] to-[#121212] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/10"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] rounded-full text-xs font-semibold text-white">
                    {item.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-white/70 leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link href="/menu">
            <button className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all duration-300 transform hover:scale-105">
              View Full Menu
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
