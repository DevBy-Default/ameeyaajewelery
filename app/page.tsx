import { Metadata } from 'next';
import { HeroSection } from '@/components/home/hero-section';
import { FeaturedCollection } from '@/components/home/featured-collection';
import { NewArrivals } from '@/components/home/new-arrivals';
import { BestSellers } from '@/components/home/best-sellers';
import { CategoryShowcase } from '@/components/home/category-showcase';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { ReviewsSection } from '@/components/home/reviews-section';
import { InstagramGallery } from '@/components/home/instagram-gallery';

export const metadata: Metadata = {
  title: 'Ameeyaa Jewelery | Luxury Handcrafted Jewelry',
  description: 'Discover exquisite handcrafted jewelry at Ameeyaa. Shop luxury necklaces, rings, bracelets, earrings, and more. Timeless elegance for every occasion.',
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturedCollection />
      <CategoryShowcase />
      <NewArrivals />
      <BestSellers />
      <WhyChooseUs />
      <ReviewsSection />
      <InstagramGallery />
    </div>
  );
}
