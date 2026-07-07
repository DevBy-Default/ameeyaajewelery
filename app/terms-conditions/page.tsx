import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Ameeyaa Jewelery',
  description: 'Terms and conditions for using the Ameeyaa Jewelery website and purchasing jewelry products.',
};

export default function TermsConditionsPage() {
  return (
    <div className="container-custom section-padding">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl text-charcoal mb-8">Terms & Conditions</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-charcoal-light mb-6">
            <strong>Effective Date:</strong> January 1, 2024
          </p>

          <p className="text-charcoal-light">
            Welcome to Ameeyaa Jewelery. By accessing and using this website, you agree to be bound by these Terms and Conditions. Please read them carefully.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">General Terms</h2>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Acceptance of Terms</h3>
          <p className="text-charcoal-light">
            By using our website, you confirm that you are at least 18 years old or are using the website under the supervision of a parent or legal guardian. You agree to use this website only for lawful purposes and in a way that does not infringe upon the rights of others.
          </p>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Changes to Terms</h3>
          <p className="text-charcoal-light">
            Ameeyaa Jewelery reserves the right to modify these terms at any time. Updated terms will be effective immediately upon posting on this website. Your continued use of the website constitutes acceptance of revised terms.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Products & Pricing</h2>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Product Descriptions</h3>
          <p className="text-charcoal-light">
            We strive to provide accurate descriptions and images of our products. However, slight variations in color, texture, and finish may occur due to natural variations in materials and craftsmanship. Gold and diamond weights mentioned are approximate and may vary slightly.
          </p>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Pricing</h3>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>All prices are in Indian Rupees (INR) and include applicable taxes</li>
            <li>Prices shown are final prices unless specifically stated otherwise</li>
            <li>We reserve the right to change prices without notice</li>
            <li>Any promotions and offers are subject to specific terms and conditions</li>
          </ul>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Product Availability</h3>
          <p className="text-charcoal-light">
            Products are subject to availability. We may limit quantities. In case a product becomes unavailable after your order is placed, we will contact you about alternatives or a refund.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Orders & Payment</h2>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Order Confirmation</h3>
          <p className="text-charcoal-light">
            Upon placing an order, you will receive an order confirmation email. This email is an acknowledgment that we have received your order, not an acceptance. We reserve the right to refuse or cancel any order for any reason.
          </p>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Payment Options</h3>
          <p className="text-charcoal-light">
            We accept the following payment methods:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Credit/Debit Cards (Visa, Mastercard, Rupay)</li>
            <li>UPI (Google Pay, PhonePe, Paytm, etc.)</li>
            <li>Net Banking</li>
            <li>Wallets</li>
            <li>EMI (selected banks)</li>
            <li>Cash on Delivery (COD) - for orders below ₹100,000</li>
          </ul>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Pricing Errors</h3>
          <p className="text-charcoal-light">
            In case of an obvious pricing error or incorrect details, we reserve the right to cancel the order and issue a full refund, even after payment has been collected.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Shipping & Delivery</h2>
          <p className="text-charcoal-light">
            Shipping terms are detailed in our <a href="/shipping-policy" className="text-gold hover:underline">Shipping Policy</a>. By placing an order, you agree to receive deliveries and provide accurate delivery instructions.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Returns & Refunds</h2>
          <p className="text-charcoal-light">
            Our return policy is detailed separately in our <a href="/return-policy" className="text-gold hover:underline">Return Policy</a>. By placing an order, you agree to the terms listed there.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Intellectual Property</h2>
          <p className="text-charcoal-light">
            All content on this website including but not limited to:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Text, logos, images, graphics, and videos</li>
            <li>Product designs and jewelry pieces showcased</li>
            <li>Website layout, design, and interface</li>
          </ul>
          <p className="text-charcoal-light mt-4">
            is the exclusive property of Ameeyaa Jewelery and protected by copyright laws. Unauthorized use of any materials is strictly prohibited.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">User Conduct</h2>
          <p className="text-charcoal-light">
            You agree not to:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Use the website for any unlawful purpose</li>
            <li>Providing false information</li>
            <li>Interfere with or disrupt the website's functionality</li>
            <li>Attempt to gain unauthorized access to any part of the website or its systems</li>
            <li>Copying, modifying, or distributing any content without permission</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Limitation of Liability</h2>
          <p className="text-charcoal-light">
            To the fullest extent permitted by law, Ameeyaa Jewelery shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Use or inability to use our website or products</li>
            <li>Unauthorized access to your personal information</li>
            <li>Any loss of data, profits, or goodwill</li>
            <li>Any errors or omissions in our website content</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Governing Law</h2>
          <p className="text-charcoal-light">
            These terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Mumbai.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Contact Information</h2>
          <p className="text-charcoal-light">
            For questions about these Terms & Conditions, please contact:
          </p>
          <div className="bg-cream p-6 rounded-xl mt-4">
            <p className="text-charcoal-light font-medium mb-2">Ameeyaa Jewelery</p>
            <ul className="list-none text-charcoal-light space-y-1 text-sm">
              <li><strong>Email:</strong> hello@ameeyaa.com</li>
              <li><strong>Phone:</strong> +91 98765 43210</li>
              <li><strong>Address:</strong> Linking Road, Bandra West, Mumbai 400050</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
