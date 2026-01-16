# Store Management System - Project Structure

## Overview
Full-stack store management system with Next.js frontend and Express.js backend.

## Root Structure
```
Store-Management-System/
├── sms_be/                 # Backend (Express.js + MongoDB + Prisma)
├── sms_fe/                 # Frontend (Next.js 16 + React 19)
├── Documents/              # Project documentation
├── Docs/                   # PDF documentation
└── PROJECT_STRUCTURE.md    # This file
```

---

## Backend Structure (sms_be/)

```
sms_be/
├── src/
│   ├── config/             # Environment & app configuration
│   │   └── index.js
│   │
│   ├── controllers/        # Request handlers
│   │   ├── auth.controller.js
│   │   ├── product.controller.js
│   │   ├── cart.controller.js
│   │   ├── order.controller.js
│   │   └── dashboard.controller.js
│   │
│   ├── lib/                # Prisma client setup
│   │   └── prisma.js
│   │
│   ├── middleware/         # Express middleware
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   ├── rate-limit.middleware.js
│   │   └── validation.middleware.js
│   │
│   ├── routes/             # API route definitions
│   │   ├── index.js        # Main router
│   │   ├── auth.routes.js
│   │   ├── product.routes.js
│   │   ├── cart.routes.js
│   │   ├── order.routes.js
│   │   └── dashboard.routes.js
│   │
│   ├── services/           # Business logic
│   │   ├── auth.service.js
│   │   ├── product.service.js
│   │   ├── cart.service.js
│   │   ├── order.service.js
│   │   └── dashboard.service.js
│   │
│   ├── utils/              # Utility functions
│   │   ├── jwt.js
│   │   ├── password.js
│   │   └── logger.js
│   │
│   ├── validators/         # Zod validation schemas
│   │   ├── auth.validator.js
│   │   ├── product.validator.js
│   │   ├── cart.validator.js
│   │   └── order.validator.js
│   │
│   └── index.js            # Application entry point
│
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.js             # Database seeder
│
├── .env                    # Environment variables (not in git)
├── .env.example            # Environment template
├── .gitignore
├── .dockerignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── README.md
└── DEPLOYMENT_GUIDE.md
```

### Backend API Endpoints

**Authentication** (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /me` - Get current user (auth required)

**Products** (`/api/products`)
- `GET /` - List all products
- `GET /search` - Search products
- `GET /:id` - Get product by ID
- `POST /` - Create product (admin only)
- `PUT /:id` - Update product (admin only)
- `DELETE /:id` - Delete product (admin only)

**Cart** (`/api/cart`)
- `GET /` - Get user cart (auth required)
- `POST /` - Add to cart (auth required)
- `PUT /:id` - Update cart item (auth required)
- `DELETE /:id` - Remove from cart (auth required)
- `DELETE /` - Clear cart (auth required)

**Orders** (`/api/orders`)
- `GET /` - List user orders (auth required)
- `GET /:id` - Get order details (auth required)
- `POST /` - Create order (auth required)
- `PUT /:id/status` - Update order status (admin only)

**Dashboard** (`/api/dashboard`) - Admin only
- `GET /metrics` - Dashboard statistics
- `GET /sales?days=7` - Sales data
- `GET /low-stock` - Low stock products
- `GET /recent-orders?limit=10` - Recent orders

---

## Frontend Structure (sms_fe/)

```
sms_fe/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Auth route group
│   │   │   ├── login/
│   │   │   │   └── page.jsx
│   │   │   └── register/
│   │   │       └── page.jsx
│   │   │
│   │   ├── (customer)/         # Customer route group
│   │   │   ├── products/
│   │   │   │   ├── page.jsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.jsx
│   │   │   ├── cart/
│   │   │   │   └── page.jsx
│   │   │   ├── checkout/
│   │   │   │   └── page.jsx
│   │   │   └── orders/
│   │   │       ├── page.jsx
│   │   │       └── [id]/
│   │   │           └── page.jsx
│   │   │
│   │   ├── admin/              # Admin route group
│   │   │   ├── layout.jsx
│   │   │   ├── dashboard/
│   │   │   │   └── page.jsx
│   │   │   ├── products/
│   │   │   │   ├── page.jsx
│   │   │   │   ├── new/
│   │   │   │   │   └── page.jsx
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.jsx
│   │   │   ├── orders/
│   │   │   │   ├── page.jsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.jsx
│   │   │   └── customers/
│   │   │       └── page.jsx
│   │   │
│   │   ├── api/                # API proxy routes
│   │   │   └── [...path]/
│   │   │       └── route.js    # Single universal proxy
│   │   │
│   │   ├── layout.jsx          # Root layout
│   │   ├── page.jsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   └── favicon.ico
│   │
│   ├── components/             # React components
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.jsx
│   │   │   ├── input.jsx
│   │   │   ├── card.jsx
│   │   │   ├── dialog.jsx
│   │   │   ├── table.jsx
│   │   │   ├── badge.jsx
│   │   │   └── ...
│   │   │
│   │   ├── layout/             # Layout components
│   │   │   ├── navbar.jsx
│   │   │   ├── footer.jsx
│   │   │   ├── sidebar.jsx
│   │   │   └── admin-nav.jsx
│   │   │
│   │   ├── products/           # Product components
│   │   │   ├── product-card.jsx
│   │   │   ├── product-grid.jsx
│   │   │   ├── product-form.jsx
│   │   │   └── product-filters.jsx
│   │   │
│   │   ├── cart/               # Cart components
│   │   │   ├── cart-item.jsx
│   │   │   ├── cart-summary.jsx
│   │   │   └── cart-icon.jsx
│   │   │
│   │   ├── orders/             # Order components
│   │   │   ├── order-card.jsx
│   │   │   ├── order-list.jsx
│   │   │   └── order-status.jsx
│   │   │
│   │   └── dashboard/          # Dashboard components
│   │       ├── stats-card.jsx
│   │       ├── sales-chart.jsx
│   │       └── recent-orders.jsx
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── use-auth.js
│   │   ├── use-cart.js
│   │   └── use-products.js
│   │
│   ├── lib/                    # Utility functions
│   │   └── utils.js
│   │
│   ├── providers/              # React context providers
│   │   └── query-provider.jsx
│   │
│   ├── services/               # API service layer
│   │   ├── api.js              # Axios instance
│   │   ├── auth.js             # Auth API calls
│   │   ├── product.js          # Product API calls
│   │   ├── cart.js             # Cart API calls
│   │   ├── order.js            # Order API calls
│   │   └── dashboard.js        # Dashboard API calls
│   │
│   ├── store/                  # Zustand state management
│   │   ├── auth-store.js
│   │   ├── cart-store.js
│   │   └── ui-store.js
│   │
│   ├── types/                  # TypeScript types (if using TS)
│   │   └── index.ts
│   │
│   └── middleware.js           # Next.js middleware (route protection)
│
├── public/                     # Static assets
│   ├── images/
│   └── icons/
│
├── .env.local                  # Environment variables (not in git)
├── .env.example                # Environment template
├── .gitignore
├── components.json             # shadcn/ui config
├── eslint.config.mjs
├── next.config.mjs
├── next-env.d.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── README.md
└── API_PROXY_GUIDE.md
```

---

## Key Architecture Decisions

### 1. Single API Proxy Route
**Location:** `sms_fe/src/app/api/[...path]/route.js`

All frontend API calls go through a single catch-all route that proxies to the backend. This eliminates code redundancy and prevents 404 errors.

**Flow:**
```
Frontend → /api/products → Next.js Proxy → http://localhost:8000/api/products → Backend
```

### 2. Service Layer Pattern
Both frontend and backend use a service layer to separate business logic from controllers/components.

### 3. Middleware Protection
- **Backend:** JWT authentication middleware
- **Frontend:** Next.js middleware for route protection

### 4. State Management
- **Auth State:** Zustand with localStorage persistence
- **Server State:** TanStack Query for API data
- **UI State:** Zustand for modals, toasts, etc.

### 5. Database
- **ORM:** Prisma
- **Database:** MongoDB Atlas
- **Schema:** Defined in `prisma/schema.prisma`

---

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=mongodb+srv://...
PORT=8000
NODE_ENV=development
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=30m
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=/api
BACKEND_URL=http://localhost:8000
JWT_SECRET=your-secret-key
```

---

## Development Workflow

### 1. Start Backend
```bash
cd sms_be
npm install
npm run db:push    # Push schema to MongoDB
npm run db:seed    # Seed database (optional)
npm run dev        # Start on port 8000
```

### 2. Start Frontend
```bash
cd sms_fe
npm install
npm run dev        # Start on port 3000
```

### 3. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api
- Health Check: http://localhost:8000/health

---

## Testing

### Backend API Testing
```bash
# Health check
curl http://localhost:8000/health

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'

# Get products
curl http://localhost:8000/api/products
```

### Frontend Testing
1. Open http://localhost:3000
2. Login with test credentials
3. Navigate through pages
4. Check browser DevTools Network tab

---

## Deployment

See `sms_be/DEPLOYMENT_GUIDE.md` for detailed deployment instructions.

### Quick Deploy Options
- **Backend:** Railway, Render, Heroku, AWS
- **Frontend:** Vercel, Netlify, AWS Amplify
- **Database:** MongoDB Atlas (already cloud-based)

---

## Documentation Files

### Root Level
- `PROJECT_STRUCTURE.md` - This file
- `Documents/` - Detailed project documentation
  - `Product Requirements Document.md`
  - `Software Requirements Specification.md`
  - `Project Architecture and Folder Structure.md`
  - `Database Schema DBML.md`
  - `Project Division Plan - 4 Developers.md`

### Backend (sms_be/)
- `README.md` - Backend setup and API documentation
- `DEPLOYMENT_GUIDE.md` - Deployment instructions

### Frontend (sms_fe/)
- `README.md` - Frontend setup and usage
- `API_PROXY_GUIDE.md` - API proxy documentation

---

## Tech Stack Summary

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + Prisma ORM
- **Authentication:** JWT + bcryptjs
- **Validation:** Zod
- **Dev Tools:** Nodemon

### Frontend
- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Styling:** Tailwind CSS
- **Components:** Radix UI (shadcn/ui)
- **State:** Zustand + TanStack Query
- **HTTP:** Axios
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

---

## Git Workflow

### Ignored Files
- `node_modules/`
- `.next/`
- `.env` and `.env.local`
- Build artifacts
- IDE configs (except shared ones)

### Branches
- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches

---

## Support

For issues or questions:
1. Check documentation in `Documents/` folder
2. Review API documentation in backend README
3. Check API proxy guide for frontend issues
4. Review error logs in terminal

---

**Last Updated:** January 15, 2026
