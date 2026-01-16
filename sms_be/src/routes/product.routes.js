import { Router } from 'express';
import * as productController from '../controllers/product.controller.js';
import { authenticate, isAdmin } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createProductSchema, updateProductSchema } from '../validators/product.validator.js';

const router = Router();

router.get('/', productController.getProducts);
router.get('/search', productController.searchProducts);
router.get('/:id', productController.getProductById);
router.post('/', authenticate, isAdmin, validate(createProductSchema), productController.createProduct);
router.put('/:id', authenticate, isAdmin, validate(updateProductSchema), productController.updateProduct);
router.delete('/:id', authenticate, isAdmin, productController.deleteProduct);

export default router;
