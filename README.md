# High-Concurrency Express Boilerplate

A production-ready Express.js boilerplate designed for high-concurrency and scalability.

## Features
- **Clean Architecture**: Domain-driven design with clear separation of concerns.
- **TypeScript**: Fully typed codebase for better developer experience and reliability.
- **High Concurrency**: Parameterized Node.js clustering support.
- **Security**: JWT Authentication, RBAC, Helmet, CORS, and Rate Limiting.
- **Performance**: Compression, optimized Sequelize queries, and soft deletes.
- **API Documentation**: Automated Swagger UI.
- **Validation**: Strict request payload validation using Joi.
- **File Upload**: Support for multiple documents/images per employee.

## Getting Started

### Prerequisites
- Node.js (v18+)
- MySQL

### Installation
1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and configure your environment.
4. Run migrations: `npm run migrate`
5. Run seeders: `npm run seed`

### Environment Variables
- `USE_CLUSTERING`: Set to `true` to enable multi-core clustering.
- `NODE_ENV`: `development`, `qa`, or `production`.
- `DB_*`: Database connection details.
- `JWT_*`: Security secrets and expiration.

### API Documentation
Access the Swagger UI at `http://localhost:3000/api-docs` to explore all available endpoints.

## Employee Document Management
Employees can have multiple associated documents (images). Use the following endpoint to upload:
`POST /api/v1/employees/:id/documents` (Multipart data with `image` field).

## Postman Collection
A Postman collection is provided in `api-collection.json`. Import it into Postman to quickly test all endpoints.

## Cara Penggunaan

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Konfigurasi Environment**:
   Sesuaikan file `.env.development`, `.env.qa`, atau `.env.production` dengan credential database Anda.

3. **Inisialisasi Database**:
   ```bash
   # Buat database
   node scripts/create-db.js
   
   # Jalankan migrasi
   npm run migrate
   
   # Jalankan seeder (Admin & User default)
   npm run seed
   ```

4. **Jalankan Aplikasi**:
   ```bash
   # Development mode (dengan ts-node-dev & path-alias)
   npm run dev
   
   # Build & Production mode
   npm run build
   npm start
   ```

## Struktur Folder

- `src/domain`: Business entities & repository interfaces.
- `src/application`: Business logic (Use Cases).
- `src/infrastructure`: Implementasi detail (Database models, Repositories, Config).
- `src/interfaces`: HTTP adapters (Controllers, Routes, Middlewares).
- `src/shared`: Utils dan Error classes yang digunakan antar layer.

## API Endpoints Default

- `POST /api/v1/auth/register`: Registrasi user baru.
- `POST /api/v1/auth/login`: Login untuk mendapatkan JWT token.
- `GET /api/v1/auth/me`: Cek profile user saat ini (Protected).
- `GET /api/v1/auth/admin-only`: Endpoint khusus Admin (RBAC check).
- `GET /health`: Health check endpoint.
