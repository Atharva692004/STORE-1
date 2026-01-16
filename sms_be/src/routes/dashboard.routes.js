import { Router } from 'express';
import * as dashboardController from '../controllers/dashboard.controller.js';
import { authenticate, isAdmin } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/metrics', authenticate, isAdmin, dashboardController.getMetrics);
router.get('/sales', authenticate, isAdmin, dashboardController.getSales);
router.get('/low-stock', authenticate, isAdmin, dashboardController.getLowStock);
router.get('/recent-orders', authenticate, isAdmin, dashboardController.getRecentOrders);

export default router;
