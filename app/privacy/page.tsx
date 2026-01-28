'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>

            <div className="space-y-8 text-[#121212]/80 leading-relaxed">
              <div>
                <p className="text-lg">
                  At SkyBox On Board, we are committed to protecting your privacy and handling your personal information with care and respect. This Privacy Policy outlines how we collect, use, and safeguard the information you provide to us.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Information We Collect</h2>
                <p>
                  We collect limited personal information through contact forms and service inquiries. This may include your name, email address, phone number, company name, and details about your catering or aviation service needs. We only collect information that you voluntarily provide to us when requesting quotes, submitting inquiries, or communicating with our team.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">How We Use Your Information</h2>
                <p>
                  The information we collect is used exclusively for the following purposes:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li>Responding to your inquiries and service requests</li>
                  <li>Providing accurate quotes and service proposals</li>
                  <li>Maintaining communication regarding your orders and service delivery</li>
                  <li>Improving our services and customer experience</li>
                  <li>Sending relevant updates about our services, with your consent</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Data Protection and Sharing</h2>
                <p>
                  Your personal information is treated with the highest level of confidentiality. We do not sell, trade, or rent your personal data to third parties. Information may only be shared with trusted service partners who assist in delivering our services, and only to the extent necessary to fulfill your requests. We may disclose information if required by law or to protect our rights and safety.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Security</h2>
                <p>
                  We implement reasonable security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. While we strive to use commercially acceptable means to protect your data, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Your Rights</h2>
                <p>
                  You have the right to access, correct, or delete your personal information at any time. If you wish to review, update, or remove your data from our systems, or if you have questions about how we handle your information, please contact us directly.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices or for legal and regulatory reasons. Any updates will be posted on this page with a revised effective date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Contact Us</h2>
                <p>
                  If you have any questions or concerns about this Privacy Policy or our data practices, please contact us through the information provided on our website.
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
