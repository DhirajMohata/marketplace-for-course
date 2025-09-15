import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { AuthProvider, useAuth } from './components/auth/AuthProvider'
import { SellerHeader } from '@/components/layout/SellerHeader'
import { AuthPage } from './pages/AuthPage'
import CreateCoursePage from './pages/CreateCoursePage'
import { DashboardPage } from '@/pages/DashboardPage'
import { CoursesPage } from '@/pages/CoursesPage'
import './App.css'

// Main App component with authentication
function AppContent() {
  const { isAuthenticated, user, logout } = useAuth()

  const handleProfileClick = () => {
    console.log('Profile clicked')
    // Navigate to profile page
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <SellerHeader
        isLoggedIn={isAuthenticated}
        instructor={user ? {
          id: user.id,
          name: `${user.first_name} ${user.last_name}`,
          email: user.email,
          avatar: undefined,
          total_students: 0, // Will be replaced with real data
          total_revenue: 0 // Will be replaced with real data
        } : null}
        onProfileClick={handleProfileClick}
        onLoginClick={() => window.location.href = '/auth'}
        onLogoutClick={logout}
      />

      <main>
        <Routes>
          {/* Auth Routes */}
          <Route
            path="/auth"
            element={
              !isAuthenticated ? (
                <AuthPage />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            }
          />

          {/* Root redirect */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <DashboardPage />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          <Route
            path="/courses"
            element={
              isAuthenticated ? (
                <CoursesPage />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          <Route
            path="/courses/new"
            element={
              isAuthenticated ? (
                <CreateCoursePage />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          <Route
            path="/courses/:id/edit"
            element={
              isAuthenticated ? (
                <EditCoursePage />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          {/* Analytics Routes */}
          <Route
            path="/analytics"
            element={
              isAuthenticated ? (
                <AnalyticsPage />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          {/* Profile Routes */}
          <Route
            path="/profile"
            element={
              isAuthenticated ? (
                <ProfilePage />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          {/* Settings Routes */}
          <Route
            path="/settings"
            element={
              isAuthenticated ? (
                <SettingsPage />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

// Placeholder components for routes not yet implemented

function EditCoursePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Edit Course</h1>
        <p className="text-gray-600 dark:text-gray-400">Course editing page coming soon...</p>
      </div>
    </div>
  )
}

function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400">Analytics page coming soon...</p>
      </div>
    </div>
  )
}

function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        <p className="text-gray-600 dark:text-gray-400">Profile page coming soon...</p>
      </div>
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Settings page coming soon...</p>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-400 mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          The page you're looking for doesn't exist.
        </p>
        <a
          href="/dashboard"
          className="bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors"
        >
          Go to Dashboard
        </a>
      </div>
    </div>
  )
}

export default App