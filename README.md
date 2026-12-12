# Secure Connect and Communication Platform (Web Dev III - Lab 4)

A secure backend server application built with **Node.js**, **Express.js**, **MongoDB**, **JWT**, **bcrypt**, **Socket.IO**, and **Node.js EventEmitter**. Developed for the **Web Dev III (Unit 4)** lab assignment at K.R. Mangalam University, this project implements stateless JWT authentication, Role-Based Access Control (RBAC), protected personal notes CRUD APIs, and real-time room-based chat without pre-built authentication starter kits.

---

## Features

- **User Authentication:** Secure signup and login with password hashing via `bcrypt` and token generation via `jsonwebtoken` (supported via HTTP-only cookies and `Bearer` headers).
- **Protected Routes & RBAC:** Custom middleware (`verifyToken` and `authorizeRoles`) restricting unauthorized access (`403 Forbidden`) and enforcing user/admin permissions.
- **Personal Notes CRUD API:** Create, read, update, and delete personal notes tied exclusively to the authenticated owner's ID.
- **Real-Time Communication:** Bidirectional, room-based live messaging (`joinRoom`, `chatMessage`) powered by `Socket.IO`.
- **Event-Driven Logging:** Custom `EventEmitter` hooks (`userRegistered`, `userLoggedIn`, `noteCreated`) logging server activity in real time.
- **Environment Security:** Sensitive credentials (`PORT`, `MONGO_URI`, `JWT_SECRET`) managed through `dotenv` and excluded from version control via `.gitignore`.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose
- **Authentication & Security:** `jsonwebtoken`, `bcrypt`, `cookie-parser`, `dotenv`
- **Real-Time & Events:** `socket.io`, Node.js `events` (`EventEmitter`)

---

## Project Structure

```text
secure-connect-lab4/
├── .env                  # Environment variables (excluded from Git)
├── .gitignore            # Ignores node_modules/ and .env
├── package.json          # Project metadata and dependencies
├── server.js             # Entry point, Express setup, and Socket.IO server
├── db.js                 # MongoDB connection handler
├── EventEmitter.js       # Custom application event listeners
├── models/
│   ├── User.js           # User schema (username, email, password, role)
│   └── Note.js           # Note schema (title, content, owner, timestamps)
├── middleware/
│   └── authMiddleware.js # JWT verification & Role-Based Access Control
└── routes/
    ├── authRoutes.js     # Signup, login, and admin RBAC endpoints
    └── noteRoutes.js     # Protected CRUD endpoints for personal notes
