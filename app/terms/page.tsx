'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation solidBackground />

      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#121212] mb-12">
              Terms of Service
            </h1>

            <div className="space-y-8 text-[#121212]/80 leading-relaxed">
              <div>
                <p className="text-lg">
                  Welcome to SkyBox On Board. By accessing or using this website, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website or services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Acceptance of Terms</h2>
                <p>
                  Your use of the SkyBox On Board website constitutes your acceptance of these Terms of Service and any additional terms, policies, or guidelines posted on the site. These terms apply to all visitors, users, and others who access or use the website.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Intellectual Property</h2>
                <p>
                  All content on this website, including text, graphics, logos, images, photography, design elements, and software, is the property of SkyBox On Board or its content suppliers and is protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content on this site without express written permission.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Use of Website</h2>
                <p>
                  You agree to use this website only for lawful purposes and in a manner that does not infringe upon the rights of others or restrict or inhibit their use and enjoyment of the site. Prohibited activities include, but are not limited to:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li>Transmitting harmful, offensive, or unlawful content</li>
                  <li>Attempting to gain unauthorized access to the website or its systems</li>
                  <li>Using automated systems to scrape or extract data from the site</li>
                  <li>Misrepresenting your identity or affiliation</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Accuracy of Information</h2>
                <p>
                  While we strive to ensure that the information on this website is accurate and up to date, we make no representations or warranties regarding the completeness, accuracy, or reliability of any content. Service offerings, pricing, availability, and other details are subject to change without notice. Any reliance you place on such information is at your own risk.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Service Agreements</h2>
                <p>
                  Information provided on this website does not constitute a binding service agreement. All catering and aviation services are subject to separate terms and conditions, which will be provided upon request and must be agreed upon before service delivery.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Limitation of Liability</h2>
                <p>
                  SkyBox On Board, its affiliates, partners, and employees shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of this website or inability to access the site. This includes, but is not limited to, damages for loss of profits, data, or other intangible losses, even if we have been advised of the possibility of such damages.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Third-Party Links</h2>
                <p>
                  This website may contain links to third-party websites that are not owned or controlled by SkyBox On Board. We are not responsible for the content, privacy policies, or practices of any third-party sites. Your use of third-party websites is at your own risk.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Modifications</h2>
                <p>
                  We reserve the right to modify, suspend, or discontinue any part of this website at any time without notice. We may also update these Terms of Service periodically. Continued use of the website following any changes constitutes acceptance of the revised terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Governing Law</h2>
                <p>
                  These Terms of Service shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles. Any disputes arising from these terms or your use of the website shall be resolved in the appropriate jurisdiction.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Contact</h2>
                <p>
                  If you have questions about these Terms of Service, please contact us through the information provided on our website.
                </p>
              </div>

              <div className="pt-8 border-t border-[#121212]/10">
                <p className="text-sm text-[#121212]/60">
                  Last updated: January 2026
                </p>
              </div>
            </div>

            <div className="mt-12">
              <Link
                href="/"
                className="text-[#121212]/60 hover:text-[#D4AF37] transition-colors duration-200"
              >
                ← Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
