# TradePulse Database Architecture

## 1. Overview

The TradePulse database architecture is designed to support a large-scale smart retail ecosystem connecting producers, suppliers, distributors, wholesalers, retailers, couriers, and customers.

The database layer stores and manages information related to:

* Users
* Roles and permissions
* Products
* Categories and brands
* Retailers and shops
* Inventory
* Orders
* Payments
* Deliveries
* Reviews and ratings
* Notifications
* Promotions
* Billing
* Analytics

The database architecture is designed around the principles of:

* Data ownership
* Separation of concerns
* Data integrity
* Scalability
* Security
* Availability
* Maintainability

---

# 2. Database Architecture Model

TradePulse follows a domain-oriented database architecture.

```text
                    ┌─────────────────────┐
                    │    User Service     │
                    └──────────┬──────────┘
                               │
                         User Database


                    ┌─────────────────────┐
                    │   Product Service   │
                    └──────────┬──────────┘
                               │
                       Product Database


                    ┌─────────────────────┐
                    │  Inventory Service  │
                    └──────────┬──────────┘
                               │
                      Inventory Database


                    ┌─────────────────────┐
                    │    Order Service    │
                    └──────────┬──────────┘
                               │
                        Order Database
```

Each service is responsible for its own data domain.

---

# 3. Database Strategy

TradePulse follows a database-per-service approach where possible.

```text
User Service
     │
     ▼
User Database

Product Service
     │
     ▼
Product Database

Inventory Service
     │
     ▼
Inventory Database

Order Service
     │
     ▼
Order Database
```

A service should not directly access another service's database.

For example:

```text
Inventory Service
        │
        ✘
        │
Product Database
```

Instead, communication should occur through:

```text
Inventory Service
        │
        ▼
Product API
        │
        ▼
Product Service
        │
        ▼
Product Database
```

or through events:

```text
Product Service
        │
        ▼
PRODUCT_UPDATED
        │
        ▼
Kafka
        │
        ▼
Inventory Service
```

---

# 4. Database Technology

The primary database technology is:

```text
PostgreSQL
```

PostgreSQL is used because it provides:

* Strong relational data integrity
* ACID transactions
* Foreign key support
* Complex queries
* JSON and JSONB support
* Indexing
* Scalability
* Mature ecosystem

The application accesses the database through:

```text
Spring Boot
      │
      ▼
Spring Data JPA
      │
      ▼
Hibernate
      │
      ▼
PostgreSQL
```

---

# 5. Core Database Domains

The TradePulse database is divided into several major domains.

```text
┌──────────────────────────────────────┐
│              TradePulse              │
└──────────────────────────────────────┘
                  │
     ┌────────────┼────────────┐
     │            │            │
     ▼            ▼            ▼
 Identity      Catalog      Commerce
     │            │            │
     ▼            ▼            ▼
  Users       Products      Orders
  Roles       Categories    Payments
  Auth         Brands        Cart
                              │
                              ▼
                         Fulfillment
                              │
                              ▼
                          Delivery
```

---

# 6. Identity Domain

The Identity Domain manages users and access control.

## Main Entities

```text
User
Role
Permission
UserRole
RolePermission
Address
Session
```

### User

```text
User
├── id
├── firstName
├── lastName
├── email
├── phoneNumber
├── passwordHash
├── accountStatus
├── createdAt
└── updatedAt
```

### Role

```text
Role
├── id
├── name
└── description
```

Example roles:

```text
CUSTOMER
RETAILER
PRODUCER
SUPPLIER
DISTRIBUTOR
WHOLESALER
COURIER
ADMIN
```

---

# 7. Product Catalog Domain

The Product Catalog contains the central product information used throughout TradePulse.

The catalog is the source of truth for product information.

## Main Entities

```text
Product
Category
Subcategory
Brand
ProductImage
ProductVariant
ProductCertificate
ProductSpecification
```

### Product

```text
Product
├── id
├── name
├── description
├── categoryId
├── brandId
├── producerId
├── status
├── createdAt
└── updatedAt
```

### Category Relationship

```text
Category
    │
    ├── Subcategory
    │       │
    │       └── Product
    │
    └── Product
```

Example:

```text
Food & Beverages
      │
      └── Soft Drinks
              │
              └── Coca-Cola 500ml
```

---

# 8. Product and Inventory Separation

TradePulse separates product information from inventory information.

This is one of the most important architectural decisions in the platform.

## Product Catalog

```text
Product
├── Name
├── Description
├── Brand
├── Category
├── Images
└── Specifications
```

## Inventory

```text
Inventory
├── Product ID
├── Retailer ID
├── Quantity
├── Selling Price
├── Stock Status
└── Location
```

The same product can exist in multiple retailers' inventories.

```text
                    Product
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
   Retailer A     Retailer B     Retailer C
        │              │              │
        ▼              ▼              ▼
    Inventory      Inventory      Inventory
```

Example:

```text
Product:
Coca-Cola 500ml

Retailer A:
Price: Ksh 70
Quantity: 100

Retailer B:
Price: Ksh 75
Quantity: 50

Retailer C:
Price: Ksh 68
Quantity: 25
```

---

# 9. Retailer and Shop Domain

A retailer may operate one or more shops.

```text
User
 │
 ▼
Retailer
 │
 ├── Shop A
 │
 ├── Shop B
 │
 └── Shop C
```

## Main Entities

```text
Retailer
Shop
ShopAddress
ShopOperatingHours
ShopInventory
```

A shop may contain:

```text
Shop
├── id
├── retailerId
├── name
├── description
├── address
├── location
├── phoneNumber
├── operatingHours
└── status
```

---

# 10. Inventory Domain

The Inventory Domain tracks the availability of products in shops.

```text
Shop
    │
    ▼
Inventory
    │
    ├── Product
    ├── Quantity
    ├── Selling Price
    ├── Reorder Level
    └── Availability
```

### Inventory Example

```text
Inventory
├── id
├── shopId
├── productId
├── quantity
├── sellingPrice
├── reorderLevel
├── status
├── createdAt
└── updatedAt
```

---

# 11. Stock Movement

All stock changes should be traceable.

```text
Stock Movement
├── id
├── inventoryId
├── movementType
├── quantity
├── previousQuantity
├── newQuantity
├── referenceId
├── performedBy
└── createdAt
```

Possible movement types:

```text
STOCK_RECEIVED
SALE
RETURN
ADJUSTMENT
DAMAGE
TRANSFER
RESTOCK
```

Example:

```text
Initial Stock: 100
       │
       ▼
Sale: 10
       │
       ▼
Remaining Stock: 90
```

---

# 12. Order Domain

The Order Domain manages purchases made through the platform.

## Main Entities

```text
Order
OrderItem
OrderAddress
OrderStatusHistory
```

### Order

```text
Order
├── id
├── customerId
├── status
├── subtotal
├── shippingFee
├── tax
├── discount
├── totalAmount
├── paymentStatus
└── createdAt
```

### Order Item

```text
OrderItem
├── id
├── orderId
├── productId
├── shopId
├── quantity
├── unitPrice
└── totalPrice
```

---

# 13. Multi-Shop Orders

TradePulse supports orders containing products from multiple shops.

```text
                    Customer Order
                         │
          ┌──────────────┼──────────────┐
          │              │              │
          ▼              ▼              ▼
        Shop A         Shop B         Shop C
          │              │              │
          ▼              ▼              ▼
      Products       Products       Products
```

Example:

```text
Order #ORD-1001

Shop A
├── Product A
└── Product B

Shop B
├── Product C
└── Product D
```

The system may split the order into shop-specific fulfillment groups.

```text
Main Order
    │
    ├── Shop Order A
    │
    ├── Shop Order B
    │
    └── Shop Order C
```

---

# 14. Payment Domain

The Payment Domain stores payment transaction information.

```text
Payment
├── id
├── orderId
├── userId
├── amount
├── paymentMethod
├── transactionReference
├── status
└── createdAt
```

Possible payment statuses:

```text
PENDING
PROCESSING
SUCCESSFUL
FAILED
REFUNDED
CANCELLED
```

The database should distinguish between:

```text
Payment Initiated
```

and:

```text
Payment Successfully Confirmed
```

A payment should only be considered successful after proper verification.

---

# 15. Delivery Domain

The Delivery Domain stores information about order fulfillment and courier operations.

## Main Entities

```text
Delivery
Courier
DeliveryAssignment
DeliveryTracking
```

### Delivery

```text
Delivery
├── id
├── orderId
├── courierId
├── pickupAddress
├── deliveryAddress
├── status
├── estimatedDeliveryTime
└── deliveredAt
```

Possible statuses:

```text
PENDING
ASSIGNED
PICKED_UP
IN_TRANSIT
DELIVERED
FAILED
CANCELLED
```

---

# 16. Reviews and Ratings Domain

Customers can review products and shops.

```text
Review
├── id
├── userId
├── productId
├── shopId
├── rating
├── comment
├── status
└── createdAt
```

Reviews can be associated with:

```text
Product
```

or:

```text
Shop
```

This allows TradePulse to calculate:

```text
Product Rating
Shop Rating
Retailer Reputation
```

---

# 17. Promotion Domain

Promotions and deals are managed separately from the main product catalog.

```text
Promotion
├── id
├── name
├── description
├── discountType
├── discountValue
├── startDate
├── endDate
├── status
└── createdBy
```

A promotion may apply to:

```text
Product
Category
Brand
Shop
Retailer
```

Example:

```text
Promotion
      │
      ├── Product A
      ├── Product B
      └── Product C
```

---

# 18. Notification Domain

Notifications are stored for users.

```text
Notification
├── id
├── userId
├── title
├── message
├── type
├── isRead
└── createdAt
```

Example notification types:

```text
ORDER_UPDATE
PAYMENT_UPDATE
STOCK_ALERT
PROMOTION
DELIVERY_UPDATE
SYSTEM
```

---

# 19. Database Relationships

The major business relationships can be represented as:

```text
User
 │
 ├── Retailer
 │       │
 │       └── Shop
 │              │
 │              └── Inventory
 │                     │
 │                     └── Product
 │
 └── Customer
         │
         └── Order
                │
                ├── OrderItem
                │       │
                │       └── Product
                │
                ├── Payment
                │
                └── Delivery
```

---

# 20. Referential Integrity

Database relationships should maintain referential integrity.

For example:

```text
OrderItem
    │
    ▼
Product
```

An order item should always reference a valid product.

Foreign keys should be used where appropriate.

However, in a microservices architecture, relationships between entities belonging to different services should generally be represented using IDs rather than direct database foreign keys.

Example:

```text
Order Service
      │
      └── productId
```

The Order Service does not directly create a foreign key to the Product Service database.

---

# 21. Database Indexing

Indexes should be added to fields that are frequently searched or filtered.

Important indexed fields may include:

```text
User.email
User.phoneNumber
Product.name
Product.categoryId
Product.brandId
Inventory.productId
Inventory.shopId
Order.customerId
Order.status
Payment.transactionReference
```

Example:

```text
Product Search
      │
      ▼
Search Index
      │
      ▼
Faster Query
```

Indexes should be used carefully because excessive indexes can slow down write operations.

---

# 22. Database Transactions

Transactions should be used when multiple related operations must succeed together.

Example:

```text
Create Order
      │
      ├── Reserve Inventory
      │
      ├── Create Order Items
      │
      └── Create Payment Record
```

If a critical operation fails, the transaction should be rolled back where appropriate.

```text
Transaction
      │
      ├── Success ─────▶ Commit
      │
      └── Failure ─────▶ Rollback
```

In a distributed microservices environment, distributed operations may require:

* Events
* Saga patterns
* Compensation actions

---

# 23. Data Consistency

TradePulse uses different consistency approaches depending on the domain.

### Strong Consistency

Used for:

* Payments
* Inventory reservations
* Financial transactions

### Eventual Consistency

May be used for:

* Search indexes
* Recommendations
* Analytics
* Notifications

Example:

```text
Product Updated
      │
      ▼
Product Database Updated
      │
      ▼
PRODUCT_UPDATED Event
      │
      ▼
Search Index Updated
```

The search index may update shortly after the main database.

---

# 24. Database Migrations

Database schema changes should be managed through migration tools.

Recommended tools include:

```text
Flyway
```

or:

```text
Liquibase
```

Example:

```text
V1__create_users_table.sql
V2__create_products_table.sql
V3__add_shop_inventory.sql
V4__add_payment_status.sql
```

Database changes should not be applied manually in production.

---

# 25. Data Security

Sensitive data must be protected.

Security practices include:

* Password hashing
* Encryption of sensitive information
* Access control
* Database user permissions
* Secure connection strings
* Environment variables
* Database backups
* Audit logging

Passwords should never be stored in plain text.

```text
Password
    │
    ▼
Hashing Algorithm
    │
    ▼
Password Hash
    │
    ▼
Database
```

---

# 26. Data Ownership

Each service owns its data.

```text
User Service
     │
     └── Owns User Data

Product Service
     │
     └── Owns Product Data

Inventory Service
     │
     └── Owns Inventory Data

Order Service
     │
     └── Owns Order Data
```

Other services should access this information through APIs or events.

---

# 27. Database Backup and Recovery

TradePulse should implement regular database backups.

Backup strategies may include:

```text
Daily Full Backup
        │
        ▼
Periodic Incremental Backup
        │
        ▼
Off-Site Backup Storage
```

The system should define:

* Backup frequency
* Retention period
* Recovery procedures
* Disaster recovery procedures
* Recovery Point Objective (RPO)
* Recovery Time Objective (RTO)

---

# 28. Analytics Data

Operational databases should not be overloaded with heavy analytical queries.

A future analytics architecture may use:

```text
Operational Databases
        │
        ▼
Events
        │
        ▼
Analytics Pipeline
        │
        ▼
Analytics Database
        │
        ▼
Dashboards
```

Example:

```text
Order Completed
       │
       ▼
ORDER_COMPLETED Event
       │
       ▼
Analytics Service
       │
       ▼
Sales Reports
```

---

# 29. Database Scalability

The database architecture should support future growth.

Possible scaling strategies include:

* Index optimization
* Read replicas
* Database partitioning
* Caching
* Connection pooling
* Service-specific databases
* Data archiving

Example:

```text
Application
     │
     ▼
Database Connection Pool
     │
     ├──▶ Primary Database
     │
     └──▶ Read Replica
```

---

# 30. Database Architectural Principles

The TradePulse database architecture follows these principles:

### 1. Data Ownership

Each service owns its domain data.

### 2. Data Integrity

Critical data must remain accurate and consistent.

### 3. Separation of Concerns

Product data and inventory data are separate.

### 4. Security

Sensitive data must be properly protected.

### 5. Scalability

The database architecture must support future growth.

### 6. Traceability

Important operations should be auditable.

### 7. Resilience

The system should support backup and recovery.

### 8. Performance

Frequently accessed data should be efficiently indexed and cached.

---

# 31. Summary

TradePulse uses a domain-oriented database architecture designed to support a distributed smart retail platform.

The major database domains include:

* Identity
* Product Catalog
* Retailers and Shops
* Inventory
* Orders
* Payments
* Delivery
* Reviews
* Promotions
* Notifications
* Analytics

The system separates product catalog data from retailer inventory data, allowing multiple shops to sell the same product while maintaining independent prices, quantities, and availability.

As the platform evolves toward a larger microservices architecture, each service should own its domain data and communicate with other services through APIs and events rather than directly accessing another service's database.
