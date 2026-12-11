
# Backend Module

## Overview
The backend of the Subscription Control Management System is developed using Node.js, Express.js and MongoDB.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Backend Structure

- config: Database configuration
- middleware: Authentication and error handling
- models: MongoDB schemas
- routes: API endpoints
- services: Business logic

## Features
- User and admin authentication
- Role-based access control
- Subscription plan management
- Subscription creation and cancellation
- Database integration
- Centralized error handling

## API Routes

| Route | Purpose |
|---|---|
| /api/auth | Authentication |
| /api/plans | Plan management |
| /api/subscriptions | Subscription management |
| /health | Server health check |

## Running the Backend

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The backend runs on port 5000 by default.
