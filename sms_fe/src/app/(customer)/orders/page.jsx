'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function OrderHistoryPage() {
  const [activeFilter, setActiveFilter] = useState('active');

  const activeOrder = {
    id: 'INV-89204',
    date: 'Oct 24, 2023',
    estimatedDelivery: 'Tomorrow, Oct 28',
    status: 'In Transit',
    progress: 66,
    items: [
      { name: 'Lumina Desk Lamp', variant: 'Matte Black', quantity: 1, price: 129.00 },
      { name: 'Ergo Chair Plus', variant: 'Matte Black', quantity: 1, price: 349.00 }
    ],
    shippingAddress: {
      name: 'Jane Doe',
      line1: '123 Innovation Blvd, Apt 4B',
      line2: 'San Francisco, CA 94103'
    }
  };

  const orderHistory = [
    { id: 'INV-84112', date: 'Sep 12', price: 452.00, status: 'Delivered', itemCount: 2 },
    { id: 'INV-81004', date: 'Aug 28', price: 199.00, status: 'Delivered', itemCount: 1 },
    { id: 'INV-79921', date: 'Aug 15', price: 89.00, status: 'Canceled', itemCount: 1 }
  ];

  const trackingSteps = [
    { icon: '✓', text: 'Placed', active: true },
    { icon: '📦', text: 'Shipped', active: true },
    { icon: '🚚', text: 'Out for Delivery', active: true, pulse: true },
    { icon: '🏠', text: 'Delivered', active: false }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="size-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform">
                📦
              </div>
              <h2 className="text-xl font-bold tracking-tight">Invently</h2>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Dashboard
              </Link>
              <Link href="/products" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Shop
              </Link>
              <span className="text-sm font-medium text-blue-600">Orders</span>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                🛒
                <span className="absolute top-1 right-1 size-2 bg-blue-600 rounded-full"></span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-6">
          <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</Link>
          <span className="text-gray-400">/</span>
          <Link href="/account" className="text-gray-600 hover:text-blue-600 transition-colors">Account</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900 font-medium">Order History</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Your Orders</h1>
            <p className="text-gray-600 text-lg">Track active shipments, manage returns, or buy things again.</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveFilter('active')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === 'active'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white border border-gray-200 hover:border-blue-300'
              }`}
            >
              <span>Active</span>
              <span className={`px-1.5 py-0.5 rounded text-xs ${activeFilter === 'active' ? 'bg-white/20' : 'bg-gray-100'}`}>
                1
              </span>
            </button>
            <button
              onClick={() => setActiveFilter('delivered')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === 'delivered'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white border border-gray-200 hover:border-blue-300'
              }`}
            >
              Delivered
            </button>
            <button
              onClick={() => setActiveFilter('canceled')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === 'canceled'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white border border-gray-200 hover:border-blue-300'
              }`}
            >
              Canceled
            </button>
          </div>
        </div>

        {/* Active Shipment */}
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl">🚚</span>
            <h2 className="text-xl font-bold">Active Shipment</h2>
          </div>

          <Card className="border-gray-200 shadow-lg overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            
            <CardContent className="p-6 lg:p-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Order Details */}
                <div className="lg:col-span-8">
                  {/* Order Header */}
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-6 pb-6 border-b border-gray-200">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-sm text-gray-600">Order ID</span>
                        <span className="font-mono font-semibold">#{activeOrder.id}</span>
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-600 uppercase tracking-wide">
                          {activeOrder.status}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">Placed on {activeOrder.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Estimated Delivery</div>
                      <div className="text-lg font-bold text-blue-600">{activeOrder.estimatedDelivery}</div>
                    </div>
                  </div>

                  {/* Tracking Progress */}
                  <div className="mb-8">
                    <div className="relative flex justify-between w-full max-w-2xl mx-auto lg:mx-0">
                      <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0 rounded-full"></div>
                      <div 
                        className="absolute top-1/2 left-0 h-1 bg-blue-600 -translate-y-1/2 z-0 rounded-full transition-all duration-1000"
                        style={{ width: `${activeOrder.progress}%` }}
                      ></div>
                      {trackingSteps.map((step, i) => (
                        <div key={i} className="relative z-10 flex flex-col items-center gap-2">
                          <div className={`size-8 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white ${
                            step.active ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                          } ${step.pulse ? 'animate-pulse' : ''}`}>
                            <span className="text-sm">{step.icon}</span>
                          </div>
                          <span className={`text-xs font-semibold hidden sm:block ${
                            step.active ? 'text-blue-600' : 'text-gray-500'
                          }`}>
                            {step.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700">Items in shipment</h3>
                    <div className="flex flex-col sm:flex-row gap-4">
                      {activeOrder.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors">
                          <div className="size-16 rounded-lg bg-gray-200 flex-shrink-0 flex items-center justify-center text-2xl">
                            💡
                          </div>
                          <div>
                            <div className="font-bold">{item.name}</div>
                            <div className="text-xs text-gray-600 mt-1">{item.variant} • Qty {item.quantity}</div>
                            <div className="text-sm font-semibold mt-1">${item.price.toFixed(2)}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-gray-200 pt-6 lg:pt-0 lg:pl-8 flex flex-col gap-6">
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                    <h4 className="font-bold text-sm mb-3 flex items-center gap-2">
                      <span>📍</span>
                      Shipping Address
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {activeOrder.shippingAddress.name}<br />
                      {activeOrder.shippingAddress.line1}<br />
                      {activeOrder.shippingAddress.line2}
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 mt-auto">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20">
                      🗺️ Track Package
                    </Button>
                    <Button variant="outline" className="w-full">
                      📄 View Invoice
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Order History */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl text-gray-600">🕐</span>
            <h2 className="text-xl font-bold">Order History</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orderHistory.map((order) => (
              <Card key={order.id} className="border-gray-200 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`block text-xs font-bold uppercase tracking-wide mb-1 ${
                        order.status === 'Canceled' ? 'text-red-500 flex items-center gap-1' : 'text-gray-600'
                      }`}>
                        {order.status === 'Canceled' && <span className="size-1.5 rounded-full bg-red-500"></span>}
                        {order.status === 'Canceled' ? 'Canceled' : `Delivered ${order.date}`}
                      </span>
                      <span className="block font-mono text-sm">#{order.id}</span>
                    </div>
                    <div className="size-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                      →
                    </div>
                  </div>
                  
                  <div className="flex -space-x-2 mb-4 py-1">
                    <div className={`size-10 rounded-full ring-2 ring-white bg-gray-200 flex items-center justify-center text-lg ${
                      order.status === 'Canceled' ? 'grayscale opacity-60' : ''
                    }`}>
                      📦
                    </div>
                    {order.itemCount > 1 && (
                      <div className="flex items-center justify-center size-10 rounded-full ring-2 ring-white bg-gray-100 text-xs font-medium text-gray-600">
                        +{order.itemCount - 1}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                    <span className={`font-bold ${order.status === 'Canceled' ? 'line-through text-gray-400' : ''}`}>
                      ${order.price.toFixed(2)}
                    </span>
                    <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1">
                      {order.status === 'Canceled' ? '❓ Help' : '🔄 Reorder'}
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
