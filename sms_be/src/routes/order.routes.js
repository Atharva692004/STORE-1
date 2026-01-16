import { Router } from 'express';
import * as orderController from '../controllers/order.controller.js';
import { authenticate, isAdmin } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createOrderSchema, updateOrderStatusSchema } from '../validators/order.validator.js';

const router = Router();

router.get('/', authenticate, orderController.getOrders);
router.get('/:id', authenticate, orderController.getOrderById);
router.post('/', authenticate, validate(createOrderSchema), orderController.createOrder);
router.put('/:id/status', authenticate, isAdmin, validate(updateOrderStatusSchema), orderController.updateOrderStatus);

export default router;
