# Store Management System - Backend API

Express.js REST API with MongoDB/Prisma for the Store Management System.

## 🏗️ Architecture

```
src/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── lib/            # External library instances (Prisma)
├── middleware/     # Express middleware
├── routes/         # API route definitions
├── services/       # Business logic layer
├── utils/          # Utility functions
├── validators/     # Request validation schemas
└── index.js        # Application entry point
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Copy `.env.example` to `.env` and configure:

```env
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/storedb"
PORT=8000
NODE_ENV=development
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=30m
FRONTEND_URL=http://localhost:3000
```

### 3. Database Setup
```bash
# Push schema to MongoDB
npm run db:push

# Generate Prisma Client
npm run db:generate

# Seed with sample data
npm run db:seed
```

### 4. Start Server
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Server runs on http://localhost:8000

## 📚 API Documentation

### Base URL
```
http://localhost:8000/api
```

### Authentication
Most endpoints require JWT authentication. Include token in header:
```
Authorization: Bearer <your-jwt-token>
```

### Endpoints

#### Auth
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

#### Products
- `GET /products` - List products (pagination, filters)
- `GET /products/:id` - Get product details
- `GET /products/search?search=query` - Search products
- `POST /products` - Create product (Admin)
- `PUT /products/:id` - Update product (Admin)
- `DELETE /products/:id` - Delete product (Admin)

#### Cart
- `GET /cart` - Get user's cart
- `POST /cart` - Add item to cart
- `PUT /cart/:id` - Update cart item quantity
- `DELETE /cart/:id` - Remove item from cart
- `DELETE /cart` - Clear entire cart

#### Orders
- `GET /orders` - Get user's orders (or all if admin)
- `GET /orders/:id` - Get order details
- `POST /orders` - Create new order
- `PUT /orders/:id/status` - Update order status (Admin)

#### Dashboard (Admin Only)
- `GET /dashboard/metrics` - Get key metrics
- `GET /dashboard/sales?days=7` - Get sales data
- `GET /dashboard/low-stock` - Get low stock products
- `GET /dashboard/recent-orders?limit=10` - Get recent orders

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (ADMIN/CUSTOMER)
- Request validation with Zod
- CORS configuration
- Error handling middleware
- Rate limiting (optional)

## 🗄️ Database Schema

### User
- id, name, email, password, role, timestamps

### Product
- id, name, category, price, stock, description, imageUrl, timestamps

### Order
- id, userId, totalAmount, status, orderDate, timestamps

### OrderItem
- id, orderId, productId, productName, quantity, price

### CartItem
- id, userId, productId, quantity, timestamps

### Category
- id, name, description, createdAt

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server with nodemon
npm start            # Start production server
npm run db:push      # Push schema changes to database
npm run db:generate  # Generate Prisma Client
npm run db:studio    # Open Prisma Studio (database GUI)
npm run db:seed      # Seed database with sample data
```

### Adding New Features

1. **Create Service** (`src/services/feature.service.js`)
   - Business logic and database operations

2. **Create Controller** (`src/controllers/feature.controller.js`)
   - Request/response handling

3. **Create Routes** (`src/routes/feature.routes.js`)
   - Define endpoints and middleware

4. **Create Validator** (`src/validators/feature.validator.js`)
   - Request validation schemas

5. **Register Routes** in `src/routes/index.js`

## 🧪 Testing

### Manual Testing with cURL

```bash
# Register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test12345","role":"CUSTOMER"}'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test12345"}'

# Get Products
curl http://localhost:8000/api/products

# Get Products with Auth
curl http://localhost:8000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Prisma Studio

```bash
npm run db:studio
```

Opens GUI at http://localhost:5555 to view/edit database records.

## 📦 Dependencies

### Core
- `express` - Web framework
- `@prisma/client` - Database ORM
- `mongodb` - MongoDB driver

### Authentication
- `jsonwebtoken` - JWT tokens
- `bcryptjs` - Password hashing

### Validation
- `zod` - Schema validation

### Utilities
- `cors` - CORS middleware
- `dotenv` - Environment variables
- `nodemon` - Development auto-reload

## 🚀 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

### Quick Deploy Checklist

- [ ] Set strong JWT_SECRET
- [ ] Configure production DATABASE_URL
- [ ] Set NODE_ENV=production
- [ ] Configure FRONTEND_URL for CORS
- [ ] Run `npm run db:push`
- [ ] Run `npm run db:generate`
- [ ] Test health endpoint: `/health`

## 🐛 Troubleshooting

### "Prisma Client not generated"
```bash
npm run db:generate
```

### "Cannot connect to database"
- Check DATABASE_URL in `.env`
- Verify MongoDB Atlas IP whitelist
- Test connection with Prisma Studio

### "JWT_SECRET not configured"
- Ensure JWT_SECRET is set in `.env`
- Restart server after changing `.env`

### "CORS errors"
- Set FRONTEND_URL in `.env`
- Check CORS configuration in `src/index.js`

## 📝 Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| DATABASE_URL | MongoDB connection string | - | Yes |
| PORT | Server port | 8000 | No |
| NODE_ENV | Environment | development | No |
| JWT_SECRET | JWT signing key | - | Yes |
| JWT_EXPIRES_IN | Token expiration | 30m | No |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:3000 | No |

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📄 License

Private and proprietary.
