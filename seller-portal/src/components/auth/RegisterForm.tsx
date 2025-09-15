import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { useAuth } from './AuthProvider'
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle, Briefcase, FileText } from 'lucide-react'

interface RegisterFormProps {
    onSwitchToLogin: () => void
    onSuccess?: () => void
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin, onSuccess }) => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        confirmPassword: '',
        bio: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [acceptTerms, setAcceptTerms] = useState(false)

    const { register } = useAuth()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match')
            setIsLoading(false)
            return
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long')
            setIsLoading(false)
            return
        }

        if (!acceptTerms) {
            setError('Please accept the instructor agreement')
            setIsLoading(false)
            return
        }

        const result = await register({
            first_name: formData.first_name,
            last_name: formData.last_name,
            email: formData.email,
            password: formData.password,
            bio: formData.bio
        })

        if (result.success) {
            onSuccess?.()
        } else {
            setError(result.error || 'Registration failed')
        }

        setIsLoading(false)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const getPasswordStrength = (password: string) => {
        if (password.length === 0) return { strength: 0, text: '' }
        if (password.length < 6) return { strength: 1, text: 'Weak', color: 'text-red-500' }
        if (password.length < 10) return { strength: 2, text: 'Medium', color: 'text-yellow-500' }
        return { strength: 3, text: 'Strong', color: 'text-green-500' }
    }

    const passwordStrength = getPasswordStrength(formData.password)

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                        <Briefcase className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                    </div>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Become an Instructor
                </CardTitle>
                <p className="text-gray-600 dark:text-gray-400">
                    Share your knowledge and earn by teaching students worldwide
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

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="first_name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                First Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <Input
                                    id="first_name"
                                    name="first_name"
                                    type="text"
                                    value={formData.first_name}
                                    onChange={handleChange}
                                    placeholder="First name"
                                    className="pl-10"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="last_name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Last Name
                            </label>
                            <Input
                                id="last_name"
                                name="last_name"
                                type="text"
                                value={formData.last_name}
                                onChange={handleChange}
                                placeholder="Last name"
                                required
                            />
                        </div>
                    </div>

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
                                placeholder="Enter your professional email"
                                className="pl-10"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="bio" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Brief Bio
                        </label>
                        <div className="relative">
                            <FileText className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                            <textarea
                                id="bio"
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder="Tell us about your expertise and teaching experience..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                                rows={3}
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
                                placeholder="Create a secure password"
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
                        {formData.password && (
                            <div className="flex items-center gap-2 text-xs">
                                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                                    <div
                                        className={`h-1 rounded-full transition-all duration-300 ${passwordStrength.strength === 1 ? 'bg-red-500 w-1/3' :
                                                passwordStrength.strength === 2 ? 'bg-yellow-500 w-2/3' :
                                                    passwordStrength.strength === 3 ? 'bg-green-500 w-full' : 'w-0'
                                            }`}
                                    />
                                </div>
                                <span className={passwordStrength.color}>{passwordStrength.text}</span>
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Confirm Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <Input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                className="pl-10 pr-10"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                            {formData.confirmPassword && formData.password && (
                                <div className="absolute -right-8 top-1/2 transform -translate-y-1/2">
                                    {formData.password === formData.confirmPassword ? (
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                    ) : (
                                        <AlertCircle className="w-4 h-4 text-red-500" />
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-start space-x-2">
                        <input
                            type="checkbox"
                            id="acceptTerms"
                            checked={acceptTerms}
                            onChange={(e) => setAcceptTerms(e.target.checked)}
                            className="mt-1 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <label htmlFor="acceptTerms" className="text-sm text-gray-600 dark:text-gray-400">
                            I agree to the{' '}
                            <a href="/instructor-terms" className="text-primary-600 hover:text-primary-700 dark:text-primary-400">
                                Instructor Agreement
                            </a>{' '}
                            and{' '}
                            <a href="/privacy" className="text-primary-600 hover:text-primary-700 dark:text-primary-400">
                                Privacy Policy
                            </a>
                        </label>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md p-3">
                        <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
                            🎉 Auto-Approval Process
                        </h4>
                        <p className="text-xs text-blue-700 dark:text-blue-300">
                            Great news! Your instructor account will be automatically approved. You can start creating and publishing courses immediately after registration.
                        </p>
                    </div>

                    <Button type="submit" className="w-full" isLoading={isLoading}>
                        Join as Instructor
                    </Button>

                    <div className="text-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            Already an instructor?{' '}
                            <button
                                type="button"
                                onClick={onSwitchToLogin}
                                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium"
                            >
                                Sign in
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
