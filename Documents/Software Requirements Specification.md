# Software Requirements Specification (SRS)
## Store Management System
**Version:** 1.0  
**Date:** January 13, 2026  
**Status:** Active Development

---

## Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | January 13, 2026 | Development Team | Initial release |

---

## Table of Contents

1. Introduction
2. System Architecture
3. Functional Requirements
4. Non-Functional Requirements
5. API Specifications
6. Database Schema
7. User Interface Requirements
8. Deployment Specifications
9. Testing Requirements
10. Appendices

---

## 1. Introduction

### 1.1 Purpose

This document describes what the Store Management System will do and how it should perform. It's meant to be a reference for the development team and stakeholders throughout the project.

### 1.2 Scope

The Store Management System is a web app that handles:
- Product catalog and management
- Shopping cart and orders
- Inventory tracking
- User authentication
- Admin dashboard and reports
- Customer order history

Tech stack:
- Frontend: Next.js with React and JavaScript (JSX)
- Backend: Express.js with Node.js and JavaScript
- Database: MongoDB with Prisma ORM

### 1.3 Intended Audience

- Developers and engineers
- QA testers
- System administrators
- Project managers
- Stakeholders

### 1.4 Definitions and Abbreviations

| Term | Definition |
|------|------------|
| API | Application Programming Interface |
| REST | Representational State Transfer |
| JWT | JSON Web Token |
| CRUD | Create, Read, Update, Delete |
| CORS | Cross-Origin Resource Sharing |
| RBAC | Role-Based Access Control |

### 1.5 References

- Next.js Documentation: https://nextjs.org/docs
- Express.js Documentation: https://expressjs.com
- Prisma Documentation: https://www.prisma.io/docs
- MongoDB Documentation: https://docs.mongodb.com
- REST API Best Practices
- OWASP Security Guidelines

---

## 2. System Architecture

### 2.1 Architecture Overview

The system uses a three-tier architecture:

```
Presentation Layer (Tier 1)
    Next.js Frontend (JavaScript/JSX)
    http://localhost:3000/
           |
           | HTTP/REST
           v
Business Logic Layer (Tier 2)
    Express.js Backend (JavaScript)
    http://localhost:8000/
           |
           | Prisma ORM
           v
Data Layer (Tier 3)
    MongoDB Database
    mongodb://localhost:27017/
```

### 2.2 Component Breakdown

#### Frontend Layer (Next.js)
- Components: Reusable UI pieces (ProductCard, CartItem, OrderList, etc.)
- Pages: Next.js file-based routing with App Router
- State Management: Zustand
- Data Fetching: React Query with Axios
- Styling: Tailwind CSS + shadcn/ui

#### Backend Layer (Express.js)

Router Layer
- Handles HTTP requests using Express routers
- Maps URLs to controller functions
- Returns JSON responses
- Validates input with Zod middleware

Controller Layer
- Handles request/response logic
- Calls service layer methods
- Formats responses
- Handles errors

Service Layer
- Contains business logic
- Processes data from controllers
- Handles calculations and validations
- Manages database operations via Prisma

Model Layer
- Prisma schema definitions
- MongoDB document models
- Type definitions
- Data validation rules

#### Database Layer
- MongoDB document database
- Stores data as BSON documents
- Flexible schema design
- Prisma ORM for type-safe queries

### 2.3 Communication Flow

Request Flow (Frontend to Backend):
1. User interacts with UI (clicks "Add to Cart")
2. React component triggers event handler
3. React Query makes HTTP request to Express API
4. Request includes headers (auth) and body (data)
5. Express Router receives request

Processing Flow (Backend):
1. Router receives request
2. Middleware validates request with Zod
3. Controller method is called
4. Controller calls Service method
5. Service performs business logic
6. Service uses Prisma to query MongoDB
7. Database returns documents
8. Prisma returns typed data to Service
9. Service processes and returns to Controller
10. Controller formats JSON response

Response Flow (Backend to Frontend):
1. Controller returns JSON with HTTP status
2. Response sent to frontend
3. React Query resolves with data
4. Component updates state
5. UI re-renders

---

## 3. Functional Requirements

### 3.1 User Authentication (FR-1)

#### FR-1.1 User Registration
Priority: High

Input:
- User name (2-50 characters, required)
- Email (valid format, unique, required)
- Password (min 8 characters, required)
- Role (ADMIN or CUSTOMER, required)

Process:
1. Validate input data
2. Check email uniqueness
3. Hash password with bcrypt
4. Save user to database
5. Return response

Output:
- Success: User object with ID, name, email, role
- Failure: Error message with details

Acceptance Criteria:
- User can register with valid credentials
- Duplicate emails rejected
- Password encrypted before storage
- Correct role assigned

#### FR-1.2 User Login
Priority: High

Input:
- Email (required)
- Password (required)

Process:
1. Validate input
2. Query database for user
3. Compare password hash
4. Create JWT token
5. Return auth response

Output:
- Success: User object and JWT token
- Failure: Invalid credentials error

#### FR-1.3 Session Management
Priority: High

Requirements:
- Session timeout after 30 minutes
- Token validation on protected routes
- Session termination on logout
- Persistent login option (optional)

#### FR-1.4 User Logout
Priority: Medium

Process:
1. User clicks logout
2. Clear token on frontend
3. Invalidate session (if applicable)
4. Redirect to login

### 3.2 Product Management (FR-2)

#### FR-2.1 Add Product
Priority: High

Input:
- Product name (2-100 characters, required)
- Category (required)
- Price (positive decimal, required)
- Stock quantity (non-negative integer, required)
- Description (optional, max 1000 characters)
- Image URL (optional)

Process:
1. Validate admin authorization
2. Validate input data
3. Create product document
4. Save to database
5. Return created product

Output:
- Success: Product with generated ID
- Failure: Error with validation details

#### FR-2.2 Update Product
Priority: High

Input:
- Product ID (required)
- Updated fields (any combination)

Process:
1. Validate admin authorization
2. Validate input
3. Retrieve existing product
4. Update specified fields
5. Save changes
6. Return updated product

#### FR-2.3 Delete Product
Priority: High

Input:
- Product ID (required)

Process:
1. Validate admin authorization
2. Check if product exists
3. Consider soft delete for order history
4. Delete from database
5. Return success

#### FR-2.4 List Products
Priority: High

Input:
- Page number (optional, default: 0)
- Page size (optional, default: 20)
- Sort by (optional: name, price, stock)
- Sort order (optional: asc, desc)

Process:
1. Query database
2. Apply pagination
3. Apply sorting
4. Return product list

Output:
- List of products
- Total count
- Page information

#### FR-2.5 Search Products
Priority: High

Input:
- Search query (optional)
- Category filter (optional)
- Price min/max (optional)

Process:
1. Parse search parameters
2. Build dynamic query
3. Execute search
4. Return matches

#### FR-2.6 Get Product by ID
Priority: High

Input:
- Product ID (required)

Output:
- Success: Product object
- Failure: 404 Not Found

### 3.3 Shopping Cart (FR-3)

#### FR-3.1 Add Item to Cart
Priority: High

Input:
- Product ID (required)
- Quantity (positive integer, required)
- User ID (from session)

Process:
1. Validate authentication
2. Validate product exists
3. Check stock availability
4. Add to cart
5. Return updated cart

#### FR-3.2 Update Cart Item Quantity
Priority: High

Input:
- Cart item ID (required)
- New quantity (positive integer, required)

Process:
1. Validate authorization
2. Check stock for new quantity
3. Update quantity
4. Recalculate total
5. Return updated cart

#### FR-3.3 Remove Item from Cart
Priority: High

Input:
- Cart item ID (required)

Process:
1. Validate authorization
2. Remove item
3. Recalculate total
4. Return updated cart

#### FR-3.4 View Cart
Priority: High

Input:
- User ID (from session)

Process:
1. Retrieve cart for user
2. Include product details
3. Calculate totals
4. Return cart data

#### FR-3.5 Clear Cart
Priority: Medium

Process:
1. Remove all items from cart
2. Return empty cart

### 3.4 Order Management (FR-4)

#### FR-4.1 Create Order
Priority: High

Input:
- User ID (from session)
- Cart items

Process:
1. Validate authentication
2. Validate cart not empty
3. Check stock for all items
4. Create order document
5. Create order items
6. Reduce product stock
7. Save order
8. Clear cart
9. Return confirmation

Acceptance Criteria:
- Order created with unique ID
- Stock automatically reduced
- Prices captured at order time
- Cart cleared after order
- Transaction is atomic

#### FR-4.2 View Order Details
Priority: High

Input:
- Order ID (required)
- User ID (from session)

Process:
1. Validate authorization
2. Retrieve order
3. Include order items
4. Return order data

Acceptance Criteria:
- Customers see only their orders
- Admins see any order
- Order includes all items and prices

#### FR-4.3 List Orders
Priority: High

Input:
- User ID and role (from session)
- Page number (optional)
- Status filter (optional)

Process:
1. If customer: get user's orders only
2. If admin: get all orders
3. Apply filters
4. Apply pagination
5. Return order list

#### FR-4.4 Update Order Status
Priority: High

Input:
- Order ID (required)
- New status (PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED)

Process:
1. Validate admin authorization
2. Retrieve order
3. Validate status transition
4. Update status
5. Save to database
6. Return updated order

### 3.5 Inventory Management (FR-5)

#### FR-5.1 Track Stock Levels
Priority: High

Requirements:
- Stock stored with each product
- Stock updated on order creation
- Stock displayed to users
- Stock validated before orders

#### FR-5.2 Reduce Stock on Order
Priority: High

Process:
1. When order is created
2. For each order item
3. Reduce product stock by quantity
4. Update product in database
5. Ensure atomic transaction

#### FR-5.3 Low Stock Alerts
Priority: Medium

Input:
- Low stock threshold (configurable)

Process:
1. Check stock against threshold
2. Mark as low stock if below
3. Display in admin dashboard
4. Generate alert list

#### FR-5.4 Manual Stock Adjustment
Priority: Medium

Input:
- Product ID (required)
- New stock quantity (non-negative)

Process:
1. Validate admin authorization
2. Retrieve product
3. Update stock
4. Log adjustment (future)
5. Save to database

#### FR-5.5 Prevent Overselling
Priority: High

Process:
1. Before order creation
2. Check each item against stock
3. If any exceeds stock, reject order
4. Return error with out-of-stock items

### 3.6 Dashboard & Reporting (FR-6)

#### FR-6.1 Admin Dashboard
Priority: Medium

Displayed Metrics:
- Total products
- Total sales (configurable period)
- Total customers
- Total orders
- Recent orders (last 10)
- Low stock products
- Sales chart

#### FR-6.2 Sales Reports
Priority: Medium

Input:
- Date range (start, end)
- Report type (daily, weekly, monthly, custom)

Process:
1. Validate admin authorization
2. Query orders in date range
3. Calculate totals
4. Group by period
5. Return report data

#### FR-6.3 Inventory Reports
Priority: Medium

Report Types:
- Current stock levels
- Low stock products
- Out of stock products
- Stock value (quantity x price)

#### FR-6.4 Customer Reports
Priority: Low

Metrics:
- Total customer count
- New customers by period
- Customer purchase history
- Top customers (future)

---

## 4. Non-Functional Requirements

### 4.1 Performance Requirements (NFR-1)

#### NFR-1.1 Response Time
Priority: High
- Frontend page load: < 2 seconds
- API GET requests: < 500ms
- API POST/PUT requests: < 1 second
- Database queries: < 200ms for simple queries

#### NFR-1.2 Throughput
Priority: High
- Support 100+ concurrent users
- Handle 1,000+ transactions per hour
- Handle 500+ API requests per minute

#### NFR-1.3 Scalability
Priority: Medium
- Support horizontal scaling
- Handle 100,000+ products
- Handle 1,000,000+ orders
- Efficient pagination for large datasets

#### NFR-1.4 Resource Utilization
Priority: Medium
- Frontend bundle: < 2MB uncompressed
- Backend memory: < 1GB under normal load
- Database connections pooled
- Images < 500KB each

### 4.2 Security Requirements (NFR-2)

#### NFR-2.1 Authentication
Priority: High
- Passwords hashed with bcrypt
- JWT-based authentication
- 30-minute session timeout
- Rate limiting on login attempts

#### NFR-2.2 Authorization
Priority: High
- Role-based access control
- Admin endpoints protected
- Customers access only own data
- API endpoints require auth token

#### NFR-2.3 Data Protection
Priority: High
- All passwords encrypted
- HTTPS in production
- Input validation with Pydantic
- XSS prevention
- CSRF protection

#### NFR-2.4 API Security
Priority: High
- CORS with allowed origins
- Input validation on all endpoints
- Output encoding
- Rate limiting (future)
- Secure HTTP headers

### 4.3 Usability Requirements (NFR-3)

#### NFR-3.1 User Interface
Priority: High
- Intuitive and self-explanatory
- Consistent navigation
- Visual feedback on actions
- Clear error messages

#### NFR-3.2 Accessibility
Priority: Medium
- WCAG 2.1 Level AA (goal)
- Keyboard navigation
- Screen reader compatible
- Sufficient color contrast
- Responsive design

#### NFR-3.3 Learnability
Priority: Medium
- New users complete first purchase in 5 minutes
- Admin learns product management in 10 minutes
- Help text for complex features

### 4.4 Reliability Requirements (NFR-4)

#### NFR-4.1 Availability
Priority: High
- 99.5% uptime (excludes maintenance)
- Maintenance during off-peak hours
- Graceful degradation
- Max 4 hours downtime per month

#### NFR-4.2 Data Integrity
Priority: High
- ACID properties for transactions
- Validation on frontend and backend
- Regular database backups (daily)
- 30-day backup retention

#### NFR-4.3 Error Handling
Priority: High
- All errors logged with context
- User-friendly error messages
- System continues after recoverable errors
- Automatic retry for transient failures

#### NFR-4.4 Fault Tolerance
Priority: Medium
- Database connection retry
- API timeout handling (30 seconds)
- Circuit breaker for external services
- Graceful degradation

### 4.5 Maintainability Requirements (NFR-5)

#### NFR-5.1 Code Quality
Priority: High
- Clean code principles
- Consistent coding standards
- ESLint for frontend
- Black/isort for backend
- Max cyclomatic complexity: 10

#### NFR-5.2 Documentation
Priority: High
- API documentation (OpenAPI/Swagger)
- Inline comments for complex logic
- README files for setup
- Architecture documentation

#### NFR-5.3 Modularity
Priority: High
- Modular and reusable components
- Loose coupling between modules
- High cohesion within modules
- Services separated by concern

#### NFR-5.4 Testability
Priority: High
- Unit test coverage > 70%
- Integration tests for critical paths
- Test data fixtures
- Automated test execution

### 4.6 Portability Requirements (NFR-6)

#### NFR-6.1 Browser Compatibility
Priority: High
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

#### NFR-6.2 Deployment Flexibility
Priority: Medium
- Docker support
- Cloud deployment ready (AWS, Azure, GCP)
- On-premises deployment supported
- Environment-specific configuration

---

## 5. API Specifications

### 5.1 Base URL

Development:
```
http://localhost:8000/api
```

Production:
```
https://yourdomain.com/api
```

### 5.2 Authentication

Most endpoints require authentication. Include token in header:
```
Authorization: Bearer <token>
```

### 5.3 Standard Response Format

Success Response:
```json
{
  "status": "success",
  "data": { ... },
  "message": "Operation completed successfully"
}
```

Error Response:
```json
{
  "status": "error",
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": [ ... ]
  }
}
```

### 5.4 HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET, PUT |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Auth required |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate resource |
| 500 | Internal Server Error | Server error |

### 5.5 Product APIs

#### Get All Products
```
GET /api/products
```

Query Parameters:
- page (integer, optional, default: 0)
- size (integer, optional, default: 20)
- sort (string, optional: name, price, stock)
- order (string, optional: asc, desc)

Response: 200 OK
```json
{
  "content": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "Laptop",
      "category": "Electronics",
      "price": 55000.00,
      "stock": 10,
      "description": "High-performance laptop",
      "image_url": "/images/laptop.jpg"
    }
  ],
  "total_elements": 50,
  "total_pages": 3,
  "current_page": 0
}
```

#### Get Product by ID
```
GET /api/products/{id}
```

Response: 200 OK
```json
{
  "id": "507f1f77bcf86cd799439011",
  "name": "Laptop",
  "category": "Electronics",
  "price": 55000.00,
  "stock": 10,
  "description": "High-performance laptop",
  "image_url": "/images/laptop.jpg"
}
```

Error: 404 Not Found
```json
{
  "status": "error",
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product not found"
  }
}
```

#### Create Product (Admin Only)
```
POST /api/products
```

Request Body:
```json
{
  "name": "Laptop",
  "category": "Electronics",
  "price": 55000.00,
  "stock": 10,
  "description": "High-performance laptop",
  "image_url": "/images/laptop.jpg"
}
```

Response: 201 Created

#### Update Product (Admin Only)
```
PUT /api/products/{id}
```

Request Body (partial updates supported):
```json
{
  "price": 52000.00,
  "stock": 15
}
```

Response: 200 OK

#### Delete Product (Admin Only)
```
DELETE /api/products/{id}
```

Response: 204 No Content

#### Search Products
```
GET /api/products/search
```

Query Parameters:
- query (string, optional) - Search in name
- category (string, optional)
- min_price (decimal, optional)
- max_price (decimal, optional)

### 5.6 Order APIs

#### Get All Orders
```
GET /api/orders
```

Authentication: Required
- Customers: Returns only their orders
- Admins: Returns all orders

Query Parameters:
- status (string, optional)
- page (integer, optional)
- size (integer, optional)

Response: 200 OK
```json
{
  "content": [
    {
      "id": "507f1f77bcf86cd799439012",
      "user_id": "507f1f77bcf86cd799439013",
      "order_date": "2026-01-13T10:30:00",
      "total_amount": 55000.00,
      "status": "PENDING",
      "items": [
        {
          "id": "507f1f77bcf86cd799439014",
          "product_id": "507f1f77bcf86cd799439011",
          "product_name": "Laptop",
          "quantity": 1,
          "price": 55000.00
        }
      ]
    }
  ],
  "total_elements": 25,
  "total_pages": 2,
  "current_page": 0
}
```

#### Get Order by ID
```
GET /api/orders/{id}
```

Response: 200 OK

#### Create Order
```
POST /api/orders
```

Request Body:
```json
{
  "items": [
    {
      "product_id": "507f1f77bcf86cd799439011",
      "quantity": 1
    }
  ]
}
```

Response: 201 Created

Error: 400 Bad Request (Insufficient Stock)
```json
{
  "status": "error",
  "error": {
    "code": "INSUFFICIENT_STOCK",
    "message": "One or more products are out of stock",
    "details": [
      {
        "product_id": "507f1f77bcf86cd799439011",
        "product_name": "Laptop",
        "requested_quantity": 5,
        "available_stock": 2
      }
    ]
  }
}
```

#### Update Order Status (Admin Only)
```
PUT /api/orders/{id}/status
```

Request Body:
```json
{
  "status": "PROCESSING"
}
```

Response: 200 OK

### 5.7 User APIs

#### Register User
```
POST /api/users/register
```

Request Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "role": "CUSTOMER"
}
```

Response: 201 Created
```json
{
  "id": "507f1f77bcf86cd799439015",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "created_at": "2026-01-13T10:00:00"
}
```

Error: 409 Conflict (Email exists)

#### Login User
```
POST /api/users/login
```

Request Body:
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

Response: 200 OK
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439015",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "CUSTOMER"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 3600
}
```

#### Get User Profile
```
GET /api/users/profile
```

Response: 200 OK

#### Update User Profile
```
PUT /api/users/profile
```

Request Body:
```json
{
  "name": "John Smith"
}
```

Response: 200 OK

### 5.8 Cart APIs

#### Get Cart
```
GET /api/cart
```

Response: 200 OK
```json
{
  "items": [
    {
      "id": "507f1f77bcf86cd799439016",
      "product_id": "507f1f77bcf86cd799439011",
      "product_name": "Laptop",
      "price": 55000.00,
      "quantity": 1,
      "subtotal": 55000.00,
      "image_url": "/images/laptop.jpg"
    }
  ],
  "total_items": 1,
  "total_amount": 55000.00
}
```

#### Add Item to Cart
```
POST /api/cart
```

Request Body:
```json
{
  "product_id": "507f1f77bcf86cd799439011",
  "quantity": 1
}
```

Response: 200 OK (returns updated cart)

#### Update Cart Item
```
PUT /api/cart/{item_id}
```

Request Body:
```json
{
  "quantity": 3
}
```

Response: 200 OK

#### Remove Cart Item
```
DELETE /api/cart/{item_id}
```

Response: 200 OK

#### Clear Cart
```
DELETE /api/cart
```

Response: 204 No Content

---

## 6. Database Schema

### 6.1 Entity Relationship Diagram

```
users                    orders                   order_items
+-------------+         +-------------+          +-------------+
| _id (PK)    |<--------| user_id(FK) |<---------| order_id(FK)|
| name        |         | _id (PK)    |          | _id (PK)    |
| email       |         | order_date  |          | product_id  |
| password    |         | total_amount|          |   (FK)      |
| role        |         | status      |          | quantity    |
| created_at  |         | created_at  |          | price       |
| updated_at  |         | updated_at  |          | created_at  |
+-------------+         +-------------+          +-------------+
                                                        |
                                                        v
                                                 products
                                                 +-------------+
                                                 | _id (PK)    |
                                                 | name        |
                                                 | category    |
                                                 | price       |
                                                 | stock       |
                                                 | description |
                                                 | image_url   |
                                                 | created_at  |
                                                 | updated_at  |
                                                 +-------------+
```

### 6.2 Collection Specifications

#### users Collection

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| _id | ObjectId | Primary Key | Unique identifier |
| name | String | Required, 2-100 chars | User's full name |
| email | String | Required, Unique | Email address |
| password | String | Required | Hashed password (bcrypt) |
| role | String | Required, enum | ADMIN or CUSTOMER |
| created_at | DateTime | Auto-generated | Account creation time |
| updated_at | DateTime | Auto-updated | Last update time |

Indexes:
- Primary index on _id
- Unique index on email
- Index on role

Sample Document:
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Admin User",
  "email": "admin@store.com",
  "password": "$2b$12$...",
  "role": "ADMIN",
  "created_at": ISODate("2026-01-13T10:00:00Z"),
  "updated_at": ISODate("2026-01-13T10:00:00Z")
}
```

#### products Collection

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| _id | ObjectId | Primary Key | Unique identifier |
| name | String | Required, 2-255 chars | Product name |
| category | String | Required | Product category |
| price | Decimal | Required, >= 0 | Product price |
| stock | Integer | Required, >= 0 | Available quantity |
| description | String | Optional, max 1000 | Product description |
| image_url | String | Optional | Product image URL |
| created_at | DateTime | Auto-generated | Creation time |
| updated_at | DateTime | Auto-updated | Last update time |

Indexes:
- Primary index on _id
- Index on category
- Text index on name (for search)
- Index on stock (for low-stock queries)

Sample Document:
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "name": "Laptop",
  "category": "Electronics",
  "price": 55000.00,
  "stock": 10,
  "description": "High-performance laptop",
  "image_url": "/images/laptop.jpg",
  "created_at": ISODate("2026-01-13T10:00:00Z"),
  "updated_at": ISODate("2026-01-13T10:00:00Z")
}
```

#### orders Collection

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| _id | ObjectId | Primary Key | Unique identifier |
| user_id | ObjectId | Required, Reference | Customer who placed order |
| order_date | DateTime | Required | Order placement time |
| total_amount | Decimal | Required, >= 0 | Total order amount |
| status | String | Required, enum | Order status |
| items | Array | Required | Order items (embedded) |
| created_at | DateTime | Auto-generated | Creation time |
| updated_at | DateTime | Auto-updated | Last update time |

Status values: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED

Indexes:
- Primary index on _id
- Index on user_id
- Index on order_date
- Index on status
- Compound index on (user_id, order_date)

Sample Document:
```json
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "user_id": ObjectId("507f1f77bcf86cd799439011"),
  "order_date": ISODate("2026-01-13T10:30:00Z"),
  "total_amount": 55000.00,
  "status": "PENDING",
  "items": [
    {
      "product_id": ObjectId("507f1f77bcf86cd799439012"),
      "product_name": "Laptop",
      "quantity": 1,
      "price": 55000.00
    }
  ],
  "created_at": ISODate("2026-01-13T10:30:00Z"),
  "updated_at": ISODate("2026-01-13T10:30:00Z")
}
```

### 6.3 Database Configuration

MongoDB Connection (Python):
```python
from motor.motor_asyncio import AsyncIOMotorClient

MONGODB_URL = "mongodb://localhost:27017"
DATABASE_NAME = "storedb"

client = AsyncIOMotorClient(MONGODB_URL)
database = client[DATABASE_NAME]

# Collections
users_collection = database["users"]
products_collection = database["products"]
orders_collection = database["orders"]
```

Environment Configuration (.env):
```
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=storedb
JWT_SECRET_KEY=your-secret-key
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

---

## 7. User Interface Requirements

### 7.1 Common UI Elements

Navigation Bar:
- Logo/Brand name (left)
- Navigation links: Home, Products, Orders (role-specific)
- Search bar (center)
- Cart icon with item count (right)
- User menu dropdown (right): Profile, Logout

Footer:
- Copyright information
- Links: About, Contact, Privacy Policy, Terms

Notifications:
- Success messages (green)
- Error messages (red)
- Info messages (blue)
- Warning messages (yellow)
- Auto-dismiss after 5 seconds

### 7.2 Customer Pages

Login Page:
- Email input
- Password input
- Login button
- Register link
- Error message area
- Password visibility toggle

Registration Page:
- Name input
- Email input
- Password input
- Confirm password
- Register button
- Login link
- Validation errors

Product Catalog Page:
- Grid layout (3-4 columns on desktop)
- Search bar at top
- Category filter
- Price range filter
- Sort dropdown
- Pagination
- Add to Cart on each card

Product Detail Page:
- Large product image
- Product name
- Price (prominent)
- Stock status
- Quantity selector
- Add to Cart button
- Description
- Category breadcrumb
- Back link

Shopping Cart Page:
- List of cart items
- Each item: image, name, price, quantity, subtotal, remove
- Cart summary: subtotal, total items, total amount
- Continue Shopping button
- Proceed to Checkout button
- Clear Cart button
- Empty cart message

Order Confirmation Page:
- Success message
- Order ID
- Order date
- Ordered items
- Total amount
- Order status
- View Order Details button
- Continue Shopping button

Order History Page:
- Table of orders
- Columns: Order ID, Date, Total, Status, Actions
- View Details link
- Status filter
- Search by order ID
- Pagination

### 7.3 Admin Pages

Admin Dashboard:
- Metrics cards: Products, Sales, Customers, Orders
- Sales chart
- Recent orders table
- Low stock alerts
- Quick action buttons

Product Management Page:
- Add Product button
- Search bar
- Category filter
- Product table: Image, Name, Category, Price, Stock, Actions
- Pagination
- Delete confirmation dialog

Add/Edit Product Page:
- Form fields: Name, Category, Price, Stock, Description, Image
- Save button
- Cancel button
- Validation errors

Order Management Page:
- Orders table: ID, Customer, Date, Total, Status, Actions
- Status filter
- Date range filter
- Search
- Pagination

### 7.4 Responsive Design

Desktop (> 1024px):
- Full navigation bar
- Multi-column layouts
- Sidebar filters
- Large images

Tablet (768px - 1024px):
- Collapsible sidebar
- 2-column product grid
- Adjusted spacing

Mobile (< 768px):
- Hamburger menu
- Single-column layouts
- Stacked forms
- Touch-friendly buttons (min 44px)

### 7.5 Accessibility

- Semantic HTML elements
- Alt text for images
- ARIA labels where needed
- Keyboard navigation
- Visible focus indicators
- Color contrast 4.5:1 minimum
- Form labels associated with inputs
- Error messages programmatically associated

---

## 8. Deployment Specifications

### 8.1 Development Environment

System Requirements:
- OS: Windows 10+, macOS 10.15+, or Linux
- RAM: 8GB minimum, 16GB recommended
- Disk: 10GB free space
- Internet connection

Software Prerequisites:
- Node.js 18+ and npm 9+
- MongoDB 6+
- Git 2.30+
- VS Code (recommended)

Frontend Setup:
```bash
cd sms_fe
npm install
npm run dev
```
Runs at: http://localhost:3000/

Backend Setup:
```bash
cd sms_be
npm install
npx prisma generate
npx prisma db push
npm run dev
```
Runs at: http://localhost:8000/

### 8.2 Production Environment

Infrastructure Requirements:
- Application Server: 2 vCPUs, 4GB RAM minimum
- Database Server: 2 vCPUs, 4GB RAM, 50GB SSD
- Load Balancer (optional)
- Backup storage: 100GB

Frontend Deployment:
```bash
npm run build
```
- Generates optimized build in .next/ folder
- Deploy to Vercel, Netlify, or static hosting
- Configure CDN for assets

Backend Deployment:
```bash
npm run build
```
- Deploy with PM2 or Docker
- Use Docker for containerization
- Configure reverse proxy (Nginx)
- Set NODE_ENV=production

Database Deployment:
- Set up MongoDB server or use MongoDB Atlas
- Configure backup schedule
- Enable SSL connections
- Set up replication (optional)

### 8.3 Environment Configuration

Development (.env.development):
```
DATABASE_URL="mongodb://localhost:27017/storedb_dev"
JWT_SECRET=dev-secret-key
JWT_EXPIRES_IN=30m
NODE_ENV=development
PORT=8000
FRONTEND_URL=http://localhost:3000
```

Production (.env.production):
```
DATABASE_URL="mongodb+srv://user:pass@cluster.mongodb.net/storedb"
JWT_SECRET=<strong-secret-key>
JWT_EXPIRES_IN=30m
NODE_ENV=production
PORT=8000
FRONTEND_URL=https://yourdomain.com
```

### 8.4 Security Configuration

Production Checklist:
- Enable HTTPS/SSL
- Configure firewall rules
- Set strong database passwords
- Enable database encryption
- Configure CORS with specific origins
- Enable rate limiting
- Set up monitoring and alerts
- Configure log rotation
- Enable audit logging

### 8.5 Monitoring and Logging

Application Monitoring:
- CPU and memory usage
- Request/response times
- Error rates
- Database connection stats

Logging Configuration:
- Log level: INFO for production
- Log rotation: Daily, keep 30 days
- Log format: JSON for parsing
- Centralized logging (optional)

Health Check Endpoints:
```
GET /health
GET /api/health
```

---

## 9. Testing Requirements

### 9.1 Unit Testing

Backend Unit Tests (Jest):

Service Layer Tests:
- Test all business logic
- Mock Prisma client
- Test edge cases and errors
- Coverage goal: >80%

Example:
```javascript
describe('Product Service', () => {
  test('should create product successfully', async () => {
    // Given
    const productData = {
      name: "Laptop",
      category: "Electronics",
      price: 55000.00,
      stock: 10
    };
    
    // When
    const result = await productService.createProduct(productData);
    
    // Then
    expect(result).toBeDefined();
    expect(result.name).toBe("Laptop");
  });
});
```

Frontend Unit Tests (Jest + React Testing Library):
- Test component rendering
- Test user interactions
- Test state changes
- Mock API calls
- Coverage goal: >60%

### 9.2 Integration Testing

API Integration Tests:
- Test complete request-response cycles
- Test authentication/authorization
- Test error handling
- Use supertest with Express

Example:
```javascript
describe('GET /api/products', () => {
  test('should return products list', async () => {
    const response = await request(app).get('/api/products');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('content');
  });
});
```

Database Integration Tests:
- Test Prisma queries
- Test transactions
- Test indexes
- Use test database

### 9.3 End-to-End Testing

User Flow Tests:
- Customer registration and login
- Browse and add to cart
- Complete checkout
- View order history
- Admin product management
- Admin order updates

Tools:
- Playwright (recommended)
- Cypress
- Selenium

### 9.4 Performance Testing

Load Testing:
- Simulate 100+ concurrent users
- Test API endpoints under load
- Measure response times
- Identify bottlenecks
- Tools: Locust, k6

Stress Testing:
- Find breaking points
- Test recovery
- Monitor resources

### 9.5 Security Testing

Security Audit:
- Test authentication bypass
- Test injection vulnerabilities
- Test XSS vulnerabilities
- Test CSRF protection
- Test authorization
- Tools: OWASP ZAP

### 9.6 User Acceptance Testing

Test Scenarios:
- Complete user journeys
- Real-world use cases
- Cross-browser testing
- Mobile testing
- Accessibility testing

UAT Checklist:
- All features work as expected
- UI is intuitive
- Performance acceptable
- No critical bugs
- Documentation complete

### 9.7 Test Data

Test Users:
```javascript
// Admin account
const adminUser = {
  name: "Admin User",
  email: "admin@store.com",
  password: "hashed_password",
  role: "ADMIN"
};

// Customer account
const customerUser = {
  name: "Test Customer",
  email: "customer@test.com",
  password: "hashed_password",
  role: "CUSTOMER"
};
```

Test Products:
```javascript
const testProducts = [
  {
    name: "Test Laptop",
    category: "Electronics",
    price: 50000.00,
    stock: 10,
    description: "Test product"
  },
  {
    name: "Test Phone",
    category: "Electronics",
    price: 25000.00,
    stock: 20,
    description: "Test product 2"
  }
];
```

---

## 10. Appendices

### 10.1 Glossary

| Term | Definition |
|------|------------|
| Admin | System administrator with full access |
| Customer | End-user who purchases products |
| Cart | Temporary storage before purchase |
| Order | Confirmed purchase |
| SKU | Stock Keeping Unit |
| Inventory | Current stock of all products |
| JWT | JSON Web Token |
| CORS | Cross-Origin Resource Sharing |
| CRUD | Create, Read, Update, Delete |

### 10.2 Assumptions and Dependencies

Assumptions:
- Users have modern web browsers
- Stable internet connection
- Product images provided or hosted externally
- Single currency (no conversion)
- Tax handled separately

Dependencies:
- Next.js and FastAPI ecosystems
- MongoDB database
- Node.js and Python runtimes
- Internet for CDN resources

### 10.3 Revision History

| Version | Date | Author | Description |
|---------|------|--------|-------------|
| 1.0 | 2026-01-13 | Development Team | Initial SRS document |

### 10.4 Approval

Document Prepared By: Development Team  
Date: January 13, 2026

Approval Signatures:

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Project Manager | _____________ | _____________ | _________ |
| Lead Developer | _____________ | _____________ | _________ |
| QA Lead | _____________ | _____________ | _________ |
| Stakeholder | _____________ | _____________ | _________ |

---

End of Software Requirements Specification
