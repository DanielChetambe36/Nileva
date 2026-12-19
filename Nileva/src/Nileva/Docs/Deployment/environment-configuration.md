# TradePulse Environment Configuration Guide

## 1. Overview

This document defines how environment-specific configuration is managed across the TradePulse Smart Retail Platform.

TradePulse consists of multiple frontend applications, backend microservices, databases, messaging systems, caching services, authentication infrastructure, and observability tools.

Each environment may require different configuration values.

The main environments are:

* Development
* Testing
* Staging
* Production

Configuration should be separated from application source code wherever possible.

---

## 2. Configuration Principles

TradePulse configuration should follow these principles:

### Environment Separation

Each environment must have its own configuration.

Development credentials must never be reused in production.

---

### Secret Protection

Sensitive values must never be committed to source control.

Examples include:

* Database passwords
* API keys
* JWT secrets
* Payment credentials
* Private keys
* Encryption keys

---

### Externalized Configuration

Applications should receive configuration through:

* Environment variables
* Configuration files
* Secret management systems
* Container configuration

---

### Consistent Naming

Environment variables should use consistent naming conventions.

Example:

```text
DATABASE_HOST
DATABASE_PORT
DATABASE_NAME
DATABASE_USERNAME
DATABASE_PASSWORD
```

---

## 3. Environment Types

### 3.1 Development

The development environment is used by developers on local machines.

Example:

```env
APP_ENV=development
```

Typical infrastructure:

```text
localhost
```

---

### 3.2 Testing

The testing environment is used for automated and integration testing.

Example:

```env
APP_ENV=test
```

Testing infrastructure should be isolated from development and production.

---

### 3.3 Staging

Staging should closely resemble production.

Example:

```env
APP_ENV=staging
```

Staging is used to validate releases before production deployment.

---

### 3.4 Production

Production serves real TradePulse users.

Example:

```env
APP_ENV=production
```

Production configuration must use secure credentials and protected infrastructure.

---

## 4. Environment File Structure

A typical configuration structure may look like:

```text
config/
├── .env.example
├── .env.development
├── .env.test
├── .env.staging
└── .env.production
```

Sensitive environment files should not be committed to source control.

A safe example file may be committed:

```text
.env.example
```

Example:

```env
DATABASE_HOST=
DATABASE_PORT=
DATABASE_NAME=
DATABASE_USERNAME=
DATABASE_PASSWORD=
```

---

## 5. General Application Configuration

Common application variables include:

```env
APP_NAME=TradePulse
APP_ENV=development
APP_VERSION=1.0.0
```

Additional settings may include:

```env
SERVER_PORT=8080
LOG_LEVEL=INFO
```

Each microservice may have its own port.

Example:

```env
USER_SERVICE_PORT=8081
PRODUCT_SERVICE_PORT=8082
INVENTORY_SERVICE_PORT=8083
ORDER_SERVICE_PORT=8084
```

---

## 6. PostgreSQL Configuration

PostgreSQL configuration may include:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=tradepulse
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=
```

A service may use a database connection URL:

```env
DATABASE_URL=jdbc:postgresql://localhost:5432/tradepulse
```

The exact database ownership should follow the TradePulse database architecture.

Where separate databases are used per service, configuration may look like:

```env
USER_DATABASE_NAME=tradepulse_users
PRODUCT_DATABASE_NAME=tradepulse_products
ORDER_DATABASE_NAME=tradepulse_orders
```

---

## 7. MongoDB Configuration

MongoDB configuration may include:

```env
MONGODB_HOST=localhost
MONGODB_PORT=27017
MONGODB_DATABASE=tradepulse
MONGODB_USERNAME=
MONGODB_PASSWORD=
```

A connection URI may be used:

```env
MONGODB_URI=mongodb://localhost:27017/tradepulse
```

MongoDB should only be enabled for services that require document-based storage.

---

## 8. Redis Configuration

Redis configuration may include:

```env
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
```

Redis may be used for:

* Caching
* Session storage
* Rate limiting
* Temporary data
* Distributed locks

---

## 9. Kafka Configuration

Kafka configuration may include:

```env
KAFKA_BOOTSTRAP_SERVERS=localhost:9092
```

Additional configuration may include:

```env
KAFKA_CONSUMER_GROUP_ID=tradepulse-services
```

Example topics:

```text
product-events
inventory-events
order-events
payment-events
notification-events
```

Kafka clients should use environment-specific broker addresses.

---

## 10. Keycloak Configuration

Keycloak configuration may include:

```env
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=tradepulse
KEYCLOAK_CLIENT_ID=
KEYCLOAK_CLIENT_SECRET=
```

The exact configuration depends on whether the service acts as:

* A public client
* A confidential client
* A resource server

Sensitive client secrets must never be committed to source control.

---

## 11. Zipkin Configuration

Zipkin configuration may include:

```env
ZIPKIN_URL=http://localhost:9411
```

Services may use this configuration to send distributed tracing information.

Tracing should be configurable per environment.

For example:

```env
TRACING_ENABLED=true
```

Development and staging may enable detailed tracing, while production tracing should be configured according to performance and operational requirements.

---

## 12. Frontend Configuration

Frontend applications should use environment-specific variables.

For a Vite application:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Example:

```env
VITE_APP_NAME=TradePulse
VITE_API_BASE_URL=http://localhost:8080
VITE_ENVIRONMENT=development
```

Only variables intended to be exposed to the frontend should use the appropriate frontend environment-variable prefix.

Sensitive secrets must never be placed in frontend environment variables.

Frontend code is delivered to users and should therefore be treated as publicly accessible.

---

## 13. Payment Configuration

Payment integrations may require:

```env
PAYMENT_PROVIDER=
PAYMENT_API_URL=
PAYMENT_API_KEY=
PAYMENT_SECRET=
```

Payment credentials must be stored securely.

Production payment credentials must never be used during local development.

---

## 14. Notification Configuration

Notification services may require:

```env
EMAIL_PROVIDER=
EMAIL_HOST=
EMAIL_PORT=
EMAIL_USERNAME=
EMAIL_PASSWORD=
```

SMS configuration may include:

```env
SMS_PROVIDER=
SMS_API_URL=
SMS_API_KEY=
```

The exact configuration depends on the selected communication providers.

---

## 15. File and Media Storage

TradePulse may require storage for:

* Product images
* User profile images
* Business documents
* Product certificates
* Delivery documents

Configuration may include:

```env
STORAGE_PROVIDER=
STORAGE_BUCKET=
STORAGE_REGION=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
```

Storage credentials must be protected.

---

## 16. Security Configuration

Security-related configuration may include:

```env
JWT_ISSUER=
JWT_AUDIENCE=
JWT_SECRET=
```

If Keycloak is used as the identity provider, token validation should be configured using the appropriate Keycloak issuer and authorization server settings.

Security secrets must:

* Be sufficiently strong
* Be different per environment
* Never be committed to Git
* Be rotated when necessary

---

## 17. CORS Configuration

Backend services may require CORS configuration.

Example:

```env
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Development may allow local frontend applications.

Production should only allow approved application domains.

---

## 18. Service-to-Service Configuration

Microservices may need to communicate with one another.

Example:

```env
USER_SERVICE_URL=http://localhost:8081
PRODUCT_SERVICE_URL=http://localhost:8082
INVENTORY_SERVICE_URL=http://localhost:8083
ORDER_SERVICE_URL=http://localhost:8084
```

In production, service addresses may use:

* Internal DNS
* Service discovery
* Container networking
* Cloud networking

---

## 19. Configuration by Environment

### Development Example

```env
APP_ENV=development

DATABASE_HOST=localhost
DATABASE_PORT=5432

REDIS_HOST=localhost
REDIS_PORT=6379

KAFKA_BOOTSTRAP_SERVERS=localhost:9092

KEYCLOAK_URL=http://localhost:8080

ZIPKIN_URL=http://localhost:9411
```

---

### Testing Example

```env
APP_ENV=test

DATABASE_HOST=test-database
REDIS_HOST=test-redis
KAFKA_BOOTSTRAP_SERVERS=test-kafka:9092
```

---

### Staging Example

```env
APP_ENV=staging

DATABASE_HOST=staging-database
REDIS_HOST=staging-redis
KAFKA_BOOTSTRAP_SERVERS=staging-kafka:9092
```

---

### Production Example

```env
APP_ENV=production

DATABASE_HOST=production-database
REDIS_HOST=production-redis
KAFKA_BOOTSTRAP_SERVERS=production-kafka:9092
```

Production values must be stored securely and should not be written directly into source code.

---

## 20. Spring Boot Configuration

Spring Boot services may use:

```properties
spring.profiles.active=${APP_ENV:development}
```

Environment-specific configuration files may include:

```text
application.yml
application-development.yml
application-test.yml
application-staging.yml
application-production.yml
```

Example:

```yaml
spring:
  application:
    name: user-service

  datasource:
    url: ${DATABASE_URL}
    username: ${DATABASE_USERNAME}
    password: ${DATABASE_PASSWORD}
```

Configuration should be loaded from environment variables where appropriate.

---

## 21. Configuration Validation

Applications should validate required configuration during startup.

For example, a service should fail clearly if:

* Database credentials are missing
* Kafka configuration is invalid
* Required service URLs are missing
* Authentication configuration is incomplete

Clear configuration errors make deployment problems easier to diagnose.

---

## 22. Secrets Management

Production secrets should be managed using secure infrastructure.

Possible approaches include:

* Cloud secret managers
* Container secret storage
* Encrypted configuration systems
* Environment-level secret variables

Secrets should never be:

* Committed to Git
* Printed in logs
* Shared through public chat
* Stored in frontend source code

---

## 23. Configuration Rotation

Sensitive credentials should be rotated when:

* A credential is exposed
* A team member with access leaves
* Security policies require rotation
* A provider requires credential renewal

After rotating a credential:

1. Generate the new credential.
2. Update the secure configuration.
3. Restart affected services if required.
4. Verify service connectivity.
5. Revoke the old credential.

---

## 24. Configuration Checklist

Before starting a service, verify:

* [ ] Application environment is correct
* [ ] Database configuration is available
* [ ] Database credentials are correct
* [ ] Redis configuration is available
* [ ] Kafka configuration is correct
* [ ] Authentication configuration is correct
* [ ] Required service URLs are configured
* [ ] CORS settings are correct
* [ ] Logging configuration is appropriate
* [ ] Secrets are protected

---

## 25. Document Maintenance

This guide should be updated whenever:

* New environment variables are introduced
* Infrastructure services change
* New external integrations are added
* Authentication configuration changes
* Database configuration changes
* Deployment environments change

The environment configuration guide should remain synchronized with the actual TradePulse application configuration.
