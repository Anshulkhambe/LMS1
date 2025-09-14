import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Import components
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import UserProfile from './components/UserProfile'
import ClassManagement from './components/ClassManagement'
import Calendar from './components/Calendar'
import TenantConfig from './components/TenantConfig'
import ParentChildLink from './components/ParentChildLink'
import ContentManagement from './components/ContentManagement'
import UserManagement from './components/UserManagement'
import LearningPaths from './components/LearningPaths'
import Gamification from './components/Gamification'
import DiscussionForums from './components/DiscussionForums'
import ReviewSessions from './components/ReviewSessions'
import LearningAnalytics from './components/LearningAnalytics'
import QuestionBank from './components/QuestionBank';
import QuestionBankManagement from './components/QuestionBankManagement';
import AssessmentManagement from './components/AssessmentManagement'
import GradingCenter from './components/GradingCenter'
import AutoGradingResults from './components/AutoGradingResults'
import OfflineAssignments from './components/OfflineAssignments'
import StudentProgressTracking from './components/StudentProgressTracking'
import ParentPortal from './components/ParentPortal'
import InstructorDashboard from './components/InstructorDashboard'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import CustomReportBuilder from './components/CustomReportBuilder'
import StudentDashboard from './components/StudentDashboard'
import AdminDashboard from './components/AdminDashboard'
import TeacherDashboard from './components/TeacherDashboard'
import ParentDashboard from './components/ParentDashboard'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Register from './components/Register'
import ProtectedRoute from './components/ProtectedRoute'

// Import context
import { AuthProvider } from './context/AuthContext'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <Dashboard />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <UserProfile />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/classes" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <ClassManagement />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/calendar" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <Calendar />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/tenant-config" element={
              <ProtectedRoute requiredRole="ADMIN">
                <ErrorBoundary>
                  <TenantConfig />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/parent-child" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <ParentChildLink />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/content" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <ContentManagement />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/users" element={
              <ProtectedRoute requiredRole="ADMIN">
                <ErrorBoundary>
                  <UserManagement />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/learning-paths" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <LearningPaths />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/gamification" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <Gamification />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/forums" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <DiscussionForums />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/review-sessions" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <ReviewSessions />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/learning-analytics" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <LearningAnalytics />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/question-bank" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <QuestionBank />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/question-bank-management" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <QuestionBankManagement />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/assessments" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <AssessmentManagement />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/grading" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <GradingCenter />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/auto-grading" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <AutoGradingResults />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/offline-assignments" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <OfflineAssignments />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/student-progress" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <StudentProgressTracking />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/parent-portal" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <ParentPortal />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/instructor-dashboard" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <InstructorDashboard />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/analytics-dashboard" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <AnalyticsDashboard />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/custom-reports" element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <CustomReportBuilder />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/student-dashboard" element={
              <ProtectedRoute requiredRole="STUDENT">
                <ErrorBoundary>
                  <StudentDashboard />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/admin-dashboard" element={
              <ProtectedRoute requiredRole="ADMIN">
                <ErrorBoundary>
                  <AdminDashboard />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/teacher-dashboard" element={
              <ProtectedRoute requiredRole="TEACHER">
                <ErrorBoundary>
                  <TeacherDashboard />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
            <Route path="/parent-dashboard" element={
              <ProtectedRoute requiredRole="PARENT">
                <ErrorBoundary>
                  <ParentDashboard />
                </ErrorBoundary>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App;
