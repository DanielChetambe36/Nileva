# TradePulse Database Data Security

## 1. Purpose

This document defines the security standards for protecting data stored and processed by the TradePulse Smart Retail Platform.

The objective is to protect TradePulse data against:

* Unauthorized access
* Data theft
* Accidental exposure
* Credential compromise
* SQL injection
* Privilege abuse
* Data tampering
* Insider threats
* Infrastructure compromise

Security must be applied across the entire database lifecycle:

```text
Data Creation
      ↓
Data Storage
      ↓
Data Access
      ↓
Data Transmission
      ↓
Data Backup
      ↓
Data Deletion
```

---

# 2. Database Security Principles

TradePulse follows these core principles:

```text
Least Privilege
        +
Defense in Depth
        +
Encryption
        +
Secure Authentication
        +
Auditability
        +
Data Minimization
```

The most important principle is:

> Users and services should only have access to the data and operations they actually require.

---

# 3. Database Isolation

Each microservice should own its database.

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
```

Services should not directly access another service's database.

Incorrect:

```text
Order Service
      │
      └──────────────► inventory_db
```

Correct:

```text
Order Service
      │
      ▼
Inventory Service API
      │
      ▼
inventory_db
```

This prevents unnecessary database access and preserves service boundaries.

---

# 4. Database Users and Roles

Different database users should have different permissions.

Example:

```text
Database Administrator
        │
        ├── Full database administration
        │
Application User
        │
        ├── Required application operations
        │
Read-Only User
        │
        └── SELECT operations only
```

Example PostgreSQL roles:

```text
tradepulse_admin
tradepulse_app
tradepulse_readonly
tradepulse_migration
```

---

# 5. Principle of Least Privilege

The application should not normally connect using a database administrator account.

Incorrect:

```text
Application
     │
     ▼
Database Administrator
     │
     └── Can modify everything
```

Correct:

```text
Application
     │
     ▼
Application Database User
     │
     └── Only required permissions
```

For example, the application may be allowed to:

```text
SELECT
INSERT
UPDATE
DELETE
```

but should not necessarily be allowed to:

```text
DROP DATABASE
CREATE ROLE
ALTER SYSTEM
```

---

# 6. Database Credentials

Database credentials must never be hardcoded in source code.

Incorrect:

```properties
spring.datasource.username=postgres
spring.datasource.password=password123
```

Correct:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

Credentials should be supplied through:

* Environment variables
* Secret managers
* Secure deployment configuration

---

# 7. Password Storage

User passwords must never be stored as plaintext.

Incorrect:

```text
password:
myPassword123
```

Correct:

```text
password_hash:
secure_hash_value
```

The password should be transformed using a strong password hashing algorithm.

Recommended algorithms include:

* Argon2
* BCrypt

Conceptually:

```text
User Password
      │
      ▼
Password Hashing Algorithm
      │
      ▼
Password Hash
      │
      ▼
Database
```

The original password should not be recoverable from the stored hash.

---

# 8. Password Salting

Each password should use a unique cryptographic salt.

```text
Password
   +
Unique Salt
   │
   ▼
Hashing Algorithm
   │
   ▼
Password Hash
```

This helps protect against:

* Rainbow table attacks
* Identical hash values for identical passwords

---

# 9. Sensitive Data Classification

TradePulse data should be classified according to sensitivity.

## Public Data

Examples:

```text
Product names
Product descriptions
Public shop information
Public categories
```

## Internal Data

Examples:

```text
Internal analytics
Operational metrics
Internal configuration
```

## Confidential Data

Examples:

```text
User email addresses
Phone numbers
Business information
Order history
```

## Highly Sensitive Data

Examples:

```text
Password hashes
Authentication tokens
Payment-related information
Private credentials
Encryption keys
```

---

# 10. Data Classification Table

| Data Type            | Classification   | Protection                       |
| -------------------- | ---------------- | -------------------------------- |
| Product name         | Public           | Standard access                  |
| Shop description     | Public           | Standard access                  |
| Email address        | Confidential     | Access control                   |
| Phone number         | Confidential     | Access control                   |
| Password hash        | Highly Sensitive | Strong access control            |
| Refresh token        | Highly Sensitive | Encryption and restricted access |
| Payment reference    | Sensitive        | Restricted access                |
| Database credentials | Highly Sensitive | Secret management                |

---

# 11. Encryption in Transit

Data moving between services should be protected.

Example:

```text
Frontend
    │
    ▼
HTTPS/TLS
    │
    ▼
API Gateway
    │
    ▼
Microservice
```

Database connections should also use secure transport where supported.

```text
Application
      │
      ▼
Encrypted Database Connection
      │
      ▼
PostgreSQL
```

---

# 12. Encryption at Rest

Database storage and backups should be encrypted where possible.

```text
Database
     │
     ▼
Encrypted Storage
```

Backups should also be encrypted:

```text
Database Backup
       │
       ▼
Encryption
       │
       ▼
Remote Storage
```

Encryption keys must be protected separately from the encrypted data.

---

# 13. Authentication and Authorization

Database access should be protected by strong authentication.

Application users should not directly access databases.

```text
User
 │
 ▼
Application Authentication
 │
 ▼
Authorization
 │
 ▼
Service
 │
 ▼
Database
```

The database should be considered an internal infrastructure component.

---

# 14. API-Based Data Access

TradePulse services should access data through controlled application logic.

Example:

```text
Frontend
    │
    ▼
API
    │
    ▼
Business Logic
    │
    ▼
Repository
    │
    ▼
Database
```

Users should not submit raw SQL queries to the database.

---

# 15. SQL Injection Prevention

Applications must never build SQL queries by directly concatenating user input.

Unsafe:

```java
String query =
    "SELECT * FROM products WHERE name = '" + userInput + "'";
```

Safe approaches include:

* Parameterized queries
* Prepared statements
* ORM query parameters
* Validated query builders

Example conceptually:

```text
User Input
    │
    ▼
Parameterized Query
    │
    ▼
Database
```

---

# 16. Input Validation

User input should be validated before reaching the database.

Validation should include:

* Type validation
* Length validation
* Required fields
* Allowed values
* Format validation

Example:

```text
Product Price
    │
    ▼
Must be:
    ├── Numeric
    ├── Greater than or equal to zero
    └── Within business limits
```

Validation does not replace parameterized queries.

Both are required.

---

# 17. Data Integrity Constraints

Database constraints provide an additional security layer.

Examples:

```sql
NOT NULL
UNIQUE
CHECK
FOREIGN KEY
PRIMARY KEY
```

Example:

```sql
quantity INTEGER NOT NULL CHECK (quantity >= 0);
```

This prevents invalid values from entering the database even if an application bug occurs.

---

# 18. Foreign Key Protection

Foreign keys help maintain relationships.

Example:

```text
Order
  │
  ▼
Order Item
```

An order item should not reference a non-existent order.

```sql
FOREIGN KEY (order_id)
REFERENCES orders(id)
```

This protects referential integrity.

---

# 19. Row-Level Security

For certain database designs, PostgreSQL Row-Level Security may be considered.

Example concept:

```text
Retailer A
    │
    ▼
Only Retailer A Data

Retailer B
    │
    ▼
Only Retailer B Data
```

This can provide an additional layer of protection when multiple business users access shared tables.

However, authorization should still be enforced at the application level.

---

# 20. Database Network Security

Production databases should not be publicly exposed to the internet.

Incorrect:

```text
Internet
    │
    ▼
Public PostgreSQL Database
```

Correct:

```text
Internet
    │
    ▼
API Gateway
    │
    ▼
Private Network
    │
    ▼
Database
```

Database access should be restricted through:

* Private networks
* Firewalls
* Security groups
* IP allowlists
* VPN access

---

# 21. PostgreSQL Port Protection

The PostgreSQL port should not be publicly accessible unless there is a specific, secured requirement.

Access should be restricted to:

```text
Application Servers
Database Administrators
Approved Infrastructure
```

---

# 22. Database Credential Rotation

Database credentials should be rotated periodically.

Example:

```text
Old Credential
      │
      ▼
Generate New Credential
      │
      ▼
Update Secret Configuration
      │
      ▼
Restart Application
      │
      ▼
Revoke Old Credential
```

Credential rotation should also occur after:

* Suspected compromise
* Employee departure
* Infrastructure changes
* Accidental credential exposure

---

# 23. Authentication Token Protection

Authentication tokens should be treated as sensitive data.

Examples:

```text
Access Tokens
Refresh Tokens
API Keys
Service Credentials
```

They should:

* Have expiration times
* Be securely stored
* Be revocable where possible
* Not be logged in plaintext

---

# 24. Refresh Token Storage

Refresh tokens should not be stored as plaintext where possible.

A safer design is:

```text
Refresh Token
      │
      ▼
Hash Token
      │
      ▼
Store Hash
```

When the token is presented:

```text
Presented Token
      │
      ▼
Hash Token
      │
      ▼
Compare With Stored Hash
```

---

# 25. Payment Data Protection

Payment-related information requires special protection.

TradePulse should minimize the amount of sensitive payment information stored.

The platform should avoid storing sensitive payment credentials unless absolutely necessary.

Where possible:

```text
Customer
    │
    ▼
Payment Provider
    │
    ▼
Payment Result
    │
    ▼
TradePulse
```

TradePulse should primarily store:

```text
Transaction Reference
Payment Status
Amount
Currency
Timestamp
Provider
```

---

# 26. Audit Logging

Security-relevant actions should be logged.

Examples:

```text
User Login
Password Change
Role Change
Permission Change
Payment Status Change
Database Migration
Administrative Action
```

Example:

```text
Admin
  │
  ▼
Changes User Role
  │
  ▼
Audit Event
  │
  ▼
Audit Log
```

---

# 27. Audit Log Information

An audit event may include:

```text
event_id
actor_id
action
resource_type
resource_id
timestamp
ip_address
result
```

Example:

```text
Actor:
Admin User

Action:
Changed User Role

Resource:
User ID

Timestamp:
2026-07-21T10:00:00Z

Result:
Success
```

Sensitive information should not be unnecessarily stored in logs.

---

# 28. Logging Sensitive Data

The following should not normally appear in application logs:

```text
Passwords
Password Hashes
Access Tokens
Refresh Tokens
Database Passwords
Encryption Keys
Full Payment Credentials
```

Unsafe:

```text
User login token: eyJhbGciOi...
```

Safe:

```text
User authentication succeeded
```

---

# 29. Data Masking

Sensitive values may be masked in logs and administrative interfaces.

Example:

```text
Original:
user@example.com

Masked:
u***@example.com
```

Example:

```text
Original:
+254700123456

Masked:
+2547******56
```

The exact masking policy should depend on the use case.

---

# 30. Soft Deletion

For important business data, soft deletion may be preferred.

Instead of:

```sql
DELETE FROM products;
```

the system may use:

```text
deleted_at
```

Example:

```text
Product
    │
    ▼
deleted_at = NULL
```

After deletion:

```text
Product
    │
    ▼
deleted_at = timestamp
```

This allows:

* Recovery
* Auditing
* Historical reporting

However, sensitive personal data may still require permanent deletion where appropriate.

---

# 31. Data Retention

TradePulse should define retention periods for different data types.

Example:

| Data               | Retention                                |
| ------------------ | ---------------------------------------- |
| Orders             | Long-term                                |
| Payment records    | Based on business and legal requirements |
| Audit logs         | Long-term                                |
| Temporary sessions | Short-term                               |
| Expired tokens     | Short-term                               |
| Application logs   | Limited period                           |

Retention policies should be documented and reviewed periodically.

---

# 32. Secure Data Deletion

When data must be permanently deleted:

```text
Identify Data
      │
      ▼
Confirm Deletion Authorization
      │
      ▼
Delete Data
      │
      ▼
Remove Related Data
      │
      ▼
Verify Deletion
```

Deletion operations should be carefully controlled.

---

# 33. Database Activity Monitoring

Database activity should be monitored for unusual behavior.

Examples:

```text
Unexpected Login
        │
        ▼
Large Data Export
        │
        ▼
Repeated Failed Queries
        │
        ▼
Unexpected Privilege Change
```

These events may indicate:

* Credential compromise
* Application bugs
* Unauthorized access
* Insider threats

---

# 34. Security Monitoring

Important security metrics include:

* Failed database connections
* Failed authentication attempts
* Privilege changes
* Unexpected schema changes
* Unusual query volumes
* Backup failures
* Suspicious data access

---

# 35. Database Schema Change Security

Schema changes must be controlled through migrations.

Changes should not be made manually in production without authorization.

```text
Code Change
    │
    ▼
Migration
    │
    ▼
Review
    │
    ▼
Test
    │
    ▼
Deploy
```

This creates an auditable history of database changes.

---

# 36. Production Access Control

Production database access should be restricted.

Recommended access levels:

```text
Developer
    │
    └── No direct production access by default

Operations
    │
    └── Limited operational access

Database Administrator
    │
    └── Controlled administrative access
```

All privileged access should be:

* Authorized
* Audited
* Time-limited where possible

---

# 37. Database Security Testing

Security testing should include:

```text
SQL Injection Testing
        +
Authentication Testing
        +
Authorization Testing
        +
Credential Exposure Testing
        +
Access Control Testing
        +
Backup Security Testing
```

Security testing should be performed before major production releases.

---

# 38. Security Incident Response

If a database security incident is suspected:

```text
1. Detect incident
        ↓
2. Contain access
        ↓
3. Revoke compromised credentials
        ↓
4. Preserve evidence
        ↓
5. Investigate
        ↓
6. Recover systems
        ↓
7. Rotate secrets
        ↓
8. Review and improve controls
```

The incident response process should be documented separately as the platform grows.

---

# 39. Database Security Checklist

## Access

```text
[ ] Database is not publicly exposed
[ ] Application uses restricted database credentials
[ ] Administrative access is controlled
[ ] Least privilege is enforced
```

## Credentials

```text
[ ] Passwords are hashed
[ ] Secrets are not stored in source code
[ ] Credentials are rotated
[ ] Tokens are protected
```

## Data

```text
[ ] Sensitive data is classified
[ ] Sensitive data is encrypted where required
[ ] Payment data is minimized
[ ] Data retention is defined
```

## Application

```text
[ ] Parameterized queries are used
[ ] Input validation is implemented
[ ] SQL injection protections are active
[ ] Authorization is enforced
```

## Monitoring

```text
[ ] Audit logs are enabled
[ ] Security events are monitored
[ ] Privileged actions are recorded
[ ] Backup activity is monitored
```

---

# 40. Security Architecture

The TradePulse database security model should follow:

```text
                  ┌───────────────────┐
                  │      User         │
                  └─────────┬─────────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │ Authentication    │
                  └─────────┬─────────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │ Authorization     │
                  └─────────┬─────────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │ API / Microservice│
                  └─────────┬─────────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │ Restricted DB User│
                  └─────────┬─────────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │ Secure Database   │
                  └───────────────────┘
```

---

# 41. Summary

TradePulse database security is based on:

```text
Least Privilege
        │
        ▼
Strong Authentication
        │
        ▼
Secure Password Hashing
        │
        ▼
Encrypted Communication
        │
        ▼
Restricted Network Access
        │
        ▼
Parameterized Queries
        │
        ▼
Audit Logging
        │
        ▼
Continuous Monitoring
```

The most important rule is:

> Database security must be enforced at multiple layers. No single security mechanism should be trusted as the only protection.

TradePulse should continuously review its security practices as the platform grows and begins handling larger volumes of user, business, order, payment, and operational data.
