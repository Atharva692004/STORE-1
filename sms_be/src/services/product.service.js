import prisma from '../lib/prisma.js';

// Get all products with filters
export const getProducts = async (filters) => {
  // Convert string values to numbers
  const page = parseInt(filters.page) || 0;
  const size = parseInt(filters.size) || 20;
  const category = filters.category;
  const search = filters.search;

  // Build where clause based on filters
  const where = {};
  
  if (category) {
    where.category = category;
  }
  
  if (search) {
    where.name = {
      contains: search,
      mode: 'insensitive'
    };
  }

  // Get products from database
  const products = await prisma.product.findMany({
    where: where,
    skip: page * size,
    take: size,
    orderBy: {
      createdAt: 'desc'
    }
  });

  // Get total count for pagination
  const total = await prisma.product.count({
    where: where
  });

  // Calculate total pages
  const totalPages = Math.ceil(total / size);

  // Return paginated response
  return {
    content: products,
    totalElements: total,
    totalPages: totalPages,
    currentPage: page
  };
};

// Get single product by ID
export const getProductById = async (id) => {
  const product = await prisma.product.findUnique({
    where: { id: id }
  });

  if (!product) {
    throw new Error('Product not found');
  }

  return product;
};

// Create new product
export const createProduct = async (productData) => {
  const newProduct = await prisma.product.create({
    data: {
      name: productData.name,
      category: productData.category,
      price: productData.price,
      stock: productData.stock,
      description: productData.description || null,
      imageUrl: productData.imageUrl || null
    }
  });

  return newProduct;
};

// Update existing product
export const updateProduct = async (id, productData) => {
  const updatedProduct = await prisma.product.update({
    where: { id: id },
    data: productData
  });

  return updatedProduct;
};

// Delete product
export const deleteProduct = async (id) => {
  await prisma.product.delete({
    where: { id: id }
  });
};

// Get products with low stock
export const getLowStockProducts = async (threshold) => {
  const stockThreshold = threshold || 10;

  const lowStockProducts = await prisma.product.findMany({
    where: {
      stock: {
        lte: stockThreshold
      }
    },
    orderBy: {
      stock: 'asc'
    }
  });

  return lowStockProducts;
};
