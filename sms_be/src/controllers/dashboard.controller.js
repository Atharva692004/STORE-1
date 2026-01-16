import * as dashboardService from '../services/dashboard.service.js';

export const getMetrics = async (req, res, next) => {
  try {
    const metrics = await dashboardService.getDashboardMetrics();
    res.json(metrics);
  } catch (error) {
    next(error);
  }
};

export const getSales = async (req, res, next) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const sales = await dashboardService.getSalesData(days);
    res.json(sales);
  } catch (error) {
    next(error);
  }
};

export const getLowStock = async (req, res, next) => {
  try {
    const products = await dashboardService.getLowStockProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getRecentOrders = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const orders = await dashboardService.getRecentOrders(limit);
    res.json(orders);
  } catch (error) {
    next(error);
  }
};
