'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    comment: 'The diamond necklace I purchased exceeded all my expectations. The craftsmanship is impeccable and the customer service was exceptional. I received many compliments at my sister\'s wedding!',
    image_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    product: 'Celestial Diamond Necklace',
  },
  {
    id: 2,
    name: 'Ananya Patel',
    location: 'Delhi',
    rating: 5,
    comment: 'I bought my engagement ring from Ameeyaa and I couldn\'t be happier. The quality is outstanding and the price was very competitive. My fiancée absolutely loves it!',
    image_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    product: 'Solitaire Engagement Ring',
  },
  {
    id: 3,
    name: 'Meera Reddy',
    location: 'Bangalore',
    rating: 5,
    comment: 'The traditional bangles are absolutely stunning. They remind me of my grandmother\'s jewelry but with a modern touch. The packaging was beautiful too. Highly recommended!',
    image_url: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&q=80',
    product: 'Traditional Gold Bangle Set',
  },
];

export function ReviewsSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-sm text-gold font-medium uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-2">
            What Our Customers Say
          </h2>
          <p className="text-charcoal-light mt-3 max-w-2xl mx-auto">
            Real stories from customers who have experienced the beauty and quality of Ameeyaa jewelry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-luxury"
            >
              <Quote className="h-8 w-8 text-gold/30 mb-4" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating ? 'text-gold fill-gold' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>

              <p className="text-charcoal leading-relaxed mb-6">
                "{review.comment}"
              </p>

              <div className="text-sm text-gold font-medium mb-4">
                Purchased: {review.product}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-cream">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={review.image_url}
                    alt={review.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium text-charcoal">{review.name}</p>
                  <p className="text-sm text-charcoal-light">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
