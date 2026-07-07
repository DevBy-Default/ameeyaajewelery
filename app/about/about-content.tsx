'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Award, Gem, Heart, Clock, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const values = [
  {
    icon: Gem,
    title: 'Premium Quality',
    description: 'Only the finest materials - BIS hallmarked gold, conflict-free diamonds, and ethically sourced gemstones.',
  },
  {
    icon: Award,
    title: 'Master Craftsmanship',
    description: 'Each piece is handcrafted by skilled artisans with decades of experience in traditional Indian jewelry making.',
  },
  {
    icon: Heart,
    title: 'Timeless Designs',
    description: 'We create jewelry that transcends trends, becoming treasured heirlooms passed down through generations.',
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Your satisfaction is our priority. From selection to aftercare, we\'re here to exceed your expectations.',
  },
];

const milestones = [
  { year: '2015', event: 'Ameeyaa founded in Mumbai with a vision to make luxury jewelry accessible' },
  { year: '2017', event: 'Launched our signature Diamond Collection with BIS-certified pieces' },
  { year: '2019', event: 'Expanded to online retail, delivering across India' },
  { year: '2021', event: 'Introduced custom jewelry design services for bridal collections' },
  { year: '2023', event: 'Reached 10,000+ happy customers worldwide' },
  { year: '2024', event: 'Launched sustainable jewelry line with recycled metals' },
];

export default function AboutContent() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80"
            alt="Ameeyaa craftsmanship"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>

        <div className="relative z-10 container-custom h-full flex items-center">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-2 bg-gold/20 text-gold text-sm font-medium rounded-full mb-6"
            >
              Our Story
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-6"
            >
              Crafting Dreams
              <span className="block text-gold">Into Reality</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-white/80"
            >
              Every piece tells a story of tradition, passion, and artistry that spans generations.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm text-gold font-medium uppercase tracking-wider">
                Since 2015
              </span>
              <h2 className="font-heading text-4xl text-charcoal mt-2 mb-6">
                The Ameeyaa Story
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  Ameeyaa Jewelery was born from a passion for creating jewelry that celebrates life's most precious moments. Founded in the heart of Mumbai, we began with a simple mission: to bring luxury jewelry of exceptional quality at accessible prices.
                </p>
                <p>
                  Our founder, inspired by generations of jewelry craftsmen in her family, envisioned a brand that would bridge the gap between traditional Indian artisanship and contemporary design. Each Ameeyaa piece is a testament to this vision - handcrafted by master artisans who have inherited their skills through generations.
                </p>
                <p>
                  Today, Ameeyaa has grown from a small family workshop to a beloved jewelry brand, trusted by thousands of customers across India and beyond. Yet, our commitment remains unchanged: to create pieces that become treasured heirlooms, passed down with love and pride.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1617038220319-15dff8e3d3e5?w=800&q=80"
                alt="Ameeyaa workshop"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-2xl shadow-luxury"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold/10 text-gold mb-6">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-2xl text-charcoal mb-4">Our Mission</h3>
              <p className="text-charcoal-light leading-relaxed">
                To create exquisite jewelry that adorns life's most beautiful moments, combining traditional craftsmanship with modern aesthetics, while ensuring sustainability and transparency in every step of creation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-10 rounded-2xl shadow-luxury"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold/10 text-gold mb-6">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-2xl text-charcoal mb-4">Our Vision</h3>
              <p className="text-charcoal-light leading-relaxed">
                To be India's most trusted and beloved jewelry brand, known for exceptional quality, timeless designs, and a commitment to preserving traditional craftsmanship while embracing innovation and sustainability.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-sm text-gold font-medium uppercase tracking-wider">
              What We Stand For
            </span>
            <h2 className="font-heading text-4xl text-charcoal mt-2">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-crecream text-gold mb-5">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-xl text-charcoal mb-3">{value.title}</h3>
                <p className="text-charcoal-light text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section id="craftsmanship" className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative aspect-square rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1617038220319-15dff8e3d3e5?w=800&q=80"
                alt="Master craftsmanship"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="text-sm text-gold font-medium uppercase tracking-wider">
                The Art Behind Each Piece
              </span>
              <h2 className="font-heading text-4xl text-charcoal mt-2 mb-6">
                Master Craftsmanship
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  Every Ameeyaa piece undergoes a meticulous creation process that can take weeks to months, depending on the complexity. Our artisans, many of whom have been with us since the beginning, bring decades of expertise and generational knowledge to their craft.
                </p>
                <p>
                  From initial design sketches to the final polish, each step is performed with precision and care. We use traditional techniques like Kundan setting alongside modern innovations to create pieces that are both beautiful and durable.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div>
                    <p className="font-heading text-3xl text-gold">25+</p>
                    <p className="text-sm text-charcoal-light">Master Artisans</p>
                  </div>
                  <div>
                    <p className="font-heading text-3xl text-gold">10,000+</p>
                    <p className="text-sm text-charcoal-light">Pieces Crafted</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-sm text-gold font-medium uppercase tracking-wider">
              Our Journey
            </span>
            <h2 className="font-heading text-4xl text-charcoal mt-2">Milestones</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-6 pb-8 last:pb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gold text-white flex items-center justify-center font-heading text-lg">
                    {milestone.year.slice(2)}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 bg-cream-dark mt-2 flex-1" />
                  )}
                </div>
                <div className="pt-3">
                  <p className="font-medium text-gold mb-1">{milestone.year}</p>
                  <p className="text-charcoal-light">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-charcoal text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-4xl mb-4">
            Discover Our Collections
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Experience the artistry and elegance of Ameeyaa jewelry. Each piece is waiting to become part of your story.
          </p>
          <Link href="/shop">
            <Button className="bg-gold hover:bg-gold-dark text-white px-10 py-6 text-lg">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
