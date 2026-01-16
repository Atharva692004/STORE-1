import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes/index.js';
import { errorHandler } from './middleware/error.middleware.js';
import { rateLimiter } from './middleware/rate-limit.middleware.js';
import { logger } from './utils/logger.js';
import config from './config/index.js';

// Load environment variables first
dotenv.config();

const app = express();
const PORT = config.port;

// Trust proxy (for rate limiting behind reverse proxy)
app.set('trust proxy', 1);

// Security middleware
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting (optional - uncomment to enable)
// app.use(rateLimiter({ windowMs: 15 * 60 * 1000, max: 100 }));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`, {
    ip: req.ip,
    userAgent: req.get('user-agent')
  });
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    message: 'Store Management API is running',
    version: '1.0.0',
    env: {
      nodeEnv: config.nodeEnv,
      jwtConfigured: !!config.jwtSecret,
      databaseConfigured: !!config.databaseUrl
    }
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'Store Management System API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: 'GET /health',
      api: 'GET /api',
      docs: 'See README.md for full API documentation'
    }
  });
});

// API routes
app.use('/api', routes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.path 
  });
});

// Global error handler
app.use(errorHandler);

// Start server
const server = app.listen(PORT, () => {
  logger.info('=================================');
  logger.info(`🚀 Server running on http://localhost:${PORT}`);
  logger.info(`📚 API available at http://localhost:${PORT}/api`);
  logger.info(`💚 Health check at http://localhost:${PORT}/health`);
  logger.info(`🌍 Environment: ${config.nodeEnv}`);
  logger.info('=================================');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
});

export default app;
