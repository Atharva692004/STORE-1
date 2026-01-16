import * as productService from '../services/product.service.js';

// Get all products
export const getProducts = async (req, res, next) => {
  try {
    const filters = {
      page: req.query.page,
      size: req.query.size,
      category: req.query.category,
      search: req.query.search
    };

    const products = await productService.getProducts(filters);
    
    res.json(products);
  } catch (error) {
    next(error);
  }
};

// Get product by ID
export const getProductById = async (req, res, next) => {
  try {
    const productId = req.params.id;
    
    const product = await productService.getProductById(productId);
    
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// Create new product
export const createProduct = async (req, res, next) => {
  try {
    const productData = req.body;
    
    const newProduct = await productService.createProduct(productData);
    
    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
};

// Update product
export const updateProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;
    const productData = req.body;
    
    const updatedProduct = await productService.updateProduct(productId, productData);
    
    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
};

// Delete product
export const deleteProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;
    
    await productService.deleteProduct(productId);
    
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

// Search products
export const searchProducts = async (req, res, next) => {
  try {
    const filters = {
      search: req.query.search,
      page: req.query.page,
      size: req.query.size
    };
    
    const products = await productService.getProducts(filters);
    
    res.json(products);
  } catch (error) {
    next(error);
  }
};
