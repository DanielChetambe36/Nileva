# TradePulse Database Schema

## 1. Overview

This document defines the logical database schema for the TradePulse Smart Retail Platform.

TradePulse follows a **database-per-service architecture**. Each microservice owns its data and is responsible for managing its database schema.

The primary database technology is:

* PostgreSQL
* UUID-based identifiers
* Relational data modeling
* Service-owned schemas
* Event-driven cross-service communication

This document describes the major entities and their expected database structures.

---

# 2. Database Architecture

The TradePulse platform separates data ownership by microservice.

```text
┌────────────────────────────┐
│       User Service         │
│       user_db              │
└────────────────────────────┘

┌────────────────────────────┐
│      Product Service       │
│      product_db            │
└────────────────────────────┘

┌────────────────────────────┐
│       Shop Service         │
│       shop_db              │
└────────────────────────────┘

┌────────────────────────────┐
│     Inventory Service      │
│     inventory_db            │
└────────────────────────────┘

┌────────────────────────────┐
│      Order Service         │
│       order_db             │
└────────────────────────────┘

┌────────────────────────────┐
│     Payment Service        │
│      payment_db            │
└────────────────────────────┘

┌────────────────────────────┐
│     Courier Service        │
│      courier_db            │
└────────────────────────────┘

┌────────────────────────────┐
│   Notification Service     │
│   notification_db          │
└────────────────────────────┘

┌────────────────────────────┐
│   Auto Billing Service     │
│     billing_db             │
└────────────────────────────┘
```

---

# 3. Global Database Conventions

## 3.1 Primary Keys

All major entities use UUID primary keys.

```sql
id UUID PRIMARY KEY
```

Example:

```text
550e8400-e29b-41d4-a716-446655440000
```

UUIDs are preferred because they work well in distributed microservice environments.

---

## 3.2 Timestamps

Business entities should generally contain:

```text
created_at
updated_at
```

Example:

```sql
created_at TIMESTAMP WITH TIME ZONE NOT NULL
updated_at TIMESTAMP WITH TIME ZONE NOT NULL
```

---

## 3.3 Naming Convention

Database names use `snake_case`.

Examples:

```text
user_id
product_id
selling_price
created_at
order_items
```

Table names should generally use plural nouns.

Examples:

```text
users
products
orders
payments
```

---

## 3.4 Monetary Values

Money should be stored using:

```sql
DECIMAL(12,2)
```

Do not use floating-point values for financial amounts.

Example:

```sql
price DECIMAL(12,2) NOT NULL
```

---

## 3.5 Cross-Service References

Foreign keys should only be used inside the same service database.

For references to entities owned by another service, use UUID values without database-level foreign keys.

Example:

```text
Order Service
orders.customer_id
        │
        └── References User Service → users.id
```

The relationship is validated through APIs or domain events.

---

# 4. User Service Database

Database:

```text
user_db
```

The User Service manages:

* Users
* Roles
* Permissions
* Authentication
* Authorization

---

## 4.1 `users`

Stores platform user accounts.

| Column         | Type         | Constraints      | Description               |
| -------------- | ------------ | ---------------- | ------------------------- |
| id             | UUID         | PK               | Unique user identifier    |
| first_name     | VARCHAR(100) | NOT NULL         | User first name           |
| last_name      | VARCHAR(100) | NOT NULL         | User last name            |
| email          | VARCHAR(255) | UNIQUE, NOT NULL | User email                |
| phone_number   | VARCHAR(30)  | UNIQUE           | User phone number         |
| password_hash  | TEXT         | NOT NULL         | Hashed password           |
| status         | VARCHAR(30)  | NOT NULL         | Account status            |
| email_verified | BOOLEAN      | NOT NULL         | Email verification status |
| phone_verified | BOOLEAN      | NOT NULL         | Phone verification status |
| created_at     | TIMESTAMPTZ  | NOT NULL         | Creation time             |
| updated_at     | TIMESTAMPTZ  | NOT NULL         | Last update time          |

Possible statuses:

```text
ACTIVE
INACTIVE
SUSPENDED
PENDING_VERIFICATION
```

---

## 4.2 `roles`

Stores platform roles.

| Column      | Type        | Constraints      |
| ----------- | ----------- | ---------------- |
| id          | UUID        | PK               |
| name        | VARCHAR(50) | UNIQUE, NOT NULL |
| description | TEXT        | NULL             |
| created_at  | TIMESTAMPTZ | NOT NULL         |

Example roles:

```text
ADMIN
CUSTOMER
RETAILER
PRODUCER
COURIER
```

---

## 4.3 `user_roles`

Associates users with roles.

| Column  | Type | Constraints |
| ------- | ---- | ----------- |
| user_id | UUID | PK          |
| role_id | UUID | PK          |

Primary key:

```text
(user_id, role_id)
```

---

## 4.4 `refresh_tokens`

Stores refresh token sessions.

| Column     | Type        | Constraints      |
| ---------- | ----------- | ---------------- |
| id         | UUID        | PK               |
| user_id    | UUID        | NOT NULL         |
| token_hash | TEXT        | UNIQUE, NOT NULL |
| expires_at | TIMESTAMPTZ | NOT NULL         |
| revoked_at | TIMESTAMPTZ | NULL             |
| created_at | TIMESTAMPTZ | NOT NULL         |

---

# 5. Product Service Database

Database:

```text
product_db
```

The Product Service owns the master product catalog.

---

## 5.1 `producers`

Stores producer information.

| Column       | Type         | Constraints |
| ------------ | ------------ | ----------- |
| id           | UUID         | PK          |
| user_id      | UUID         | NOT NULL    |
| company_name | VARCHAR(255) | NOT NULL    |
| description  | TEXT         | NULL        |
| status       | VARCHAR(30)  | NOT NULL    |
| created_at   | TIMESTAMPTZ  | NOT NULL    |
| updated_at   | TIMESTAMPTZ  | NOT NULL    |

`user_id` references the User Service logically.

---

## 5.2 `categories`

Stores product categories.

| Column      | Type         | Constraints |
| ----------- | ------------ | ----------- |
| id          | UUID         | PK          |
| parent_id   | UUID         | FK, NULL    |
| name        | VARCHAR(150) | NOT NULL    |
| description | TEXT         | NULL        |
| status      | VARCHAR(30)  | NOT NULL    |
| created_at  | TIMESTAMPTZ  | NOT NULL    |

`parent_id` allows hierarchical categories.

Example:

```text
Food
└── Snacks
    └── Biscuits
```

---

## 5.3 `brands`

Stores product brands.

| Column      | Type         | Constraints      |
| ----------- | ------------ | ---------------- |
| id          | UUID         | PK               |
| name        | VARCHAR(150) | UNIQUE, NOT NULL |
| description | TEXT         | NULL             |
| logo_url    | TEXT         | NULL             |
| status      | VARCHAR(30)  | NOT NULL         |
| created_at  | TIMESTAMPTZ  | NOT NULL         |

---

## 5.4 `products`

Stores master product information.

| Column      | Type          | Constraints      |
| ----------- | ------------- | ---------------- |
| id          | UUID          | PK               |
| producer_id | UUID          | NOT NULL         |
| category_id | UUID          | NOT NULL         |
| brand_id    | UUID          | NULL             |
| name        | VARCHAR(255)  | NOT NULL         |
| sku         | VARCHAR(100)  | UNIQUE, NOT NULL |
| barcode     | VARCHAR(100)  | UNIQUE, NULL     |
| description | TEXT          | NULL             |
| base_price  | DECIMAL(12,2) | NULL             |
| status      | VARCHAR(30)   | NOT NULL         |
| created_at  | TIMESTAMPTZ   | NOT NULL         |
| updated_at  | TIMESTAMPTZ   | NOT NULL         |

Important:

> The `products` table represents the master catalog. It does not represent the quantity available in a specific retailer's shop.

---

## 5.5 `product_images`

Stores product images.

| Column        | Type        | Constraints |
| ------------- | ----------- | ----------- |
| id            | UUID        | PK          |
| product_id    | UUID        | NOT NULL    |
| image_url     | TEXT        | NOT NULL    |
| is_primary    | BOOLEAN     | NOT NULL    |
| display_order | INTEGER     | NOT NULL    |
| created_at    | TIMESTAMPTZ | NOT NULL    |

---

## 5.6 `product_variants`

Stores product variations.

| Column       | Type         | Constraints |
| ------------ | ------------ | ----------- |
| id           | UUID         | PK          |
| product_id   | UUID         | NOT NULL    |
| variant_name | VARCHAR(150) | NOT NULL    |
| sku          | VARCHAR(100) | UNIQUE      |
| barcode      | VARCHAR(100) | UNIQUE      |
| attributes   | JSONB        | NULL        |
| created_at   | TIMESTAMPTZ  | NOT NULL    |

Example:

```json
{
  "size": "500ml",
  "color": "Red"
}
```

---

## 5.7 `product_certificates`

Stores product certifications.

| Column             | Type         | Constraints |
| ------------------ | ------------ | ----------- |
| id                 | UUID         | PK          |
| product_id         | UUID         | NOT NULL    |
| certificate_name   | VARCHAR(255) | NOT NULL    |
| certificate_number | VARCHAR(255) | NULL        |
| document_url       | TEXT         | NULL        |
| expiry_date        | DATE         | NULL        |
| status             | VARCHAR(30)  | NOT NULL    |

---

# 6. Shop Service Database

Database:

```text
shop_db
```

---

## 6.1 `shops`

Stores retailer shops.

| Column       | Type          | Constraints |
| ------------ | ------------- | ----------- |
| id           | UUID          | PK          |
| owner_id     | UUID          | NOT NULL    |
| name         | VARCHAR(255)  | NOT NULL    |
| description  | TEXT          | NULL        |
| phone_number | VARCHAR(30)   | NULL        |
| address      | TEXT          | NOT NULL    |
| city         | VARCHAR(100)  | NULL        |
| latitude     | DECIMAL(10,7) | NULL        |
| longitude    | DECIMAL(10,7) | NULL        |
| status       | VARCHAR(30)   | NOT NULL    |
| created_at   | TIMESTAMPTZ   | NOT NULL    |
| updated_at   | TIMESTAMPTZ   | NOT NULL    |

`owner_id` references the User Service logically.

---

# 7. Inventory Service Database

Database:

```text
inventory_db
```

The Inventory Service manages shop-specific stock.

---

## 7.1 `inventory`

Stores product availability within shops.

| Column            | Type          | Constraints |
| ----------------- | ------------- | ----------- |
| id                | UUID          | PK          |
| shop_id           | UUID          | NOT NULL    |
| product_id        | UUID          | NOT NULL    |
| quantity          | INTEGER       | NOT NULL    |
| reserved_quantity | INTEGER       | NOT NULL    |
| selling_price     | DECIMAL(12,2) | NOT NULL    |
| reorder_level     | INTEGER       | NULL        |
| status            | VARCHAR(30)   | NOT NULL    |
| created_at        | TIMESTAMPTZ   | NOT NULL    |
| updated_at        | TIMESTAMPTZ   | NOT NULL    |

Business rule:

```text
available_quantity =
quantity - reserved_quantity
```

A product should not appear twice in the same shop inventory.

Recommended constraint:

```text
UNIQUE(shop_id, product_id)
```

---

## 7.2 `stock_movements`

Tracks inventory changes.

| Column        | Type        | Constraints |
| ------------- | ----------- | ----------- |
| id            | UUID        | PK          |
| inventory_id  | UUID        | NOT NULL    |
| movement_type | VARCHAR(30) | NOT NULL    |
| quantity      | INTEGER     | NOT NULL    |
| reference_id  | UUID        | NULL        |
| reason        | TEXT        | NULL        |
| created_at    | TIMESTAMPTZ | NOT NULL    |

Possible movement types:

```text
STOCK_IN
STOCK_OUT
SALE
RETURN
ADJUSTMENT
DAMAGED
TRANSFER
```

---

# 8. Order Service Database

Database:

```text
order_db
```

---

## 8.1 `orders`

Stores customer orders.

| Column           | Type          | Constraints |
| ---------------- | ------------- | ----------- |
| id               | UUID          | PK          |
| customer_id      | UUID          | NOT NULL    |
| subtotal         | DECIMAL(12,2) | NOT NULL    |
| tax_amount       | DECIMAL(12,2) | NOT NULL    |
| shipping_fee     | DECIMAL(12,2) | NOT NULL    |
| discount_amount  | DECIMAL(12,2) | NOT NULL    |
| total_amount     | DECIMAL(12,2) | NOT NULL    |
| status           | VARCHAR(30)   | NOT NULL    |
| shipping_address | JSONB         | NOT NULL    |
| created_at       | TIMESTAMPTZ   | NOT NULL    |
| updated_at       | TIMESTAMPTZ   | NOT NULL    |

---

## 8.2 `order_items`

Stores products within an order.

| Column     | Type          | Constraints |
| ---------- | ------------- | ----------- |
| id         | UUID          | PK          |
| order_id   | UUID          | FK          |
| product_id | UUID          | NOT NULL    |
| shop_id    | UUID          | NOT NULL    |
| quantity   | INTEGER       | NOT NULL    |
| unit_price | DECIMAL(12,2) | NOT NULL    |
| subtotal   | DECIMAL(12,2) | NOT NULL    |

`order_id` is a local foreign key.

`product_id` and `shop_id` reference other services logically.

---

## 8.3 `order_status_history`

Tracks order status changes.

| Column     | Type        | Constraints |
| ---------- | ----------- | ----------- |
| id         | UUID        | PK          |
| order_id   | UUID        | FK          |
| status     | VARCHAR(30) | NOT NULL    |
| changed_at | TIMESTAMPTZ | NOT NULL    |
| reason     | TEXT        | NULL        |

Possible order statuses:

```text
PENDING
CONFIRMED
PROCESSING
READY_FOR_DELIVERY
SHIPPED
DELIVERED
CANCELLED
REFUNDED
```

---

# 9. Payment Service Database

Database:

```text
payment_db
```

---

## 9.1 `payments`

Stores payment attempts and transactions.

| Column                | Type          | Constraints |
| --------------------- | ------------- | ----------- |
| id                    | UUID          | PK          |
| order_id              | UUID          | NOT NULL    |
| customer_id           | UUID          | NOT NULL    |
| amount                | DECIMAL(12,2) | NOT NULL    |
| payment_method        | VARCHAR(50)   | NOT NULL    |
| provider              | VARCHAR(100)  | NULL        |
| transaction_reference | VARCHAR(255)  | UNIQUE      |
| status                | VARCHAR(30)   | NOT NULL    |
| paid_at               | TIMESTAMPTZ   | NULL        |
| created_at            | TIMESTAMPTZ   | NOT NULL    |

Possible payment methods:

```text
MPESA
CARD
BANK_TRANSFER
CASH
WALLET
```

---

# 10. Courier Service Database

Database:

```text
courier_db
```

---

## 10.1 `couriers`

Stores courier profiles.

| Column               | Type          | Constraints |
| -------------------- | ------------- | ----------- |
| id                   | UUID          | PK          |
| user_id              | UUID          | NOT NULL    |
| vehicle_type         | VARCHAR(50)   | NULL        |
| vehicle_registration | VARCHAR(50)   | NULL        |
| status               | VARCHAR(30)   | NOT NULL    |
| current_latitude     | DECIMAL(10,7) | NULL        |
| current_longitude    | DECIMAL(10,7) | NULL        |
| created_at           | TIMESTAMPTZ   | NOT NULL    |

---

## 10.2 `deliveries`

Stores delivery assignments.

| Column                  | Type        | Constraints |
| ----------------------- | ----------- | ----------- |
| id                      | UUID        | PK          |
| order_id                | UUID        | NOT NULL    |
| courier_id              | UUID        | NULL        |
| delivery_address        | JSONB       | NOT NULL    |
| status                  | VARCHAR(30) | NOT NULL    |
| estimated_delivery_time | TIMESTAMPTZ | NULL        |
| delivered_at            | TIMESTAMPTZ | NULL        |
| created_at              | TIMESTAMPTZ | NOT NULL    |

---

## 10.3 `delivery_status_history`

Tracks delivery progress.

| Column      | Type          | Constraints |
| ----------- | ------------- | ----------- |
| id          | UUID          | PK          |
| delivery_id | UUID          | FK          |
| status      | VARCHAR(30)   | NOT NULL    |
| latitude    | DECIMAL(10,7) | NULL        |
| longitude   | DECIMAL(10,7) | NULL        |
| recorded_at | TIMESTAMPTZ   | NOT NULL    |

---

# 11. Notification Service Database

Database:

```text
notification_db
```

---

## 11.1 `notifications`

Stores user notifications.

| Column     | Type         | Constraints |
| ---------- | ------------ | ----------- |
| id         | UUID         | PK          |
| user_id    | UUID         | NOT NULL    |
| type       | VARCHAR(50)  | NOT NULL    |
| title      | VARCHAR(255) | NOT NULL    |
| message    | TEXT         | NOT NULL    |
| is_read    | BOOLEAN      | NOT NULL    |
| created_at | TIMESTAMPTZ  | NOT NULL    |
| read_at    | TIMESTAMPTZ  | NULL        |

Possible notification types:

```text
ORDER_CREATED
PAYMENT_SUCCESSFUL
PAYMENT_FAILED
DELIVERY_UPDATE
LOW_STOCK
PROMOTION
SYSTEM_ALERT
```

---

# 12. Auto Billing Service Database

Database:

```text
billing_db
```

---

## 12.1 `billing_accounts`

Stores billing accounts.

| Column     | Type        | Constraints |
| ---------- | ----------- | ----------- |
| id         | UUID        | PK          |
| user_id    | UUID        | NOT NULL    |
| status     | VARCHAR(30) | NOT NULL    |
| currency   | VARCHAR(10) | NOT NULL    |
| created_at | TIMESTAMPTZ | NOT NULL    |

---

## 12.2 `subscriptions`

Stores subscription plans.

| Column             | Type          | Constraints |
| ------------------ | ------------- | ----------- |
| id                 | UUID          | PK          |
| billing_account_id | UUID          | FK          |
| plan_name          | VARCHAR(100)  | NOT NULL    |
| amount             | DECIMAL(12,2) | NOT NULL    |
| billing_cycle      | VARCHAR(30)   | NOT NULL    |
| status             | VARCHAR(30)   | NOT NULL    |
| start_date         | DATE          | NOT NULL    |
| end_date           | DATE          | NULL        |

Possible plans:

```text
FREE
BASIC
PROFESSIONAL
ENTERPRISE
```

---

## 12.3 `billing_transactions`

Stores billing transactions.

| Column             | Type          | Constraints |
| ------------------ | ------------- | ----------- |
| id                 | UUID          | PK          |
| billing_account_id | UUID          | FK          |
| amount             | DECIMAL(12,2) | NOT NULL    |
| transaction_type   | VARCHAR(50)   | NOT NULL    |
| reference_id       | UUID          | NULL        |
| status             | VARCHAR(30)   | NOT NULL    |
| created_at         | TIMESTAMPTZ   | NOT NULL    |

Possible transaction types:

```text
SUBSCRIPTION
COMMISSION
SERVICE_FEE
REFUND
PAYOUT
```

---

# 13. Review Service Database

Database:

```text
review_db
```

---

## 13.1 `reviews`

Stores product reviews.

| Column     | Type        | Constraints |
| ---------- | ----------- | ----------- |
| id         | UUID        | PK          |
| user_id    | UUID        | NOT NULL    |
| product_id | UUID        | NOT NULL    |
| order_id   | UUID        | NULL        |
| rating     | INTEGER     | NOT NULL    |
| comment    | TEXT        | NULL        |
| status     | VARCHAR(30) | NOT NULL    |
| created_at | TIMESTAMPTZ | NOT NULL    |
| updated_at | TIMESTAMPTZ | NOT NULL    |

Rating should be between:

```text
1 and 5
```

---

# 14. Analytics Service Database

Database:

```text
analytics_db
```

The Analytics Service should not directly query operational databases.

It should consume events and maintain optimized analytical data.

Example analytical entities:

```text
sales_facts
product_performance
inventory_metrics
customer_behavior
shop_performance
```

Example:

## `sales_facts`

| Column     | Type          |
| ---------- | ------------- |
| id         | UUID          |
| order_id   | UUID          |
| product_id | UUID          |
| shop_id    | UUID          |
| quantity   | INTEGER       |
| revenue    | DECIMAL(12,2) |
| sale_date  | DATE          |

Analytics data may be optimized for:

* Reporting
* Dashboards
* Business intelligence
* Product performance
* Sales trends

---

# 15. Important Indexes

Indexes should be created for frequently searched columns.

Recommended indexes include:

```text
users.email
users.phone_number

products.sku
products.barcode
products.name
products.category_id

inventory.shop_id
inventory.product_id

orders.customer_id
orders.status

payments.order_id
payments.transaction_reference

deliveries.order_id
deliveries.courier_id
```

Example:

```sql
CREATE INDEX idx_products_name
ON products(name);
```

---

# 16. Database Relationships Across Services

Cross-service relationships are logical rather than physical.

Example:

```text
User Service
    users.id
       ▲
       │
       │ customer_id
       │
Order Service
    orders.customer_id
```

The Order Service does not create a database foreign key to the User Service.

Instead, it stores the UUID and validates the user through:

* REST API calls
* Kafka events
* Cached service data

---

# 17. Event-Driven Data Synchronization

TradePulse uses domain events to synchronize services.

## Product Created

```text
Product Service
      │
      ▼
ProductCreatedEvent
      │
      ▼
Kafka
      │
      ├──► Inventory Service
      ├──► Analytics Service
      └──► Notification Service
```

---

## Order Created

```text
Order Service
      │
      ▼
OrderCreatedEvent
      │
      ▼
Kafka
      │
      ├──► Payment Service
      ├──► Inventory Service
      ├──► Notification Service
      └──► Analytics Service
```

---

## Payment Completed

```text
Payment Service
      │
      ▼
PaymentCompletedEvent
      │
      ▼
Kafka
      │
      ├──► Order Service
      ├──► Notification Service
      ├──► Courier Service
      └──► Analytics Service
```

---

# 18. Data Integrity Rules

The following rules should be enforced by the responsible services.

## Product Rules

* SKU must be unique.
* Barcode should be unique where provided.
* A product must belong to a category.
* A product should have one primary producer.

## Inventory Rules

* Quantity cannot be negative.
* Reserved quantity cannot exceed total quantity.
* A shop should not have duplicate inventory entries for the same product.

## Order Rules

* An order must contain at least one order item.
* Order quantity must be greater than zero.
* Unit prices should be captured at the time of purchase.
* Historical order prices must not change when product prices change.

## Payment Rules

* Transaction references should be unique.
* Successful payments should not be duplicated.
* Payment amounts must be positive.

## Review Rules

* Ratings must be between 1 and 5.
* A user may only review products according to the platform's review policy.
* Reviews should be associated with completed purchases where verified reviews are enabled.

---

# 19. Schema Evolution

Database changes must be version-controlled through migrations.

Recommended migration tools:

```text
Flyway
Liquibase
```

Every schema change should:

1. Create a migration.
2. Be tested locally.
3. Be reviewed.
4. Be applied consistently across environments.

Example:

```text
V1__create_users_table.sql
V2__create_roles_table.sql
V3__create_products_table.sql
V4__add_product_barcode.sql
```

---

# 20. Summary

The TradePulse database architecture is based on:

* PostgreSQL
* Database-per-service ownership
* UUID identifiers
* Relational data modeling
* Service-local foreign keys
* Logical cross-service references
* Kafka-based event synchronization
* Version-controlled schema migrations

The most important principle is:

> Each microservice owns its data, while the overall TradePulse platform maintains business relationships through APIs, events, and stable entity identifiers.

This schema document should evolve together with the implementation of each microservice.
