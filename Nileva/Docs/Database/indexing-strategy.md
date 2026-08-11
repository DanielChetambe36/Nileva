# TradePulse Database Indexing Strategy

## 1. Purpose

This document defines the indexing strategy for the TradePulse Smart Retail Platform.

Indexes are used to improve database performance for:

* Product search
* Category browsing
* Shop discovery
* Inventory lookups
* Order history
* Payment verification
* Delivery tracking
* Notifications
* Analytics queries

Indexes should be designed based on actual query patterns rather than added indiscriminately.

---

# 2. What Is a Database Index?

An index is a data structure that allows the database to find records more efficiently.

Without an index:

```text id="3d7r8k"
Query
  │
  ▼
Scan every row
  │
  ▼
Find matching records
```

With an index:

```text id="2uwb5q"
Query
  │
  ▼
Search index
  │
  ▼
Locate matching rows
```

Example:

```sql id="9s7j32"
SELECT *
FROM products
WHERE sku = 'SKU-1001';
```

If `sku` is indexed, PostgreSQL can locate the product much faster.

---

# 3. General Indexing Principles

Indexes should be created for columns frequently used in:

* `WHERE` clauses
* `JOIN` conditions
* `ORDER BY` clauses
* `GROUP BY` clauses
* Unique lookups
* Foreign key lookups

However, indexes also have costs.

Every index:

* Consumes storage
* Slows down writes
* Must be updated when data changes

Therefore:

> Do not create indexes on every column.

---

# 4. Index Naming Convention

All indexes should follow:

```text id="5ld9ms"
idx_<table>_<column>
```

Example:

```text id="vl0s5q"
idx_products_sku
idx_products_category_id
idx_orders_customer_id
```

For multiple columns:

```text id="t75gnv"
idx_inventory_shop_product
```

For unique indexes:

```text id="pyqxyy"
uk_users_email
uk_products_sku
```

---

# 5. Primary Key Indexes

PostgreSQL automatically creates an index for primary keys.

Example:

```sql id="z21l5c"
CREATE TABLE products (
    id UUID PRIMARY KEY
);
```

PostgreSQL automatically creates an index equivalent to:

```text id="f2fq6s"
products_pkey
```

Therefore, do not manually create another index on the same primary key.

---

# 6. Unique Column Indexes

Unique constraints automatically create indexes.

Example:

```sql id="e5x8ki"
email VARCHAR(255) UNIQUE
```

This automatically supports efficient lookup:

```sql id="4v6x8b"
SELECT *
FROM users
WHERE email = 'user@example.com';
```

Recommended unique fields include:

```text id="j9s20j"
users.email
users.phone_number
products.sku
products.barcode
payments.transaction_reference
```

---

# 7. User Service Indexing

Database:

```text id="c7yjz8"
user_db
```

## 7.1 Users

Recommended indexes:

```sql id="8y1ef6"
CREATE UNIQUE INDEX uk_users_email
ON users(email);
```

```sql id="mt0f5h"
CREATE INDEX idx_users_status
ON users(status);
```

Useful queries:

```sql id="5s8hbe"
SELECT *
FROM users
WHERE email = ?;
```

```sql id="jdqj7d"
SELECT *
FROM users
WHERE status = 'ACTIVE';
```

---

## 7.2 Refresh Tokens

Recommended:

```sql id="a5ehp6"
CREATE INDEX idx_refresh_tokens_user_id
ON refresh_tokens(user_id);
```

```sql id="4pjpvi"
CREATE INDEX idx_refresh_tokens_expires_at
ON refresh_tokens(expires_at);
```

These support:

* User session lookup
* Expired token cleanup

---

# 8. Product Service Indexing

Product search is one of the most important performance areas in TradePulse.

Database:

```text id="l1x5kc"
product_db
```

---

## 8.1 Products

Recommended indexes:

```sql id="b4e8ic"
CREATE UNIQUE INDEX uk_products_sku
ON products(sku);
```

```sql id="h0i2c9"
CREATE UNIQUE INDEX uk_products_barcode
ON products(barcode);
```

```sql id="kq7zcm"
CREATE INDEX idx_products_category_id
ON products(category_id);
```

```sql id="h8msli"
CREATE INDEX idx_products_brand_id
ON products(brand_id);
```

```sql id="z5gk6b"
CREATE INDEX idx_products_producer_id
ON products(producer_id);
```

---

# 9. Product Name Search

A normal B-tree index is useful for exact matches and prefix searches.

Example:

```sql id="8fcg22"
CREATE INDEX idx_products_name
ON products(name);
```

However, for large-scale product search, TradePulse may use PostgreSQL full-text search.

Example:

```sql id="3lpm5s"
CREATE INDEX idx_products_search
ON products
USING GIN (
    to_tsvector('english', name || ' ' || description)
);
```

This can support:

```text id="kmt8cg"
"cooking oil"
```

or:

```text id="8y4khf"
"wireless headphones"
```

---

# 10. Product Search Strategy

TradePulse product search may use multiple search approaches.

```text id="0m3n7r"
User Search
     │
     ▼
Search API
     │
     ├── Exact SKU Search
     │
     ├── Barcode Search
     │
     ├── Full-Text Search
     │
     ├── Category Filter
     │
     └── Brand Filter
```

Different indexes support different search paths.

---

# 11. Category Indexing

Categories may be hierarchical.

Example:

```text id="g5x4q8"
Food
 └── Beverages
      └── Soft Drinks
```

Recommended:

```sql id="7z0dgt"
CREATE INDEX idx_categories_parent_id
ON categories(parent_id);
```

This supports:

```sql id="v98m6d"
SELECT *
FROM categories
WHERE parent_id = ?;
```

---

# 12. Product Variants

Recommended:

```sql id="k2j2on"
CREATE INDEX idx_product_variants_product_id
ON product_variants(product_id);
```

This supports:

```sql id="g6i7af"
SELECT *
FROM product_variants
WHERE product_id = ?;
```

---

# 13. Inventory Service Indexing

Database:

```text id="h66d3w"
inventory_db
```

Inventory is frequently accessed by:

* Shop
* Product
* Availability
* Stock status

---

## 13.1 Composite Inventory Index

The most important index is:

```sql id="p4y1zz"
CREATE UNIQUE INDEX uk_inventory_shop_product
ON inventory(shop_id, product_id);
```

This supports:

```text id="dhq7s4"
Shop
 +
Product
```

and prevents duplicate inventory entries.

---

## 13.2 Shop Inventory Queries

Example:

```sql id="0d52sl"
SELECT *
FROM inventory
WHERE shop_id = ?;
```

Index:

```sql id="yq8zqs"
CREATE INDEX idx_inventory_shop_id
ON inventory(shop_id);
```

---

## 13.3 Product Availability Across Shops

Example:

```sql id="x8pj2k"
SELECT *
FROM inventory
WHERE product_id = ?
AND quantity > 0;
```

Recommended:

```sql id="o7cw6g"
CREATE INDEX idx_inventory_product_quantity
ON inventory(product_id, quantity);
```

---

## 13.4 Low Stock Queries

Example:

```sql id="r8s5hz"
SELECT *
FROM inventory
WHERE quantity <= reorder_level;
```

A partial index may be useful for active low-stock records.

Example:

```sql id="7c1f4s"
CREATE INDEX idx_inventory_low_stock
ON inventory(quantity)
WHERE quantity <= reorder_level;
```

The exact strategy should be validated using query performance testing.

---

# 14. Shop Service Indexing

Database:

```text id="0h2h2f"
shop_db
```

Important search areas include:

* Shop owner
* Shop status
* Location
* Geographic proximity

---

## 14.1 Shop Owner

```sql id="g1h1z4"
CREATE INDEX idx_shops_owner_id
ON shops(owner_id);
```

Useful for:

```text id="z8sxqq"
Show all shops owned by a retailer
```

---

## 14.2 Shop Status

```sql id="9tdw7j"
CREATE INDEX idx_shops_status
ON shops(status);
```

Useful for:

```text id="3uv9nm"
Show only ACTIVE shops
```

---

# 15. Geographic Indexing

TradePulse supports shop discovery based on location.

Example:

```text id="q6k5d7"
Find shops near the customer
```

Latitude and longitude columns may be used:

```text id="z76vph"
latitude
longitude
```

For basic systems, a composite index may be used:

```sql id="1f0r5e"
CREATE INDEX idx_shops_location
ON shops(latitude, longitude);
```

However, for advanced geographic queries, PostGIS is recommended.

Example conceptual query:

```text id="9znjjf"
Find shops within 5 kilometers
```

A spatial index can support:

* Distance calculations
* Nearby shops
* Courier tracking
* Delivery zones

---

# 16. Order Service Indexing

Database:

```text id="9p2p5b"
order_db
```

Orders are commonly queried by:

* Customer
* Status
* Date
* Order number

---

## 16.1 Customer Orders

```sql id="j5l0xu"
CREATE INDEX idx_orders_customer_id
ON orders(customer_id);
```

Example:

```sql id="uvqrrd"
SELECT *
FROM orders
WHERE customer_id = ?
ORDER BY created_at DESC;
```

A composite index may be better:

```sql id="nj1z5f"
CREATE INDEX idx_orders_customer_created
ON orders(customer_id, created_at DESC);
```

---

## 16.2 Order Status

```sql id="9knkxi"
CREATE INDEX idx_orders_status
ON orders(status);
```

Useful for:

```text id="g2r8dr"
Pending orders
Processing orders
Orders awaiting delivery
```

---

## 16.3 Date-Based Queries

For reporting:

```sql id="x6v2qc"
SELECT *
FROM orders
WHERE created_at >= ?
AND created_at < ?;
```

A timestamp index may help:

```sql id="d3xv3j"
CREATE INDEX idx_orders_created_at
ON orders(created_at);
```

---

# 17. Order Items Indexing

Recommended:

```sql id="1hnk3t"
CREATE INDEX idx_order_items_order_id
ON order_items(order_id);
```

This supports:

```text id="ql8yrb"
Load all items in an order
```

For product performance analysis:

```sql id="l4t6x7"
CREATE INDEX idx_order_items_product_id
ON order_items(product_id);
```

For shop-level sales:

```sql id="z0llfm"
CREATE INDEX idx_order_items_shop_id
ON order_items(shop_id);
```

---

# 18. Payment Service Indexing

Database:

```text id="2j69b4"
payment_db
```

Recommended:

```sql id="3b9uyt"
CREATE INDEX idx_payments_order_id
ON payments(order_id);
```

```sql id="v1yifh"
CREATE INDEX idx_payments_customer_id
ON payments(customer_id);
```

```sql id="q5l2o4"
CREATE UNIQUE INDEX uk_payments_transaction_reference
ON payments(transaction_reference);
```

This is especially important for preventing duplicate payment processing.

---

# 19. Courier Service Indexing

Database:

```text id="t4e2jf"
courier_db
```

Recommended:

```sql id="0nx2fl"
CREATE INDEX idx_deliveries_order_id
ON deliveries(order_id);
```

```sql id="6y2cmf"
CREATE INDEX idx_deliveries_courier_id
ON deliveries(courier_id);
```

```sql id="l2esak"
CREATE INDEX idx_deliveries_status
ON deliveries(status);
```

Useful for:

```text id="s4u3ma"
Find all active deliveries
Find deliveries assigned to a courier
Find delivery for an order
```

---

# 20. Notification Service Indexing

Database:

```text id="7av83p"
notification_db
```

Notifications are frequently loaded by user.

Recommended:

```sql id="6g4xqb"
CREATE INDEX idx_notifications_user_id
ON notifications(user_id);
```

For unread notifications:

```sql id="n9j1qh"
CREATE INDEX idx_notifications_unread
ON notifications(user_id, is_read);
```

Example:

```sql id="i9um9v"
SELECT *
FROM notifications
WHERE user_id = ?
AND is_read = FALSE
ORDER BY created_at DESC;
```

---

# 21. Composite Indexes

Composite indexes contain multiple columns.

Example:

```sql id="y9iz81"
CREATE INDEX idx_inventory_shop_status
ON inventory(shop_id, status);
```

The order of columns matters.

For:

```text id="d8t84u"
WHERE shop_id = ?
AND status = ?
```

the index can be highly effective.

---

# 22. Column Order in Composite Indexes

Consider:

```sql id="0yj5gg"
CREATE INDEX idx_orders_customer_status_created
ON orders(customer_id, status, created_at DESC);
```

This is most useful for queries that begin with:

```text id="d3fsrq"
customer_id
```

For example:

```sql id="qg0v4u"
WHERE customer_id = ?
AND status = ?
```

The general principle is:

> Put the most selective and frequently filtered columns toward the beginning of the index, based on actual query patterns.

---

# 23. Partial Indexes

A partial index only indexes rows that match a condition.

Example:

```sql id="e4nhyr"
CREATE INDEX idx_active_products
ON products(name)
WHERE status = 'ACTIVE';
```

This is useful when:

* A table contains many inactive records
* Queries mostly target active records

Example:

```sql id="e0b1x1"
CREATE INDEX idx_pending_orders
ON orders(created_at)
WHERE status = 'PENDING';
```

---

# 24. Full-Text Search Indexes

For advanced product search, PostgreSQL GIN indexes may be used.

Example:

```sql id="2xq2t0"
CREATE INDEX idx_products_full_text
ON products
USING GIN (
    to_tsvector(
        'english',
        coalesce(name, '') || ' ' ||
        coalesce(description, '')
    )
);
```

This supports full-text search.

For example:

```text id="c4u1a6"
wireless bluetooth headphones
```

---

# 25. Trigram Search

For typo-tolerant or partial matching, PostgreSQL's `pg_trgm` extension may be used.

Example:

```sql id="j1b2g5"
CREATE EXTENSION IF NOT EXISTS pg_trgm;
```

Then:

```sql id="p0iwc3"
CREATE INDEX idx_products_name_trgm
ON products
USING GIN (name gin_trgm_ops);
```

This can help with searches such as:

```text id="c2h54p"
User searches:
"headphons"

Actual:
"headphones"
```

This should be introduced based on actual search requirements.

---

# 26. Indexes and Write Performance

Indexes improve reads but increase write costs.

When a record is inserted:

```text id="t0jv86"
INSERT
  │
  ├── Update Table
  │
  ├── Update Index 1
  │
  ├── Update Index 2
  │
  └── Update Index 3
```

Therefore, heavily written tables should avoid unnecessary indexes.

This is particularly important for:

* Inventory
* Stock movements
* Order events
* Notifications
* Analytics event tables

---

# 27. Indexes and Foreign Keys

Foreign key columns should usually be indexed.

Example:

```sql id="o3y7fd"
CREATE INDEX idx_order_items_order_id
ON order_items(order_id);
```

This improves:

* Joins
* Parent-child lookups
* Deletes and updates involving relationships

---

# 28. Query Analysis

Indexes should be evaluated using PostgreSQL query analysis tools.

Example:

```sql id="z2f5iq"
EXPLAIN ANALYZE
SELECT *
FROM products
WHERE category_id = 'category-id';
```

The output helps determine whether PostgreSQL uses:

```text id="4q2p4k"
Index Scan
```

or:

```text id="t4v4f3"
Sequential Scan
```

---

# 29. Sequential Scans

A sequential scan is not always bad.

For small tables, PostgreSQL may correctly choose:

```text id="krq5ja"
Sequential Scan
```

because using an index may be slower.

Therefore:

> Do not assume every sequential scan requires an index.

Always measure actual query performance.

---

# 30. Index Maintenance

Indexes require maintenance.

Monitor:

* Index size
* Query performance
* Index usage
* Duplicate indexes
* Unused indexes

Unused indexes should be reviewed before removal.

---

# 31. Avoiding Duplicate Indexes

Avoid creating multiple indexes that serve the same purpose.

Example:

```text id="76q0ec"
idx_products_category_id
idx_products_category
```

If both index the same column, one may be unnecessary.

Keep the indexing strategy documented.

---

# 32. Indexing Strategy by Domain

| Domain        | Primary Query             | Recommended Index            |
| ------------- | ------------------------- | ---------------------------- |
| Users         | Email lookup              | Unique email index           |
| Products      | SKU lookup                | Unique SKU index             |
| Products      | Category browsing         | Category index               |
| Products      | Search                    | Full-text/GIN index          |
| Inventory     | Shop product              | Composite shop/product index |
| Shops         | Owner lookup              | Owner index                  |
| Shops         | Nearby shops              | Spatial index                |
| Orders        | Customer history          | Customer + created_at        |
| Payments      | Transaction verification  | Unique transaction reference |
| Deliveries    | Courier assignments       | Courier ID                   |
| Notifications | User unread notifications | User + is_read               |

---

# 33. Recommended Indexing Workflow

```text id="3u6v3s"
1. Identify frequent queries
        ↓
2. Analyze query execution
        ↓
3. Create index if justified
        ↓
4. Test performance
        ↓
5. Monitor production usage
        ↓
6. Remove unused indexes
```

---

# 34. Indexing Checklist

Before adding an index:

```text id="h0bxj5"
[ ] Is the column frequently queried?
[ ] Is it used in WHERE conditions?
[ ] Is it used in JOIN conditions?
[ ] Is it used in ORDER BY?
[ ] Is the table large enough to benefit?
[ ] Does a similar index already exist?
[ ] Will the index increase write overhead?
[ ] Has the query been analyzed?
```

---

# 35. Summary

TradePulse indexing follows these principles:

```text id="m2ipiq"
Measure query patterns
        │
        ▼
Index frequently accessed data
        │
        ▼
Use composite indexes carefully
        │
        ▼
Use specialized indexes for search
        │
        ▼
Monitor index performance
        │
        ▼
Remove unnecessary indexes
```

The most important rule is:

> Create indexes based on actual query patterns and measured performance, not simply because a column exists.

The TradePulse indexing strategy should evolve as the platform grows and as real-world query patterns become available.
