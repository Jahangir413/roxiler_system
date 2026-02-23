# Roxiler Backend

Express.js REST API for the store rating platform. Uses Sequelize and MySQL.

## Setup

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Configure environment variables in `.env` (see example above).
3. Run migrations:
   ```bash
   npx sequelize-cli db:migrate
   ```
4. Start server (dev):
   ```bash
   npm run dev
   ```

## Features

- JWT authentication
- Role-based access control (admin, user, owner)
- CRUD endpoints for users, stores, and ratings

## API notes

Base URL: `/api`

- `POST /auth/signup`, `/auth/login`
- Protected routes require `Authorization: Bearer <token>` header
