'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Clock, Utensils, Coffee, Sandwich, Pizza, Wine, Salad } from 'lucide-react';

const categories = [
  { id: 'breakfast', name: 'Breakfast', icon: Coffee },
  { id: 'appetizers', name: 'Appetizers', icon: Salad },
  { id: 'entrees', name: 'Main Courses', icon: Pizza },
  { id: 'seafood', name: 'Seafood', icon: Sandwich },
  { id: 'lighter', name: 'Lighter Fare', icon: Utensils },
  { id: 'beverages', name: 'Beverages', icon: Wine },
];

const menuItems = {
  breakfast: [
    {
      name: 'Executive Breakfast Service',
      description: 'Cage-free scrambled eggs with gruyère, applewood-smoked bacon, herb roasted fingerling potatoes, seasonal fruit selection, artisan sourdough toast',
      dietary: ['Gluten-Free Available'],
      prepTime: '20 min',
      altitude: 'Optimized for altitude with enhanced seasoning and moisture retention'
    },
    {
      name: 'Smoked Scottish Salmon Plate',
      description: 'House-cured Scottish salmon, cream cheese mousse, capers, shaved red onion, everything bagel, lemon wedge',
      dietary: [],
      prepTime: '12 min',
      altitude: 'Rich umami flavors enhance altitude taste perception'
    },
    {
      name: 'Artisan Breakfast Bowl',
      description: 'Steel-cut oats, chia seeds, fresh berries, toasted almonds, local honey, Greek yogurt',
      dietary: ['Vegetarian', 'Gluten-Free'],
      prepTime: '10 min',
      altitude: 'Textural variety maintains satisfaction at altitude'
    },
    {
      name: 'French-Style Omelet',
      description: 'Three-egg omelet with herbs, aged gruyère, sautéed mushrooms, fresh chives, side salad',
      dietary: ['Vegetarian', 'Gluten-Free'],
      prepTime: '18 min',
      altitude: 'Herb-forward preparation compensates for reduced taste sensitivity'
    },
    {
      name: 'Continental Selection',
      description: 'Assorted French pastries, croissants, pain au chocolat, fresh fruit, premium coffee service',
      dietary: ['Vegetarian'],
      prepTime: '15 min',
      altitude: 'Varied textures and butter richness enhance cabin dining'
    },
  ],
  appetizers: [
    {
      name: 'Jumbo Shrimp Cocktail',
      description: 'Chilled Gulf shrimp, house-made cocktail sauce with horseradish, lemon wedge',
      dietary: ['Gluten-Free'],
      prepTime: '10 min',
      altitude: 'Bold cocktail sauce maintains flavor impact at altitude'
    },
    {
      name: 'Artisan Charcuterie Board',
      description: 'Selection of cured meats, aged cheeses, fig jam, grainy mustard, cornichons, crostini',
      dietary: ['Gluten-Free Available'],
      prepTime: '12 min',
      altitude: 'Umami-rich cheeses and meats provide robust flavor'
    },
    {
      name: 'Tuna Tartare',
      description: 'Sushi-grade yellowfin tuna, avocado, sesame-soy dressing, wonton crisps, microgreens',
      dietary: [],
      prepTime: '15 min',
      altitude: 'Sesame and soy provide enhanced flavor at reduced pressure'
    },
    {
      name: 'Burrata with Heirloom Tomatoes',
      description: 'Fresh burrata, heirloom tomatoes, basil oil, aged balsamic, sea salt, crostini',
      dietary: ['Vegetarian'],
      prepTime: '10 min',
      altitude: 'Acid from tomatoes and balsamic brightens palate'
    },
    {
      name: 'Soup Du Jour',
      description: 'Daily selection of premium soups, served with artisan bread and butter',
      dietary: ['Varies'],
      prepTime: '12 min',
      altitude: 'Warm, aromatic preparations enhance cabin comfort'
    },
  ],
  entrees: [
    {
      name: 'Filet Mignon',
      description: 'USDA Prime beef tenderloin, truffle demi-glace, roasted garlic mashed potatoes, grilled asparagus',
      dietary: ['Gluten-Free'],
      prepTime: '25 min',
      altitude: 'Rich demi-glace and truffle maintain depth at altitude'
    },
    {
      name: 'Herb-Crusted Rack of Lamb',
      description: 'New Zealand lamb, rosemary-dijon crust, pommes Anna, haricots verts, red wine reduction',
      dietary: ['Gluten-Free'],
      prepTime: '28 min',
      altitude: 'Herb crust and wine reduction provide aromatic intensity'
    },
    {
      name: 'Pan-Roasted Chicken Breast',
      description: 'Airline chicken breast, lemon-caper pan sauce, wild rice pilaf, roasted root vegetables',
      dietary: ['Gluten-Free'],
      prepTime: '22 min',
      altitude: 'Citrus and capers brighten flavor profile in flight'
    },
    {
      name: 'Braised Short Ribs',
      description: 'Slow-braised beef short ribs, red wine reduction, creamy polenta, glazed carrots',
      dietary: ['Gluten-Free'],
      prepTime: '24 min',
      altitude: 'Long braise concentrates flavors for altitude service'
    },
    {
      name: 'Vegetarian Wellington',
      description: 'Mushroom duxelles, spinach, roasted vegetables, puff pastry, red wine jus',
      dietary: ['Vegetarian'],
      prepTime: '26 min',
      altitude: 'Umami-rich mushrooms maintain satisfaction at altitude'
    },
    {
      name: 'Osso Buco',
      description: 'Braised veal shank, gremolata, saffron risotto, seasonal vegetables',
      dietary: ['Gluten-Free'],
      prepTime: '30 min',
      altitude: 'Rich braise and gremolata provide flavor complexity'
    },
  ],
  seafood: [
    {
      name: 'Atlantic Lobster Tail',
      description: 'Cold-water lobster tail, drawn butter, wild rice pilaf, grilled broccolini, lemon',
      dietary: ['Gluten-Free'],
      prepTime: '24 min',
      altitude: 'Butter richness compensates for reduced taste at altitude'
    },
    {
      name: 'Chilean Sea Bass',
      description: 'Miso-glazed sea bass, jasmine rice, baby bok choy, ginger-scallion sauce',
      dietary: ['Gluten-Free'],
      prepTime: '22 min',
      altitude: 'Miso glaze provides umami depth that travels well'
    },
    {
      name: 'Pan-Seared Scallops',
      description: 'Diver scallops, cauliflower purée, crispy pancetta, microgreens, balsamic reduction',
      dietary: ['Gluten-Free'],
      prepTime: '20 min',
      altitude: 'Pancetta adds savory notes enhanced at altitude'
    },
    {
      name: 'Grilled Atlantic Salmon',
      description: 'Scottish salmon, herb butter, quinoa pilaf, grilled asparagus, lemon-dill sauce',
      dietary: ['Gluten-Free'],
      prepTime: '20 min',
      altitude: 'Herb butter maintains moisture and enhances flavor'
    },
    {
      name: 'Seafood Risotto',
      description: 'Carnaroli rice, shrimp, scallops, mussels, white wine, saffron, parmesan',
      dietary: ['Gluten-Free'],
      prepTime: '25 min',
      altitude: 'Saffron and parmesan provide aromatic richness'
    },
  ],
  lighter: [
    {
      name: 'Grilled Chicken Caesar',
      description: 'Romaine hearts, grilled chicken breast, parmesan crisps, house Caesar dressing, garlic crostini',
      dietary: ['Gluten-Free Available'],
      prepTime: '15 min',
      altitude: 'Bold dressing maintains flavor impact'
    },
    {
      name: 'Mediterranean Grain Bowl',
      description: 'Quinoa, chickpeas, cucumber, tomato, feta, olives, lemon-herb vinaigrette',
      dietary: ['Vegetarian', 'Gluten-Free', 'Vegan Option'],
      prepTime: '15 min',
      altitude: 'Feta and olives provide salt and umami at altitude'
    },
    {
      name: 'Seared Ahi Tuna Salad',
      description: 'Sesame-crusted ahi tuna, mixed greens, edamame, mandarin, ginger-miso dressing',
      dietary: ['Gluten-Free'],
      prepTime: '18 min',
      altitude: 'Sesame crust and miso dressing enhance perception'
    },
    {
      name: 'Caprese Panini',
      description: 'Fresh mozzarella, heirloom tomatoes, basil, aged balsamic, ciabatta, side salad',
      dietary: ['Vegetarian'],
      prepTime: '16 min',
      altitude: 'Acid from tomatoes and balsamic brightens palate'
    },
    {
      name: 'Asian Chicken Lettuce Wraps',
      description: 'Wok-tossed chicken, water chestnuts, ginger, soy-hoisin sauce, butter lettuce cups',
      dietary: ['Gluten-Free Available'],
      prepTime: '18 min',
      altitude: 'Bold Asian flavors maintain impact in flight'
    },
    {
      name: 'Fresh Fruit and Cheese Plate',
      description: 'Seasonal fruit selection, artisan cheeses, honeycomb, toasted nuts, crackers',
      dietary: ['Vegetarian', 'Gluten-Free Available'],
      prepTime: '10 min',
      altitude: 'Cheese provides richness, fruit adds refreshing contrast'
    },
  ],
  beverages: [
    {
      name: 'Premium Coffee Service',
      description: 'Freshly brewed specialty coffee, espresso, cappuccino, latte options',
      dietary: ['Vegan Options'],
      prepTime: '5 min',
      altitude: 'Bitter notes remain pronounced at altitude'
    },
    {
      name: 'Premium Tea Selection',
      description: 'Curated black, green, white, and herbal tea collection',
      dietary: ['Vegan', 'Gluten-Free'],
      prepTime: '5 min',
      altitude: 'Aromatic teas provide cabin comfort'
    },
    {
      name: 'Fresh Juice Bar',
      description: 'Orange, grapefruit, cranberry, tomato, pineapple juice selections',
      dietary: ['Vegan', 'Gluten-Free'],
      prepTime: '3 min',
      altitude: 'Acidity from citrus maintains refreshing quality'
    },
    {
      name: 'Premium Sparkling Water',
      description: 'San Pellegrino, Perrier, still and sparkling options',
      dietary: ['Vegan', 'Gluten-Free'],
      prepTime: '2 min',
      altitude: 'Carbonation provides palate refreshment'
    },
    {
      name: 'Soft Drink Selection',
      description: 'Coca-Cola, Diet Coke, Sprite, ginger ale, tonic water',
      dietary: ['Vegan', 'Gluten-Free'],
      prepTime: '2 min',
      altitude: 'Familiar flavors for passenger comfort'
    },
    {
      name: 'Specialty Smoothies',
      description: 'Made-to-order fruit and protein smoothies, customizable',
      dietary: ['Vegetarian', 'Vegan Options'],
      prepTime: '8 min',
      altitude: 'Fruit acidity and texture provide satisfaction'
    },
  ],
};

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('breakfast');

  return (
    <main className="min-h-screen bg-[#121212]">
      <Navigation />

      <section className="relative pt-32 pb-20 bg-gradient-to-b from-[#1a1a1a] to-[#121212]">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#FF8C00]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              Culinary{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">
                Excellence
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Every dish on our menu is specifically crafted for altitude service by our team of
              culinary professionals with 30 years of in-flight experience. We understand how cabin
              pressure affects taste perception and design each menu item accordingly.
            </p>
            <div className="pt-4 text-sm text-white/50 italic">
              All menu items feature enhanced seasoning profiles, moisture optimization, and flavor
              techniques specifically developed for 40,000 feet.
            </div>
          </motion.div>
        </div>
      </section>

      <section className="sticky top-20 z-40 bg-[#121212]/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-center gap-2 py-6 overflow-x-auto">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white shadow-lg shadow-[#D4AF37]/30'
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  <Icon size={20} />
                  {category.name}
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {menuItems[selectedCategory as keyof typeof menuItems].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#D4AF37]/50 transition-all duration-300"
                >
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {item.name}
                    </h3>

                    <p className="text-white/70 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-[#D4AF37]">
                        <Clock size={16} />
                        <span>{item.prepTime}</span>
                      </div>
                    </div>

                    {item.dietary.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {item.dietary.map((tag, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {'altitude' in item && (
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-xs text-white/50 italic leading-relaxed">
                          <span className="text-[#D4AF37]">Altitude Optimized:</span>{' '}
                          {item.altitude}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D4AF37]/0 to-[#FF8C00]/0 group-hover:from-[#D4AF37]/5 group-hover:to-[#FF8C00]/5 transition-all duration-300 pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-[#121212] to-[#1a1a1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to{' '}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] bg-clip-text text-transparent">
              Elevate
            </span>{' '}
            Your In-Flight Experience?
          </h2>
          <p className="text-xl text-white/70">
            Custom menu planning available for all fleet sizes. Every menu item can be adapted for
            dietary restrictions and personal preferences.
          </p>
          <motion.a
            href="/#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white font-semibold rounded-full shadow-lg shadow-[#D4AF37]/30 hover:shadow-xl hover:shadow-[#D4AF37]/40 transition-all duration-300"
          >
            Contact Us Today
          </motion.a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
