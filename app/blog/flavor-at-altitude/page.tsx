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
              <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#D4AF37]/20 to-[#FF8C00]/20 border border-[#D4AF37]/30">
                <span className="text-white">Culinary</span>
              </div>
              <div className="flex items-center space-x-2 text-white/50 text-sm">
                <Calendar size={14} />
                <span>January 15, 2026</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Flavor at Altitude: What Changes in the Air
            </h1>

            <p className="text-xl text-white/70 leading-relaxed mb-12">
              Taste perception changes in pressurized cabins, affecting how food is experienced in flight.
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
                The experience of eating at 40,000 feet is fundamentally different from dining on the ground. This isn't a matter of opinion or preference—it's established science. The pressurized cabin environment affects human sensory perception in measurable ways, creating challenges that aviation catering must address through thoughtful menu design and preparation techniques.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Science of Altitude Taste Suppression</h2>

              <p>
                Research conducted by airlines and food scientists has consistently demonstrated that cabin conditions reduce taste sensitivity by approximately 20 to 30 percent. This suppression affects all taste categories, but the impact is not uniform across all flavors.
              </p>

              <p>
                The primary factors driving this change are reduced humidity and cabin pressure. Commercial aircraft typically maintain cabin humidity between 10 to 20 percent, significantly lower than comfortable ground-level conditions of 40 to 60 percent. This low humidity dries out nasal passages and reduces the effectiveness of olfactory receptors, which play a crucial role in flavor perception.
              </p>

              <p>
                Cabin pressure, typically maintained at the equivalent of 6,000 to 8,000 feet elevation, further affects taste perception. Studies show that reduced air pressure impacts both smell sensitivity and the way taste receptors on the tongue respond to different compounds.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">Which Flavors Are Most Affected</h2>

              <p>
                Not all tastes are equally diminished at altitude. Sweet and salty flavors show the most significant reduction, up to 30 percent according to studies conducted by major airlines. This explains why tomato juice, with its naturally high umami content, becomes more popular in flight, while subtle sweet dishes often fall flat.
              </p>

              <p>
                Bitter and sour tastes are less affected by altitude, which is why coffee remains popular in flight despite the challenging brewing conditions. Umami—the savory taste found in tomatoes, mushrooms, aged cheeses, and soy sauce—actually becomes more prominent relative to other flavors, making umami-rich foods particularly successful at altitude.
              </p>

              <p>
                Aroma compounds are especially vulnerable to cabin conditions. Since much of what we perceive as flavor is actually smell, the reduction in olfactory sensitivity has a disproportionate impact on overall taste experience. This is why aromatic dishes that shine at ground level may taste muted in flight.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Critical Role of Seasoning Balance</h2>

              <p>
                Understanding altitude's effects on taste perception informs a completely different approach to seasoning. What tastes properly seasoned on the ground will likely taste underseasoned in flight. Aviation catering requires intentional adjustment to compensate for sensory suppression.
              </p>

              <p>
                This doesn't mean simply adding more salt and sugar. Effective altitude seasoning involves building flavor complexity through multiple techniques, increasing aromatic herbs and spices, incorporating umami-rich ingredients, adding acid to brighten flavors, and adjusting salt content judiciously.
              </p>

              <p>
                Texture becomes even more important at altitude when taste is compromised. Contrasting textures, crispy against soft, smooth against crunchy, provide sensory interest that doesn't depend on taste receptors. This is why thoughtful aviation menus include textural variety as a core design principle.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">Temperature and Flavor Delivery</h2>

              <p>
                Temperature management in aviation catering presents unique challenges that affect flavor delivery. Hot foods must be prepared, packaged, transported, stored, and reheated—each step introducing potential quality degradation.
              </p>

              <p>
                Cold foods face their own challenges. The low cabin humidity not only affects taste perception but can also physically dry out foods, affecting texture and flavor release. Proper packaging and moisture retention strategies become essential for cold service items.
              </p>

              <p>
                The temperature at which food is served also influences flavor perception at altitude. Warmer foods release more aromatic compounds, which can partially compensate for reduced olfactory sensitivity. However, galley limitations often prevent optimal serving temperatures, requiring menu design that accounts for these constraints.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">Why Aviation Catering Differs From Restaurant Service</h2>

              <p>
                A dish that succeeds in a restaurant will not necessarily work at altitude. The environmental differences are too significant. This is why direct translation of restaurant menus to flight service often disappoints, the recipes haven't been adapted for the changed sensory context.
              </p>

              <p>
                Aviation catering is its own culinary discipline, requiring specialized knowledge of how altitude affects flavor and how to compensate for these effects. It requires understanding not just how to cook food, but how to prepare food that will taste good after being packaged, stored, transported, and served in a pressurized cabin.
              </p>

              <p>
                This specialization extends to ingredient selection. Some ingredients that shine on the ground lose their character at altitude, while others perform better. Fresh herbs may wilt and lose aroma, but dried spices maintain their impact. Delicate fish may not survive reheating, but robust proteins remain satisfying.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Art of Altitude Compensation</h2>

              <p>
                Successful aviation catering balances scientific understanding with culinary artistry. It requires testing menus in actual flight conditions, gathering feedback from passengers with normal taste sensitivity, and continuously refining recipes based on real-world performance.
              </p>

              <p>
                Some strategies that work at altitude include incorporating ingredients with naturally strong flavors, using aromatic garnishes that release scent when the container opens, including acidic components that brighten overall flavor profiles, and building dishes around umami-rich base ingredients.
              </p>

              <p>
                Equally important is avoiding dishes that depend on subtle flavors or delicate aromatics. A truffle oil drizzle that elevates a ground-based dish may be completely lost at altitude. A subtle herb sauce that requires careful seasoning balance may taste flat in flight.
              </p>

              <h2 className="text-3xl font-bold text-white mt-12 mb-6">Looking Forward</h2>

              <p>
                As aviation catering continues to evolve, the challenge remains constant: how to deliver satisfying food experiences despite environmental conditions that fundamentally alter taste perception. The solution lies not in fighting these conditions but in understanding and working with them.
              </p>

              <p>
                This requires ongoing collaboration between culinary professionals, food scientists, and aviation operations specialists. It requires testing, refinement, and a willingness to accept that aviation catering is its own discipline with its own rules and requirements.
              </p>

              <p>
                For passengers, understanding these constraints may increase appreciation for well-executed in-flight dining. For operators, this knowledge is essential for selecting catering partners and evaluating menu options. The best aviation catering doesn't just taste good, it tastes good specifically at altitude, because it was designed from the beginning with that environment in mind.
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
