import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Ameeyaa Jewelery',
  description: 'Privacy policy for Ameeyaa Jewelery. Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-custom section-padding">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl text-charcoal mb-8">Privacy Policy</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-charcoal-light mb-6">
            <strong>Last Updated:</strong> January 1, 2024
          </p>

          <p className="text-charcoal-light">
            At Ameeyaa Jewelery, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Information We Collect</h2>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Personal Information</h3>
          <p className="text-charcoal-light">
            When you make a purchase or create an account, we may collect:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Name and contact information (email, phone number, billing/shipping address)</li>
            <li>Payment information (credit card details processed securely via Razorpay)</li>
            <li>Order history and preferences</li>
            <li>Communications with our customer service team</li>
          </ul>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Automatically Collected Information</h3>
          <p className="text-charcoal-light">
            When you browse our website, we automatically collect:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>IP address, browser type, and device information</li>
            <li>Pages visited and time spent on our site</li>
            <li>Referring website addresses</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">How We Use Your Information</h2>
          <p className="text-charcoal-light">We use the collected information to:</p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Process and fulfill your orders</li>
            <li>Communicate with you about your orders and inquiries</li>
            <li>Send promotional emails (with your consent)</li>
            <li>Improve our website and services</li>
            <li>Prevent fraud and ensure security</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Information Sharing</h2>
          <p className="text-charcoal-light">
            We do not sell your personal information. We may share your information with:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Service providers (payment processors, shipping partners)</li>
            <li>Professional advisors (lawyers, accountants)</li>
            <li>Law enforcement when required by law</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Data Security</h2>
          <p className="text-charcoal-light">
            We implement industry-standard security measures including:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>SSL encryption for all transactions</li>
            <li>Secure payment processing through Razorpay</li>
            <li>Regular security audits</li>
            <li>Limited access to personal information</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Your Rights</h2>
          <p className="text-charcoal-light">
            You have the right to:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Access and update your personal information</li>
            <li>Request deletion of your data</li>
            <li>Opt-out of marketing communications</li>
            <li>Request a copy of your data</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Cookies</h2>
          <p className="text-charcoal-light">
            We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can manage cookie preferences through your browser settings.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Contact Us</h2>
          <p className="text-charcoal-light">
            For any questions about this Privacy Policy, please contact us at:
          </p>
          <ul className="list-none text-charcoal-light space-y-1">
            <li><strong>Email:</strong> hello@ameeyaa.com</li>
            <li><strong>Phone:</strong> +91 98765 43210</li>
            <li><strong>Address:</strong> Linking Road, Bandra West, Mumbai 400050</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
