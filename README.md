# Node.js Course Management API

A REST API built with Node.js, Fastify, and PostgreSQL for managing courses and user authentication.

## 🚀 Technologies Used

- **Node.js 22.18.0** - JavaScript runtime environment
- **Fastify** - Fast and low overhead web framework
- **PostgreSQL 17** - Relational database
- **Drizzle ORM** - TypeScript ORM for SQL databases
- **TypeScript** - Type-safe JavaScript
- **Zod** - Schema validation library
- **JWT** - JSON Web Tokens for authentication
- **Argon2** - Password hashing
- **Vitest** - Testing framework
- **Docker** - Containerization

## 📦 Features

- **Authentication & Authorization**

  - JWT-based authentication
  - Role-based access control (Student/Manager)
  - Secure password hashing with Argon2

- **Course Management**

  - Create courses (Manager only)
  - List courses with pagination and search
  - Get course by ID
  - Prevent duplicate course titles

- **API Documentation**
  - OpenAPI/Swagger specification
  - Interactive documentation with Scalar

## 🏗️ Project Structure

```
src/
├── @types/          # TypeScript declarations
├── database/        # Database configuration and schema
├── routes/          # API route handlers
│   ├── hooks/       # Fastify hooks for middleware
│   └── *.test.ts    # Unit tests
├── utils/           # Utility functions
├── app.ts           # Fastify app configuration
└── server.ts        # Server entry point
```

## 🗄️ Database Schema

- **users** - User management with roles
- **courses** - Course information
- **enrollments** - User course enrollments

## 🛠️ Setup & Installation

### Prerequisites

- Node.js 22.18.0 or later
- Docker and Docker Compose
- PostgreSQL 17 (or use Docker)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd course-management-api-challenge
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   Create a `.env` file in the root directory:

   ```env
   NODE_ENV=development
   DATABASE_URL=postgres://postgres:postgres@localhost:5432/challenge
   JWT_SECRET=your-secret-key
   ```

   For testing, create a `.env.test` file:

   ```env
   NODE_ENV=test
   DATABASE_URL=postgres://postgres:postgres@localhost:5432/challenge_test
   JWT_SECRET=test-secret-key
   ```

4. **Start PostgreSQL with Docker**

   ```bash
   docker compose up -d
   ```

5. **Run Database Migrations**

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

6. **Seed Database (Optional)**
   ```bash
   npm run db:seed
   ```

## 🚀 Running the Application

### Development Mode

```bash
npm run dev
```

The server will start on `http://localhost:3000` with auto-reload enabled.

### Testing

```bash
npm test
```

### Database Management

```bash
# Generate migrations
npm run db:generate

# Apply migrations
npm run db:migrate

# Open Drizzle Studio (Database GUI)
npm run db:studio
```

## 📚 API Documentation

Once the server is running, you can access:

- **API Documentation**: `http://localhost:3000/docs`
- **Drizzle Studio**: Run `npm run db:studio`

## 🔐 Authentication

The API uses JWT tokens for authentication. To access protected endpoints:

1. **Login** via `POST /sessions` with email and password
2. **Use the token** in the `Authorization` header for subsequent requests

### Sample Login

```http
POST /sessions
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "123456"
}
```

## 📋 API Endpoints

- `POST /sessions` - User login
- `GET /courses` - List courses (with pagination and search)
- `POST /courses` - Create new course (Manager only)
- `GET /courses/:id` - Get course by ID

## 🧪 Testing

The project includes comprehensive unit tests for all routes using Vitest and Supertest.

```bash
# Run tests
npm test

# Run tests with coverage
npm run test -- --coverage
```

## 🚢 Deployment

The application is containerized and ready for deployment. Make sure to:

1. Set production environment variables
2. Use a production-ready PostgreSQL instance
3. Configure proper JWT secrets
4. Set up SSL/TLS for production

## 📄 License

This project is licensed under the ISC License.
