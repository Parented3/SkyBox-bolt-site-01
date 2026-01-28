'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

interface NavigationProps {
  solidBackground?: boolean;
}

export default function Navigation({ solidBackground = false }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (mobileMenuOpen && !target.closest('nav')) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('click', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '/#home' },
    { label: 'Elevate Every Flight', href: '/#elevate' },
    { label: 'The SkyBox Difference', href: '/#difference' },
    { label: 'Culinary Excellence', href: '/#menu' },
    { label: 'Cost-Effective Excellence', href: '/#fleet-solutions' },
    { label: 'Powered by Excellence', href: '/#operations' },
    { label: 'Insights & Innovation', href: '/#blog' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidBackground
          ? 'bg-[#000000] shadow-lg'
          : scrolled
          ? 'bg-[#121212]/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <Link href="/">
              <img
                src="/images/skybox-logo-navigation.png"
                alt="SkyBox On Board"
                className="h-10 w-auto hover:opacity-80 transition-opacity duration-200 cursor-pointer"
              />
            </Link>
            <div className="text-white/30 text-xl">×</div>
            <Link href="https://flyepicjet.com/" target="_blank" rel="noopener noreferrer">
              <img
                src="/images/epicjet_logo_on_black.png"
                alt="Epic Jet"
                className="h-8 w-auto hover:opacity-80 transition-opacity duration-200 cursor-pointer"
              />
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/blog" className="hidden md:block">
              <button className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white rounded-full font-semibold hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-300 transform hover:scale-105">
                The Skybox Journal
              </button>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div className="md:hidden mt-4 pb-4 flex justify-center">
          <Link href="/blog">
            <button className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#FF8C00] text-white rounded-full font-semibold hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-300">
              The Skybox Journal
            </button>
          </Link>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className={`absolute top-full left-0 right-0 border-b shadow-2xl ${
            solidBackground
              ? 'bg-white border-[#121212]/10'
              : 'bg-[#121212]/98 backdrop-blur-md border-white/10'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            <div className="space-y-1">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 hover:text-[#D4AF37] hover:bg-white/5 rounded-lg transition-all duration-200 font-medium ${
                      solidBackground ? 'text-[#121212]' : 'text-white/80'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
