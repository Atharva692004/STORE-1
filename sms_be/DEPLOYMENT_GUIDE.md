# Backend Deployment Guide

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (or MongoDB instance)
- Environment variables configured

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create `.env` file in the root directory:

```env
# Database
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/storedb?retryWrites=true&w=majority"

# Server
PORT=8000
NODE_ENV=production

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=30m

# Frontend URL (for CORS)
FRONTEND_URL=https://your-frontend-domain.com
```

### 3. Initialize Database
```bash
# Push schema to MongoDB
npm run db:push

# Generate Prisma Client
npm run db:generate

# Seed database with sample data (optional)
npm run db:seed
```

### 4. Start Server
```bash
# Development
npm run dev

# Production
npm start
```

## 🔒 Security Checklist

- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Use HTTPS in production
- [ ] Configure CORS properly with your frontend domain
- [ ] Enable rate limiting (recommended)
- [ ] Set up proper logging
- [ ] Use environment variables for all secrets
- [ ] Enable MongoDB authentication
- [ ] Set up database backups

## 📦 Production Deployment

### Option 1: Deploy to Heroku

1. Install Heroku CLI
2. Create Heroku app:
```bash
heroku create your-app-name
```

3. Set environment variables:
```bash
heroku config:set DATABASE_URL="your-mongodb-url"
heroku config:set JWT_SECRET="your-secret"
heroku config:set NODE_ENV=production
heroku config:set FRONTEND_URL="your-frontend-url"
```

4. Deploy:
```bash
git push heroku main
```

### Option 2: Deploy to Railway

1. Connect your GitHub repository
2. Add environment variables in Railway dashboard
3. Railway will auto-deploy on push

### Option 3: Deploy to Render

1. Create new Web Service
2. Connect repository
3. Set build command: `npm install && npm run db:generate`
4. Set start command: `npm start`
5. Add environment variables

### Option 4: Deploy to VPS (DigitalOcean, AWS EC2, etc.)

1. SSH into your server
2. Install Node.js and PM2:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2
```

3. Clone repository and install dependencies:
```bash
git clone your-repo-url
cd sms_be
npm install
npm run db:generate
```

4. Create `.env` file with production values

5. Start with PM2:
```bash
pm2 start src/index.js --name store-api
pm2 save
pm2 startup
```

6. Set up Nginx reverse proxy (optional):
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔍 Health Check

Your API includes a health check endpoint:
```
GET /health
```

Response:
```json
{
  "status": "healthy",
  "timestamp": "2026-01-15T10:00:00.000Z",
  "message": "Store Management API is running",
  "env": {
    "nodeEnv": "production",
    "jwtConfigured": true,
    "databaseConfigured": true
  }
}
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search` - Search products
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove cart item
- `DELETE /api/cart` - Clear cart

### Orders
- `GET /api/orders` - Get orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update order status (Admin only)

### Dashboard (Admin only)
- `GET /api/dashboard/metrics` - Get dashboard metrics
- `GET /api/dashboard/sales` - Get sales data
- `GET /api/dashboard/low-stock` - Get low stock products
- `GET /api/dashboard/recent-orders` - Get recent orders

## 🐛 Troubleshooting

### Database Connection Issues
- Verify MongoDB connection string
- Check if IP is whitelisted in MongoDB Atlas
- Ensure database user has proper permissions

### JWT Errors
- Verify JWT_SECRET is set
- Check token expiration time
- Ensure frontend sends token in Authorization header

### CORS Issues
- Set FRONTEND_URL correctly
- Check if credentials are enabled
- Verify request headers

## 📝 Monitoring

Consider adding:
- Error tracking (Sentry)
- Performance monitoring (New Relic, DataDog)
- Uptime monitoring (UptimeRobot)
- Log aggregation (Loggly, Papertrail)

## 🔄 Database Migrations

When updating schema:
```bash
# Update schema.prisma
# Then push changes
npm run db:push
```

## 📈 Performance Tips

1. Enable MongoDB indexes (already configured in schema)
2. Use connection pooling
3. Implement caching (Redis)
4. Enable compression
5. Use CDN for static assets
6. Monitor slow queries

## 🆘 Support

For issues, check:
- Application logs
- MongoDB Atlas logs
- Health check endpoint
- Environment variables
