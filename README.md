# High-Concurrency Express Boilerplate

A production-ready Express.js boilerplate designed for high-concurrency, scalability, and clean maintainability.

## Features

- **Clean Architecture**: Domain-Driven Design (DDD) with clear separation of concerns (Domain, Application, Infrastructure, Interface).
- **TypeScript**: Robust, fully-typed codebase for enhanced reliability and developer experience.
- **High Performance**: 
  - **Node.js Clustering**: Automatic load balancing across CPU cores (parameterized).
  - **Pino Logger**: Extremely low-overhead logging with daily file rotation.
- **Security**: 
  - **JWT Authentication**: Stateless authentication with automatic token verification.
  - **RBAC (Role-Based Access Control)**: Granular access control for Admins and Users.
  - **Helmet & CORS**: Hardened HTTP headers and cross-origin resource sharing configuration.
  - **Rate Limiting**: Protection against brute-force and DDoS attacks.
- **Database Logic**:
  - **Sequelize ORM**: Powerful MySQL integration with migrations and seeders.
  - **Soft Deletes**: Paranoid models for safe data management.
- **Documentation**: 
  - **Swagger UI**: Interactive API documentation at `/api-docs`.
  - **Postman Collection**: Pre-configured `api-collection.json` for rapid testing.
- **Validation**: Strict request payload validation using Joi schemas.
- **File Management**: Integrated Multer setup for secure employee document uploads.

## Prerequisites

- Node.js (v18+)
- MySQL Database

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configuration**:
   Copy `.env.example` to `.env` and configure your database and authentication settings.
   ```bash
   cp .env.example .env
   ```

3. **Database Initialization**:
   ```bash
   # Create database (via utility script)
   node scripts/create-db.js
   
   # Run migrations
   npm run migrate
   
   # Run seeders (Creates initial Roles & Admin/User accounts)
   npm run seed
   ```

4. **Run the Application**:
   ```bash
   # Development mode (with hot-reload)
   npm run dev
   
   # Production mode (Build & Start)
   npm run build
   npm start
   ```

## Folder Structure

- `src/domain`: Business entities and repository interfaces.
- `src/application`: Business logic and use cases.
- `src/infrastructure`: External implementations (Database models, Repositories, Config).
- `src/interfaces`: HTTP adapters (Controllers, Routes, Middlewares).
- `src/shared`: Global utilities, error classes, and shared helpers.
- `logs/`: Daily rotated log files.
- `uploads/`: Storage for employee documents.

## API Documentation

Explore all available endpoints via Swagger UI: `http://localhost:3000/api-docs`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | `development`, `qa`, or `production` | `development` |
| `USE_CLUSTERING` | Enable multi-core processing | `true` |
| `DB_HOST` | Database host | `localhost` |
| `JWT_SECRET` | Secret key for JWT signing | - |

## Contributing

This boilerplate is designed to be extensible. Follow the Clean Architecture layers when adding new features:
1. Define Entity in `domain`.
2. Implement Model in `infrastructure/database/models`.
3. Create Use Case in `application`.
4. Register Route and Controller in `interfaces`.

---
*Maintained by Antigravity*
