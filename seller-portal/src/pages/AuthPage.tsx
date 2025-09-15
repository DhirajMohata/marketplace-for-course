import React, { useState } from 'react'
import { LoginForm } from '../components/auth/LoginForm'
import { RegisterForm } from '../components/auth/RegisterForm'
import { useNavigate } from 'react-router-dom'
import { Briefcase, ArrowLeft, BookOpen } from 'lucide-react'
import { Button } from '../components/ui/Button'

export const AuthPage: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true)
    const navigate = useNavigate()

    const handleAuthSuccess = () => {
        // Redirect to dashboard after successful login/register
        navigate('/dashboard')
    }

    const handleBackToHome = () => {
        navigate('/')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 p-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto">
                    <div className="flex items-center gap-2">
                        <Briefcase className="h-8 w-8 text-primary-600" />
                        <span className="font-bold text-xl text-gray-900 dark:text-gray-100">
                            EduMarket Instructor
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" onClick={handleBackToHome} className="flex items-center gap-2">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Button>
                        <a href="http://localhost:3000" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            Student Portal
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-md">
                    {isLogin ? (
                        <LoginForm
                            onSwitchToRegister={() => setIsLogin(false)}
                            onSuccess={handleAuthSuccess}
                        />
                    ) : (
                        <RegisterForm
                            onSwitchToLogin={() => setIsLogin(true)}
                            onSuccess={handleAuthSuccess}
                        />
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="text-center py-6">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    © 2024 EduMarket Instructor Portal. All rights reserved.
                </p>
            </div>
        </div>
    )
}
