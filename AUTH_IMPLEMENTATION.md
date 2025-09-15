# Authentication Implementation Guide

## 🎯 Overview
This document outlines the authentication system for our course marketplace with separate buyer and seller portals.

## 🏗️ Authentication Architecture

### User Types
1. **Students (Buyers)** - Use Medusa's built-in Customer module
2. **Instructors (Sellers)** - Use Medusa's User module + custom instructor profiles
3. **Admins** - Use Medusa's built-in Admin system

## 🔑 Backend Authentication (Medusa v2)

### For Buyers (Students)
```typescript
// Built into Medusa v2 - Customer module
POST /store/auth/register
POST /store/auth/login
GET  /store/auth/me
POST /store/auth/logout
POST /store/auth/forgot-password
POST /store/auth/reset-password
```

### For Sellers (Instructors)
```typescript
// Custom implementation needed
POST /seller/auth/register     // Register as instructor
POST /seller/auth/login        // Login to seller portal
GET  /seller/auth/me          // Get instructor profile
POST /seller/auth/logout      // Logout
PUT  /seller/auth/profile     // Update instructor profile
```

### JWT Token Flow
```
┌─ Login Request ─┐    ┌─ Medusa Backend ─┐    ┌─ JWT Response ─┐
│ email/password  │ -> │ Validate & Hash  │ -> │ Access Token   │
│                 │    │ Generate JWT     │    │ Refresh Token  │
└─────────────────┘    └──────────────────┘    └────────────────┘
```

## 🎨 Frontend Authentication (Next.js)

### NextAuth.js Configuration
```typescript
// auth.config.ts (shared between portals)
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authConfig = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        userType: { label: "User Type", type: "text" } // "student" or "instructor"
      },
      async authorize(credentials) {
        const endpoint = credentials.userType === "instructor" 
          ? "/seller/auth/login" 
          : "/store/auth/login"
          
        const res = await fetch(`${process.env.MEDUSA_BACKEND_URL}${endpoint}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        })

        if (res.ok) {
          const user = await res.json()
          return {
            id: user.id,
            email: user.email,
            name: `${user.first_name} ${user.last_name}`,
            userType: credentials.userType,
            token: user.token
          }
        }
        return null
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userType = user.userType
        token.accessToken = user.token
      }
      return token
    },
    async session({ session, token }) {
      session.user.userType = token.userType
      session.accessToken = token.accessToken
      return session
    }
  }
}
```

### Buyer Portal Authentication
```typescript
// buyer-portal/app/login/page.tsx
import { signIn, getSession } from "next-auth/react"

export default function LoginPage() {
  const handleLogin = async (email: string, password: string) => {
    const result = await signIn("credentials", {
      email,
      password,
      userType: "student",
      redirect: false,
    })

    if (result?.ok) {
      router.push("/dashboard")
    } else {
      setError("Invalid credentials")
    }
  }

  return (
    <form onSubmit={handleLogin}>
      {/* Login form */}
    </form>
  )
}
```

### Seller Portal Authentication
```typescript
// seller-portal/app/login/page.tsx
import { signIn } from "next-auth/react"

export default function SellerLoginPage() {
  const handleLogin = async (email: string, password: string) => {
    const result = await signIn("credentials", {
      email,
      password,
      userType: "instructor",
      redirect: false,
    })

    if (result?.ok) {
      router.push("/dashboard")
    }
  }

  return (
    <form onSubmit={handleLogin}>
      {/* Seller login form */}
    </form>
  )
}
```

## 🛡️ Protected Routes

### Buyer Portal Middleware
```typescript
// buyer-portal/middleware.ts
import { withAuth } from "next-auth/middleware"

export default withAuth(
  function middleware(req) {
    // Additional checks for buyer routes
    if (req.nextauth.token?.userType !== "student") {
      return new Response("Unauthorized", { status: 401 })
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token && token.userType === "student"
    },
  }
)

export const config = {
  matcher: ["/dashboard/:path*", "/my-courses/:path*", "/profile/:path*"]
}
```

### Seller Portal Middleware
```typescript
// seller-portal/middleware.ts
import { withAuth } from "next-auth/middleware"

export default withAuth(
  function middleware(req) {
    if (req.nextauth.token?.userType !== "instructor") {
      return new Response("Unauthorized", { status: 401 })
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token && token.userType === "instructor"
    },
  }
)

export const config = {
  matcher: ["/dashboard/:path*", "/courses/:path*", "/analytics/:path*"]
}
```

## 🔐 API Request Authentication

### Buyer Portal API Calls
```typescript
// buyer-portal/lib/api.ts
import { getSession } from "next-auth/react"

export async function apiCall(endpoint: string, options = {}) {
  const session = await getSession()
  
  const headers = {
    "Content-Type": "application/json",
    "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY,
    ...(session?.accessToken && {
      "Authorization": `Bearer ${session.accessToken}`
    }),
    ...options.headers,
  }

  return fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}${endpoint}`, {
    ...options,
    headers,
  })
}

// Usage
const enrollments = await apiCall("/store/me/enrollments")
```

### Seller Portal API Calls
```typescript
// seller-portal/lib/api.ts
export async function sellerApiCall(endpoint: string, options = {}) {
  const session = await getSession()
  
  const headers = {
    "Content-Type": "application/json",
    ...(session?.accessToken && {
      "Authorization": `Bearer ${session.accessToken}`
    }),
    ...options.headers,
  }

  return fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}${endpoint}`, {
    ...options,
    headers,
  })
}

// Usage
const courses = await sellerApiCall("/seller/courses")
```

## 📱 Registration Flows

### Student Registration
```typescript
// buyer-portal/app/register/page.tsx
const handleRegister = async (formData) => {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: formData.email,
      password: formData.password,
      first_name: formData.firstName,
      last_name: formData.lastName,
      userType: "student"
    })
  })

  if (response.ok) {
    // Auto login after registration
    await signIn("credentials", {
      email: formData.email,
      password: formData.password,
      userType: "student"
    })
  }
}
```

### Instructor Registration
```typescript
// seller-portal/app/register/page.tsx
const handleInstructorRegister = async (formData) => {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: formData.email,
      password: formData.password,
      first_name: formData.firstName,
      last_name: formData.lastName,
      bio: formData.bio,
      userType: "instructor"
    })
  })

  if (response.ok) {
    // Auto-approved, redirect to login or dashboard
    router.push("/login?message=registration-success")
  }
}
```

## 🔄 Session Management

### Automatic Token Refresh
```typescript
// shared/lib/auth-refresh.ts
export async function refreshToken(token: JWT): Promise<JWT> {
  try {
    const response = await fetch(`${process.env.MEDUSA_BACKEND_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token.accessToken}`
      },
    })

    if (response.ok) {
      const newToken = await response.json()
      return {
        ...token,
        accessToken: newToken.accessToken,
        refreshToken: newToken.refreshToken,
      }
    }
  } catch (error) {
    console.error("Token refresh failed:", error)
  }

  return token
}
```

## 🚦 Implementation Priority

### Phase 1: Basic Authentication
1. ✅ Set up NextAuth.js in both portals
2. ✅ Implement login/logout functionality
3. ✅ Add protected route middleware
4. ✅ Basic registration forms

### Phase 2: Enhanced Security
1. 🔄 JWT token refresh mechanism
2. 🔄 Password reset functionality
3. 🔄 Email verification
4. 🔄 Rate limiting for auth endpoints

### Phase 3: Advanced Features
1. ⏳ Social login (Google, GitHub)
2. ⏳ Two-factor authentication
3. ⏳ Session management dashboard
4. ⏳ Audit logs for security

## 🔧 Environment Variables

```bash
# Backend (.env)
JWT_SECRET=your-super-secret-jwt-key
DATABASE_URL=postgres://postgres:postgres@localhost:5432/medusa
COOKIE_SECRET=your-cookie-secret

# Frontend (.env.local)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_your_publishable_key
```

This authentication system provides secure, role-based access for both buyers and sellers while maintaining the separation between the two portals.
