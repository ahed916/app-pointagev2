import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from "react-hot-toast";

import Login from './pages/Login';
import './App.css';
import AdminLayout from './layouts/AdminLayout';
import ProfessorLayout from './layouts/ProfessorLayout';
import StudentLayout from './layouts/StudentLayout';

import ProfessorDashboard from './pages/ProfessorDashboard';
import ProfessorStudents from './pages/ProfessorStudents';
import ProfessorAttendance from './pages/ProfessorAttendance';

import StudentDashboard from './pages/StudentDashboard';

import DashboardAdmin from './pages/DashboardAdmin';
import UserManagementAdmin from './pages/UserManagementAdmin';
import ClassManagementAdmin from './pages/ClassManagementAdmin';
import CreateUserAdmin from './pages/CreateUserAdmin';
import EditUserAdmin from "./pages/EditUserAdmin";
import ViewUserAdmin from "./pages/ViewUserAdmin";

function App() {
  return (
    <div className="min-h-screen w-full relative">
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardAdmin />} />
          <Route path="dashboard-admin" element={<DashboardAdmin />} />
          <Route path="user-management-admin" element={<UserManagementAdmin />} />
          <Route path="class-management-admin" element={<ClassManagementAdmin />} />
          <Route path="create-user" element={<CreateUserAdmin />} />
          <Route path="edit-user/:id" element={<EditUserAdmin />} />
          <Route path="users/:id/view" element={<ViewUserAdmin />} />
        </Route>

        {/* Professor Routes */}
        <Route path="/professor" element={<ProfessorLayout />}>
          <Route index element={<ProfessorDashboard />} />
          <Route path="dashboard" element={<ProfessorDashboard />} />
          <Route path="students" element={<ProfessorStudents />} />
          <Route path="attendance" element={<ProfessorAttendance />} />
           {/* ✅ */}
        </Route>

        {/* Student Routes */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="dashboard" element={<StudentDashboard />} /> {/* ✅ Fixed */}
        </Route>
      </Routes>
      <Toaster />
    </div>
  );
}

export default App;