import { createSupabaseBrowserClient } from './supabase/client';

const supabase = createSupabaseBrowserClient();

import { Product, Category, ProductImage } from './types';

// Get all categories
export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('display_order', { ascending: true });

  if (error) throw error;
  return data || [];
}

// Get single category by slug
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw error;
  return data;
}

// Get products with filters
export async function getProducts(options: {
  category?: string;
  featured?: boolean;
  newArrivals?: boolean;
  bestSellers?: boolean;
  limit?: number;
  offset?: number;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'name_asc' | 'name_desc';
}): Promise<{ products: Product[]; total: number }> {
  const {
    category,
    featured,
    newArrivals,
    bestSellers,
    limit = 12,
    offset = 0,
    minPrice,
    maxPrice,
    sort = 'newest',
  } = options;

  let query = supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)', { count: 'exact' });

  // Filters
  if (category) {
    query = query.eq('category_id', category);
  }
  if (featured) {
    query = query.eq('is_featured', true);
  }
  if (newArrivals) {
    query = query.eq('is_new_arrival', true);
  }
  if (bestSellers) {
    query = query.eq('is_best_seller', true);
  }
  if (minPrice !== undefined) {
    query = query.gte('price', minPrice);
  }
  if (maxPrice !== undefined) {
    query = query.lte('price', maxPrice);
  }

  // Sorting
  switch (sort) {
    case 'price_asc':
      query = query.order('price', { ascending: true });
      break;
    case 'price_desc':
      query = query.order('price', { ascending: false });
      break;
    case 'name_asc':
      query = query.order('name', { ascending: true });
      break;
    case 'name_desc':
      query = query.order('name', { ascending: false });
      break;
    case 'newest':
    default:
      query = query.order('created_at', { ascending: false });
      break;
  }

  // Pagination
  query = query.range(offset, offset + limit - 1);

  const { data, error, count } = await query;

  if (error) throw error;

  // Transform products to include primary_image
  const products = (data || []).map((product) => ({
    ...product,
    primary_image: product.images?.find((img: ProductImage) => img.is_primary) || product.images?.[0],
  }));

  return { products, total: count || 0 };
}

// Get single product by slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw error;

  if (data) {
    return {
      ...data,
      primary_image: data.images?.find((img: ProductImage) => img.is_primary) || data.images?.[0],
    };
  }

  return null;
}

// Get related products
export async function getRelatedProducts(
  productId: string,
  categoryId: string,
  limit = 4
): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .eq('category_id', categoryId)
    .neq('id', productId)
    .limit(limit);

  if (error) throw error;

  return (data || []).map((product) => ({
    ...product,
    primary_image: product.images?.find((img: ProductImage) => img.is_primary) || product.images?.[0],
  }));
}

// Search products
export async function searchProducts(query: string, limit = 10): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
    .limit(limit);

  if (error) throw error;

  return (data || []).map((product) => ({
    ...product,
    primary_image: product.images?.find((img: ProductImage) => img.is_primary) || product.images?.[0],
  }));
}
