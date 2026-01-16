import prisma from '../lib/prisma.js';

export const getDashboardMetrics = async () => {
  const [
    totalProducts,
    totalOrders,
    totalRevenue,
    lowStockCount
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { totalAmount: true },
      where: { status: { not: 'CANCELLED' } }
    }),
    prisma.product.count({
      where: { stock: { lte: 10 } }
    })
  ]);

  return {
    totalProducts,
    totalOrders,
    totalRevenue: totalRevenue._sum.totalAmount || 0,
    lowStockCount
  };
};

export const getSalesData = async (days = 7) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const orders = await prisma.order.findMany({
    where: {
      createdAt: { gte: startDate },
      status: { not: 'CANCELLED' }
    },
    select: {
      createdAt: true,
      totalAmount: true
    }
  });

  // Group by date
  const salesByDate = {};
  orders.forEach(order => {
    const date = order.createdAt.toISOString().split('T')[0];
    if (!salesByDate[date]) {
      salesByDate[date] = 0;
    }
    salesByDate[date] += order.totalAmount;
  });

  return Object.entries(salesByDate).map(([date, amount]) => ({
    date,
    amount
  }));
};

export const getLowStockProducts = async () => {
  return await prisma.product.findMany({
    where: { stock: { lte: 10 } },
    orderBy: { stock: 'asc' },
    take: 10
  });
};

export const getRecentOrders = async (limit = 10) => {
  return await prisma.order.findMany({
    take: limit,
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: {
          name: true,
          email: true
        }
      },
      items: {
        select: {
          quantity: true,
          productName: true
        }
      }
    }
  });
};
