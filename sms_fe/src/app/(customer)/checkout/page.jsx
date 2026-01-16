'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CheckoutPage() {
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentTab, setPaymentTab] = useState('card');

  const cartItems = [
    { 
      id: 1,
      name: 'Smart Watch Series 7', 
      variant: 'Midnight / Aluminum', 
      price: 399.00, 
      quantity: 1,
      image: '/placeholder.svg'
    },
    { 
      id: 2,
      name: 'HomePod Mini', 
      variant: 'Space Grey', 
      price: 99.00, 
      quantity: 2,
      image: '/placeholder.svg'
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = shippingMethod === 'express' ? 15.00 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              📦
            </div>
            <h1 className="text-xl font-bold tracking-tight">Invently</h1>
          </div>
          <Link href="/cart" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
            ← Back to Cart
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-7 space-y-6">
            {/* Progress Steps */}
            <nav className="flex items-center gap-2 text-sm font-medium mb-8">
              <span className="text-blue-600">Information</span>
              <span className="text-gray-400">›</span>
              <span className="text-blue-600">Shipping</span>
              <span className="text-gray-400">›</span>
              <span className="text-gray-900 font-bold">Payment</span>
            </nav>

            {/* Contact Information */}
            <Card className="border-gray-200">
              <CardHeader>
                <div className="flex justify-between items-baseline">
                  <CardTitle>Contact Information</CardTitle>
                  <div className="text-sm">
                    <span className="text-gray-600">Already have an account?</span>
                    <Link href="/login" className="text-blue-600 font-medium hover:underline ml-1">
                      Log in
                    </Link>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email address
                  </label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="newsletter"
                    className="rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <label htmlFor="newsletter" className="text-sm text-gray-600 cursor-pointer select-none">
                    Email me with news and offers
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">First name</label>
                    <input type="text" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Last name</label>
                    <input type="text" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
                    <input type="text" placeholder="1234 Main St" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Apartment, suite, etc. (optional)</label>
                    <input type="text" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                    <input type="text" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
                      <select className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none">
                        <option>NY</option>
                        <option>CA</option>
                        <option>TX</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Zip Code</label>
                      <input type="text" className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Method */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle>Delivery Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <label className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${shippingMethod === 'standard' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      name="shipping"
                      value="standard"
                      checked={shippingMethod === 'standard'}
                      onChange={(e) => setShippingMethod(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <div className="font-bold text-gray-900">Standard Shipping</div>
                      <div className="text-sm text-gray-600">4-6 Business Days</div>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900">Free</span>
                </label>
                <label className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${shippingMethod === 'express' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      name="shipping"
                      value="express"
                      checked={shippingMethod === 'express'}
                      onChange={(e) => setShippingMethod(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <div className="font-bold text-gray-900">Express Priority</div>
                      <div className="text-sm text-gray-600">1-2 Business Days</div>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900">$15.00</span>
                </label>
              </CardContent>
            </Card>

            {/* Payment */}
            <Card className="border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Payment</CardTitle>
                  <div className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    <span className="text-xs">🔒</span>
                    <span className="text-xs font-bold uppercase tracking-wide">Secure</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex border-b border-gray-200 mb-6">
                  <button
                    onClick={() => setPaymentTab('card')}
                    className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${paymentTab === 'card' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                  >
                    Credit Card
                  </button>
                  <button
                    onClick={() => setPaymentTab('upi')}
                    className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${paymentTab === 'upi' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                  >
                    UPI / Wallet
                  </button>
                  <button
                    onClick={() => setPaymentTab('paypal')}
                    className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${paymentTab === 'paypal' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                  >
                    PayPal
                  </button>
                </div>

                {paymentTab === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="0000 0000 0000 0000"
                          className="w-full h-12 pl-12 pr-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none font-mono"
                        />
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">💳</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiration</label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">CVC</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none font-mono"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Name on Card</label>
                      <input
                        type="text"
                        className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <Card className="border-gray-200 shadow-lg">
                <CardHeader className="border-b border-gray-200">
                  <CardTitle className="text-xl">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Items */}
                  <div className="space-y-4 max-h-64 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="relative w-16 h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200">
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-2xl">
                            📦
                          </div>
                          <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-bl-md">
                            x{item.quantity}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-gray-900">{item.name}</h4>
                          <p className="text-xs text-gray-600 mt-1">{item.variant}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-sm">${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Discount Code */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Gift card or discount code"
                      className="flex-1 h-10 px-3 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    />
                    <Button variant="outline" size="sm">Apply</Button>
                  </div>

                  {/* Totals */}
                  <div className="space-y-3 pt-4 border-t border-gray-200 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className="font-medium text-gray-900">
                        {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Estimated Taxes</span>
                      <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Grand Total */}
                  <div className="flex justify-between items-end pt-6 border-t border-gray-200">
                    <span className="text-base font-bold text-gray-900">Total</span>
                    <div className="text-right">
                      <span className="text-xs text-gray-600 block mb-1">USD</span>
                      <span className="text-3xl font-bold text-gray-900">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Place Order Button */}
                  <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all">
                    Place Order →
                  </Button>

                  {/* Security Badge */}
                  <div className="text-center pt-4">
                    <div className="flex items-center justify-center gap-1.5 text-xs text-gray-600">
                      <span>🔒</span>
                      <span>Guaranteed safe & secure checkout</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main