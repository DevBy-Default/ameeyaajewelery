import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping Policy | Ameeyaa Jewelery',
  description: 'Learn about shipping policies, delivery times, and tracking for Ameeyaa Jewelery orders.',
};

export default function ShippingPolicyPage() {
  return (
    <div className="container-custom section-padding">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl text-charcoal mb-8">Shipping Policy</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-charcoal-light mb-6">
            <strong>Effective Date:</strong> January 1, 2024
          </p>

          <p className="text-charcoal-light">
            At Ameeyaa Jewelery, we understand that receiving your jewelry safely and promptly is important. We partner with trusted courier services to ensure your precious pieces arrive in perfect condition.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Domestic Shipping (India)</h2>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Free Shipping</h3>
          <p className="text-charcoal-light">
            We offer <strong>FREE shipping</strong> on all orders above ₹2,000 within India.
          </p>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Standard Shipping Rates</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-cream-dark rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gold text-white">
                  <th className="py-3 px-4 text-left">Order Value</th>
                  <th className="py-3 px-4 text-left">Shipping Cost</th>
                  <th className="py-3 px-4 text-left">Estimated Delivery</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-cream">
                  <td className="py-3 px-4">Below ₹2,000</td>
                  <td className="py-3 px-4">₹100</td>
                  <td className="py-3 px-4">5-7 business days</td>
                </tr>
                <tr className="border-b border-cream">
                  <td className="py-3 px-4">₹2,000 & Above</td>
                  <td className="py-3 px-4 text-green-600 font-medium">FREE</td>
                  <td className="py-3 px-4">3-5 business days</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Express Shipping</h3>
          <p className="text-charcoal-light">
            Need your order faster? Express shipping is available for an additional ₹200. Express orders are delivered within 1-3 business days.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Processing Time</h2>
          <p className="text-charcoal-light">
            Orders are processed and shipped within <strong>2-3 business days</strong> from the time of order confirmation. This includes:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Order verification and payment processing</li>
            <li>Quality inspection of your jewelry</li>
            <li>Secure packaging with insurance</li>
            <li>Handover to our delivery partner</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Packaging</h2>
          <p className="text-charcoal-light">
            Each order is carefully packaged to ensure your jewelry arrives in pristine condition:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Premium jewelry box with Ameeyaa branding</li>
            <li>Soft pouch for added protection</li>
            <li>Secure, tamper-proof outer packaging</li>
            <li>All orders fully insured during transit</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Tracking Your Order</h2>
          <p className="text-charcoal-light">
            Once your order is shipped, you will receive a shipping confirmation email with:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Tracking number and courier partner details</li>
            <li>Link to track your package in real-time</li>
            <li>Estimated delivery date</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Shipping Locations</h2>
          <p className="text-charcoal-light">
            We deliver to all major cities and towns across India, including:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">
            {['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Kerala', 'Chandigarh'].map(city => (
              <span key={city} className="text-charcoal-light text-sm">{city}</span>
            ))}
            <span className="text-charcoal-light text-sm italic">and 500+ more locations</span>
          </div>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Customs & Duties</h2>
          <p className="text-charcoal-light">
            There are no additional customs or duties for domestic orders within India.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Shipping Restrictions</h2>
          <p className="text-charcoal-light">
            We currently do not ship to:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Restricted areas as per government regulations</li>
            <li>Some remote locations may require additional shipping time</li>
            <li>We will contact you immediately if your address falls in a restricted zone</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">International Shipping</h2>
          <p className="text-charcoal-light">
            We are currently in the process of setting up international shipping. Please contact us at <a href="mailto:hello@ameeyaa.com" className="text-gold hover:underline">hello@ameeyaa.com</a> if you'd like to be notified when we begin shipping to your country.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Questions?</h2>
          <p className="text-charcoal-light">
            For any shipping-related queries, please contact our customer service:
          </p>
          <ul className="list-none text-charcoal-light space-y-1">
            <li><strong>Email:</strong> hello@ameeyaa.com</li>
            <li><strong>Phone:</strong> +91 98765 43210</li>
            <li><strong>WhatsApp:</strong> +91 98765 43210</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
