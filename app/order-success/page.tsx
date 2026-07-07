'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, Home, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id');
  const { clearCart } = useCart();
  const [isCleared, setIsCleared] = useState(false);

  useEffect(() => {
    if (!isCleared) {
      clearCart();
      setIsCleared(true);
    }
  }, [clearCart, isCleared]);

  return (
    <div className="container-custom section-padding">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          className="w-24 h-24 mx-auto mb-8 text-green-500"
        >
          <CheckCircle2 className="w-full h-full" strokeWidth={1.5} />
        </motion.div>

        <h1 className="font-heading text-4xl md:text-5xl text-charcoal mb-4">
          Order Confirmed!
        </h1>

        <p className="text-charcoal-light mb-2">
          Thank you for your purchase. Your order has been successfully placed.
        </p>

        {orderId && (
          <div className="inline-flex items-center gap-2 bg-cream px-4 py-2 rounded-lg mb-8">
            <Package className="h-4 w-4 text-gold" />
            <span className="text-sm text-charcoal-light">Order ID:</span>
            <span className="font-medium text-charcoal">{orderId}</span>
          </div>
        )}

        <div className="bg-cream rounded-2xl p-6 mb-8 text-left">
          <h3 className="font-heading text-lg text-charcoal mb-4">What's Next?</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-gold mt-0.5" />
              <div>
                <p className="font-medium text-charcoal">Confirmation Email</p>
                <p className="text-sm text-charcoal-light">
                  You'll receive an email with your order details and tracking information.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Package className="h-5 w-5 text-gold mt-0.5" />
              <div>
                <p className="font-medium text-charcoal">Order Processing</p>
                <p className="text-sm text-charcoal-light">
                  Your jewelry will be carefully packaged and shipped within 2-3 business days.
                </p>
              </div>
            </div>
          </div>
        </div>

        {orderId === null && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 text-left">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Your order is being processed. You will receive a confirmation email shortly.
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/shop">
            <Button variant="outline" className="w-full sm:w-auto">
              Continue Shopping
            </Button>
          </Link>
          <Link href="/">
            <Button className="bg-gold hover:bg-gold-dark text-white w-full sm:w-auto">
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Support */}
        <div className="mt-12 pt-8 border-t border-cream">
          <p className="text-sm text-charcoal-light">
            Questions about your order?
          </p>
          <Link
            href="/contact"
            className="inline-block mt-2 text-gold hover:text-gold-dark transition-colors font-medium"
          >
            Contact our support team
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
