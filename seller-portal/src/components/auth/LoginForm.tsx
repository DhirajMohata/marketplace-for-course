import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { useAuth } from './AuthProvider'
import { Eye, EyeOff, Mail, Lock, AlertCircle, Briefcase } from 'lucide-react'

interface LoginFormProps {
    onSwitchToRegister: () => void
    onSuccess?: () => void
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister, onSuccess }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const { login } = useAuth()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        const result = await login(formData.email, formData.password)

        if (result.success) {
            onSuccess?.()
        } else {
            setError(result.error || 'Login failed')
        }

        setIsLoading(false)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                        <Briefcase className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                    </div>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Instructor Login
                </CardTitle>
                <p className="text-gray-600 dark:text-gray-400">
                    Sign in to manage your courses and students
                </p>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="flex items-center gap-2 p-3 text-red-600 bg-red-50 dark:bg-red-900/20 rounded-md">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            <span className="text-sm">{error}</span>
                        </div>
                    )}

                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your instructor email"
                                className="pl-10"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <Input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="pl-10 pr-10"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="flex items-center">
                            <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Remember me</span>
                        </label>
                        <button
                            type="button"
                            className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
                        >
                            Forgot password?
                        </button>
                    </div>

                    <Button type="submit" className="w-full" isLoading={isLoading}>
                        Sign In to Dashboard
                    </Button>

                    <div className="text-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            New instructor?{' '}
                            <button
                                type="button"
                                onClick={onSwitchToRegister}
                                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium"
                            >
                                Join as instructor
                            </button>
                        </span>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                            Looking to learn instead?{' '}
                            <a
                                href="http://localhost:3000"
                                className="text-primary-600 hover:text-primary-700 dark:text-primary-400"
                            >
                                Visit Student Portal
                            </a>
                        </p>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
