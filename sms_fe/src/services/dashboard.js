import api from './api';

export const dashboardService = {
  getMetrics: async () => {
    const response = await api.get('/dashboard/metrics');
    return response.data;
  },

  getSales: async (days = 7) => {
    const response = await api.get('/dashboard/sales', { params: { days } });
    return response.data;
  },

  getLowStock: async () => {
    const response = await api.get('/dashboard/low-stock');
    return response.data;
  },

  getRecentOrders: async (limit = 10) => {
    const response = await api.get('/dashboard/recent-orders', { params: { limit } });
    return response.data;
  }
};
