import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CourseCreationForm } from '../components/course/CourseCreationForm'
import { ArrowLeft, BookOpen } from 'lucide-react'
import { Button } from '../components/ui/Button'

const CreateCoursePage: React.FC = () => {
    const navigate = useNavigate()

    const handleSuccess = (courseId: string) => {
        // Navigate to the course editing page or courses list
        navigate('/courses', {
            state: {
                message: 'Course created successfully! You can now add lessons and content.',
                courseId
            }
        })
    }

    const handleCancel = () => {
        navigate('/courses')
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <div className="bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                onClick={() => navigate('/courses')}
                                className="flex items-center gap-2"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back to Courses
                            </Button>
                            <div className="h-6 w-px bg-gray-300 dark:bg-gray-700" />
                            <div className="flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-primary-600" />
                                <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                    Create New Course
                                </h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="py-8">
                <CourseCreationForm
                    onSuccess={handleSuccess}
                    onCancel={handleCancel}
                />
            </div>
        </div>
    )
}

export default CreateCoursePage
