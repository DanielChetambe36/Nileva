# TradePulse Local Development Guide

## 1. Overview

This guide explains how to prepare a local development environment for the TradePulse Smart Retail Platform.

The local development environment allows developers to:

* Run TradePulse frontend applications
* Run backend microservices
* Connect to local databases
* Run messaging infrastructure
* Test authentication
* Test caching
* Test distributed tracing
* Develop and test new features

The local environment should be configured to closely resemble the architecture used in testing and production.

---

## 2. Local Development Architecture

A typical local TradePulse environment may contain:

```text
┌──────────────────────────────────────────────────────────────┐
│                    Developer Computer                         │
│                                                              │
│  ┌──────────────┐       ┌──────────────────────────────┐     │
│  │ React Client │──────▶│      API Gateway              │     │
│  └──────────────┘       └──────────────┬───────────────┘     │
│                                        │                     │
│                  ┌─────────────────────┼─────────────────┐   │
│                  │                     │                 │   │
│                  ▼                     ▼                 ▼   │
│           ┌────────────┐       ┌────────────┐    ┌──────────┐│
│           │ User       │       │ Product    │    │ Order    ││
│           │ Service    │       │ Service    │    │ Service  ││
│           └─────┬──────┘       └─────┬──────┘    └────┬─────┘│
│                 │                    │                │      │
│                 └────────────────────┼────────────────┘      │
│                                      │                       │
│                 ┌────────────────────┼────────────────┐      │
│                 │                    │                │      │
│                 ▼                    ▼                ▼      │
│           PostgreSQL             MongoDB            Redis    │
│                                                              │
│                 ┌─────────────┐    ┌─────────────┐           │
│                 │    Kafka    │    │  Keycloak   │           │
│                 └─────────────┘    └─────────────┘           │
│                                                              │
│                 ┌─────────────┐                              │
│                 │   Zipkin    │                              │
│                 └─────────────┘                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 3. Prerequisites

Before running TradePulse locally, install the required development tools.

### Required Software

| Software   | Purpose                          |
| ---------- | -------------------------------- |
| Git        | Source code management           |
| Java JDK   | Running Spring Boot services     |
| Maven      | Building Java services           |
| Node.js    | Running frontend applications    |
| npm        | Managing frontend dependencies   |
| Docker     | Running infrastructure services  |
| PostgreSQL | Relational database              |
| Redis      | Caching and temporary data       |
| MongoDB    | Document database where required |
| Kafka      | Event-driven communication       |
| Keycloak   | Authentication and authorization |
| Zipkin     | Distributed tracing              |

The exact versions should be defined by the project requirements.

---

## 4. Clone the Repository

Clone the TradePulse source code repository:

```bash
git clone <repository-url>
```

Move into the project directory:

```bash
cd TradePulse
```

The repository may contain a structure similar to:

```text
TradePulse/
├── frontend/
├── backend/
├── services/
├── Docs/
├── docker-compose.yml
└── README.md
```

The actual structure may vary depending on the current project organization.

---

## 5. Configure Java

TradePulse backend services use Java and Spring Boot.

Verify that Java is installed:

```bash
java -version
```

Verify the Java compiler:

```bash
javac -version
```

The Java version should match the version defined by the backend projects.

If the project requires a specific Java version, all backend services should use the same compatible JDK version.

---

## 6. Configure Maven

Maven is used to build Spring Boot services.

Verify Maven:

```bash
mvn -version
```

If the project includes the Maven Wrapper, developers may use:

### Windows

```bash
mvnw.cmd spring-boot:run
```

### Linux or macOS

```bash
./mvnw spring-boot:run
```

The Maven Wrapper is preferred when available because it allows the project to control the Maven version used for builds.

---

## 7. Configure Node.js

Node.js is required for TradePulse frontend applications.

Verify Node.js:

```bash
node -v
```

Verify npm:

```bash
npm -v
```

The project should use a supported Node.js version.

Developers should avoid changing Node.js versions without verifying compatibility with:

* Vite
* React
* npm dependencies
* Build tools

---

## 8. Install Frontend Dependencies

Navigate to the frontend application:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the frontend:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 9. PostgreSQL

PostgreSQL is used for relational application data.

The local PostgreSQL configuration should include:

* Database host
* Port
* Database name
* Username
* Password

A typical local connection may use:

```text
Host: localhost
Port: 5432
```

Example environment configuration:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tradepulse
DB_USERNAME=postgres
DB_PASSWORD=your-password
```

Credentials should not be committed to source control.

---

## 10. Redis

Redis is used for fast in-memory data operations.

Typical local configuration:

```env
REDIS_HOST=localhost
REDIS_PORT=6379
```

Redis may be used for:

* Caching
* Sessions
* Rate limiting
* Temporary data
* Frequently accessed information

Verify that Redis is running before starting services that depend on it.

---

## 11. MongoDB

MongoDB may be used for document-oriented data.

Typical local configuration:

```env
MONGODB_HOST=localhost
MONGODB_PORT=27017
MONGODB_DATABASE=tradepulse
```

MongoDB should only be enabled for services that require it.

---

## 12. Apache Kafka

Kafka is used for asynchronous communication between TradePulse services.

A typical local Kafka configuration may include:

```env
KAFKA_BOOTSTRAP_SERVERS=localhost:9092
```

Example event topics may include:

```text
product-events
inventory-events
order-events
payment-events
notification-events
```

Services that publish or consume events must be configured with the correct Kafka broker address.

---

## 13. Keycloak

Keycloak provides authentication and authorization.

The local Keycloak configuration may include:

```env
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=tradepulse
```

The local Keycloak environment should contain:

* A TradePulse realm
* Required client applications
* User roles
* Platform roles
* Required authentication settings

Example roles may include:

```text
ADMIN
CUSTOMER
RETAILER
PRODUCER
COURIER
```

The exact role configuration should match the TradePulse authorization architecture.

---

## 14. Zipkin

Zipkin provides distributed tracing.

A local Zipkin instance may be available at:

```text
http://localhost:9411
```

Backend services should be configured to send trace information to Zipkin.

Tracing helps developers investigate requests that pass through multiple services.

Example:

```text
Frontend
    ↓
API Gateway
    ↓
Order Service
    ↓
Payment Service
    ↓
Notification Service
```

---

## 15. Docker

Docker may be used to run infrastructure services locally.

Typical Docker services may include:

```text
PostgreSQL
Redis
MongoDB
Kafka
Zookeeper or Kafka dependency
Keycloak
Zipkin
```

A Docker Compose configuration can simplify local setup:

```bash
docker compose up -d
```

To stop the services:

```bash
docker compose down
```

To view running containers:

```bash
docker ps
```

To view logs:

```bash
docker compose logs
```

---

## 16. Environment Variables

Each service should use environment-specific configuration.

Example:

```env
APP_ENV=development

SERVER_PORT=8081

DB_HOST=localhost
DB_PORT=5432
DB_NAME=tradepulse
DB_USERNAME=postgres
DB_PASSWORD=

REDIS_HOST=localhost
REDIS_PORT=6379

KAFKA_BOOTSTRAP_SERVERS=localhost:9092

KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=tradepulse

ZIPKIN_URL=http://localhost:9411
```

Sensitive values should be stored in:

* Local environment files
* Operating system environment variables
* Secret management tools

Do not commit sensitive environment files to Git.

---

## 17. Starting Infrastructure Services

Before starting backend microservices, start the infrastructure dependencies.

Recommended order:

```text
1. PostgreSQL
2. MongoDB
3. Redis
4. Kafka
5. Keycloak
6. Zipkin
7. Backend Services
8. Frontend Applications
```

The actual startup order may vary depending on service dependencies.

---

## 18. Starting Backend Services

Each Spring Boot microservice should be started according to its project configuration.

Example:

```bash
cd services/user-service
mvn spring-boot:run
```

Another service:

```bash
cd services/product-service
mvn spring-boot:run
```

Each service should have:

* A unique port
* Its required environment variables
* Its database configuration
* Its messaging configuration
* Its health endpoint

---

## 19. Starting the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend should be configured to communicate with the local API Gateway or backend API.

Example:

```env
VITE_API_BASE_URL=http://localhost:8080
```

---

## 20. Local Development Workflow

A typical development workflow is:

```text
1. Pull the latest code
        ↓
2. Start infrastructure services
        ↓
3. Start backend services
        ↓
4. Start frontend applications
        ↓
5. Implement changes
        ↓
6. Run tests
        ↓
7. Review logs
        ↓
8. Commit changes
```

---

## 21. Testing Local Changes

Developers should test changes before committing them.

Testing may include:

### Backend Tests

```bash
mvn test
```

### Frontend Linting

```bash
npm run lint
```

### Frontend Build

```bash
npm run build
```

### API Testing

API endpoints may be tested using:

* Swagger UI
* Postman
* Automated integration tests

---

## 22. Health Checks

Each backend service should expose a health check where supported.

Health checks help confirm that:

* The service is running
* The database is available
* Required dependencies are reachable

A service should not be considered fully operational simply because the application process has started.

---

## 23. Stopping Local Services

To stop a Spring Boot service:

```text
Press Ctrl + C
```

To stop Docker services:

```bash
docker compose down
```

To stop a specific container:

```bash
docker stop <container-name>
```

---

## 24. Common Local Development Problems

### PostgreSQL Connection Failed

Check:

* PostgreSQL is running
* Port `5432` is available
* Database exists
* Username is correct
* Password is correct

---

### Redis Connection Refused

Check:

* Redis is running
* Host is correct
* Port `6379` is available

---

### Kafka Cannot Connect

Check:

* Kafka is running
* Broker address is correct
* Port `9092` is available
* Kafka listeners are correctly configured

---

### Java Not Found

Check:

```bash
java -version
```

If Java is not found, configure the JDK and `JAVA_HOME`.

---

### Maven Not Found

Check:

```bash
mvn -version
```

Use the Maven Wrapper if available.

---

### Frontend Cannot Connect to Backend

Check:

* Backend service is running
* API Gateway is running
* API base URL is correct
* CORS configuration
* Network port configuration

---

## 25. Local Development Best Practices

Developers should:

* Keep dependencies updated carefully
* Use the project-defined tool versions
* Avoid committing secrets
* Keep infrastructure configurations documented
* Use separate development databases
* Test changes before committing
* Review service logs
* Use meaningful Git commits

---

## 26. Document Maintenance

This guide should be updated whenever:

* New infrastructure services are introduced
* Development requirements change
* Backend services are added
* Frontend applications change
* Environment variables change
* Local startup procedures change

The local development guide should always reflect the current TradePulse development environment.
