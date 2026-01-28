'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function CookiePolicy() {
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
              Cookie Policy
            </h1>

            <div className="space-y-8 text-[#121212]/80 leading-relaxed">
              <div>
                <p className="text-lg">
                  This Cookie Policy explains how SkyBox On Board uses cookies and similar technologies to enhance your experience on our website. By continuing to use our site, you consent to the use of cookies as described in this policy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">What Are Cookies?</h2>
                <p>
                  Cookies are small text files that are stored on your device when you visit a website. They help the website remember information about your visit, such as your preferences and settings, to make your next visit easier and the site more useful to you. Cookies can be either "session cookies" (temporary and deleted when you close your browser) or "persistent cookies" (stored on your device until they expire or you delete them).
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">How We Use Cookies</h2>
                <p>
                  SkyBox On Board uses cookies to improve the functionality and performance of our website. The cookies we use serve the following purposes:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li><strong>Essential Cookies:</strong> These are necessary for the website to function properly and cannot be disabled. They enable basic functions like page navigation and access to secure areas.</li>
                  <li><strong>Performance Cookies:</strong> These help us understand how visitors interact with our website by collecting and reporting information anonymously. This allows us to improve site performance and user experience.</li>
                  <li><strong>Functional Cookies:</strong> These remember your preferences and settings to provide a more personalized experience when you return to the site.</li>
                  <li><strong>Analytics Cookies:</strong> We use analytics tools to monitor website traffic and user behavior, which helps us optimize our content and services.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">What Information Do Cookies Collect?</h2>
                <p>
                  The cookies we use do not collect sensitive personal information such as your name, address, or payment details. They may collect information such as your IP address, browser type, device type, pages visited, time spent on the site, and referring URLs. This information is used solely for improving website functionality and understanding user behavior.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Third-Party Cookies</h2>
                <p>
                  In some cases, we may use third-party services that set their own cookies on your device. These third parties may include analytics providers or advertising partners. We do not control these cookies, and you should refer to the privacy policies of these third parties for more information about their use of cookies.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Managing Cookies</h2>
                <p>
                  You have the right to control and manage cookies on your device. Most web browsers automatically accept cookies, but you can modify your browser settings to decline cookies if you prefer. Please note that disabling cookies may affect the functionality of our website and limit your ability to use certain features.
                </p>
                <p className="mt-4">
                  To manage cookies, you can adjust your browser settings:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</li>
                  <li><strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
                  <li><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</li>
                  <li><strong>Edge:</strong> Settings → Cookies and site permissions → Manage and delete cookies</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Your Consent</h2>
                <p>
                  By continuing to use the SkyBox On Board website, you consent to our use of cookies as described in this policy. If you do not agree with our use of cookies, please disable them through your browser settings or discontinue use of the website.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Updates to This Policy</h2>
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in technology, legal requirements, or our practices. Any updates will be posted on this page with a revised effective date. We encourage you to review this policy periodically.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#121212] mb-4">Contact Us</h2>
                <p>
                  If you have questions about our use of cookies or this Cookie Policy, please contact us through the information provided on our website.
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
