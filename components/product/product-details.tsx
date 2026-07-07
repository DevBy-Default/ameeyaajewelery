'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Minus, Plus, ShoppingBag, Truck, RotateCcw, Shield, ChevronRight } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/cart-context';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { ProductCard } from './product-card';

interface ProductDetailsProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetails({ product, relatedProducts }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const { addItem } = useCart();

  const images = product.images || [];
  const discount = product.compare_at_price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success('Added to cart', {
      description: `${quantity} × ${product.name} added to your cart.`,
    });
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    window.location.href = '/checkout';
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="container-custom section-padding">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-charcoal-light mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/shop" className="hover:text-gold transition-colors">Shop</Link>
        <ChevronRight className="h-4 w-4" />
        <Link
          href={`/shop?category=${product.category?.slug}`}
          className="hover:text-gold transition-colors"
        >
          {product.category?.name}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <motion.div
            className="relative aspect-square rounded-2xl overflow-hidden bg-cream cursor-zoom-in"
            whileHover={{ scale: isZoomed ? 2 : 1.02 }}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            {images[selectedImage] ? (
              <Image
                src={images[selectedImage].image_url}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-charcoal-light">
                <ShoppingBag className="h-24 w-24" />
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.is_new_arrival && (
                <span className="px-3 py-1 bg-charcoal text-white text-xs font-medium rounded-full">
                  New
                </span>
              )}
              {product.is_best_seller && (
                <span className="px-3 py-1 bg-gold text-white text-xs font-medium rounded-full">
                  Best Seller
                </span>
              )}
              {discount > 0 && (
                <span className="px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
                  -{discount}%
                </span>
              )}
            </div>
          </motion.div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(index)}
                className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                  selectedImage === index
                    ? 'ring-2 ring-gold ring-offset-2'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <Image
                  src={image.image_url}
                  alt={`${product.name} - ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:py-8">
          <p className="text-sm text-charcoal-light uppercase tracking-wider mb-2">
            {product.category?.name}
          </p>
          <h1 className="font-heading text-4xl md:text-5xl text-charcoal mb-4">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-medium text-charcoal">
              {formatPrice(product.price)}
            </span>
            {product.compare_at_price && (
              <>
                <span className="text-xl text-charcoal-light line-through">
                  {formatPrice(product.compare_at_price)}
                </span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-sm font-medium rounded">
                  Save {formatPrice(product.compare_at_price - product.price)}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-charcoal-light leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Product Details */}
          <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
            {product.metal_type && (
              <div>
                <span className="text-charcoal-light">Metal:</span>
                <span className="ml-2 font-medium text-charcoal">{product.metal_type}</span>
              </div>
            )}
            {product.gemstone && (
              <div>
                <span className="text-charcoal-light">Gemstone:</span>
                <span className="ml-2 font-medium text-charcoal">{product.gemstone}</span>
              </div>
            )}
            {product.weight_grams && (
              <div>
                <span className="text-charcoal-light">Weight:</span>
                <span className="ml-2 font-medium text-charcoal">{product.weight_grams}g</span>
              </div>
            )}
            <div>
              <span className="text-charcoal-light">SKU:</span>
              <span className="ml-2 font-medium text-charcoal">{product.sku}</span>
            </div>
          </div>

          {/* Stock Status */}
          <div className="mb-6">
            {product.stock_quantity > 0 ? (
              <span className="text-green-600 font-medium">
                In Stock ({product.stock_quantity} available)
              </span>
            ) : (
              <span className="text-red-500 font-medium">Out of Stock</span>
            )}
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-charcoal-light">Quantity:</span>
            <div className="flex items-center border border-cream-dark rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-cream transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                className="p-3 hover:bg-cream transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart / Buy Now */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button
              onClick={handleAddToCart}
              disabled={product.stock_quantity === 0}
              variant="outline"
              className="flex-1 h-14 border-2 border-gold text-gold hover:bg-gold hover:text-white text-lg"
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
            <Button
              onClick={handleBuyNow}
              disabled={product.stock_quantity === 0}
              className="flex-1 h-14 bg-gold hover:bg-gold-dark text-white text-lg"
            >
              Buy Now
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-cream rounded-xl">
            <div className="text-center">
              <Truck className="h-6 w-6 mx-auto mb-2 text-gold" />
              <p className="text-xs text-charcoal-light">Free Shipping</p>
              <p className="text-xs text-charcoal-light">Above ₹2,000</p>
            </div>
            <div className="text-center">
              <RotateCcw className="h-6 w-6 mx-auto mb-2 text-gold" />
              <p className="text-xs text-charcoal-light">Easy Returns</p>
              <p className="text-xs text-charcoal-light">7 Days</p>
            </div>
            <div className="text-center">
              <Shield className="h-6 w-6 mx-auto mb-2 text-gold" />
              <p className="text-xs text-charcoal-light">Certified</p>
              <p className="text-xs text-charcoal-light">Jewelry</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="font-heading text-3xl text-charcoal mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
