'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/lib/types';

interface CategoryShowcaseProps {
  categories?: Category[];
}

// Default categories for static rendering
const defaultCategories = [
  {
    id: '1',
    name: 'Necklaces',
    slug: 'necklaces',
    description: 'Elegant chains and pendants for every occasion',
    image_url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc6b06?w=800&q=80',
    display_order: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: '2',
    name: 'Rings',
    slug: 'rings',
    description: 'Engagement, wedding, and fashion rings',
    image_url: 'https://images.unsplash.com/photo-1605100804763-247f67b3537e?w=800&q=80',
    display_order: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: '3',
    name: 'Bracelets',
    slug: 'bracelets',
    description: 'Tennis bracelets, cuffs and bangles',
    image_url: 'https://images.unsplash.com/photo-1611591437281-46015bcd8e1c?w=800&q=80',
    display_order: 3,
    created_at: '',
    updated_at: '',
  },
  {
    id: '4',
    name: 'Earrings',
    slug: 'earrings',
    description: 'Studs, hoops, and drop earrings',
    image_url: 'https://images.unsplash.com/photo-1535632066927-e7372f0f0e?w=800&q=80',
    display_order: 4,
    created_at: '',
    updated_at: '',
  },
  {
    id: '5',
    name: 'Bangles',
    slug: 'bangles',
    description: 'Traditional and contemporary designs',
    image_url: 'https://images.unsplash.com/photo-1611107683221-c7e2f6b7e84e?w=800&q=80',
    display_order: 5,
    created_at: '',
    updated_at: '',
  },
  {
    id: '6',
    name: 'Pendants',
    slug: 'pendants',
    description: 'Solitaires and designer pieces',
    image_url: 'https://images.unsplash.com/photo-1599643477877-c585e07ef85d?w=800&q=80',
    display_order: 6,
    created_at: '',
    updated_at: '',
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

export function CategoryShowcase({ categories = defaultCategories }: CategoryShowcaseProps) {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-sm text-gold font-medium uppercase tracking-wider">
            Explore Our Range
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-2">
            Shop by Category
          </h2>
          <p className="text-charcoal-light mt-3 max-w-2xl mx-auto">
            From stunning necklaces to elegant rings, find the perfect piece for every occasion in our curated collections.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.slice(0, 6).map((category, index) => (
            <motion.div key={category.id} variants={item}>
              <Link
                href={`/shop?category=${category.slug}`}
                className="group block relative overflow-hidden rounded-2xl aspect-[4/5]"
              >
                <Image
                  src={category.image_url}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-2xl text-white mb-1">
                    {category.name}
                  </h3>
                  <p className="text-white/80 text-sm mb-3 line-clamp-2">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-white font-medium group-hover:text-gold transition-colors">
                    Shop Now
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
