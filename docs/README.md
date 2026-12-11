# Subscription Control Management System

A web-based application to manage and track existing subscriptions across platforms like Netflix, JioHotstar, Amazon Prime Video, Spotify and YouTube Premium.

## Features

**User**
- Register and login.
- Add and manage subscriptions.
- Track subscription prices and renewal dates.
- Edit and cancel subscriptions.
- View subscription status.

**Admin**
- Admin login.
- Manage subscription platforms and plans.
- View registered users.
- Monitor all user subscriptions.

## Technologies Used

- Frontend: React.js, CSS
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT
- Password Security: bcryptjs

## Project Structure

```text
subscription-control-management-system/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── index.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## Installation

**1. Backend**

```bash
cd backend
npm install
node index.js
```

**2. Frontend**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Configure MongoDB connection and JWT secret in the backend `.env` file.

## Application URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Future Enhancements

- Renewal reminders.
- Monthly subscription expense tracking.
- Email notifications.
- Subscription analytics.

## Author

Developed as a Full Stack Development academic project.
