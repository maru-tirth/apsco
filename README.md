# Apsco - Employee Management & Attendance System

A comprehensive full-stack application for managing employee attendance, tasks, and administrative oversight. Built with a robust Node.js/PostgreSQL backend and a modern React frontend.

## 🚀 Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Axios, Context API.
- **Backend:** Node.js, Express.js, PostgreSQL.
- **Authentication:** JWT-based Auth with Role-based Access Control (RBAC).

---

## 📂 Project Structure

### Backend (`/backend/`)

| Layer           | Files                                                                                                            |
| :-------------- | :--------------------------------------------------------------------------------------------------------------- |
| **Config**      | `server.js`, `config/db.js`, `schema.sql`, `.env`                                                                |
| **Middleware**  | `auth.js`, `roleGuard.js`, `errorHandler.js`                                                                     |
| **Models**      | `userModel.js`, `attendanceModel.js`, `taskModel.js`, `contactModel.js`                                          |
| **Controllers** | `authController.js`, `userController.js`, `attendanceController.js`, `taskController.js`, `contactController.js` |
| **Routes**      | 5 route files managing all API endpoints                                                                         |

### Frontend (`/frontend/`)

| Layer         | Files                                                                                   |
| :------------ | :-------------------------------------------------------------------------------------- |
| **Config**    | `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`               |
| **Core**      | `main.jsx`, `App.jsx`, `index.css`, `api/axios.js`, `AuthContext.jsx`, `useAuth.js`     |
| **Common**    | `Navbar`, `Footer`, `Spinner`, `ProtectedRoute`                                         |
| **Dashboard** | `Sidebar`, `DashboardLayout`                                                            |
| **Landing**   | `HeroSection`, `AboutSection`, `ServicesSection`, `WhyChooseUs`, `ContactSection`       |
| **Auth**      | `LoginPage`, `SignupPage`                                                               |
| **Employee**  | `Dashboard`, `AttendancePage`, `AttendanceHistory`, `MyTasksPage`                       |
| **Executive** | `Dashboard`, `AllEmployeesPage`, `AssignTaskPage`, `EditTaskPage`, `ViewAttendancePage` |

---

## 🛠️ Getting Started

### Prerequisites

- Node.js (v14+)
- PostgreSQL
- npm or yarn

### Step 1: Database Setup

Run the following commands in your terminal to create the database and initialize the schema:

```bash
# Create the database
psql -U postgres -c "CREATE DATABASE apsco_db;"

# Initialize tables and schema
psql -U postgres -d apsco_db -f backend/schema.sql
```

### Step 2: Environment Configuration

Create a `.env` file in the `backend/` directory and add your PostgreSQL credentials:

```env
PORT=5000
DATABASE_URL=postgres://postgres:your_password@localhost:5432/apsco_db
JWT_SECRET=your_jwt_secret_key
```

### Step 3: Backend Installation

```bash
cd backend
npm install
npm run dev
```

### Step 4: Frontend Installation

```bash
cd frontend
npm install
npm run dev
```

The application will be available at: **`http://localhost:5173`**

---

## 🔐 Default Login Credentials

You can use the following accounts to test the different role-based dashboards:

| Role          | Email                 | Password       |
| :------------ | :-------------------- | :------------- |
| **Employee**  | `employee@apsco.com`  | `employee123`  |
| **Executive** | `executive@apsco.com` | `executive123` |

---

## ✨ Features

- **Landing Page:** Professional landing page with service overviews and contact forms.
- **Attendance System:** Employees can check in/out and view their attendance history.
- **Task Management:** Executives can assign, edit, and track tasks for employees.
- **Admin Oversight:** Dedicated Executive dashboard to view all employee records.
- **Role Guards:** Secure routes ensuring users only access authorized content.
