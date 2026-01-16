import prisma from '../lib/prisma.js';

// Get all orders for user or admin
export const getOrders = async (userId, isAdmin) => {
  let whereClause = {};

  // If not admin, only show user's own orders
  if (!isAdmin) {
    whereClause.userId = userId;
  }

  const orders = await prisma.order.findMany({
    where: whereClause,
    include: {
      items: {
        include: {
          product: true
        }
      },
      user: {
        select: {
          id: true,
          name: true,
          email: true
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  return orders;
};

// Get single order by ID
export const getOrderById = async (orderId, userId, isAdmin) => {
  let whereClause = { id: orderId };

  // If not admin, check if order belongs to user
  if (!isAdmin) {
    whereClause.userId = userId;
  }

  const order = await prisma.order.findFirst({
    where: whereClause,
    include: {
      items: {
        include: {
          product: true
        }
      },
      user: {
        select: {
          id: true,
          name: true,
          email: true
        }
      }
    }
  });

  if (!order) {
    throw new Error('Order not found');
  }

  return order;
};

// Create new order
export const createOrder = async (userId, orderData) => {
  const { items, totalAmount } = orderData;

  // First verify all products have enough stock
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    
    const product = await prisma.product.findUnique({
      where: { id: item.productId }
    });

    if (!product) {
      throw new Error(`Product ${item.productId} not found`);
    }

    if (product.stock < item.quantity) {
      throw new Error(`Not enough stock for ${product.name}`);
    }
  }

  // Create order and update stock in a transaction
  const order = await prisma.$transaction(async (tx) => {
    // Create the order
    const newOrder = await tx.order.create({
      data: {
        userId: userId,
        totalAmount: totalAmount,
        status: 'PENDING'
      }
    });

    // Create order items
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      
      await tx.orderItem.create({
        data: {
          orderId: newOrder.id,
          productId: item.productId,
          productName: item.productName || '',
          quantity: item.quantity,
          price: item.price
        }
      });

      // Reduce product stock
      await tx.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity
          }
        }
      });
    }

    // Clear user's cart after order is placed
    await tx.cartItem.deleteMany({
      where: { userId: userId }
    });

    // Get complete order with items
    const completeOrder = await tx.order.findUnique({
      where: { id: newOrder.id },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    return completeOrder;
  });

  return order;
};

// Update order status (admin only)
export const updateOrderStatus = async (orderId, status) => {
  const updatedOrder = await prisma.order.update({
    where: { id: orderId },
    data: { status: status },
    include: {
      items: {
        include: {
          product: true
        }
      }
    }
  });

  return updatedOrder;
};
