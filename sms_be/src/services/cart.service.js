import prisma from '../lib/prisma.js';

// Get user's cart items
export const getCart = async (userId) => {
  const cartItems = await prisma.cartItem.findMany({
    where: {
      userId: userId
    },
    include: {
      product: true // include product details
    }
  });

  return cartItems;
};

// Add item to cart
export const addToCart = async (userId, cartData) => {
  const { productId, quantity } = cartData;

  // First check if product exists
  const product = await prisma.product.findUnique({
    where: { id: productId }
  });

  if (!product) {
    throw new Error('Product not found');
  }

  // Check if we have enough stock
  if (product.stock < quantity) {
    throw new Error('Not enough stock available');
  }

  // Check if item already exists in cart
  const existingCartItem = await prisma.cartItem.findUnique({
    where: {
      userId_productId: {
        userId: userId,
        productId: productId
      }
    }
  });

  let cartItem;

  if (existingCartItem) {
    // Update quantity if item already in cart
    const newQuantity = existingCartItem.quantity + quantity;
    
    cartItem = await prisma.cartItem.update({
      where: {
        id: existingCartItem.id
      },
      data: {
        quantity: newQuantity
      },
      include: {
        product: true
      }
    });
  } else {
    // Create new cart item
    cartItem = await prisma.cartItem.create({
      data: {
        userId: userId,
        productId: productId,
        quantity: quantity
      },
      include: {
        product: true
      }
    });
  }

  return cartItem;
};

// Update cart item quantity
export const updateCartItem = async (userId, itemId, updateData) => {
  const { quantity } = updateData;

  // Find cart item
  const cartItem = await prisma.cartItem.findFirst({
    where: {
      id: itemId,
      userId: userId
    },
    include: {
      product: true
    }
  });

  if (!cartItem) {
    throw new Error('Cart item not found');
  }

  // Check stock availability
  if (cartItem.product.stock < quantity) {
    throw new Error('Not enough stock available');
  }

  // Update quantity
  const updatedCartItem = await prisma.cartItem.update({
    where: {
      id: itemId
    },
    data: {
      quantity: quantity
    },
    include: {
      product: true
    }
  });

  return updatedCartItem;
};

// Remove item from cart
export const removeFromCart = async (userId, itemId) => {
  // Check if cart item belongs to user
  const cartItem = await prisma.cartItem.findFirst({
    where: {
      id: itemId,
      userId: userId
    }
  });

  if (!cartItem) {
    throw new Error('Cart item not found');
  }

  // Delete cart item
  await prisma.cartItem.delete({
    where: {
      id: itemId
    }
  });
};

// Clear entire cart
export const clearCart = async (userId) => {
  await prisma.cartItem.deleteMany({
    where: {
      userId: userId
    }
  });
};
