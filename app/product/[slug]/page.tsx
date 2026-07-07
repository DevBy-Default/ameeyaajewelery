import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, getRelatedProducts } from '@/lib/api';
import { ProductDetails } from '@/components/product/product-details';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: product.name,
    description: product.short_description || product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} | Ameeyaa Jewelery`,
      description: product.short_description || product.description.slice(0, 160),
      images: product.primary_image ? [product.primary_image.image_url] : [],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.id, product.category_id);

  return <ProductDetails product={product} relatedProducts={relatedProducts} />;
}
