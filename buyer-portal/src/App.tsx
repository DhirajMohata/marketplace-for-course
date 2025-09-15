import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { AuthProvider, useAuth } from './components/auth/AuthProvider'
import { Header } from '@/components/layout/Header'
import { AuthPage } from './pages/AuthPage'
import { LandingPage } from '@/pages/LandingPage'
import { BrowsePage } from '@/pages/BrowsePage'
import { CourseDetailPage } from '@/pages/CourseDetailPage'
import { DashboardPage } from '@/pages/DashboardPage'
import './App.css'

// Main App component with authentication
function AppContent() {
  const { isAuthenticated, user, logout } = useAuth()
  const [cartItemsCount, setCartItemsCount] = React.useState(3) // Demo data

  const handleSearch = (query: string) => {
    console.log('Search query:', query)
    // Navigate to browse page with search query
    window.location.href = `/browse?q=${encodeURIComponent(query)}`
  }

  const handleCartClick = () => {
    console.log('Cart clicked')
    // Navigate to cart page (to be implemented)
  }

  const handleProfileClick = () => {
    console.log('Profile clicked')
    // Navigate to profile page (to be implemented)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header
        isLoggedIn={isAuthenticated}
        user={user ? {
          id: user.id,
          name: `${user.first_name} ${user.last_name}`,
          email: user.email,
          avatar: undefined
        } : null}
        cartItemsCount={cartItemsCount}
        onSearchChange={handleSearch}
        onCartClick={handleCartClick}
        onProfileClick={handleProfileClick}
        onLoginClick={() => window.location.href = '/auth'}
        onLogoutClick={logout}
      />

      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/course/:id" element={<CourseDetailPage />} />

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
            path="/my-courses"
            element={
              isAuthenticated ? (
                <DashboardPage />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          {/* Category Routes */}
          <Route path="/category/:category" element={<BrowsePage />} />

          {/* Cart and Checkout */}
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />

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

function CartPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
        <p className="text-gray-600 dark:text-gray-400">Cart page coming soon...</p>
      </div>
    </div>
  )
}

function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Checkout</h1>
        <p className="text-gray-600 dark:text-gray-400">Checkout page coming soon...</p>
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
          href="/"
          className="bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors"
        >
          Go Home
        </a>
      </div>
    </div>
  )
}

export default App