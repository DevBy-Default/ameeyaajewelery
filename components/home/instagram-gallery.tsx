'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const instagramImages = [
  'https://images.unsplash.com/photo-1599643478518-a784e5dc6b06?w=400&q=80',
  'https://images.unsplash.com/photo-1605100804763-247f67b3537e?w=400&q=80',
  'https://images.unsplash.com/photo-1611591437281-46015bcd8e1c?w=400&q=80',
  'https://images.unsplash.com/photo-1535632066927-e7372f0f0e?w=400&q=80',
  'https://images.unsplash.com/photo-1611107683221-c7e2f6b7e84e?w=400&q=80',
  'https://images.unsplash.com/photo-1599643477877-c585e07ef85d?w=400&q=80',
];

export function InstagramGallery() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-sm text-gold font-medium uppercase tracking-wider">
            Follow Our Journey
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-2">
            @ameeyaa on Instagram
          </h2>
          <p className="text-charcoal-light mt-3 max-w-2xl mx-auto">
            Join our community for daily inspiration, behind-the-scenes moments, and exclusive offers.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="relative aspect-square rounded-xl overflow-hidden group"
            >
              <Image
                src={image}
                alt={`Instagram post ${index + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="h-8 w-8 text-white" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://instagram.com/ameeyaa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-8 py-4 rounded-xl font-medium hover:shadow-lg transition-shadow"
          >
            <Instagram className="h-5 w-5" />
            Follow @ameeyaa
          </a>
        </div>
      </div>
    </section>
  );
}
