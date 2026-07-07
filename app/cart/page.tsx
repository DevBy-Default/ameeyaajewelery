'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalItems, subtotal, shipping, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-custom section-padding">
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 text-charcoal-light">
            <ShoppingBag className="w-full h-full" strokeWidth={1} />
          </div>
          <h1 className="font-heading text-4xl text-charcoal mb-4">Your Cart is Empty</h1>
          <p className="text-charcoal-light mb-8">
            Looks like you haven't added any jewelry to your cart yet.
          </p>
          <Link href="/shop">
            <Button className="bg-gold hover:bg-gold-dark text-white px-8">
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom section-padding">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-4xl text-charcoal">Shopping Cart</h1>
        <p className="text-charcoal-light mt-2">{totalItems} items in your cart</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="flex gap-6 p-6 bg-white rounded-2xl shadow-luxury"
              >
                {/* Image */}
                <div className="relative w-28 h-28 rounded-xl overflow-hidden bg-cream flex-shrink-0">
                  {item.product.primary_image ? (
                    <Image
                      src={item.product.primary_image.image_url}
                      alt={item.product.name}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ShoppingBag className="h-8 w-8 text-charcoal-light" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <Link href={`/product/${item.product.slug}`}>
                    <h3 className="font-heading text-lg text-charcoal hover:text-gold transition-colors">
                      {item.product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-charcoal-light">
                    {item.product.metal_type && `${item.product.metal_type} • `}
                    {item.product.category?.name}
                  </p>
                  <p className="text-lg font-medium text-charcoal mt-2">
                    ₹{item.product.price.toLocaleString('en-IN')}
                  </p>
                </div>

                {/* Quantity & Actions */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-2 text-charcoal-light hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>

                  <div className="flex items-center border border-cream-dark rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-2 hover:bg-cream transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-2 hover:bg-cream transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <Link
            href="/shop"
            className="inline-flex items-center text-charcoal hover:text-gold transition-colors"
          >
            <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-cream rounded-2xl p-6">
            <h2 className="font-heading text-xl text-charcoal mb-6">Order Summary</h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-charcoal-light">Subtotal</span>
                <span className="text-charcoal font-medium">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-light">Shipping</span>
                <span className="text-charcoal font-medium">
                  {shipping === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    `₹${shipping.toLocaleString('en-IN')}`
                  )}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-charcoal-light">
                  Free shipping on orders above ₹2,000
                </p>
              )}
              <div className="border-t border-cream-dark pt-4 flex justify-between">
                <span className="text-charcoal font-medium">Total</span>
                <span className="text-xl font-heading text-charcoal">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-xs text-charcoal-light">
                Taxes calculated at checkout
              </p>
              <Link href="/checkout" className="block">
                <Button className="w-full h-12 bg-gold hover:bg-gold-dark text-white text-lg">
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 pt-6 border-t border-cream-dark grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-xs font-medium text-charcoal">Secure Checkout</p>
                <p className="text-xs text-charcoal-light">SSL Encrypted</p>
              </div>
              <div className="text-center">
                <p className="text-xs font-medium text-charcoal">Easy Returns</p>
                <p className="text-xs text-charcoal-light">7 Days Policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
