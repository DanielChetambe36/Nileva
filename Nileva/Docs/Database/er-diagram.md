# TradePulse Entity Relationship Diagram

## 1. Overview

This document describes the logical data relationships within the TradePulse Smart Retail Platform.

TradePulse uses a microservices architecture in which each service owns and manages its own data. Therefore, this ER diagram represents the **logical relationships between business entities across the platform**, rather than implying that all entities exist inside one physical database.

The primary database technology is PostgreSQL.

The major business domains represented in this document are:

* Identity and access management
* Shops and retailers
* Product catalog
* Inventory
* Orders and checkout
* Payments
* Courier and delivery
* Notifications
* Auto billing
* Analytics

---

## 2. Database Architecture

TradePulse follows a **database-per-service** approach.

```text
                         ┌────────────────────┐
                         │    API Gateway      │
                         └─────────┬──────────┘
                                   │
        ┌──────────────────────────┼──────────────────────────┐
        │                          │                          │
        ▼                          ▼                          ▼
┌───────────────┐          ┌───────────────┐          ┌───────────────┐
│ User Service  │          │ Product       │          │ Shop Service  │
│               │          │ Service       │          │               │
│ User Database │          │ Product DB    │          │ Shop DB       │
└───────────────┘          └───────────────┘          └───────────────┘
        │                          │                          │
        └───────────────┬──────────┴──────────┬───────────────┘
                        │                     │
                        ▼                     ▼
                ┌───────────────┐     ┌───────────────┐
                │ Inventory     │     │ Order Service │
                │ Service       │     │               │
                │ Inventory DB  │     │ Order DB      │
                └───────────────┘     └───────┬───────┘
                                              │
                         ┌────────────────────┼────────────────────┐
                         │                    │                    │
                         ▼                    ▼                    ▼
                  ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
                  │ Payment       │   │ Courier       │   │ Notification  │
                  │ Service       │   │ Service       │   │ Service       │
                  │ Payment DB    │   │ Courier DB    │   │ Notification DB│
                  └───────────────┘   └───────────────┘   └───────────────┘

                                  ┌──────────────────┐
                                  │ Auto Billing     │
                                  │ Service          │
                                  │ Billing DB       │
                                  └──────────────────┘

                                  ┌──────────────────┐
                                  │ Analytics        │
                                  │ Service          │
                                  │ Analytics DB     │
                                  └──────────────────┘
```

Services communicate through:

* REST APIs for synchronous operations
* Kafka events for asynchronous communication
* API Gateway for external client access

---

# 3. Logical Entity Relationship Diagram

The following diagram represents the logical relationships between the main TradePulse business entities.

```mermaid
erDiagram

    USER ||--o{ USER_ROLE : has
    ROLE ||--o{ USER_ROLE : assigned_to

    USER ||--o{ SHOP : owns
    USER ||--o{ ORDER : places
    USER ||--o{ REVIEW : writes
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ BILLING_ACCOUNT : owns

    PRODUCER ||--o{ PRODUCT : creates
    CATEGORY ||--o{ PRODUCT : classifies
    BRAND ||--o{ PRODUCT : identifies

    SHOP ||--o{ INVENTORY : contains
    PRODUCT ||--o{ INVENTORY : stocked_as

    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : purchased_as
    SHOP ||--o{ ORDER_ITEM : fulfills

    ORDER ||--o{ PAYMENT : has
    ORDER ||--o| DELIVERY : requires

    COURIER ||--o{ DELIVERY : handles
    DELIVERY ||--o{ DELIVERY_STATUS : tracks

    PRODUCT ||--o{ REVIEW : receives

    BILLING_ACCOUNT ||--o{ SUBSCRIPTION : has
    BILLING_ACCOUNT ||--o{ BILLING_TRANSACTION : generates

    USER {
        UUID id PK
        string first_name
        string last_name
        string email UK
        string password_hash
        string status
        timestamp created_at
        timestamp updated_at
    }

    ROLE {
        UUID id PK
        string name UK
        string description
    }

    USER_ROLE {
        UUID user_id PK, FK
        UUID role_id PK, FK
    }

    PRODUCER {
        UUID id PK
        UUID user_id FK
        string company_name
        string status
    }

    CATEGORY {
        UUID id PK
        UUID parent_id FK
        string name
        string status
    }

    BRAND {
        UUID id PK
        string name UK
        string description
    }

    PRODUCT {
        UUID id PK
        UUID producer_id FK
        UUID category_id FK
        UUID brand_id FK
        string name
        string sku UK
        string description
        string status
        timestamp created_at
    }

    SHOP {
        UUID id PK
        UUID owner_id FK
        string name
        string location
        decimal latitude
        decimal longitude
        string status
    }

    INVENTORY {
        UUID id PK
        UUID shop_id FK
        UUID product_id FK
        integer quantity
        decimal selling_price
        integer reorder_level
        string status
        timestamp updated_at
    }

    ORDER {
        UUID id PK
        UUID customer_id FK
        decimal subtotal
        decimal shipping_fee
        decimal tax
        decimal total_amount
        string status
        timestamp created_at
    }

    ORDER_ITEM {
        UUID id PK
        UUID order_id FK
        UUID product_id FK
        UUID shop_id FK
        integer quantity
        decimal unit_price
        decimal subtotal
    }

    PAYMENT {
        UUID id PK
        UUID order_id FK
        decimal amount
        string payment_method
        string transaction_reference
        string status
        timestamp paid_at
    }

    COURIER {
        UUID id PK
        UUID user_id FK
        string vehicle_type
        string status
    }

    DELIVERY {
        UUID id PK
        UUID order_id FK
        UUID courier_id FK
        string delivery_address
        string status
        timestamp estimated_delivery_time
    }

    DELIVERY_STATUS {
        UUID id PK
        UUID delivery_id FK
        string status
        string location
        timestamp recorded_at
    }

    REVIEW {
        UUID id PK
        UUID user_id FK
        UUID product_id FK
        integer rating
        text comment
        timestamp created_at
    }

    NOTIFICATION {
        UUID id PK
        UUID user_id FK
        string type
        string title
        text message
        boolean is_read
        timestamp created_at
    }

    BILLING_ACCOUNT {
        UUID id PK
        UUID user_id FK
        string billing_status
        string billing_cycle
        timestamp created_at
    }

    SUBSCRIPTION {
        UUID id PK
        UUID billing_account_id FK
        string plan
        decimal amount
        string status
        timestamp start_date
        timestamp end_date
    }

    BILLING_TRANSACTION {
        UUID id PK
        UUID billing_account_id FK
        decimal amount
        string transaction_type
        string status
        timestamp created_at
    }
```

---

# 4. Core Entity Relationships

## 4.1 Users and Roles

A user may have one or more roles.

```text
USER 1 ──────────── * USER_ROLE * ──────────── 1 ROLE
```

Examples of platform roles include:

* ADMIN
* CUSTOMER
* RETAILER
* PRODUCER
* COURIER

This allows a user to have multiple permissions and platform responsibilities.

---

## 4.2 Users and Shops

A retailer can own one or more shops.

```text
USER 1 ─────────────────── * SHOP
```

A shop represents a physical or virtual retail location.

A shop may contain:

* Name
* Location
* Contact information
* Operating status
* Geographic coordinates

---

## 4.3 Producers and Products

A producer creates and manages product information.

```text
PRODUCER 1 ─────────────────── * PRODUCT
```

The producer is responsible for the master product catalog.

The product catalog may contain:

* Product name
* SKU
* Description
* Brand
* Category
* Images
* Product specifications
* Certificates
* Producer information

---

## 4.4 Categories and Products

A category can contain many products.

```text
CATEGORY 1 ─────────────────── * PRODUCT
```

Categories may support hierarchical structures.

Example:

```text
Beverages
└── Soft Drinks
    └── Carbonated Drinks
```

This is represented by:

```text
CATEGORY 1 ─────────── * CATEGORY
```

through the `parent_id` relationship.

---

## 4.5 Shops and Inventory

A shop can stock many products.

A product can be available in many shops.

Therefore, this is a many-to-many relationship resolved through the `INVENTORY` entity.

```text
SHOP 1 ─────────── * INVENTORY * ─────────── 1 PRODUCT
```

The `INVENTORY` entity stores shop-specific information such as:

* Quantity
* Selling price
* Reorder level
* Availability
* Stock status

This separation is important because the master product catalog and retailer inventory are different concepts.

### Example

```text
PRODUCT
└── Coca-Cola 500ml
    ├── Shop A → KES 70 → 20 units
    ├── Shop B → KES 75 → 50 units
    └── Shop C → KES 68 → 10 units
```

---

## 4.6 Orders and Order Items

An order contains one or more order items.

```text
ORDER 1 ─────────────────── * ORDER_ITEM
```

Each order item represents a specific product purchased by the customer.

An order item stores:

* Product
* Shop fulfilling the item
* Quantity
* Unit price
* Subtotal

This structure supports TradePulse's multi-shop checkout model.

```text
ORDER
├── ORDER_ITEM → PRODUCT A → SHOP A
├── ORDER_ITEM → PRODUCT B → SHOP B
└── ORDER_ITEM → PRODUCT C → SHOP C
```

---

## 4.7 Orders and Payments

An order may have one or more payment records.

```text
ORDER 1 ─────────────────── * PAYMENT
```

This supports:

* Payment retries
* Failed payments
* Partial payment scenarios
* Multiple payment transactions

Payment records may contain:

* Payment method
* Transaction reference
* Amount
* Payment status
* Payment provider information

---

## 4.8 Orders and Delivery

An order may require delivery.

```text
ORDER 1 ─────────────────── 0..1 DELIVERY
```

A delivery may be assigned to a courier.

```text
COURIER 1 ─────────────────── * DELIVERY
```

The delivery service manages:

* Courier assignment
* Delivery address
* Delivery status
* Estimated delivery time
* Delivery tracking

---

## 4.9 Delivery Tracking

A delivery can have multiple status records.

```text
DELIVERY 1 ─────────────────── * DELIVERY_STATUS
```

Example:

```text
PENDING
    ↓
ASSIGNED
    ↓
PICKED_UP
    ↓
IN_TRANSIT
    ↓
DELIVERED
```

Each status record provides a historical record of the delivery lifecycle.

---

## 4.10 Products and Reviews

A product can receive multiple reviews.

A user can write multiple reviews.

```text
USER 1 ─────────── * REVIEW * ─────────── 1 PRODUCT
```

A review contains:

* Rating
* Comment
* User
* Product
* Creation timestamp

The review system can later support:

* Verified purchase reviews
* Review moderation
* Review images
* Helpful votes

---

## 4.11 Users and Notifications

A user may receive multiple notifications.

```text
USER 1 ─────────────────── * NOTIFICATION
```

Notifications may be generated by:

* Order events
* Payment events
* Delivery events
* Inventory alerts
* Promotional campaigns
* System events

Example:

```text
ORDER_CREATED
       ↓
Notification Service
       ↓
Customer Notification
```

---

## 4.12 Users and Billing

A user may have a billing account.

```text
USER 1 ─────────────────── 0..1 BILLING_ACCOUNT
```

A billing account may have multiple subscriptions.

```text
BILLING_ACCOUNT 1 ─────────────────── * SUBSCRIPTION
```

A billing account may also have multiple billing transactions.

```text
BILLING_ACCOUNT 1 ─────────────────── * BILLING_TRANSACTION
```

The Auto Billing Service may support:

* Subscription billing
* Platform service fees
* Retailer subscription plans
* Producer subscription plans
* Commission calculations
* Recurring payments
* Billing history

---

# 5. Microservice Data Ownership

The following table shows the logical ownership of major entities.

| Service              | Primary Entities                                 |
| -------------------- | ------------------------------------------------ |
| User Service         | User, Role, UserRole                             |
| Product Service      | Product, Category, Brand, Producer               |
| Shop Service         | Shop                                             |
| Inventory Service    | Inventory, StockMovement                         |
| Order Service        | Order, OrderItem                                 |
| Payment Service      | Payment, Transaction                             |
| Courier Service      | Courier, Delivery, DeliveryStatus                |
| Notification Service | Notification                                     |
| Auto Billing Service | BillingAccount, Subscription, BillingTransaction |
| Analytics Service    | Reporting and analytical data                    |

Each service is responsible for its own data and database.

---

# 6. Cross-Service Relationships

Because TradePulse uses microservices, relationships between services are not implemented as traditional database foreign keys.

For example:

```text
Order Service
    order.customer_id
            │
            │ User ID
            ▼
User Service
    user.id
```

The `customer_id` value is a reference to an entity owned by another service.

The relationship is maintained through:

* Stable UUID identifiers
* REST APIs
* Kafka events
* Service contracts

---

# 7. Event-Based Data Relationships

Some relationships are maintained through domain events.

Example order lifecycle:

```text
Customer
    │
    ▼
Order Service
    │
    │ OrderCreatedEvent
    ▼
Kafka
    │
    ├──────────────► Payment Service
    │
    ├──────────────► Inventory Service
    │
    ├──────────────► Notification Service
    │
    └──────────────► Analytics Service
```

Example payment lifecycle:

```text
Payment Service
      │
      │ PaymentCompletedEvent
      ▼
     Kafka
      │
      ├──────────────► Order Service
      ├──────────────► Notification Service
      ├──────────────► Auto Billing Service
      └──────────────► Analytics Service
```

Example inventory lifecycle:

```text
Inventory Service
      │
      │ StockUpdatedEvent
      ▼
     Kafka
      │
      ├──────────────► Product Service
      ├──────────────► Analytics Service
      └──────────────► Notification Service
```

---

# 8. Important Database Design Principles

## 8.1 Service-Owned Data

Each microservice owns its database schema and controls access to its data.

Other services should not directly access another service's database.

---

## 8.2 UUID Identifiers

Entities should use UUIDs as primary identifiers.

Example:

```text
id UUID PRIMARY KEY
```

UUIDs are useful because they:

* Avoid sequential ID collisions between services
* Work well in distributed systems
* Can be generated independently by services

---

## 8.3 No Cross-Service Foreign Keys

Foreign keys should only be used within the same service database.

For example:

```text
Order Service
─────────────
orders
order_items
```

can have local foreign keys.

However:

```text
orders.customer_id
```

should not have a physical foreign key pointing directly to the User Service database.

---

## 8.4 Historical Data Preservation

Business records such as:

* Orders
* Payments
* Billing transactions
* Delivery history

should not be permanently deleted when they are part of historical business records.

Instead, records should generally be:

* Archived
* Marked inactive
* Soft deleted where appropriate

---

# 9. Summary

The TradePulse database model is centered around the following business flow:

```text
USER
 │
 ├──────────────► SHOP
 │                   │
 │                   ▼
 │              INVENTORY
 │                   │
 │                   ▼
 │                PRODUCT
 │                   ▲
 │                   │
 │               PRODUCER
 │
 └──────────────► ORDER
                     │
          ┌──────────┼──────────┐
          ▼          ▼          ▼
       PAYMENT    DELIVERY   ORDER_ITEM
                                  │
                                  ▼
                              PRODUCT

ORDER
 │
 ├──────────────► NOTIFICATION
 │
 ├──────────────► ANALYTICS
 │
 └──────────────► BILLING
```

This document represents the logical data model of the TradePulse Smart Retail Platform.

The physical implementation is distributed across multiple service-owned PostgreSQL databases and coordinated through REST APIs and Kafka-based domain events.
