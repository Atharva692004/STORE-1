'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { dashboardService } from '@/services/dashboard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout, _hasHydrated } = useAuthStore();
  const [currentDate, setCurrentDate] = useState('');
  const [metrics, setMetrics] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const date = new Date().toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
    setCurrentDate(date);
  }, []);

  useEffect(() => {
    // Wait for hydration before checking auth
    if (!_hasHydrated) return;
    
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (user && user.role !== 'ADMIN') {
      alert('Access denied. Admin only.');
      router.push('/products');
      return;
    }
  }, [isAuthenticated, user, router, _hasHydrated]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      // Wait for hydration and ensure user is admin
      if (!_hasHydrated || !user || user.role !== 'ADMIN') return;

      try {
        setLoading(true);
        setError(null);

        const [metricsData, ordersData, lowStockData] = await Promise.all([
          dashboardService.getMetrics(),
          dashboardService.getRecentOrders(5),
          dashboardService.getLowStock()
        ]);

        setMetrics(metricsData);
        setRecentOrders(ordersData);
        setLowStockProducts(lowStockData);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user, _hasHydrated]);

  if (!user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (user.role !== 'ADMIN') {
    return null;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">⚠️ {error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const stats = [
    { 
      title: 'Total Revenue', 
      value: metrics ? `$${metrics.totalRevenue.toFixed(2)}` : '$0.00', 
      trend: '+12%', 
      icon: '💰',
      color: 'blue',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    { 
      title: 'Total Orders', 
      value: metrics ? metrics.totalOrders : '0', 
      trend: '+5%', 
      icon: '🛒',
      color: 'orange',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    },
    { 
      title: 'Total Products', 
      value: metrics ? metrics.totalProducts : '0', 
      trend: '+2%', 
      icon: '📦',
      color: 'purple',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    { 
      title: 'Low Stock Items', 
      value: metrics ? metrics.lowStockCount : '0', 
      trend: lowStockProducts.length > 0 ? '⚠️' : '✓', 
      icon: '📊',
      color: 'teal',
      bgColor: 'bg-teal-50',
      textColor: 'text-teal-600'
    }
  ];

  const formatOrderStatus = (status) => {
    const statusMap = {
      'PENDING': { label: 'Pending', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
      'PROCESSING': { label: 'Processing', color: 'bg-blue-100 text-blue-800 border-blue-200' },
      'SHIPPED': { label: 'Shipped', color: 'bg-purple-100 text-purple-800 border-purple-200' },
      'DELIVERED': { label: 'Delivered', color: 'bg-green-100 text-green-800 border-green-200' },
      'CANCELLED': { label: 'Cancelled', color: 'bg-red-100 text-red-800 border-red-200' }
    };
    return statusMap[status] || { label: status, color: 'bg-gray-100 text-gray-800 border-gray-200' };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, {user.name}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200 hidden sm:flex items-center gap-2">
                📅 {currentDate}
              </span>
              <Link href="/products">
                <Button variant="outline" size="sm">View Store</Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Overview Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Overview</h3>
          <p className="text-sm text-gray-600">Here's what's happening with your store today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className="hover:shadow-lg transition-all duration-200 group relative overflow-hidden border-gray-200">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardDescription className="text-gray-600">{stat.title}</CardDescription>
                  <div className={`p-2 ${stat.bgColor} rounded-lg text-xl`}>
                    {stat.icon}
                  </div>
                </div>
                <CardTitle className="text-3xl font-bold text-gray-900 mt-2">
                  {stat.value}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-2">
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    ↗ {stat.trend}
                  </span>
                  <span className="text-xs text-gray-500">vs last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Sales Chart Placeholder */}
          <div className="lg:col-span-2">
            <Card className="border-gray-200">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Sales Trend</CardTitle>
                    <CardDescription>Revenue over the last 6 months</CardDescription>
                  </div>
                  <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg py-1.5 px-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option>Last 6 Months</option>
                    <option>Last Year</option>
                  </select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                  <div className="text-center text-gray-500">
                    <p className="text-lg font-medium">📊 Chart Coming Soon</p>
                    <p className="text-sm mt-1">Sales visualization will be displayed here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Orders */}
          <div className="lg:col-span-1">
            <Card className="border-gray-200 h-full">
              <CardHeader className="border-b border-gray-100">
                <div className="flex justify-between items-center">
                  <CardTitle>Recent Orders</CardTitle>
                  <Link href="/admin/orders" className="text-sm text-blue-600 font-semibold hover:text-blue-700">
                    View All
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {recentOrders.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <p className="text-sm">No recent orders</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {recentOrders.map((order) => {
                      const statusInfo = formatOrderStatus(order.status);
                      return (
                        <div key={order.id} className="p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="text-sm font-medium text-gray-900">{order.user?.name || 'Unknown'}</p>
                              <p className="text-xs text-gray-500">{order.id.substring(0, 8)}</p>
                            </div>
                            <span className="text-sm font-bold text-gray-900">${order.totalAmount.toFixed(2)}</span>
                          </div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusInfo.color}`}>
                            {statusInfo.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/admin/products">
              <Card className="hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer border-gray-200 group">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg text-xl group-hover:scale-110 transition-transform">
                      📦
                    </div>
                    <div>
                      <CardTitle className="text-base">Manage Products</CardTitle>
                      <CardDescription className="text-xs">Add, edit, or remove products</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/admin/orders">
              <Card className="hover:shadow-lg hover:border-orange-300 transition-all cursor-pointer border-gray-200 group">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-50 rounded-lg text-xl group-hover:scale-110 transition-transform">
                      🛒
                    </div>
                    <div>
                      <CardTitle className="text-base">Manage Orders</CardTitle>
                      <CardDescription className="text-xs">View and update order status</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/admin/customers">
              <Card className="hover:shadow-lg hover:border-purple-300 transition-all cursor-pointer border-gray-200 group">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-50 rounded-lg text-xl group-hover:scale-110 transition-transform">
                      👥
                    </div>
                    <div>
                      <CardTitle className="text-base">View Customers</CardTitle>
                      <CardDescription className="text-xs">See customer information</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </div>

        {/* Low Stock Alert */}
        {lowStockProducts.length > 0 && (
          <div className="mb-8">
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <CardTitle className="text-orange-900">Low Stock Alert</CardTitle>
                    <CardDescription className="text-orange-700">
                      {lowStockProducts.length} product{lowStockProducts.length !== 1 ? 's' : ''} running low on stock
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {lowStockProducts.slice(0, 5).map((product) => (
                    <div key={product.id} className="flex justify-between items-center bg-white p-3 rounded-lg border border-orange-200">
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-orange-600">{product.stock} left</p>
                        <p className="text-xs text-gray-500">${product.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {lowStockProducts.length > 5 && (
                  <Link href="/admin/products" className="block mt-4 text-center text-sm text-orange-700 font-semibold hover:text-orange-800">
                    View all {lowStockProducts.length} low stock items →
                  </Link>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
