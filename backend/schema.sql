-- APSCO Industries Database Schema
-- Run: psql -U postgres -d apsco_db -f schema.sql

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id         SERIAL PRIMARY KEY,
  full_name  VARCHAR(100) NOT NULL,
  email      VARCHAR(150) UNIQUE NOT NULL,
  password   VARCHAR(255) NOT NULL,
  role       VARCHAR(20) NOT NULL DEFAULT 'employee'
               CHECK (role IN ('employee', 'executive', 'admin')),
  department VARCHAR(100),
  phone      VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id        SERIAL PRIMARY KEY,
  user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  check_in  TIMESTAMP,
  check_out TIMESTAMP,
  date      DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE (user_id, date)
);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(200) NOT NULL,
  description TEXT,
  assigned_to INTEGER REFERENCES users(id) ON DELETE SET NULL,
  assigned_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  location    VARCHAR(200),
  deadline    DATE,
  priority    VARCHAR(20) DEFAULT 'medium'
                CHECK (priority IN ('low', 'medium', 'high')),
  status      VARCHAR(30) DEFAULT 'pending'
                CHECK (status IN ('pending', 'in_progress', 'completed')),
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id           SERIAL PRIMARY KEY,
  name         VARCHAR(100) NOT NULL,
  email        VARCHAR(150) NOT NULL,
  phone        VARCHAR(20),
  company_name VARCHAR(150),
  message      TEXT NOT NULL,
  submitted_at TIMESTAMP DEFAULT NOW()
);
