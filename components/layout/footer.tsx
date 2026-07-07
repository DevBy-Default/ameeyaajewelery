'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Instagram, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const footerLinks = {
  shop: [
    { name: 'Necklaces', href: '/shop?category=necklaces' },
    { name: 'Rings', href: '/shop?category=rings' },
    { name: 'Bracelets', href: '/shop?category=bracelets' },
    { name: 'Earrings', href: '/shop?category=earrings' },
    { name: 'Bangles', href: '/shop?category=bangles' },
    { name: 'Pendants', href: '/shop?category=pendants' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Our Craftsmanship', href: '/about#craftsmanship' },
  ],
  support: [
    { name: 'Shipping Policy', href: '/shipping-policy' },
    { name: 'Return Policy', href: '/return-policy' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms-conditions' },
  ],
};

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        toast.success('Thank you for subscribing!');
        setEmail('');
      } else {
        toast.error('Failed to subscribe. Please try again.');
      }
    } catch {
      toast.error('Failed to subscribe. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-cream-dark border-t border-cream">
      {/* Newsletter Section */}
      <div className="container-custom py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="font-heading text-3xl md:text-4xl text-charcoal mb-4">
            Join Our Newsletter
          </h3>
          <p className="text-charcoal-light mb-8">
            Subscribe to receive updates on new arrivals, exclusive offers, and jewelry inspiration.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-5 py-4 rounded-xl border border-cream-dark bg-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="btn-gold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
              {!isSubmitting && <ArrowRight className="h-4 w-4" />}
            </motion.button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16 border-t border-cream">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-heading text-3xl text-charcoal">Ameeyaa</span>
            </Link>
            <p className="mt-4 text-charcoal-light max-w-sm">
              Handcrafted luxury jewelry for the modern woman. Each piece tells a story of elegance, tradition, and timeless beauty.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://instagram.com/ameeyaa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow text-charcoal-light hover:text-gold"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="mailto:hello@ameeyaa.com"
                className="p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow text-charcoal-light hover:text-gold"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow text-charcoal-light hover:text-gold"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-heading text-lg text-charcoal mb-6">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-charcoal-light hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading text-lg text-charcoal mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-charcoal-light hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-heading text-lg text-charcoal mb-6">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-charcoal-light hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Info Bar */}
      <div className="bg-white border-t border-cream">
        <div className="container-custom py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-charcoal-light">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:hello@ameeyaa.com" className="hover:text-gold transition-colors">
                hello@ameeyaa.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:+919876543210" className="hover:text-gold transition-colors">
                +91 98765 43210
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Mumbai, India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-charcoal text-white/80">
        <div className="container-custom py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <p>&copy; {new Date().getFullYear()} Ameeyaa Jewelery. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none">
                  <rect width="24" height="24" rx="4" fill="currentColor" fillOpacity="0.2"/>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
                </svg>
                100% Secure Payments
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
