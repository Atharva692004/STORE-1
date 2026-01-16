# Store Management System

A complete store management solution with authentication, inventory tracking, order processing, and analytics.

## 🚀 Quick Start

### Prerequisites
- Node.js installed
- MongoDB Atlas account (or local MongoDB)
- Both backend and frontend servers running

### 1. Setup Backend (Express + MongoDB)
```bash
cd sms_be
npm install
```

Configure your MongoDB connection in `sms_be/.env`:
```env
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/storedb"
JWT_SECRET=your-super-secret-jwt-key
PORT=8000
```

Push database schema and start backend:
```bash
npm run db:push
npm run dev
```
Backend runs on http://localhost:8000

### 2. Setup Frontend (Next.js)
```bash
cd sms_fe
npm install
```

Configure backend URL in `sms_fe/.env.local`:
```env
NEXT_PUBLIC_API_URL=/api
BACKEND_URL=http://localhost:8000
JWT_SECRET=your-super-secret-jwt-key
```

Start frontend:
```bash
npm run dev
```
Frontend runs on http://localhost:3000

## 🔐 Authentication

The application uses MongoDB for persistent user storage via the Express backend.

### Test Accounts

Register new users at http://localhost:3000/register or use development bypass:

#### Development Bypass (from hook)
- **Admin:** ADMIN@mail.com / ADMIN123
- **Customer:** TEST@mail.com / TEST@123

### Architecture
```
Frontend (Next.js) → Next.js API Routes → Express Backend → MongoDB
```

All user registrations are now stored in MongoDB and persist across server restarts.

## 🛠️ Tech Stack

- **Framework:** Next.js 16
- **UI:** React 19, Tailwind CSS, Radix UI
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **HTTP Client:** Axios
- **Authentication:** JWT, bcryptjs
- **Forms:** React Hook Form, Zod

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (customer)/        # Customer pages
│   ├── admin/             # Admin pages
│   └── api/               # API routes
├── components/            # React components
│   ├── auth/             # Auth components
│   ├── ui/               # UI components
│   └── ...
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── services/             # API services
└── store/                # Zustand stores
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes with middleware
- Role-based access control
- Secure token storage
- Auto token verification

## 🚧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Environment Variables

```env
NEXT_PUBLIC_API_URL=/api
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

## 📝 License

This project is private and proprietary.