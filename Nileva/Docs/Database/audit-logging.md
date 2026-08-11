# TradePulse Database Audit Logging

## 1. Purpose

This document defines the audit logging strategy for the TradePulse Smart Retail Platform.

Audit logging records important actions performed by:

* Users
* Administrators
* Business accounts
* Microservices
* Automated jobs
* External integrations

The purpose is to provide:

* Accountability
* Security monitoring
* Troubleshooting
* Compliance support
* Business traceability
* Incident investigation

The core principle is:

> Important changes to important data should be traceable.

---

# 2. What Is an Audit Log?

An audit log is a permanent or long-term record of an important action.

Example:

```text
User
  │
  ▼
Changes Product Price
  │
  ▼
Audit Event
  │
  ▼
Audit Log
```

Example:

```text
Actor:
Retailer

Action:
Updated Product Price

Resource:
Inventory Item

Old Value:
KES 100

New Value:
KES 120

Timestamp:
2026-07-21 10:30:00
```

---

# 3. Audit Logging vs Application Logging

These two types of logging serve different purposes.

## Application Logs

Used mainly for:

* Debugging
* Errors
* Performance
* System operations

Example:

```text
Database connection established
Request failed
Kafka consumer started
```

## Audit Logs

Used mainly for:

* Who performed an action
* What action was performed
* What data was affected
* When the action occurred
* What the previous and new states were

Example:

```text
Admin changed user role from RETAILER to ADMIN
```

---

# 4. Audit Logging Architecture

```text
┌──────────────┐
│ User Action  │
└──────┬───────┘
       ▼
┌──────────────┐
│ Microservice │
└──────┬───────┘
       ▼
┌──────────────┐
│ Audit Event  │
└──────┬───────┘
       ▼
┌──────────────┐
│ Audit Store  │
└──────┬───────┘
       ▼
┌──────────────┐
│ Monitoring   │
└──────────────┘
```

---

# 5. Audit Log Ownership

Audit logging may be implemented in two ways.

## Option 1: Centralized Audit Service

```text
User Service
      │
      ▼
Audit Service

Order Service
      │
      ▼
Audit Service

Payment Service
      │
      ▼
Audit Service
```

Advantages:

* Centralized audit data
* Consistent audit structure
* Easier monitoring

---

## Option 2: Service-Owned Audit Logs

```text
User Service
      │
      ▼
user_audit_log

Order Service
      │
      ▼
order_audit_log
```

Advantages:

* Strong service ownership
* Independent service operation
* Easier database isolation

TradePulse may initially use service-level audit records and later introduce a centralized Audit Service as the platform grows.

---

# 6. Auditable Actions

The following actions should generally be audited.

## User Actions

```text
User Registered
User Logged In
User Logged Out
Password Changed
Email Changed
Phone Number Changed
Account Deactivated
```

## Administrative Actions

```text
Role Changed
Permission Changed
User Suspended
User Activated
User Deleted
```

## Product Actions

```text
Product Created
Product Updated
Product Published
Product Archived
Product Deleted
```

## Inventory Actions

```text
Stock Added
Stock Removed
Stock Adjusted
Stock Reserved
Stock Released
```

## Order Actions

```text
Order Created
Order Cancelled
Order Status Changed
Order Refunded
```

## Payment Actions

```text
Payment Initiated
Payment Confirmed
Payment Failed
Payment Refunded
```

---

# 7. Audit Event Structure

A standard audit event may contain:

```text
event_id
actor_id
actor_type
action
resource_type
resource_id
service
timestamp
result
ip_address
user_agent
metadata
```

Example:

```json
{
  "eventId": "audit-123",
  "actorId": "user-456",
  "actorType": "RETAILER",
  "action": "INVENTORY_UPDATED",
  "resourceType": "INVENTORY",
  "resourceId": "inventory-789",
  "service": "inventory-service",
  "result": "SUCCESS",
  "timestamp": "2026-07-21T10:30:00Z"
}
```

---

# 8. Recommended Audit Table

A general audit table may contain:

```text
audit_logs
├── id
├── event_id
├── actor_id
├── actor_type
├── action
├── resource_type
├── resource_id
├── service_name
├── result
├── ip_address
├── user_agent
├── metadata
├── created_at
```

---

# 9. Audit Log Fields

## ID

Unique identifier for the audit record.

```text
id
```

---

## Event ID

A unique identifier for the event.

```text
event_id
```

This can help trace the same event across services.

---

## Actor ID

The user or system that performed the action.

```text
actor_id
```

For automated actions, the actor may be:

```text
SYSTEM
SCHEDULER
PAYMENT_PROVIDER
```

---

## Actor Type

Examples:

```text
CUSTOMER
RETAILER
PRODUCER
COURIER
ADMIN
SYSTEM
```

---

## Action

The action performed.

Examples:

```text
USER_CREATED
PRODUCT_UPDATED
STOCK_ADJUSTED
ORDER_CANCELLED
PAYMENT_REFUNDED
```

Actions should use consistent naming conventions.

Recommended:

```text
RESOURCE_ACTION
```

Examples:

```text
USER_CREATED
PRODUCT_UPDATED
ORDER_CANCELLED
```

---

## Resource Type

The affected entity.

Examples:

```text
USER
PRODUCT
SHOP
INVENTORY
ORDER
PAYMENT
DELIVERY
```

---

## Resource ID

The identifier of the affected resource.

Example:

```text
resource_id = "order-123"
```

---

## Service Name

The service that generated the audit event.

Examples:

```text
user-service
product-service
inventory-service
order-service
payment-service
```

---

## Result

The result of the action.

Possible values:

```text
SUCCESS
FAILURE
DENIED
```

---

## Timestamp

The exact time of the event.

Example:

```text
2026-07-21T10:30:00Z
```

All services should preferably use UTC internally.

---

# 10. Audit Event Example

Example: A retailer adjusts stock.

```text
Retailer
    │
    ▼
Updates Stock
    │
    ▼
Inventory Service
    │
    ▼
Audit Event
```

Audit record:

```text
Actor:
retailer-123

Action:
STOCK_ADJUSTED

Resource:
inventory-456

Previous Quantity:
100

New Quantity:
80

Reason:
Damaged Stock

Result:
SUCCESS
```

---

# 11. Before and After Values

For important updates, audit records should capture changes.

Example:

```text
Old Value:
100

New Value:
120
```

This is especially useful for:

* Price changes
* Inventory changes
* User role changes
* Order status changes
* Payment status changes

---

# 12. Metadata

Metadata may contain additional contextual information.

Example:

```json
{
  "reason": "Damaged goods",
  "source": "retailer-dashboard",
  "requestId": "req-123"
}
```

Metadata should not contain unnecessary sensitive information.

---

# 13. Sensitive Data Restrictions

Audit logs must not contain:

```text
Passwords
Password Hashes
Access Tokens
Refresh Tokens
Database Passwords
Encryption Keys
Full Payment Credentials
```

Incorrect:

```text
password: myPassword123
```

Correct:

```text
action: PASSWORD_CHANGED
```

---

# 14. Authentication Audit Events

The following authentication events should be recorded:

```text
LOGIN_SUCCESS
LOGIN_FAILURE
LOGOUT
PASSWORD_CHANGED
PASSWORD_RESET_REQUESTED
PASSWORD_RESET_COMPLETED
ACCOUNT_LOCKED
ACCOUNT_UNLOCKED
```

Example:

```text
User Login Attempt
       │
       ├── Success → LOGIN_SUCCESS
       │
       └── Failure → LOGIN_FAILURE
```

Repeated failed logins may indicate suspicious activity.

---

# 15. Authorization Audit Events

Authorization changes should be audited.

Examples:

```text
ROLE_ASSIGNED
ROLE_REMOVED
PERMISSION_GRANTED
PERMISSION_REVOKED
ACCESS_DENIED
```

Example:

```text
Admin
  │
  ▼
Changes Role
  │
  ▼
Audit Log
```

---

# 16. Product Audit Events

Important product actions include:

```text
PRODUCT_CREATED
PRODUCT_UPDATED
PRODUCT_PUBLISHED
PRODUCT_UNPUBLISHED
PRODUCT_ARCHIVED
PRODUCT_DELETED
```

Example:

```text
Product Price:
100 → 120
```

The change should be traceable.

---

# 17. Inventory Audit Events

Inventory changes are particularly important for TradePulse.

Examples:

```text
STOCK_ADDED
STOCK_REMOVED
STOCK_ADJUSTED
STOCK_RESERVED
STOCK_RELEASED
STOCK_TRANSFERRED
```

Example:

```text
Inventory:
100
  │
  ▼
Stock Adjustment
  │
  ▼
80
```

Audit record:

```text
Action:
STOCK_ADJUSTED

Previous:
100

New:
80

Reason:
Damaged Stock
```

---

# 18. Order Audit Events

Examples:

```text
ORDER_CREATED
ORDER_CONFIRMED
ORDER_CANCELLED
ORDER_SHIPPED
ORDER_DELIVERED
ORDER_COMPLETED
ORDER_REFUNDED
```

Order state transitions should be traceable.

```text
PENDING
   ↓
CONFIRMED
   ↓
PROCESSING
   ↓
SHIPPED
   ↓
DELIVERED
```

---

# 19. Payment Audit Events

Payment actions should be carefully audited.

Examples:

```text
PAYMENT_INITIATED
PAYMENT_CONFIRMED
PAYMENT_FAILED
PAYMENT_CANCELLED
PAYMENT_REFUNDED
```

The audit log should store transaction references but avoid storing sensitive payment credentials.

---

# 20. Administrative Audit Events

Administrative actions require strong auditability.

Examples:

```text
USER_SUSPENDED
USER_ACTIVATED
ROLE_CHANGED
PERMISSION_CHANGED
SYSTEM_CONFIGURATION_CHANGED
```

Example:

```text
Admin
  │
  ▼
Changes User Role
  │
  ▼
Previous:
RETAILER
  │
  ▼
New:
PRODUCER
```

---

# 21. System-Generated Audit Events

Not all events are generated by humans.

Examples:

```text
BACKUP_COMPLETED
BACKUP_FAILED
ARCHIVAL_COMPLETED
CLEANUP_EXECUTED
PAYMENT_WEBHOOK_RECEIVED
```

The actor may be:

```text
SYSTEM
SCHEDULER
```

---

# 22. Correlation IDs

Distributed systems require request tracing.

Example:

```text
Frontend Request
      │
      ▼
API Gateway
      │
      ▼
Order Service
      │
      ▼
Payment Service
      │
      ▼
Inventory Service
```

A correlation ID can connect all related actions:

```text
correlation_id:
req-123456
```

This allows engineers to trace a complete business operation across services.

---

# 23. Audit Logging and Events

Audit logging may work together with Kafka.

```text
Business Action
      │
      ├──────────────► Domain Event
      │
      └──────────────► Audit Event
```

Example:

```text
Order Created
      │
      ├──► OrderCreated Event
      │
      └──► ORDER_CREATED Audit Record
```

Domain events and audit events serve different purposes.

---

# 24. Audit Log Immutability

Audit records should not be casually modified.

Recommended approach:

```text
Audit Event Created
        │
        ▼
Append-Only Record
        │
        ▼
Long-Term Storage
```

Audit logs should preferably be:

* Append-only
* Access-controlled
* Monitored
* Protected from unauthorized deletion

---

# 25. Audit Log Access

Access to audit logs should be restricted.

Possible access levels:

```text
Developer
    │
    └── Limited access

Operations
    │
    └── Operational access

Security Administrator
    │
    └── Full audit investigation access
```

Users should only access audit data required for their responsibilities.

---

# 26. Audit Log Retention

Audit logs should have a defined retention period.

Retention depends on:

* Business requirements
* Security needs
* Legal obligations
* Storage costs

Example:

```text
Recent Audit Logs
        │
        ▼
Primary Audit Storage

Older Audit Logs
        │
        ▼
Archive Storage
```

---

# 27. Audit Log Partitioning

Large audit tables may eventually become very large.

Partitioning may be based on:

```text
Year
Month
Service
Event Type
```

Example:

```text
audit_logs
├── audit_logs_2026_01
├── audit_logs_2026_02
├── audit_logs_2026_03
└── audit_logs_2026_04
```

Time-based partitioning is often useful for large event tables.

---

# 28. Audit Log Indexing

Common indexes may include:

```text
actor_id
resource_id
action
created_at
service_name
correlation_id
```

Example:

```text
Find all actions performed by:
actor_id = user-123
```

or:

```text
Find all changes to:
resource_id = product-456
```

---

# 29. Audit Log Monitoring

The system should monitor for suspicious activity.

Examples:

```text
Many Failed Logins
        │
        ▼
Potential Brute Force

Many Permission Changes
        │
        ▼
Potential Privilege Abuse

Large Data Export
        │
        ▼
Potential Data Exfiltration
```

---

# 30. Security Alerts

Audit events may trigger alerts.

Example:

```text
5 Failed Login Attempts
        │
        ▼
Security Alert
```

Another example:

```text
Admin Role Granted
        │
        ▼
Audit Event
        │
        ▼
Security Notification
```

---

# 31. Audit Log Integrity

Audit records should be protected from tampering.

Possible protections include:

* Restricted write access
* Append-only storage
* Database permissions
* Integrity checks
* Secure backups
* Monitoring

For highly sensitive systems, cryptographic integrity mechanisms may also be considered.

---

# 32. Audit Logging in Microservices

Each service should generate audit records for important actions within its domain.

Example:

```text
User Service
      │
      └── User Audit Events

Product Service
      │
      └── Product Audit Events

Inventory Service
      │
      └── Inventory Audit Events

Payment Service
      │
      └── Payment Audit Events
```

The service responsible for changing the data should generally be responsible for generating the audit event.

---

# 33. Audit Logging Workflow

```text
1. Action Received
        ↓
2. Authorization Checked
        ↓
3. Business Operation Executed
        ↓
4. Data Changed
        ↓
5. Audit Event Created
        ↓
6. Audit Event Stored
```

For critical operations, the audit record should be created as part of a reliable transaction or reliable event workflow.

---

# 34. Audit Logging Failure

If audit logging fails, the system should have a defined strategy.

For critical actions:

```text
Business Operation
        │
        ▼
Audit Logging
        │
        ├── Success → Complete Operation
        │
        └── Failure → Handle According to Criticality
```

For highly sensitive actions, the business operation may need to fail if the audit event cannot be reliably recorded.

For lower-risk operations, the event may be queued for later processing.

---

# 35. Audit Log Checklist

## Event Content

```text
[ ] Actor is identified
[ ] Action is identified
[ ] Resource is identified
[ ] Timestamp is recorded
[ ] Result is recorded
```

## Security

```text
[ ] Sensitive data is not logged
[ ] Audit logs are access-controlled
[ ] Audit records are protected from tampering
[ ] Audit logs are backed up
```

## Operations

```text
[ ] Important actions are audited
[ ] Correlation IDs are supported
[ ] Suspicious patterns are monitored
[ ] Retention is defined
```

---

# 36. Example Complete Audit Record

```json
{
  "eventId": "audit-789",
  "correlationId": "request-123",
  "actorId": "user-456",
  "actorType": "RETAILER",
  "action": "STOCK_ADJUSTED",
  "resourceType": "INVENTORY",
  "resourceId": "inventory-789",
  "serviceName": "inventory-service",
  "result": "SUCCESS",
  "timestamp": "2026-07-21T10:30:00Z",
  "metadata": {
    "previousQuantity": 100,
    "newQuantity": 80,
    "reason": "DAMAGED_STOCK"
  }
}
```

---

# 37. Audit Logging Architecture

```text
                    ┌──────────────┐
                    │ User Action  │
                    └──────┬───────┘
                           ▼
                    ┌──────────────┐
                    │ Authorization│
                    └──────┬───────┘
                           ▼
                    ┌──────────────┐
                    │ Business     │
                    │ Operation    │
                    └──────┬───────┘
                           ▼
                    ┌──────────────┐
                    │ Audit Event  │
                    └──────┬───────┘
                           ▼
                    ┌──────────────┐
                    │ Audit Store  │
                    └──────┬───────┘
                           ▼
                    ┌──────────────┐
                    │ Monitoring   │
                    └──────────────┘
```

---

# 38. Summary

TradePulse audit logging is based on:

```text
Accountability
      │
      ▼
Traceability
      │
      ▼
Security
      │
      ▼
Monitoring
      │
      ▼
Historical Evidence
```

The most important rule is:

> Every important change to critical business data should answer the questions: Who did it? What did they do? When did they do it? What was affected? What was the result?

TradePulse should begin with consistent audit event structures across services and evolve toward centralized audit monitoring as the platform grows.
