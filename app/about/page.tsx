import { Metadata } from 'next';
import Image from 'next/image';
import AboutContent from './about-content';

export const metadata: Metadata = {
  title: 'About Us | Ameeyaa Jewelery',
  description: 'Discover the story behind Ameeyaa Jewelery. Learn about our commitment to craftsmanship, quality, and timeless elegance in luxury jewelry.',
};

export default function AboutPage() {
  return <AboutContent />;
}
