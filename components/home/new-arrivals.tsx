import { getProducts } from '@/lib/api';
import { ProductCard } from '@/components/product/product-card';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export async function NewArrivals() {
  const { products } = await getProducts({ newArrivals: true, limit: 4 });

  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-sm text-gold font-medium uppercase tracking-wider">
              Fresh Designs
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-2">
              New Arrivals
            </h2>
            <p className="text-charcoal-light mt-3 max-w-lg">
              Be the first to discover our latest creations, inspired by contemporary trends and timeless traditions.
            </p>
          </div>
          <Link
            href="/shop?new=true"
            className="group flex items-center gap-2 text-charcoal hover:text-gold transition-colors font-medium"
          >
            View All New
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
