# Database Schema - Store Management System
## DBML Format

Use this at https://dbdiagram.io to visualize the schema.

```dbml
// Store Management System Database Schema
// Docs: https://dbml.dbdiagram.io/docs

Table users {
  id ObjectId [primary key]
  name varchar [not null]
  email varchar [unique, not null]
  password varchar [not null, note: 'Hashed with bcrypt']
  role varchar [not null, note: 'ADMIN or CUSTOMER']
  created_at timestamp [default: `now()`]
  updated_at timestamp [default: `now()`]
}

Table products {
  id ObjectId [primary key]
  name varchar [not null]
  category varchar [not null]
  price decimal [not null, note: 'Must be >= 0']
  stock integer [not null, note: 'Must be >= 0']
  description text
  image_url varchar
  created_at timestamp [default: `now()`]
  updated_at timestamp [default: `now()`]
}

Table orders {
  id ObjectId [primary key]
  user_id ObjectId [not null]
  total_amount decimal [not null]
  status varchar [not null, note: 'PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED']
  order_date timestamp [default: `now()`]
  created_at timestamp [default: `now()`]
  updated_at timestamp [default: `now()`]
}

Table order_items {
  id ObjectId [primary key]
  order_id ObjectId [not null]
  product_id ObjectId [not null]
  product_name varchar [not null, note: 'Snapshot at order time']
  quantity integer [not null]
  price decimal [not null, note: 'Price at order time']
  created_at timestamp [default: `now()`]
}

Table cart_items {
  id ObjectId [primary key]
  user_id ObjectId [not null]
  product_id ObjectId [not null]
  quantity integer [not null, note: 'Must be > 0']
  created_at timestamp [default: `now()`]
  updated_at timestamp [default: `now()`]
}

Table categories {
  id ObjectId [primary key]
  name varchar [unique, not null]
  description text
  created_at timestamp [default: `now()`]
}

// Relationships

// User places many orders
Ref user_orders: orders.user_id > users.id

// Order has many order items
Ref order_order_items: order_items.order_id > orders.id

// Order item references a product
Ref order_item_product: order_items.product_id > products.id

// Cart item belongs to a user
Ref cart_user: cart_items.user_id > users.id

// Cart item references a product
Ref cart_product: cart_items.product_id > products.id

// Product belongs to a category
Ref product_category: products.category > categories.name
```

---

## Visual Diagram

```
┌─────────────────┐       ┌─────────────────┐
│     users       │       │   categories    │
├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │
│ name            │       │ name (unique)   │
│ email (unique)  │       │ description     │
│ password        │       │ created_at      │
│ role            │       └─────────────────┘
│ created_at      │               │
│ updated_at      │               │
└─────────────────┘               │
        │                         │
        │                         ▼
        │               ┌─────────────────┐
        │               │    products     │
        │               ├─────────────────┤
        │               │ id (PK)         │
        │               │ name            │
        │               │ category (FK)   │
        │               │ price           │
        │               │ stock           │
        │               │ description     │
        │               │ image_url       │
        │               │ created_at      │
        │               │ updated_at      │
        │               └─────────────────┘
        │                         │
        ▼                         │
┌─────────────────┐               │
│   cart_items    │               │
├─────────────────┤               │
│ id (PK)         │               │
│ user_id (FK)    │───────────────┤
│ product_id (FK) │◄──────────────┘
│ quantity        │
│ created_at      │
│ updated_at      │
└─────────────────┘

        │
        │ (user places order)
        ▼
┌─────────────────┐       ┌─────────────────┐
│     orders      │       │   order_items   │
├─────────────────┤       ├─────────────────┤
│ id (PK)         │◄──────│ order_id (FK)   │
│ user_id (FK)    │       │ id (PK)         │
│ total_amount    │       │ product_id (FK) │───► products
│ status          │       │ product_name    │
│ order_date      │       │ quantity        │
│ created_at      │       │ price           │
│ updated_at      │       │ created_at      │
└─────────────────┘       └─────────────────┘
```

---

## Indexes

```dbml
// Users indexes
indexes {
  email [unique]
  role
}

// Products indexes
indexes {
  category
  name
  stock
}

// Orders indexes
indexes {
  user_id
  status
  order_date
  (user_id, order_date) [name: 'user_orders_idx']
}

// Cart items indexes
indexes {
  user_id
  (user_id, product_id) [unique, name: 'user_cart_item_idx']
}
```

---

## Enums

```dbml
Enum user_role {
  ADMIN
  CUSTOMER
}

Enum order_status {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}
```

---

## Notes

- MongoDB uses ObjectId for primary keys
- `order_items.product_name` and `order_items.price` are snapshots to preserve order history even if product changes
- `cart_items` has unique constraint on (user_id, product_id) - one cart entry per product per user
- Passwords are hashed with bcrypt before storage
