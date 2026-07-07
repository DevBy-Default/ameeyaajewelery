import { Metadata } from 'next';
import ContactContent from './contact-content';

export const metadata: Metadata = {
  title: 'Contact Us | Ameeyaa Jewelery',
  description: 'Get in touch with Ameeyaa Jewelery. We\'re here to help you find the perfect piece of jewelry or answer any questions.',
};

export default function ContactPage() {
  return <ContactContent />;
}
