'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ShoppingBag, CreditCard, Banknote, Truck, Shield, Loader2 } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';

// Form validation schema
const checkoutSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit phone number'),
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  address_line1: z.string().min(5, 'Address is too short'),
  address_line2: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Please enter a valid 6-digit pincode'),
  payment_method: z.enum(['razorpay', 'cod']),
  notes: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Lakshadweep',
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      payment_method: 'razorpay',
    },
  });

  if (items.length === 0) {
    return (
      <div className="container-custom section-padding">
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 text-charcoal-light">
            <ShoppingBag className="w-full h-full" strokeWidth={1} />
          </div>
          <h1 className="font-heading text-4xl text-charcoal mb-4">Your Cart is Empty</h1>
          <p className="text-charcoal-light mb-8">
            Add items to your cart before checking out.
          </p>
          <Link href="/shop">
            <Button className="bg-gold hover:bg-gold-dark text-white">Shop Now</Button>
          </Link>
        </div>
      </div>
    );
  }

  const onSubmit = async (data: CheckoutFormData) => {
    setIsProcessing(true);
    try {
      const orderData = {
        ...data,
        items: items.map((item) => ({
          product_id: item.product.id,
          product_name: item.product.name,
          product_image: item.product.primary_image?.image_url || '',
          quantity: item.quantity,
          price: item.product.price,
          total: item.product.price * item.quantity,
        })),
        subtotal,
        shipping_cost: shipping,
        total,
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      const result = await response.json();

      if (data.payment_method === 'cod') {
        // Redirect to order success page
        router.push(`/order-success?order_id=${result.order_id}`);
      } else {
        // Initialize Razorpay
        initiateRazorpay(result.order, data);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to process order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const initiateRazorpay = (order: any, formData: CheckoutFormData) => {
    // Razorpay checkout
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Ameeyaa Jewelery',
      description: 'Purchase of Jewelry',
      order_id: order.id,
      handler: async function (response: any) {
        try {
          // Verify payment
          const verifyResponse = await fetch('/api/orders/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              order_id: order.id,
            }),
          });

          if (verifyResponse.ok) {
            clearCart();
            router.push(`/order-success?order_id=${order.id}`);
          } else {
            toast.error('Payment verification failed');
          }
        } catch (error) {
          console.error('Payment verification error:', error);
          toast.error('Payment verification failed');
        }
      },
      prefill: {
        name: formData.full_name,
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: '#C8A44D',
      },
    };

    const rv = new (window as any).Razorpay(options);
    rv.open();
  };

  return (
    <div className="container-custom section-padding">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-4xl text-charcoal">Checkout</h1>
        <p className="text-charcoal-light mt-2">Complete your order</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl p-6 shadow-luxury">
              <h2 className="font-heading text-xl text-charcoal mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder="Email address"
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="10-digit mobile number"
                    className={errors.phone ? 'border-red-500' : ''}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-2xl p-6 shadow-luxury">
              <h2 className="font-heading text-xl text-charcoal mb-6">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <Input
                    id="full_name"
                    {...register('full_name')}
                    placeholder="Enter your full name"
                    className={errors.full_name ? 'border-red-500' : ''}
                  />
                  {errors.full_name && (
                    <p className="text-red-500 text-sm mt-1">{errors.full_name.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="address_line1">Address Line 1</Label>
                  <Input
                    id="address_line1"
                    {...register('address_line1')}
                    placeholder="House/Flat no., Building name"
                    className={errors.address_line1 ? 'border-red-500' : ''}
                  />
                  {errors.address_line1 && (
                    <p className="text-red-500 text-sm mt-1">{errors.address_line1.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="address_line2">Address Line 2 (Optional)</Label>
                  <Input
                    id="address_line2"
                    {...register('address_line2')}
                    placeholder="Area, Landmark"
                  />
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    {...register('city')}
                    placeholder="City"
                    className={errors.city ? 'border-red-500' : ''}
                  />
                  {errors.city && (
                    <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <select
                    id="state"
                    {...register('state')}
                    className={`flex h-10 w-full rounded-lg border bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-gold focus:outline-none ${
                      errors.state ? 'border-red-500' : 'border-cream-dark'
                    }`}
                  >
                    <option value="">Select State</option>
                    {indianStates.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="pincode">Pincode</Label>
                  <Input
                    id="pincode"
                    {...register('pincode')}
                    placeholder="6-digit pincode"
                    className={errors.pincode ? 'border-red-500' : ''}
                  />
                  {errors.pincode && (
                    <p className="text-red-500 text-sm mt-1">{errors.pincode.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-6 shadow-luxury">
              <h2 className="font-heading text-xl text-charcoal mb-6">Payment Method</h2>
              <RadioGroup
                value={paymentMethod}
                onValueChange={(value: 'razorpay' | 'cod') => {
                  setPaymentMethod(value);
                  setValue('payment_method', value);
                }}
                className="space-y-4"
              >
                <div className={`flex items-start gap-4 p-4 rounded-xl border transition-colors cursor-pointer ${
                  paymentMethod === 'razorpay' ? 'border-gold bg-gold/5' : 'border-cream-dark'
                }`}>
                  <RadioGroupItem value="razorpay" id="razorpay" />
                  <label htmlFor="razorpay" className="flex-1 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-gold" />
                      <div>
                        <p className="font-medium text-charcoal">Pay with Razorpay</p>
                        <p className="text-sm text-charcoal-light">
                          Credit Card, Debit Card, UPI, Net Banking, Wallets
                        </p>
                      </div>
                    </div>
                  </label>
                </div>

                <div className={`flex items-start gap-4 p-4 rounded-xl border transition-colors cursor-pointer ${
                  paymentMethod === 'cod' ? 'border-gold bg-gold/5' : 'border-cream-dark'
                }`}>
                  <RadioGroupItem value="cod" id="cod" />
                  <label htmlFor="cod" className="flex-1 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Banknote className="h-5 w-5 text-gold" />
                      <div>
                        <p className="font-medium text-charcoal">Cash on Delivery</p>
                        <p className="text-sm text-charcoal-light">
                          Pay when your order arrives
                        </p>
                      </div>
                    </div>
                  </label>
                </div>
              </RadioGroup>
            </div>

            {/* Order Notes */}
            <div className="bg-white rounded-2xl p-6 shadow-luxury">
              <Label htmlFor="notes">Order Notes (Optional)</Label>
              <textarea
                id="notes"
                {...register('notes')}
                placeholder="Special instructions for your order..."
                className="mt-2 flex min-h-[100px] w-full rounded-lg border border-cream-dark bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-gold focus:outline-none"
              />
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-cream rounded-2xl p-6">
              <h2 className="font-heading text-xl text-charcoal mb-6">Order Summary</h2>

              {/* Items */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white flex-shrink-0">
                      {item.product.primary_image ? (
                        <Image
                          src={item.product.primary_image.image_url}
                          alt={item.product.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ShoppingBag className="h-4 w-4 text-charcoal-light" />
                        </div>
                      )}
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-charcoal text-white text-xs rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-charcoal truncate">
                        {item.product.name}
                      </p>
                      <p className="text-sm text-charcoal-light">
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 text-sm border-t border-cream-dark pt-4">
                <div className="flex justify-between">
                  <span className="text-charcoal-light">Subtotal</span>
                  <span className="text-charcoal font-medium">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-light">Shipping</span>
                  <span className="text-charcoal font-medium">
                    {shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `₹${shipping.toLocaleString('en-IN')}`
                    )}
                  </span>
                </div>
                <div className="border-t border-cream-dark pt-3 flex justify-between">
                  <span className="text-charcoal font-medium">Total</span>
                  <span className="text-xl font-heading text-charcoal">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Place Order Button */}
              <Button
                type="submit"
                disabled={isProcessing}
                className="w-full h-14 mt-6 bg-gold hover:bg-gold-dark text-white text-lg disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : paymentMethod === 'cod' ? (
                  'Place Order (COD)'
                ) : (
                  'Pay Now'
                )}
              </Button>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-cream-dark space-y-3">
                <div className="flex items-center gap-3 text-sm text-charcoal-light">
                  <Truck className="h-4 w-4 text-gold" />
                  <span>Free shipping over ₹2,000</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-charcoal-light">
                  <Shield className="h-4 w-4 text-gold" />
                  <span>Secure checkout with SSL</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-charcoal-light">
                  <Truck className="h-4 w-4 text-gold" />
                  <span>7-day easy returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
