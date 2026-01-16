# Project Architecture and Folder Structure
## Backend Folder Structure (Express.js + Prisma)

```
sms_be/
├── src/
│   ├── config/              # Environment configuration
│   ├── controllers/         # Request handlers (5 files)
│   ├── lib/                 # Prisma client
│   ├── middleware/          # Auth, validation, error, rate-limit
│   ├── routes/              # API route definitions (5 modules)
│   ├── services/            # Business logic (5 services)
│   ├── utils/               # JWT, password, logger utilities
│   ├── validators/          # Zod schemas (4 validators)
│   └── index.js             # Application entry point
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.js              # Sample data seeder
├── Dockerfile               # Container configuration
├── docker-compose.yml       # Docker orchestration
├── .dockerignore            # Docker ignore rules
├── README.md                # Complete documentation
├── DEPLOYMENT_GUIDE.md      # Deployment instructions
├── API_TESTING.md           # API testing guide
└── package.json             # Dependencies and scripts
```

---

## Frontend Folder Structure (Next.js 14+ with JSX)

```
sms_fe/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.jsx          # Root layout
│   │   ├── page.jsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   │
│   │   ├── (auth)/             # Auth route group
│   │   │   ├── login/
│   │   │   │   └── page.jsx
│   │   │   └── register/
│   │   │       └── page.jsx
│   │   │
│   │   ├── (customer)/         # Customer route group
│   │   │   ├── products/
│   │   │   │   ├── page.jsx            # Product catalog
│   │   │   │   └── [id]/
│   │   │   │       └── page.jsx        # Product detail
│   │   │   ├── cart/
│   │   │   │   └── page.jsx
│   │   │   ├── checkout/
│   │   │   │   └── page.jsx
│   │   │   └── orders/
│   │   │       ├── page.jsx            # Order history
│   │   │       └── [id]/
│   │   │           └── page.jsx        # Order detail
│   │   │
│   │   ├── (admin)/            # Admin route group
│   │   │   ├── layout.jsx      # Admin layout
│   │   │   ├── dashboard/
│   │   │   │   └── page.jsx
│   │   │   ├── products/
│   │   │   │   ├── page.jsx            # Product list
│   │   │   │   ├── new/
│   │   │   │   │   └── page.jsx        # Add product
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.jsx    # Edit product
│   │   │   ├── orders/
│   │   │   │   ├── page.jsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.jsx
│   │   │   └── customers/
│   │   │       └── page.jsx
│   │   │
│   │   └── api/                # API routes (optional)
│   │       └── health/
│   │           └── route.js
│   │
│   ├── components/             # Reusable components
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.jsx
│   │   │   ├── input.jsx
│   │   │   ├── card.jsx
│   │   │   ├── dialog.jsx
│   │   │   ├── table.jsx
│   │   │   └── badge.jsx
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
│   │       ├── metric-card.jsx
│   │       ├── sales-chart.jsx
│   │       └── recent-orders.jsx
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── use-auth.js
│   │   ├── use-cart.js
│   │   ├── use-products.js
│   │   └── use-orders.js
│   │
│   ├── services/               # API service functions
│   │   ├── api.js              # Axios instance
│   │   ├── auth.js             # Auth API calls
│   │   ├── products.js         # Product API calls
│   │   ├── orders.js           # Order API calls
│   │   └── cart.js             # Cart API calls
│   │
│   ├── store/                  # State management (Zustand)
│   │   ├── auth-store.js
│   │   ├── cart-store.js
│   │   └── index.js
│   │
│   ├── lib/                    # Utility functions
│   │   ├── utils.js
│   │   └── constants.js
│   │
│   └── providers/              # Context providers
│       ├── auth-provider.jsx
│       └── query-provider.jsx
│
├── public/                     # Static assets
│   ├── images/
│   └── icons/
│
├── .env.local                  # Environment variables
├── .env.example
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── jsconfig.json
├── components.json             # shadcn/ui config
├── package.json
└── README.md
```
`


## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT                                │
│                   (Browser/Mobile)                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                FRONTEND (Next.js with JSX)                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Pages     │  │ Components  │  │   Hooks     │         │
│  │   (JSX)     │  │  (shadcn)   │  │             │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  Services   │  │   Zustand   │  │    Axios    │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
                              │ HTTP/REST
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                BACKEND (Express.js + Node.js)                │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Routes    │──│ Controllers │──│  Services   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ Middleware  │  │     Zod     │  │     JWT     │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
                              │ Prisma ORM
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (MongoDB Atlas)                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   users     │  │  products   │  │   orders    │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│  ┌─────────────┐  ┌─────────────┐                          │
│  │ cart_items  │  │ order_items │                          │
│  └─────────────┘  └─────────────┘                          │
└─────────────────────────────────────────────────────────────┘
```

---

**Summary:** Using Express.js with Prisma ORM provides a modern, type-safe development experience with excellent MongoDB support and JavaScript throughout the stack.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│              Next.js (localhost:3000)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Login   │  │ Products │  │   Cart   │  │  Orders  │   │
│  │ Register │  │  Search  │  │ Checkout │  │  Admin   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓ HTTP/REST
┌─────────────────────────────────────────────────────────────┐
│                    Next.js API Routes                        │
│                   (Proxy Layer)                              │
│  /api/auth/*  /api/products/*  /api/cart/*  /api/orders/*  │
└─────────────────────────────────────────────────────────────┘
                            ↓ HTTP
┌─────────────────────────────────────────────────────────────┐
│                    Express Backend                           │
│                 (localhost:8000)                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Controllers → Services → Prisma Client              │  │
│  │  Middleware: Auth, Validation, Error Handling        │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓ Prisma ORM
┌─────────────────────────────────────────────────────────────┐
│                    MongoDB Atlas                             │
│  Collections: users, products, orders, cart_items           │
└─────────────────────────────────────────────────────────────┘
```
