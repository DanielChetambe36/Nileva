# TradePulse Database Migrations

## 1. Purpose

This document defines the database migration strategy for the TradePulse Smart Retail Platform.

Database migrations are used to:

* Create database tables
* Modify existing tables
* Add or remove columns
* Add indexes
* Add constraints
* Insert reference data
* Modify database structures safely across environments

Because TradePulse uses a microservices architecture, each service manages its own database migrations.

---

# 2. Migration Architecture

Each microservice owns its database and migration history.

```text
User Service
     │
     ▼
 user_db
     │
     ▼
 migrations

Product Service
     │
     ▼
 product_db
     │
     ▼
 migrations

Inventory Service
     │
     ▼
 inventory_db
     │
     ▼
 migrations
```

A migration belongs to the service that owns the data.

For example:

```text
Product Service
    │
    ├── products
    ├── categories
    ├── brands
    │
    └── product migrations
```

The Inventory Service must not modify the Product Service database directly.

---

# 3. Recommended Migration Tool

TradePulse Spring Boot microservices should use a database migration tool.

Recommended options:

* Flyway
* Liquibase

The preferred tool for TradePulse is:

```text
Flyway
```

Flyway is recommended because it provides:

* Simple SQL-based migrations
* Version tracking
* Automatic migration execution
* Spring Boot integration
* Migration validation
* Environment consistency

---

# 4. Migration File Structure

Each microservice should store migration files within its source code.

Recommended structure:

```text
src/
└── main/
    └── resources/
        └── db/
            └── migration/
                ├── V1__create_users_table.sql
                ├── V2__create_roles_table.sql
                ├── V3__create_user_roles_table.sql
                └── V4__add_phone_number_to_users.sql
```

For example:

```text
user-service/
└── src/
    └── main/
        └── resources/
            └── db/
                └── migration/
                    ├── V1__create_users_table.sql
                    ├── V2__create_roles_table.sql
                    └── V3__create_refresh_tokens_table.sql
```

---

# 5. Migration Naming Convention

Migration files must follow:

```text
V<version>__<description>.sql
```

Example:

```text
V1__create_users_table.sql
```

The structure is:

```text
V1
│
└── Version

__
│
└── Separator

create_users_table
│
└── Description

.sql
│
└── File extension
```

---

# 6. Version Numbers

Migration versions must be unique and sequential where practical.

Example:

```text
V1__create_users_table.sql
V2__create_roles_table.sql
V3__create_user_roles_table.sql
V4__add_phone_number_to_users.sql
```

Never reuse an existing migration version.

Incorrect:

```text
V3__another_change.sql
```

if `V3` has already been executed.

---

# 7. Migration Immutability

Once a migration has been executed in a shared environment, it must not be modified.

Example:

```text
V1__create_users_table.sql
```

After execution:

```text
DO NOT MODIFY
```

If a correction is required, create a new migration.

Example:

```text
V1__create_users_table.sql
V2__add_phone_number_to_users.sql
V3__fix_user_status_constraint.sql
```

This preserves the complete history of database changes.

---

# 8. Initial Migration

The first migration should create the initial database structure.

Example:

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    status VARCHAR(30) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

File:

```text
V1__create_users_table.sql
```

---

# 9. Adding a New Table

When adding a new table, create a new migration.

Example:

```text
V5__create_refresh_tokens_table.sql
```

Migration:

```sql
CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TIMESTAMPTZ NOT NULL,
    revoked_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

# 10. Adding a New Column

Never manually modify a production table without a migration.

Incorrect:

```sql
ALTER TABLE users
ADD COLUMN phone_number VARCHAR(30);
```

without recording it in the migration system.

Correct:

```text
V6__add_phone_number_to_users.sql
```

```sql
ALTER TABLE users
ADD COLUMN phone_number VARCHAR(30);
```

---

# 11. Removing a Column

Removing columns can be dangerous.

Before removing a column:

1. Confirm that the application no longer uses it.
2. Confirm that no reports depend on it.
3. Confirm that no other service depends on the data.
4. Create a migration.
5. Test the migration.

Example:

```text
V7__remove_legacy_username.sql
```

```sql
ALTER TABLE users
DROP COLUMN username;
```

---

# 12. Changing a Column

Column changes should be handled carefully.

Example:

```text
V8__increase_product_name_length.sql
```

```sql
ALTER TABLE products
ALTER COLUMN name TYPE VARCHAR(255);
```

Before changing a column, verify:

* Existing data compatibility
* Application compatibility
* Index compatibility
* API compatibility

---

# 13. Adding Indexes

Indexes should be created through migrations.

Example:

```text
V9__add_products_name_index.sql
```

```sql
CREATE INDEX idx_products_name
ON products(name);
```

For large production tables, index creation may need special consideration to reduce locking.

---

# 14. Adding Constraints

Constraints should also be managed through migrations.

Example:

```text
V10__add_inventory_quantity_constraint.sql
```

```sql
ALTER TABLE inventory
ADD CONSTRAINT chk_inventory_quantity
CHECK (quantity >= 0);
```

---

# 15. Reference Data

Reference data may be inserted through migrations.

Example:

```text
V11__insert_default_roles.sql
```

```sql
INSERT INTO roles (id, name, description)
VALUES
    ('00000000-0000-0000-0000-000000000001', 'ADMIN', 'System administrator'),
    ('00000000-0000-0000-0000-000000000002', 'CUSTOMER', 'Platform customer'),
    ('00000000-0000-0000-0000-000000000003', 'RETAILER', 'Retail shop owner'),
    ('00000000-0000-0000-0000-000000000004', 'PRODUCER', 'Product producer');
```

Reference data should be:

* Stable
* Version-controlled
* Reproducible

---

# 16. Data Migrations

A data migration modifies existing data.

Example:

```text
V12__normalize_product_status.sql
```

```sql
UPDATE products
SET status = 'ACTIVE'
WHERE status = 'AVAILABLE';
```

Data migrations should be:

* Tested carefully
* Reversible where possible
* Executed in controlled environments

---

# 17. Migration Environments

TradePulse should use separate environments.

```text
Development
     │
     ▼
Test
     │
     ▼
Staging
     │
     ▼
Production
```

Each environment should run the same migrations in the same order.

Example:

```text
V1
 ↓
V2
 ↓
V3
 ↓
V4
```

---

# 18. Development Workflow

A typical developer workflow is:

```text
1. Modify domain model
        ↓
2. Create migration
        ↓
3. Start local database
        ↓
4. Run application
        ↓
5. Migration executes
        ↓
6. Test application
        ↓
7. Commit migration
```

Example:

```text
Developer
    │
    ▼
Add phone_number to User entity
    │
    ▼
Create V6__add_phone_number_to_users.sql
    │
    ▼
Run local application
    │
    ▼
Test
    │
    ▼
Commit code and migration
```

---

# 19. Spring Boot Configuration

A Spring Boot service can configure Flyway through application configuration.

Example:

```properties
spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration
spring.flyway.validate-on-migrate=true
```

Database configuration:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

The actual credentials should come from environment variables.

---

# 20. Development Database Reset

During local development, developers may occasionally reset the database.

Example:

```text
Delete local database
        ↓
Create empty database
        ↓
Run all migrations
        ↓
Database reaches latest version
```

This should only be done in development environments.

Never casually reset:

```text
Production Database
```

---

# 21. Migration History

Flyway maintains a migration history table.

Conceptually:

```text
flyway_schema_history
```

Example:

| Version | Description                 | Status  |
| ------- | --------------------------- | ------- |
| V1      | create users table          | Success |
| V2      | create roles table          | Success |
| V3      | create refresh tokens table | Success |

This allows the migration system to determine which migrations have already been applied.

---

# 22. Migration Validation

Migration validation should be enabled.

Validation checks whether previously executed migrations have been modified.

Example:

```text
Executed Migration
        │
        ▼
Migration checksum
        │
        ▼
Current file checksum
        │
        ▼
Compare
```

If the migration was modified after execution, the system should report a validation error.

---

# 23. Production Migration Strategy

Production migrations must be executed carefully.

Recommended process:

```text
Developer
    │
    ▼
Create migration
    │
    ▼
Run unit tests
    │
    ▼
Run integration tests
    │
    ▼
Deploy to staging
    │
    ▼
Validate migration
    │
    ▼
Create database backup
    │
    ▼
Deploy to production
    │
    ▼
Execute migration
    │
    ▼
Verify application
```

---

# 24. Backward-Compatible Migrations

Database migrations should ideally be backward-compatible.

For example, when adding a new column:

```text
Step 1
Add nullable column
        ↓
Step 2
Deploy application that writes to the column
        ↓
Step 3
Backfill existing data
        ↓
Step 4
Make column NOT NULL if required
```

This is safer than making a breaking database change immediately.

---

# 25. Expand-and-Contract Pattern

For breaking schema changes, use the expand-and-contract pattern.

Example:

```text
Current:
old_column

Step 1:
Add new_column

Step 2:
Application writes to both columns

Step 3:
Migrate existing data

Step 4:
Application reads new_column

Step 5:
Stop writing old_column

Step 6:
Remove old_column
```

Diagram:

```text
Old Schema
    │
    ▼
Expand
    │
    ▼
Old + New Schema
    │
    ▼
Migrate Data
    │
    ▼
Application Uses New Schema
    │
    ▼
Contract
    │
    ▼
Remove Old Schema
```

This is especially important in distributed microservices.

---

# 26. Microservice Migration Independence

Each service manages its own migration history.

Example:

```text
User Service
├── V1__create_users.sql
├── V2__create_roles.sql
└── V3__add_phone_number.sql

Product Service
├── V1__create_products.sql
├── V2__create_categories.sql
└── V3__add_product_barcode.sql

Inventory Service
├── V1__create_inventory.sql
└── V2__create_stock_movements.sql
```

Version numbers are scoped to each service.

Therefore, this is valid:

```text
User Service:
V1

Product Service:
V1

Inventory Service:
V1
```

The services have independent migration histories.

---

# 27. Cross-Service Schema Changes

Cross-service schema changes must be coordinated through APIs and events.

Example:

```text
Product Service
    │
    │ Adds product field
    ▼
ProductCreatedEvent updated
    │
    ▼
Kafka
    │
    ▼
Inventory Service
```

The Product Service must not directly alter the Inventory Service database.

---

# 28. Migration Testing

Every migration should be tested.

Testing should verify:

* Migration executes successfully
* Tables are created correctly
* Constraints work
* Indexes exist
* Existing data remains valid
* Application starts successfully

Example:

```text
Empty Database
      │
      ▼
Run All Migrations
      │
      ▼
Start Application
      │
      ▼
Run Integration Tests
```

---

# 29. Migration Failure Handling

If a migration fails:

1. Stop the deployment.
2. Inspect the error.
3. Determine whether the migration partially executed.
4. Restore or repair the database if necessary.
5. Fix the migration strategy.
6. Test again in a non-production environment.

Never blindly rerun a failed production migration.

---

# 30. Migration Checklist

Before merging a migration:

```text
[ ] Migration has a unique version
[ ] Migration name is descriptive
[ ] Migration has been tested locally
[ ] Existing data has been considered
[ ] Indexes have been considered
[ ] Constraints have been tested
[ ] Cross-service dependencies have been considered
[ ] Migration is backward-compatible where possible
[ ] Migration has been committed to source control
```

Before production deployment:

```text
[ ] Migration tested in staging
[ ] Database backup completed
[ ] Rollout plan prepared
[ ] Monitoring enabled
[ ] Application compatibility verified
```

---

# 31. Recommended Migration Directory Structure

The final structure for each TradePulse microservice should look like:

```text
service-name/
└── src/
    └── main/
        └── resources/
            └── db/
                └── migration/
                    ├── V1__initial_schema.sql
                    ├── V2__create_domain_table.sql
                    ├── V3__add_indexes.sql
                    └── V4__add_new_column.sql
```

Example for the User Service:

```text
user-service/
└── src/
    └── main/
        └── resources/
            └── db/
                └── migration/
                    ├── V1__create_users_table.sql
                    ├── V2__create_roles_table.sql
                    ├── V3__create_user_roles_table.sql
                    └── V4__create_refresh_tokens_table.sql
```

---

# 32. Summary

TradePulse database migrations follow these principles:

```text
Version-controlled
        │
        ▼
Immutable migrations
        │
        ▼
Service-owned databases
        │
        ▼
Tested before deployment
        │
        ▼
Backward-compatible changes
        │
        ▼
Automated execution
        │
        ▼
Controlled production deployment
```

The most important rule is:

> Once a migration has been executed in a shared environment, never modify it. Create a new migration instead.

This ensures that the database schema can be recreated consistently across development, testing, staging, and production environments.
