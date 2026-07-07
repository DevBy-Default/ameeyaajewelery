'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save, Loader2, Upload, X } from 'lucide-react';
import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const productSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  slug: z.string().min(2, 'Slug is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  short_description: z.string().optional(),
  price: z.coerce.number().min(1, 'Price must be at least 1'),
  compare_at_price: z.coerce.number().optional().nullable(),
  sku: z.string().min(1, 'SKU is required'),
  stock_quantity: z.coerce.number().min(0, 'Stock cannot be negative'),
  category_id: z.string().min(1, 'Category is required'),
  metal_type: z.string().optional().nullable(),
  gemstone: z.string().optional().nullable(),
  weight_grams: z.coerce.number().optional().nullable(),
  is_featured: z.boolean().optional(),
  is_new_arrival: z.boolean().optional(),
  is_best_seller: z.boolean().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function NewProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [images, setImages] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      is_featured: false,
      is_new_arrival: false,
      is_best_seller: false,
      stock_quantity: 0,
    },
  });

  const nameValue = watch('name');

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (nameValue) {
      const slug = nameValue
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setValue('slug', slug);
    }
  }, [nameValue, setValue]);

  const loadCategories = async () => {
    const { data } = await supabaseAdmin.from('categories').select('id, name').order('name');
    setCategories(data || []);
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabaseAdmin.from('products').insert({
        ...data,
        compare_at_price: data.compare_at_price || null,
        metal_type: data.metal_type || null,
        gemstone: data.gemstone || null,
        weight_grams: data.weight_grams || null,
      });

      if (error) throw error;

      toast.success('Product created successfully');
      router.push('/admin/products');
    } catch (error: any) {
      console.error('Failed to create product:', error);
      toast.error(error.message || 'Failed to create product');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href="/admin/products"
          className="inline-flex items-center text-charcoal-light hover:text-charcoal transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-luxury p-8">
        <h1 className="font-heading text-2xl text-charcoal mb-8">Add New Product</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="e.g., Celestial Diamond Necklace"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="slug">Slug *</Label>
              <Input
                id="slug"
                {...register('slug')}
                placeholder="auto-generated-slug"
                className={errors.slug ? 'border-red-500' : ''}
              />
              {errors.slug && (
                <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="description">Description *</Label>
              <textarea
                id="description"
                {...register('description')}
                rows={4}
                placeholder="Detailed product description..."
                className={`flex w-full rounded-lg border bg-background px-4 py-3 text-sm focus:ring-2 focus:ring-gold focus:outline-none ${
                  errors.description ? 'border-red-500' : 'border-cream-dark'
                }`}
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="short_description">Short Description</Label>
              <Input
                id="short_description"
                {...register('short_description')}
                placeholder="Brief one-line description"
              />
            </div>

            <div>
              <Label htmlFor="category_id">Category *</Label>
              <select
                id="category_id"
                {...register('category_id')}
                className={`flex h-10 w-full rounded-lg border bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-gold focus:outline-none ${
                  errors.category_id ? 'border-red-500' : 'border-cream-dark'
                }`}
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              {errors.category_id && (
                <p className="text-red-500 text-sm mt-1">{errors.category_id.message}</p>
              )}
            </div>
          </div>

          {/* Pricing */}
          <div>
            <h2 className="font-heading text-lg text-charcoal mb-4">Pricing & Inventory</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <Label htmlFor="price">Price (₹) *</Label>
                <Input
                  id="price"
                  type="number"
                  {...register('price')}
                  placeholder="25000"
                  className={errors.price ? 'border-red-500' : ''}
                />
                {errors.price && (
                  <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="compare_at_price">Compare at Price (₹)</Label>
                <Input
                  id="compare_at_price"
                  type="number"
                  {...register('compare_at_price')}
                  placeholder="30000"
                />
              </div>

              <div>
                <Label htmlFor="sku">SKU *</Label>
                <Input
                  id="sku"
                  {...register('sku')}
                  placeholder="NEK-001"
                  className={errors.sku ? 'border-red-500' : ''}
                />
                {errors.sku && (
                  <p className="text-red-500 text-sm mt-1">{errors.sku.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="stock_quantity">Stock Quantity *</Label>
                <Input
                  id="stock_quantity"
                  type="number"
                  {...register('stock_quantity')}
                  placeholder="10"
                  className={errors.stock_quantity ? 'border-red-500' : ''}
                />
                {errors.stock_quantity && (
                  <p className="text-red-500 text-sm mt-1">{errors.stock_quantity.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Jewelry Details */}
          <div>
            <h2 className="font-heading text-lg text-charcoal mb-4">Jewelry Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="metal_type">Metal Type</Label>
                <Input
                  id="metal_type"
                  {...register('metal_type')}
                  placeholder="18K Yellow Gold"
                />
              </div>

              <div>
                <Label htmlFor="gemstone">Gemstone</Label>
                <Input
                  id="gemstone"
                  {...register('gemstone')}
                  placeholder="Natural Diamond"
                />
              </div>

              <div>
                <Label htmlFor="weight_grams">Weight (grams)</Label>
                <Input
                  id="weight_grams"
                  type="number"
                  step="0.01"
                  {...register('weight_grams')}
                  placeholder="5.5"
                />
              </div>
            </div>
          </div>

          {/* Status Flags */}
          <div>
            <h2 className="font-heading text-lg text-charcoal mb-4">Visibility</h2>
            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('is_featured')}
                  className="w-4 h-4 rounded border-cream-dark text-gold focus:ring-gold"
                />
                <span className="text-charcoal-light">Featured Product</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('is_new_arrival')}
                  className="w-4 h-4 rounded border-cream-dark text-gold focus:ring-gold"
                />
                <span className="text-charcoal-light">New Arrival</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('is_best_seller')}
                  className="w-4 h-4 rounded border-cream-dark text-gold focus:ring-gold"
                />
                <span className="text-charcoal-light">Best Seller</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-4 pt-6 border-t border-cream">
            <Link href="/admin/products">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={isSubmitting} className="bg-gold hover:bg-gold-dark text-white">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Product
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
