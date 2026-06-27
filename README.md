# RocketLog - Package Delivery API 🚀📦

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)

A REST API developed from scratch for a delivery application, created as a hands-on project for the **Rocketseat Fullstack Course**. The application allows full management of deliveries, from user creation and authentication to tracking the status and history (logs) of packages.

## 🎯 Features

*   **User Management**: Creation of users with different roles (`customer` and `sale`).
*   **Authentication**: Secure login generating a JWT token.
*   **Delivery Management**: 
    *   Creation of new deliveries associated with a user.
    *   Delivery status tracking (`processing`, `shipped`, `delivered`).
*   **Delivery Logs**: Detailed historical records and updates for each package.
*   **Automated Testing**: Integration test coverage using Jest and Supertest, including an isolated database setup.

## 🛠️ Technologies Used

This project was built with modern technologies from the Node.js ecosystem:

*   [Node.js](https://nodejs.org/) & [TypeScript](https://www.typescriptlang.org/)
*   [Express](https://expressjs.com/) - Fast, unopinionated, minimalist web framework.
*   [Prisma ORM](https://www.prisma.io/) - Next-generation Node.js and TypeScript ORM.
*   [PostgreSQL](https://www.postgresql.org/) - Relational database.
*   [Docker](https://www.docker.com/) - Database containerization (via `docker-compose`).
*   [Zod](https://zod.dev/) - TypeScript-first schema declaration and validation.
*   [Bcrypt](https://www.npmjs.com/package/bcrypt) & [JSONWebToken (JWT)](https://www.npmjs.com/package/jsonwebtoken) - Security and Authentication.
*   [Jest](https://jestjs.io/) & [Supertest](https://www.npmjs.com/package/supertest) - Automated testing frameworks.

## 🚀 How to Run the Project

### Prerequisites

Before you begin, ensure you have the following tools installed on your machine:
*   [Git](https://git-scm.com)
*   [Node.js](https://nodejs.org/en/) (Version 20+ recommended)
*   [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/)

### Step by step

1. **Clone this repository**
   ```bash
   git clone https://github.com/AndrePassoni/RocketLog.git
   ```

2. **Access the project folder in your terminal**
   ```bash
   cd RocketLog
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the database via Docker**
   ```bash
   docker-compose up -d
   ```

5. **Configure Environment Variables**
   Make sure the `.env` file is properly configured at the root of the project (use `.env.example` as a template):
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/rocketlog?schema=public"
   JWT_SECRET="your_secret_key_here"
   ```

6. **Run Prisma Migrations**
   This will create the tables in your database:
   ```bash
   npx prisma migrate dev
   ```

7. **Run the application in development mode**
   ```bash
   npm run dev
   ```
   *The server will start on the configured port (default: 3333).*

## 🧪 How to Run Tests

The application has automated tests configured with Jest. The tests use the environment variables configured in the `.env` file and clear the tables before each test, ensuring an isolated environment.

To run the tests, use the following command:

```bash
npm run test:dev
```

## 📝 Available Scripts

*   `npm run dev`: Starts the server in watch mode (reloads on file save).
*   `npm run test:dev`: Runs the integration test suite in Jest.

## 🗄️ Database Structure

The database consists of the following tables (mapped in Prisma):
*   **users**: Stores customer and seller data, as well as their hashed passwords and roles.
*   **deliveries**: Registers the packages, associating them with the responsible user, a description, and their current status.
*   **delivery_logs**: Update history of a delivery, linking the log description to the delivery ID.

---
Made with 💜 following the Fullstack course by [Rocketseat](https://www.rocketseat.com.br/)!
