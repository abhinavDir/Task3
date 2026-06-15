# MERN Stack Secure Authentication System

A complete MERN (MongoDB, Express, React, Node) stack authentication framework.

## Project Structure

```text
mern-auth-project/
├── backend/
│   ├── config/          # Database connection setup
│   ├── controllers/     # Authentication request controllers (register, login, profile)
│   ├── middleware/      # JWT authorization route guards
│   ├── models/          # Mongoose database models (User schema)
│   ├── routes/          # Express API route bindings
│   ├── .env             # Environment variables (port, db connection, JWT secret)
│   ├── package.json     # Node script configuration and backend dependencies
│   └── server.js        # Express application entry point
│
└── frontend/
    ├── src/
    │   ├── components/  # Reusable React components (Navbar, ProtectedRoute)
    │   ├── context/     # Global state machine (AuthContext)
    │   ├── pages/       # Router layouts (Home, Login, Register, Dashboard)
    │   ├── services/    # HTTP client instances (Axios configuration)
    │   ├── App.jsx      # Router declarations & layout configuration
    │   ├── index.css    # Premium CSS design system, typography, animations
    │   └── main.jsx     # Document mount entry point
    │
    ├── index.html       # Vite root entry template
    ├── package.json     # React bundler configurations
    └── vite.config.js   # Vite configuration
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.0.0 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (running locally or a MongoDB Atlas URI cloud connection)

---

### Step 1: Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Review the environment configuration (`.env`). It contains:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/mern-auth-db
   JWT_SECRET=supersecretkeyforjwtverification_changethisinproduction
   NODE_ENV=development
   ```
   *Make sure MongoDB is running locally on port `27017` or swap `MONGO_URI` to your Atlas URI.*

3. Start the Express backend server:
   - For development (with auto-reload):
     ```bash
     npm run dev
     ```
   - For standard start:
     ```bash
     npm start
     ```
   You should see:
   `MongoDB Connected: 127.0.0.1` and `Server running in development mode on port 5000`.

---

### Step 2: Frontend Setup

1. Open a new terminal tab and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   The local development URL will be printed (typically `http://localhost:5173`).

---

## API Documentation

The backend exposes the following endpoints under `/api/auth`:

| Method | Endpoint | Description | Access | Auth Header |
|:---|:---|:---|:---|:---|
| **POST** | `/api/auth/register` | Register a new user profile | Public | *None* |
| **POST** | `/api/auth/login` | Authenticate credentials & return token | Public | *None* |
| **GET** | `/api/auth/me` | Retrieve authenticated profile | Protected | `Bearer <token>` |
| **GET** | `/api/health` | Diagnostic server status check | Public | *None* |

---

## Key Features Implemented

1. **Password Protection**: Salting and hashing are performed dynamically via Mongoose schema lifecycle hooks using `bcryptjs`.
2. **Stateless JWT Guarding**: Routes are protected on the server using authorization parsing middleware.
3. **Vite + Axios Client**: Setup with custom interceptors that fetch the JWT from `localStorage` and inject it into outgoing requests.
4. **React Context Auth**: Centralized state management provides loading wrappers and sign-in credentials down the component tree.
5. **Secure SPA Routing**: `<ProtectedRoute>` prevents unauthenticated clients from visiting `/dashboard`, redirecting them back to `/login` and preserving their target page.
6. **Premium Responsive Aesthetics**: Custom glassmorphism cards, responsive dark layout, interactive inputs, and responsive layout styling.
