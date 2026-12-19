# TradePulse Database Conventions

## 1. Purpose

This document defines the database standards and conventions used across the TradePulse Smart Retail Platform.

The purpose of these conventions is to ensure that all microservices follow consistent rules for:

* Database naming
* Table naming
* Column naming
* Primary keys
* Foreign keys
* Timestamps
* Monetary values
* Indexes
* Soft deletion
* Auditing
* Data types
* Schema migrations
* Database security

These conventions apply to all TradePulse services that use relational databases.

---

# 2. Database Architecture

TradePulse follows a **database-per-service architecture**.

Each microservice owns its database and controls access to its data.

```text
User Service
     │
     ▼
 user_db

Product Service
     │
     ▼
 product_db

Inventory Service
     │
     ▼
 inventory_db

Order Service
     │
     ▼
 order_db

Payment Service
     │
     ▼
 payment_db
```

A service must not directly query another service's database.

Cross-service communication should use:

* REST APIs
* Kafka events
* Service contracts

---

# 3. Database Naming Conventions

## 3.1 Database Names

Database names use lowercase `snake_case`.

Correct:

```text
user_db
product_db
inventory_db
order_db
payment_db
```

Incorrect:

```text
UserDB
ProductDatabase
inventoryDatabase
```

---

## 3.2 Schema Names

When PostgreSQL schemas are used, names should be lowercase.

Example:

```text
public
billing
reporting
```

---

## 3.3 Table Names

Table names should:

* Use lowercase
* Use `snake_case`
* Use plural nouns

Correct:

```text
users
products
order_items
stock_movements
billing_transactions
```

Incorrect:

```text
User
ProductTable
OrderItems
```

---

## 3.4 Column Names

Column names must use lowercase `snake_case`.

Correct:

```text
first_name
created_at
selling_price
product_id
```

Incorrect:

```text
firstName
CreatedAt
sellingPrice
```

---

# 4. Primary Key Conventions

## 4.1 UUIDs

TradePulse uses UUIDs for primary keys.

Example:

```sql
id UUID PRIMARY KEY
```

Example value:

```text
550e8400-e29b-41d4-a716-446655440000
```

UUIDs are preferred because TradePulse is a distributed microservice system.

Advantages include:

* Globally unique identifiers
* No dependency on database sequences
* Reduced ID collision risk
* Suitable for distributed systems

---

## 4.2 Primary Key Naming

Every table should use:

```text
id
```

Example:

```text
users.id
products.id
orders.id
```

Avoid:

```text
user_id as the primary key of users
product_key
order_number as the primary key
```

Business identifiers such as order numbers may exist separately.

Example:

```text
id UUID PRIMARY KEY
order_number VARCHAR(50) UNIQUE
```

---

# 5. Foreign Key Conventions

## 5.1 Local Foreign Keys

Foreign keys may be used between tables owned by the same microservice.

Example:

```text
orders
   │
   └── order_items
```

```sql
order_id UUID REFERENCES orders(id)
```

---

## 5.2 Cross-Service References

Cross-service references should not use physical database foreign keys.

Example:

```text
Order Service
orders.customer_id
```

The value references:

```text
User Service
users.id
```

However, no physical database constraint should connect the two databases.

This preserves service independence.

---

# 6. Timestamp Conventions

All timestamps should use:

```sql
TIMESTAMP WITH TIME ZONE
```

PostgreSQL equivalent:

```text
TIMESTAMPTZ
```

Recommended fields:

```text
created_at
updated_at
```

Example:

```sql
created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
```

---

## 6.1 Time Zone

All timestamps should be stored in UTC.

The frontend or client application converts timestamps to the user's local timezone.

Example:

```text
Database:
2026-07-21 10:00:00 UTC

User interface:
13:00 EAT
```

---

# 7. Monetary Values

Money must use:

```sql
DECIMAL(12,2)
```

Example:

```sql
price DECIMAL(12,2) NOT NULL
```

Do not use:

```text
FLOAT
REAL
DOUBLE PRECISION
```

for financial values.

---

## 7.1 Currency

Amounts should be associated with a currency where necessary.

Example:

```text
amount: 1500.00
currency: KES
```

Recommended:

```sql
amount DECIMAL(12,2) NOT NULL
currency VARCHAR(3) NOT NULL
```

Common currencies may include:

```text
KES
USD
EUR
GBP
```

---

# 8. Boolean Conventions

Boolean columns should use:

```sql
BOOLEAN
```

Examples:

```text
is_active
is_verified
is_read
is_primary
```

Boolean column names should generally use prefixes such as:

```text
is_
has_
can_
```

Example:

```text
is_active
is_verified
has_discount
```

---

# 9. Status Fields

Status fields should use controlled values.

Example:

```text
status
```

Possible values:

```text
ACTIVE
INACTIVE
SUSPENDED
```

Statuses should not be stored as arbitrary text without validation.

Application-level validation or PostgreSQL enum/check constraints may be used.

Example:

```sql
CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED'))
```

For rapidly changing statuses, application-level validation is preferred.

---

# 10. JSON Data

PostgreSQL `JSONB` may be used for flexible or semi-structured data.

Good examples:

```text
product_attributes
shipping_address
payment_metadata
```

Example:

```json
{
  "size": "500ml",
  "color": "Red"
}
```

Use JSONB when:

* The structure varies
* The data is optional
* The data is metadata
* A fully normalized table is unnecessary

Do not use JSONB to avoid proper relational modeling of core business entities.

---

# 11. Soft Deletion

Important business records should generally not be permanently deleted.

For entities that support soft deletion:

```text
deleted_at
```

Example:

```sql
deleted_at TIMESTAMPTZ NULL
```

A record is considered active when:

```text
deleted_at IS NULL
```

Example:

```sql
SELECT *
FROM products
WHERE deleted_at IS NULL;
```

Soft deletion is recommended for:

* Users
* Products
* Shops
* Categories
* Brands

Permanent deletion should be restricted.

---

# 12. Auditing

Important business actions should be traceable.

Recommended fields:

```text
created_at
updated_at
created_by
updated_by
```

Example:

```sql
created_by UUID
updated_by UUID
```

Audit records may also be stored separately.

Example:

```text
audit_logs
```

Possible fields:

```text
id
user_id
action
entity_type
entity_id
old_values
new_values
created_at
```

---

# 13. Indexing Conventions

Indexes should be created for columns frequently used in:

* Searches
* Filtering
* Sorting
* Joins
* Foreign key lookups

Example:

```sql
CREATE INDEX idx_products_category_id
ON products(category_id);
```

---

## 13.1 Index Naming

Indexes should follow:

```text
idx_<table>_<column>
```

Example:

```text
idx_users_email
idx_products_sku
idx_orders_customer_id
```

For multiple columns:

```text
idx_inventory_shop_product
```

---

## 13.2 Unique Indexes

Unique business identifiers should have unique constraints.

Examples:

```text
users.email
products.sku
products.barcode
payments.transaction_reference
```

Example:

```sql
CONSTRAINT uk_products_sku UNIQUE (sku)
```

---

# 14. Composite Constraints

When a combination of columns must be unique, use a composite unique constraint.

Example:

A product should only appear once in a shop's inventory.

```sql
UNIQUE (shop_id, product_id)
```

This prevents:

```text
Shop A + Product X
Shop A + Product X
```

from being inserted twice.

---

# 15. Nullability

Columns should be `NOT NULL` unless the value is genuinely optional.

Good:

```sql
name VARCHAR(255) NOT NULL
```

Optional:

```sql
description TEXT NULL
```

Avoid making every column nullable.

Nullable values should have clear business meaning.

---

# 16. Default Values

Defaults should be used for predictable values.

Example:

```sql
is_active BOOLEAN NOT NULL DEFAULT TRUE
```

Example:

```sql
created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
```

Example:

```sql
quantity INTEGER NOT NULL DEFAULT 0
```

Do not use defaults to hide missing business data.

---

# 17. Quantity and Inventory Values

Inventory quantities must use integer values unless fractional inventory is explicitly required.

Example:

```sql
quantity INTEGER NOT NULL DEFAULT 0
```

Business rules:

```text
quantity >= 0
reserved_quantity >= 0
reserved_quantity <= quantity
```

Example:

```sql
CHECK (quantity >= 0)
```

---

# 18. Product and Order Price Preservation

Prices must be preserved at the time of a transaction.

For example, when a customer purchases a product:

```text
Current Product Price:
KES 150

Order Item Price:
KES 140
```

The order should store:

```text
unit_price = 140
```

Even if the product price later changes to:

```text
KES 180
```

Historical orders must continue displaying:

```text
KES 140
```

Therefore, transactional tables should store their own price snapshots.

---

# 19. Database Migration Conventions

All database changes must be version-controlled.

Recommended tools:

```text
Flyway
Liquibase
```

Migration files should follow a consistent naming pattern.

Example:

```text
V1__create_users_table.sql
V2__create_roles_table.sql
V3__create_user_roles_table.sql
V4__add_phone_number_to_users.sql
```

Each migration should:

* Have a unique version
* Be immutable after deployment
* Be tested before release
* Be committed to source control

---

# 20. Environment Separation

TradePulse should maintain separate databases for different environments.

```text
Development
     │
     ▼
development databases

Testing
     │
     ▼
test databases

Production
     │
     ▼
production databases
```

Production data must never be used casually in development environments.

---

# 21. Database Security

Database credentials must never be hardcoded in source code.

Avoid:

```properties
spring.datasource.password=myPassword123
```

Instead use:

```text
Environment Variables
        │
        ▼
Application Configuration
        │
        ▼
Database Connection
```

Example:

```properties
DB_USERNAME=${DB_USERNAME}
DB_PASSWORD=${DB_PASSWORD}
```

Production secrets should be managed through secure secret management systems.

---

# 22. Transactions

Database transactions should be used when multiple operations must succeed or fail together.

Example:

```text
Create Order
     │
     ├── Create Order Items
     │
     ├── Reserve Inventory
     │
     └── Save Order
```

If a critical operation fails, the transaction should be rolled back where appropriate.

However, distributed transactions across multiple microservices should generally be avoided.

For cross-service operations, use:

* Domain events
* Eventual consistency
* Saga patterns where necessary

---

# 23. Eventual Consistency

Because TradePulse uses microservices, not all services will update at exactly the same time.

Example:

```text
Order Service
      │
      ▼
OrderCreatedEvent
      │
      ▼
Kafka
      │
      ├──► Inventory Service
      ├──► Payment Service
      └──► Notification Service
```

Each service processes the event independently.

This means the platform must be designed to handle temporary differences between service databases.

---

# 24. Database Performance Principles

Database performance should be improved through:

* Appropriate indexes
* Pagination
* Query optimization
* Connection pooling
* Caching
* Read replicas where necessary
* Avoiding unnecessary joins
* Efficient database queries

Large datasets should never be loaded entirely into application memory.

Bad:

```text
Load 1,000,000 products
        ↓
Filter in Java
```

Better:

```text
Database
    │
    ▼
WHERE category_id = ?
    │
    ▼
Return only required records
```

---

# 25. Pagination

Large collections must support pagination.

Example:

```text
GET /products?page=0&size=20
```

Database queries should use:

```text
LIMIT
OFFSET
```

or cursor-based pagination where appropriate.

---

# 26. Data Ownership Rules

Each service owns its data.

| Data          | Owner                |
| ------------- | -------------------- |
| Users         | User Service         |
| Roles         | User Service         |
| Products      | Product Service      |
| Categories    | Product Service      |
| Brands        | Product Service      |
| Shops         | Shop Service         |
| Inventory     | Inventory Service    |
| Orders        | Order Service        |
| Payments      | Payment Service      |
| Deliveries    | Courier Service      |
| Notifications | Notification Service |
| Billing       | Auto Billing Service |
| Analytics     | Analytics Service    |

Other services must not directly modify data they do not own.

---

# 27. Summary

TradePulse database conventions are based on the following principles:

```text
Database-per-service
        │
        ▼
Service-owned data
        │
        ▼
UUID identifiers
        │
        ▼
UTC timestamps
        │
        ▼
Decimal monetary values
        │
        ▼
Local foreign keys
        │
        ▼
Logical cross-service references
        │
        ▼
Kafka domain events
        │
        ▼
Eventual consistency
```

These conventions provide a consistent foundation for building, maintaining, and scaling the TradePulse database architecture.

All new microservices and database tables should follow these standards unless a documented architectural decision justifies an exception.
