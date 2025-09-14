import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminDashboard from './AdminDashboard';
import TeacherDashboard from './TeacherDashboard';
import StudentDashboard from './StudentDashboard';
import ParentDashboard from './ParentDashboard';
const Dashboard = () => {
  const { user, isAdmin, isTeacher, isStudent, isParent, loading } = useAuth();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Route to role-specific dashboards
        if (isAdmin()) {
    return <AdminDashboard />;
  }

  if (isTeacher()) {
    return <TeacherDashboard />;
  }

  if (isStudent()) {
    return <StudentDashboard />;
  }

  if (isParent()) {
    return <ParentDashboard />;
  }

  // Fallback for users without specific roles
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to EduVerse LMS</h2>
        <p className="text-gray-600 mb-4">Your account is being set up. Please contact your administrator.</p>
        <p className="text-sm text-gray-500">Current role: {user?.roles?.[0] || 'No role assigned'}</p>
      </div>
    </div>
  );
};

export default Dashboard;
