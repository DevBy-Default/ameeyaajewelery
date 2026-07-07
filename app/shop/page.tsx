'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams, usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { getProducts, getCategories } from '@/lib/api';
import { ProductCard } from '@/components/product/product-card';
import { Product, Category } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A to Z' },
  { value: 'name_desc', label: 'Name: Z to A' },
];

const priceRanges = [
  { label: 'All Prices', min: undefined, max: undefined },
  { label: 'Under ₹50,000', min: 0, max: 50000 },
  { label: '₹50,000 - ₹1,00,000', min: 50000, max: 100000 },
  { label: '₹1,00,000 - ₹2,00,000', min: 100000, max: 200000 },
  { label: 'Above ₹2,00,000', min: 200000, max: undefined },
];

export default function ShopPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter state
  const selectedCategory = searchParams.get('category') || '';
  const sortBy = searchParams.get('sort') || 'newest';
  const searchQuery = searchParams.get('search') || '';
  const priceRange = searchParams.get('price') || '';

  // Load categories
  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  // Load products
  useEffect(() => {
    setLoading(true);
    const priceConfig = priceRanges.find((p) => p.label === priceRange) || priceRanges[0];

    getProducts({
      category: selectedCategory,
      sort: sortBy as 'price_asc' | 'price_desc' | 'newest' | 'name_asc' | 'name_desc',
      limit: 12,
      offset: (page - 1) * 12,
      minPrice: priceConfig.min,
      maxPrice: priceConfig.max,
    })
      .then(({ products: data, total: count }) => {
        setProducts(data);
        setTotal(count);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategory, sortBy, priceRange, page]);

  // Update URL params
  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
    setPage(1);
  };

  const clearFilters = () => {
    router.push(pathname);
    setPage(1);
  };

  const activeFilters = useMemo(() => {
    const filters = [];
    if (selectedCategory) {
      const cat = categories.find((c) => c.slug === selectedCategory);
      if (cat) filters.push({ key: 'category', label: cat.name, value: selectedCategory });
    }
    if (priceRange && priceRange !== 'All Prices') {
      filters.push({ key: 'price', label: priceRange, value: priceRange });
    }
    if (searchQuery) {
      filters.push({ key: 'search', label: `Search: ${searchQuery}`, value: searchQuery });
    }
    return filters;
  }, [selectedCategory, priceRange, searchQuery, categories]);

  const totalPages = Math.ceil(total / 12);

  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <div className="relative h-64 bg-cream overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80"
          alt="Shop collection"
          fill
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-heading text-5xl text-charcoal">Shop Collection</h1>
            <p className="text-charcoal-light mt-2">
              Discover our handcrafted luxury jewelry
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom section-padding">
        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            {/* Mobile Filter Sheet */}
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  {/* Categories */}
                  <div>
                    <h3 className="font-medium text-charcoal mb-3">Categories</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => updateParams('category', '')}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          !selectedCategory ? 'bg-gold/10 text-gold' : 'hover:bg-cream'
                        }`}
                      >
                        All Jewelry
                      </button>
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => updateParams('category', cat.slug)}
                          className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                            selectedCategory === cat.slug
                              ? 'bg-gold/10 text-gold'
                              : 'hover:bg-cream'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="font-medium text-charcoal mb-3">Price Range</h3>
                    <div className="space-y-2">
                      {priceRanges.map((range) => (
                        <button
                          key={range.label}
                          onClick={() => updateParams('price', range.label === 'All Prices' ? '' : range.label)}
                          className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                            priceRange === range.label ||
                            (range.label === 'All Prices' && !priceRange)
                              ? 'bg-gold/10 text-gold'
                              : 'hover:bg-cream'
                          }`}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Desktop Categories */}
            <div className="hidden lg:flex items-center gap-2">
              <button
                onClick={() => updateParams('category', '')}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  !selectedCategory
                    ? 'bg-charcoal text-white'
                    : 'bg-cream text-charcoal hover:bg-gold/10 hover:text-gold'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => updateParams('category', cat.slug)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-charcoal text-white'
                      : 'bg-cream text-charcoal hover:bg-gold/10 hover:text-gold'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-charcoal-light">{total} products</span>

            {/* Sort */}
            <Select value={sortBy} onValueChange={(v) => updateParams('sort', v)}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            {activeFilters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => updateParams(filter.key, '')}
                className="inline-flex items-center gap-1 px-3 py-1 bg-cream rounded-full text-sm text-charcoal hover:bg-cream-dark transition-colors"
              >
                {filter.label}
                <X className="h-3 w-3" />
              </button>
            ))}
            <button
              onClick={clearFilters}
              className="text-sm text-gold hover:text-gold-dark transition-colors"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square bg-cream rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal-light text-lg">No products found</p>
            <button
              onClick={clearFilters}
              className="mt-4 text-gold hover:text-gold-dark transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            {[...Array(totalPages)].map((_, i) => (
              <Button
                key={i}
                variant={page === i + 1 ? 'default' : 'outline'}
                onClick={() => setPage(i + 1)}
                className={page === i + 1 ? 'bg-gold hover:bg-gold-dark' : ''}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
