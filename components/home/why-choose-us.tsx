'use client';

import { motion } from 'framer-motion';
import { Award, Gem, ShieldCheck, Truck, RefreshCw, HeadphonesIcon } from 'lucide-react';

const features = [
  {
    icon: Gem,
    title: 'Premium Materials',
    description: 'Only the finest gold, diamonds, and gemstones sourced from trusted suppliers worldwide.',
  },
  {
    icon: Award,
    title: 'Expert Craftsmanship',
    description: 'Each piece is handcrafted by master artisans with generations of experience.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified Quality',
    description: 'All jewelry comes with authenticity certificates and BIS hallmarked gold.',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Complimentary insured shipping on all orders above ₹2,000.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '7-day hassle-free return policy for your complete peace of mind.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Personal Support',
    description: 'Dedicated customer support to help you find the perfect piece.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-sm text-gold font-medium uppercase tracking-wider">
            Our Promise
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-2">
            Why Choose Ameeyaa
          </h2>
          <p className="text-charcoal-light mt-3 max-w-2xl mx-auto">
            We're committed to delivering exceptional quality and service that exceeds your expectations.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group p-8 rounded-2xl bg-cream hover:bg-gold/5 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold/10 text-gold mb-5 group-hover:bg-gold group-hover:text-white transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-xl text-charcoal mb-3">
                {feature.title}
              </h3>
              <p className="text-charcoal-light text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
