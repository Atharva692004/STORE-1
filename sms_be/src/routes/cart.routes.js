import { Router } from 'express';
import * as cartController from '../controllers/cart.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { addToCartSchema, updateCartSchema } from '../validators/cart.validator.js';

const router = Router();

router.get('/', authenticate, cartController.getCart);
router.post('/', authenticate, validate(addToCartSchema), cartController.addToCart);
router.put('/:id', authenticate, validate(updateCartSchema), cartController.updateCartItem);
router.delete('/:id', authenticate, cartController.removeFromCart);
router.delete('/', authenticate, cartController.clearCart);

export default router;
