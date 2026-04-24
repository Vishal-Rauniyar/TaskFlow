# TaskFlow – Mini SaaS Task Management System

A production-ready full-stack task management application with JWT authentication and multi-user support.

---

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | React 18, React Router v6, Tailwind CSS, Axios  |
| Backend    | Node.js, Express.js                             |
| Database   | PostgreSQL + Sequelize ORM                      |
| Auth       | JWT (jsonwebtoken) + bcryptjs (password hashing)|
| Validation | express-validator (backend), custom (frontend)  |

---

## Features Implemented

### Authentication
- ✅ Signup with name, email, password
- ✅ Login with JWT token response
- ✅ Password hashing with bcrypt (12 salt rounds)
- ✅ JWT-protected routes (middleware)
- ✅ Token stored in localStorage; auto-attached via Axios interceptor
- ✅ Auto-logout on 401 (token expiry)

### Task Management (Multi-User)
- ✅ Create tasks with title, description, status, priority, due date
- ✅ Each user sees **only their own tasks** (userId scoped queries)
- ✅ Update task — all fields editable
- ✅ One-click status cycling: Pending → In Progress → Completed
- ✅ Delete tasks (with confirmation)
- ✅ Filter by status and priority
- ✅ Full-text search (title + description, debounced)
- ✅ Task statistics summary (total, pending, in-progress, completed)
- ✅ Overdue date highlighting

### Backend Architecture
- ✅ MVC folder structure: `controllers/`, `routes/`, `models/`, `middleware/`
- ✅ Global error handling middleware
- ✅ Input validation middleware (express-validator)
- ✅ Proper HTTP status codes throughout
- ✅ CORS configured for frontend origin

### Database
- ✅ PostgreSQL with Sequelize ORM
- ✅ UUID primary keys (not sequential integers)
- ✅ User → Task one-to-many association with CASCADE delete
- ✅ Sequelize model hooks for password hashing
- ✅ Auto-sync on server start

---

## Project Structure

```
taskmanager/
├── server/
│   ├── config/
│   │   └── database.js          # Sequelize instance
│   ├── controllers/
│   │   ├── authController.js    # signup, login, getMe
│   │   └── taskController.js    # CRUD operations
│   ├── middleware/
│   │   ├── auth.js              # JWT protect middleware
│   │   ├── errorHandler.js      # Global error handler
│   │   └── validate.js          # express-validator rules
│   ├── models/
│   │   ├── index.js             # Associations
│   │   ├── User.js              # User model
│   │   └── Task.js              # Task model
│   ├── routes/
│   │   ├── auth.js              # /api/auth/*
│   │   └── tasks.js             # /api/tasks/*
│   ├── .env.example
│   ├── package.json
│   └── server.js                # Entry point
│
└── client/
    ├── src/
    │   ├── api/
    │   │   └── axios.js         # Axios instance + interceptors
    │   ├── context/
    │   │   └── AuthContext.jsx  # Auth state management
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   └── Dashboard.jsx    # Main task UI
    │   ├── App.jsx              # Routes + protected routes
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

---

## API Endpoints

### Auth
| Method | Route              | Access  | Description         |
|--------|--------------------|---------|---------------------|
| POST   | /api/auth/signup   | Public  | Register new user   |
| POST   | /api/auth/login    | Public  | Login, get JWT      |
| GET    | /api/auth/me       | Private | Get current user    |

### Tasks (all require `Authorization: Bearer <token>`)
| Method | Route           | Description                 |
|--------|-----------------|-----------------------------|
| GET    | /api/tasks      | Get all tasks (with filters)|
| POST   | /api/tasks      | Create a new task           |
| GET    | /api/tasks/:id  | Get a single task           |
| PUT    | /api/tasks/:id  | Update a task               |
| DELETE | /api/tasks/:id  | Delete a task               |

#### GET /api/tasks – Query Params
| Param    | Example       | Description          |
|----------|---------------|----------------------|
| status   | pending       | Filter by status     |
| priority | high          | Filter by priority   |
| search   | "meeting"     | Search title + desc  |
| sortBy   | dueDate       | Sort field           |
| order    | ASC           | ASC or DESC          |

---

## Setup & Running Locally

### Prerequisites
- Node.js v18+
- PostgreSQL 14+

### 1. Clone the repo
```bash
git clone https://github.com/Vishal-Rauniyar/TaskFlow.git
cd taskmanager
```

### 2. Backend setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your PostgreSQL credentials and JWT secret
npm run dev
```

### 3. Create the database
```sql
-- In psql or pgAdmin:
CREATE DATABASE taskmanager;
```
Sequelize will auto-create the tables on first run via `sequelize.sync({ alter: true })`.

### 4. Frontend setup
```bash
cd ../client
npm install
npm run dev
```

### 5. Open in browser
- Frontend: http://localhost:5173
- API: http://localhost:5000/api/health

---

## Environment Variables

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskmanager
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

---

