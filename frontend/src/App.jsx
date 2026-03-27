import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Public pages
import LandingPage from './pages/public/LandingPage';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';

// Employee pages
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import AttendancePage from './pages/employee/AttendancePage';
import AttendanceHistory from './pages/employee/AttendanceHistory';
import MyTasksPage from './pages/employee/MyTasksPage';

// Executive pages
import ExecutiveDashboard from './pages/executive/ExecutiveDashboard';
import AllEmployeesPage from './pages/executive/AllEmployeesPage';
import AssignTaskPage from './pages/executive/AssignTaskPage';
import EditTaskPage from './pages/executive/EditTaskPage';
import ViewAttendancePage from './pages/executive/ViewAttendancePage';

// Guards & layout
import ProtectedRoute from './components/common/ProtectedRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';

const App = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Employee protected routes */}
      <Route element={<ProtectedRoute allowedRoles={['employee']} />}>
        <Route element={<DashboardLayout role="employee" />}>
          <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
          <Route path="/employee/attendance" element={<AttendancePage />} />
          <Route path="/employee/history" element={<AttendanceHistory />} />
          <Route path="/employee/tasks" element={<MyTasksPage />} />
        </Route>
      </Route>

      {/* Executive/Admin protected routes */}
      <Route element={<ProtectedRoute allowedRoles={['executive', 'admin']} />}>
        <Route element={<DashboardLayout role="executive" />}>
          <Route path="/executive/dashboard" element={<ExecutiveDashboard />} />
          <Route path="/executive/employees" element={<AllEmployeesPage />} />
          <Route path="/executive/tasks/assign" element={<AssignTaskPage />} />
          <Route path="/executive/tasks/:id/edit" element={<EditTaskPage />} />
          <Route path="/executive/attendance" element={<ViewAttendancePage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
