import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Return Policy | Ameeyaa Jewelery',
  description: 'Learn about our 7-day return policy, refund process, and exchange options at Ameeyaa Jewelery.',
};

export default function ReturnPolicyPage() {
  return (
    <div className="container-custom section-padding">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl text-charcoal mb-8">Return & Exchange Policy</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-charcoal-light mb-6">
            <strong>Effective Date:</strong> January 1, 2024
          </p>

          <p className="text-charcoal-light">
            At Ameeyaa Jewelery, we want you to be completely satisfied with your purchase. If for any reason you're not happy with your purchase, we offer a simple return and exchange policy.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">7-Day Return Policy</h2>
          <p className="text-charcoal-light">
            You may return your jewelry within <strong>7 days from the date of delivery</strong> for a full refund or exchange, subject to the following conditions:
          </p>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Eligibility for Returns</h3>
          <p className="text-charcoal-light">To be eligible for a return, your item must be:</p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Unused and in the same condition as received</li>
            <li>In its original packaging with all tags intact</li>
            <li>Accompanied by the original invoice/receipt</li>
            <li>Accompanied by any certificates (diamond, gold hallmarking)</li>
            <li>With the security tag still attached (for applicable items)</li>
          </ul>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Non-Returnable Items</h3>
          <p className="text-charcoal-light">
            The following items cannot be returned or exchanged:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Customized or engraved jewelry</li>
            <li>Orders where the security tag has been removed</li>
            <li>Items marked as "Final Sale" or "Non-Returnable"</li>
            <li>Jewelry altered in any way (resized, repaired, resized)</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">How to Initiate a Return</h2>
          <ol className="list-decimal pl-6 text-charcoal-light space-y-4">
            <li>
              <strong>Contact Us:</strong> Email us at <a href="mailto:returns@ameeyaa.com" className="text-gold hover:underline">returns@ameeyaa.com</a> or call +91 98765 43210 within 7 days of delivery.
            </li>
            <li>
              <strong>Provide Details:</strong> Include your order number, reason for return, and photos if the item is damaged.
            </li>
            <li>
              <strong>Get Approval:</strong> We'll review your request and send return instructions within 24 hours.
            </li>
            <li>
              <strong>Ship the Item:</strong> Pack the item carefully with all original materials and send it back using our designated courier or a trackable service.
            </li>
          </ol>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Refund Process</h2>
          <p className="text-charcoal-light">
            Once we receive and inspect your return:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>We'll notify you of the approval or rejection within 2 business days</li>
            <li>Approved refunds will be processed within 7 days of inspection</li>
            <li>The refund will be credited to your original payment method</li>
            <li>If paid via Razorpay, refund will reflect in 5-7 business days</li>
          </ul>

          <h3 className="font-heading text-xl text-charcoal mt-6 mb-3">Refund Amount</h3>
          <p className="text-charcoal-light">Your refund includes:</p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Full product cost</li>
            <li>Shipping costs will be deducted (₹100) for orders below ₹2,000</li>
            <li>Gift wrapping charges (if applicable) are non-refundable</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Exchanges</h2>
          <p className="text-charcoal-light">
            We offer hassle-free exchanges. Here's how it works:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Request an exchange within 7 days of delivery</li>
            <li>Shop for another item of equal or higher value</li>
            <li>Return the original item in eligible condition</li>
            <li>If new item is higher value, pay the difference</li>
            <li>If new item is lower value, the difference will be refunded</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Damaged or Defective Items</h2>
          <p className="text-charcoal-light">
            If you receive a damaged or defective item:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Contact us immediately within 24 hours of delivery</li>
            <li>Send photos of the damage or defect</li>
            <li>We will ship a replacement at no extra cost to you</li>
            <li>A damaged item will be exchanged or fully refunded, including shipping</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Cash on Delivery Returns</h2>
          <p className="text-charcoal-light">
            For COD orders, refunds will be processed via NEFT/IMPS. Please provide your bank account details with your return request:
          </p>
          <ul className="list-disc pl-6 text-charcoal-light space-y-2">
            <li>Account holder's name</li>
            <li>Bank name and branch</li>
            <li>Account number (savings or current)</li>
            <li>IFSC code</li>
          </ul>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Quality Assurance</h2>
          <p className="text-charcoal-light">
            All our jewelry undergoes strict quality checks before being shipped. However, if you discover any manufacturing defect after purchase, we will repair or replace it free of cost within 30 days of delivery.
          </p>

          <h2 className="font-heading text-2xl text-charcoal mt-8 mb-4">Questions?</h2>
          <p className="text-charcoal-light">
            For any questions about returns or exchanges, please contact:
          </p>
          <div className="bg-cream p-6 rounded-xl mt-4">
            <p className="text-charcoal-light font-medium mb-2">Returns Team</p>
            <ul className="list-none text-charcoal-light space-y-1 text-sm">
              <li><strong>Email:</strong> returns@ameeyaa.com</li>
              <li><strong>Phone:</strong> +91 98765 43210 (Mon-Sat, 10am-7pm)</li>
              <li><strong>WhatsApp:</strong> +91 98765 43210</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
