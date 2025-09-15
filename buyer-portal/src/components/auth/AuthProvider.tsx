import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import apiService from '../../services/api'

interface User {
    id: string
    email: string
    first_name: string
    last_name: string
}

interface AuthContextType {
    user: User | null
    isLoading: boolean
    isAuthenticated: boolean
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
    register: (userData: {
        email: string
        password: string
        first_name: string
        last_name: string
    }) => Promise<{ success: boolean; error?: string }>
    logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

interface AuthProviderProps {
    children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Check if user is already logged in
        const token = apiService.getAuthToken()
        const savedUser = localStorage.getItem('buyer_user')

        if (token && savedUser) {
            try {
                setUser(JSON.parse(savedUser))
                setIsLoading(false)
            } catch (error) {
                // Invalid saved user data, clear everything
                apiService.clearAuthToken()
                localStorage.removeItem('buyer_user')
                setIsLoading(false)
            }
        } else {
            setIsLoading(false)
        }
    }, [])

    const login = async (email: string, password: string) => {
        try {
            const response = await apiService.login({ email, password })

            if (response.data && (response.data as any).token) {
                apiService.setAuthToken((response.data as any).token)
                setUser((response.data as any).user)
                localStorage.setItem('buyer_user', JSON.stringify((response.data as any).user))
                return { success: true }
            } else {
                return { success: false, error: response.error || 'Login failed' }
            }
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Login failed'
            }
        }
    }

    const register = async (userData: {
        email: string
        password: string
        first_name: string
        last_name: string
    }) => {
        try {
            const response = await apiService.register(userData)

            if (response.data && (response.data as any).token) {
                apiService.setAuthToken((response.data as any).token)
                setUser((response.data as any).user)
                localStorage.setItem('buyer_user', JSON.stringify((response.data as any).user))
                return { success: true }
            } else {
                return { success: false, error: response.error || 'Registration failed' }
            }
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Registration failed'
            }
        }
    }

    const logout = () => {
        apiService.logout()
        localStorage.removeItem('buyer_user')
        setUser(null)
    }

    const value: AuthContextType = {
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthProvider as default, useAuth }
