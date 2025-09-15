import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import {
    Upload,
    Image as ImageIcon,
    Video,
    Plus,
    X,
    Play,
    FileText,
    AlertCircle,
    CheckCircle,
    Loader2
} from 'lucide-react'
import { sellerApiService } from '../../services/api'

interface CourseSection {
    id: string
    title: string
    lessons: CourseLesson[]
    order_index: number
}

interface CourseLesson {
    id: string
    title: string
    type: 'video' | 'article' | 'quiz'
    video_url?: string
    content_url?: string
    is_previewable: boolean
    duration_minutes?: number
    order_index: number
}

interface CourseCreationFormProps {
    onSuccess?: (courseId: string) => void
    onCancel?: () => void
}

export const CourseCreationForm: React.FC<CourseCreationFormProps> = ({ onSuccess, onCancel }) => {
    const [currentStep, setCurrentStep] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    // Course basic info
    const [courseData, setCourseData] = useState({
        title: '',
        subtitle: '',
        description: '',
        category: '',
        level: 'Beginner',
        language: 'English',
        price: '',
        thumbnail_url: '',
        promo_video_url: ''
    })

    // Course curriculum
    const [sections, setSections] = useState<CourseSection[]>([])

    // Upload states
    const [thumbnailUploading, setThumbnailUploading] = useState(false)
    const [promoVideoUploading, setPromoVideoUploading] = useState(false)

    const steps = [
        { number: 1, title: 'Basic Information', description: 'Course details and description' },
        { number: 2, title: 'Course Media', description: 'Thumbnail and promotional video' },
        { number: 3, title: 'Curriculum', description: 'Sections and lessons' },
        { number: 4, title: 'Pricing & Settings', description: 'Price and course settings' },
        { number: 5, title: 'Review & Publish', description: 'Final review and publish' }
    ]

    const categories = [
        'Development', 'Business', 'Design', 'Marketing', 'IT & Software',
        'Personal Development', 'Photography', 'Music', 'Health & Fitness',
        'Teaching & Academics', 'Language', 'Lifestyle'
    ]

    const levels = ['Beginner', 'Intermediate', 'Advanced', 'All Levels']
    const languages = ['English', 'Spanish', 'French', 'German', 'Portuguese', 'Chinese', 'Japanese']

    const handleInputChange = (field: string, value: string) => {
        setCourseData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleFileUpload = async (file: File, type: 'thumbnail' | 'video') => {
        try {
            // Check authentication first
            if (!sellerApiService.isAuthenticated()) {
                setError('Please log in to upload files')
                return
            }

            // Validate file size
            const maxSize = type === 'thumbnail' ? 10 * 1024 * 1024 : 100 * 1024 * 1024 // 10MB for images, 100MB for videos
            if (file.size > maxSize) {
                setError(`File too large. Max size is ${type === 'thumbnail' ? '10MB' : '100MB'}`)
                return
            }

            // Validate file type
            const allowedTypes = type === 'thumbnail'
                ? ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
                : ['video/mp4', 'video/webm', 'video/quicktime', 'video/avi', 'video/mov']

            if (!allowedTypes.includes(file.type)) {
                setError(`Invalid file type. Allowed types: ${allowedTypes.join(', ')}`)
                return
            }

            if (type === 'thumbnail') setThumbnailUploading(true)
            if (type === 'video') setPromoVideoUploading(true)

            setError('') // Clear any previous errors

            const result = await sellerApiService.uploadFile(file, (progress) => {
                console.log(`Upload progress: ${progress}%`)
            })

            if (result.data?.url) {
                if (type === 'thumbnail') {
                    setCourseData(prev => ({ ...prev, thumbnail_url: result.data!.url }))
                } else {
                    setCourseData(prev => ({ ...prev, promo_video_url: result.data!.url }))
                }
            } else {
                setError(result.error || 'Upload failed')
            }
        } catch (error) {
            console.error('Upload error:', error)
            setError('Upload failed. Please try again.')
        } finally {
            if (type === 'thumbnail') setThumbnailUploading(false)
            if (type === 'video') setPromoVideoUploading(false)
        }
    }

    const addSection = () => {
        const newSection: CourseSection = {
            id: `section_${Date.now()}`,
            title: '',
            lessons: [],
            order_index: sections.length
        }
        setSections(prev => [...prev, newSection])
    }

    const updateSection = (sectionId: string, title: string) => {
        setSections(prev => prev.map(section =>
            section.id === sectionId ? { ...section, title } : section
        ))
    }

    const deleteSection = (sectionId: string) => {
        setSections(prev => prev.filter(section => section.id !== sectionId))
    }

    const addLesson = (sectionId: string) => {
        const newLesson: CourseLesson = {
            id: `lesson_${Date.now()}`,
            title: '',
            type: 'video',
            is_previewable: false,
            order_index: 0
        }

        setSections(prev => prev.map(section =>
            section.id === sectionId
                ? { ...section, lessons: [...section.lessons, newLesson] }
                : section
        ))
    }

    const updateLesson = (sectionId: string, lessonId: string, updates: Partial<CourseLesson>) => {
        setSections(prev => prev.map(section =>
            section.id === sectionId
                ? {
                    ...section,
                    lessons: section.lessons.map(lesson =>
                        lesson.id === lessonId ? { ...lesson, ...updates } : lesson
                    )
                }
                : section
        ))
    }

    const deleteLesson = (sectionId: string, lessonId: string) => {
        setSections(prev => prev.map(section =>
            section.id === sectionId
                ? { ...section, lessons: section.lessons.filter(lesson => lesson.id !== lessonId) }
                : section
        ))
    }

    const handleSubmit = async () => {
        setIsLoading(true)
        setError('')

        try {
            // Create the course
            const coursePayload = {
                ...courseData,
                slug: courseData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
                price: parseFloat(courseData.price) || 0
            }

            console.log("Creating course with payload:", coursePayload)
            const result = await sellerApiService.createCourse(coursePayload)
            console.log("Course creation result:", result)

            if (result.data && (result.data as any).course) {
                const courseId = (result.data as any).course.id
                console.log("Course created with ID:", courseId)

                // Create sections and lessons
                try {
                    for (const section of sections) {
                        if (section.title.trim()) {
                            console.log("Creating section:", section.title)
                            const sectionResult = await sellerApiService.createSection({
                                course_id: courseId,
                                title: section.title.trim(),
                                order_index: section.order_index
                            })
                            console.log("Section creation result:", sectionResult)

                            if (sectionResult.data && (sectionResult.data as any).section) {
                                const sectionId = (sectionResult.data as any).section.id

                                // Create lessons for this section
                                for (const lesson of section.lessons) {
                                    if (lesson.title.trim()) {
                                        console.log("Creating lesson:", lesson.title)
                                        const lessonResult = await sellerApiService.createLesson({
                                            section_id: sectionId,
                                            title: lesson.title.trim(),
                                            type: lesson.type,
                                            video_url: lesson.video_url,
                                            content_url: lesson.content_url,
                                            is_previewable: lesson.is_previewable,
                                            order_index: lesson.order_index,
                                            duration_minutes: lesson.duration_minutes || 0
                                        })
                                        console.log("Lesson creation result:", lessonResult)
                                    }
                                }
                            } else {
                                console.error("Section creation failed:", sectionResult.error)
                            }
                        }
                    }
                } catch (sectionError) {
                    console.error("Error creating sections/lessons:", sectionError)
                }

                onSuccess?.(courseId)
            } else {
                console.error("Course creation failed:", result.error)
                setError(result.error || 'Failed to create course')
            }
        } catch (error) {
            console.error("Course creation error:", error)
            setError(`Failed to create course: ${error instanceof Error ? error.message : 'Unknown error'}`)
        } finally {
            setIsLoading(false)
        }
    }

    const nextStep = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1)
        }
    }

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1)
        }
    }

    const canProceed = () => {
        switch (currentStep) {
            case 1:
                return courseData.title && courseData.description && courseData.category
            case 2:
                return courseData.thumbnail_url
            case 3:
                return sections.length > 0 && sections.some(s => s.lessons.length > 0)
            case 4:
                return courseData.price
            default:
                return true
        }
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            {/* Progress Steps */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    {steps.map((step, index) => (
                        <div key={step.number} className="flex items-center">
                            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${currentStep >= step.number
                                ? 'bg-primary-600 border-primary-600 text-white'
                                : 'border-gray-300 text-gray-500'
                                }`}>
                                {currentStep > step.number ? (
                                    <CheckCircle className="w-6 h-6" />
                                ) : (
                                    <span className="text-sm font-medium">{step.number}</span>
                                )}
                            </div>
                            <div className="ml-3 hidden sm:block">
                                <p className={`text-sm font-medium ${currentStep >= step.number ? 'text-primary-600' : 'text-gray-500'
                                    }`}>
                                    {step.title}
                                </p>
                                <p className="text-xs text-gray-500">{step.description}</p>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`hidden sm:block w-16 h-0.5 mx-4 ${currentStep > step.number ? 'bg-primary-600' : 'bg-gray-300'
                                    }`} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {error && (
                <div className="mb-6 flex items-center gap-2 p-4 text-red-600 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Step Content */}
            <Card>
                <CardHeader>
                    <CardTitle>{steps[currentStep - 1].title}</CardTitle>
                </CardHeader>
                <CardContent>
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-2">Course Title *</label>
                                <Input
                                    value={courseData.title}
                                    onChange={(e) => handleInputChange('title', e.target.value)}
                                    placeholder="Enter an engaging course title"
                                    className="w-full"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Course Subtitle</label>
                                <Input
                                    value={courseData.subtitle}
                                    onChange={(e) => handleInputChange('subtitle', e.target.value)}
                                    placeholder="A brief subtitle that describes your course"
                                    className="w-full"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Course Description *</label>
                                <textarea
                                    value={courseData.description}
                                    onChange={(e) => handleInputChange('description', e.target.value)}
                                    placeholder="Describe what students will learn in your course..."
                                    className="w-full h-32 px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Category *</label>
                                    <select
                                        value={courseData.category}
                                        onChange={(e) => handleInputChange('category', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Level</label>
                                    <select
                                        value={courseData.level}
                                        onChange={(e) => handleInputChange('level', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    >
                                        {levels.map(level => (
                                            <option key={level} value={level}>{level}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Language</label>
                                    <select
                                        value={courseData.language}
                                        onChange={(e) => handleInputChange('language', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    >
                                        {languages.map(lang => (
                                            <option key={lang} value={lang}>{lang}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-2">Course Thumbnail *</label>
                                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6">
                                    {courseData.thumbnail_url ? (
                                        <div className="text-center">
                                            <img
                                                src={courseData.thumbnail_url}
                                                alt="Course thumbnail"
                                                className="max-w-xs mx-auto rounded-lg mb-4"
                                            />
                                            <Button
                                                variant="outline"
                                                onClick={() => setCourseData(prev => ({ ...prev, thumbnail_url: '' }))}
                                            >
                                                Change Thumbnail
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                                Upload a high-quality image (1280x720 recommended)
                                            </p>
                                            <input
                                                type="file"
                                                accept="image/jpeg,image/jpg,image/png,image/webp"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0]
                                                    if (file) handleFileUpload(file, 'thumbnail')
                                                }}
                                                className="hidden"
                                                ref={(input) => {
                                                    if (input) {
                                                        (window as any).thumbnailFileInput = input
                                                    }
                                                }}
                                                id="thumbnail-upload"
                                            />
                                            <Button
                                                variant="outline"
                                                disabled={thumbnailUploading}
                                                onClick={() => {
                                                    const input = document.getElementById('thumbnail-upload') as HTMLInputElement
                                                    if (input) input.click()
                                                }}
                                                type="button"
                                            >
                                                {thumbnailUploading ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                        Uploading...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Upload className="w-4 h-4 mr-2" />
                                                        Upload Thumbnail
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Promotional Video (Optional)</label>
                                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6">
                                    {courseData.promo_video_url ? (
                                        <div className="text-center">
                                            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-4">
                                                <Video className="w-12 h-12 text-primary-600 mx-auto mb-2" />
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Promotional video uploaded</p>
                                            </div>
                                            <Button
                                                variant="outline"
                                                onClick={() => setCourseData(prev => ({ ...prev, promo_video_url: '' }))}
                                            >
                                                Change Video
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                                Upload a promotional video to showcase your course (optional)
                                            </p>
                                            <input
                                                type="file"
                                                accept="video/mp4,video/webm,video/quicktime,video/avi,video/mov"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0]
                                                    if (file) handleFileUpload(file, 'video')
                                                }}
                                                className="hidden"
                                                id="promo-video-upload"
                                            />
                                            <Button
                                                variant="outline"
                                                disabled={promoVideoUploading}
                                                onClick={() => {
                                                    const input = document.getElementById('promo-video-upload') as HTMLInputElement
                                                    if (input) input.click()
                                                }}
                                                type="button"
                                            >
                                                {promoVideoUploading ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                        Uploading...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Upload className="w-4 h-4 mr-2" />
                                                        Upload Video
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-medium">Course Curriculum</h3>
                                <Button onClick={addSection}>
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Section
                                </Button>
                            </div>

                            {sections.map((section, sectionIndex) => (
                                <Card key={section.id} className="border-l-4 border-l-primary-500">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1">
                                                <Input
                                                    value={section.title}
                                                    onChange={(e) => updateSection(section.id, e.target.value)}
                                                    placeholder={`Section ${sectionIndex + 1}: Enter section title`}
                                                    className="font-medium"
                                                />
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => deleteSection(section.id)}
                                                className="text-red-600 hover:text-red-700"
                                            >
                                                <X className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            {section.lessons.map((lesson, lessonIndex) => (
                                                <div key={lesson.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                                    <div className="flex items-center gap-2">
                                                        {lesson.type === 'video' && <Play className="w-4 h-4 text-blue-600" />}
                                                        {lesson.type === 'article' && <FileText className="w-4 h-4 text-green-600" />}
                                                        <span className="text-sm text-gray-500">{lessonIndex + 1}</span>
                                                    </div>
                                                    <div className="flex-1">
                                                        <Input
                                                            value={lesson.title}
                                                            onChange={(e) => updateLesson(section.id, lesson.id, { title: e.target.value })}
                                                            placeholder="Enter lesson title"
                                                            className="bg-white dark:bg-gray-950"
                                                        />
                                                    </div>
                                                    <div className="flex flex-col gap-2">
                                                        <select
                                                            value={lesson.type}
                                                            onChange={(e) => updateLesson(section.id, lesson.id, { type: e.target.value as any })}
                                                            className="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded text-sm bg-white dark:bg-gray-950"
                                                        >
                                                            <option value="video">Video</option>
                                                            <option value="article">Article</option>
                                                            <option value="quiz">Quiz</option>
                                                        </select>
                                                        {lesson.type === 'video' && (
                                                            <div className="flex items-center gap-2">
                                                                <input
                                                                    type="file"
                                                                    accept="video/mp4,video/webm,video/quicktime,video/avi,video/mov"
                                                                    onChange={async (e) => {
                                                                        const file = e.target.files?.[0]
                                                                        if (file) {
                                                                            try {
                                                                                // Validate file size (100MB max)
                                                                                if (file.size > 100 * 1024 * 1024) {
                                                                                    setError('Video file too large. Max size is 100MB')
                                                                                    return
                                                                                }

                                                                                const result = await sellerApiService.uploadFile(file)
                                                                                if (result.data?.url) {
                                                                                    updateLesson(section.id, lesson.id, { video_url: result.data.url })
                                                                                } else {
                                                                                    setError(result.error || 'Video upload failed')
                                                                                }
                                                                            } catch (error) {
                                                                                console.error('Upload failed:', error)
                                                                                setError('Video upload failed. Please try again.')
                                                                            }
                                                                        }
                                                                    }}
                                                                    className="hidden"
                                                                    id={`video-upload-${lesson.id}`}
                                                                />
                                                                <Button
                                                                    variant="outline"
                                                                    size="sm"
                                                                    type="button"
                                                                    onClick={() => {
                                                                        const input = document.getElementById(`video-upload-${lesson.id}`) as HTMLInputElement
                                                                        if (input) input.click()
                                                                    }}
                                                                >
                                                                    <Video className="w-3 h-3 mr-1" />
                                                                    {lesson.video_url ? 'Change' : 'Upload'} Video
                                                                </Button>
                                                                {lesson.video_url && (
                                                                    <span className="text-xs text-green-600">✓ Uploaded</span>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <label className="flex items-center gap-2 text-sm">
                                                        <input
                                                            type="checkbox"
                                                            checked={lesson.is_previewable}
                                                            onChange={(e) => updateLesson(section.id, lesson.id, { is_previewable: e.target.checked })}
                                                            className="rounded"
                                                        />
                                                        Preview
                                                    </label>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => deleteLesson(section.id, lesson.id)}
                                                        className="text-red-600 hover:text-red-700"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            ))}
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => addLesson(section.id)}
                                                className="w-full"
                                            >
                                                <Plus className="w-4 h-4 mr-2" />
                                                Add Lesson
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}

                            {sections.length === 0 && (
                                <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                                        No sections added yet. Start building your course curriculum.
                                    </p>
                                    <Button onClick={addSection}>
                                        <Plus className="w-4 h-4 mr-2" />
                                        Add First Section
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}

                    {currentStep === 4 && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-2">Course Price (USD) *</label>
                                <Input
                                    type="number"
                                    value={courseData.price}
                                    onChange={(e) => handleInputChange('price', e.target.value)}
                                    placeholder="29.99"
                                    className="w-full"
                                    min="0"
                                    step="0.01"
                                />
                                <p className="text-sm text-gray-500 mt-1">
                                    Set your course price. You can change this later.
                                </p>
                            </div>

                            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                                <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Pricing Tips</h4>
                                <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                                    <li>• Research similar courses in your category</li>
                                    <li>• Consider your course length and depth</li>
                                    <li>• You can run promotions and discounts later</li>
                                    <li>• Free courses can help build your audience</li>
                                </ul>
                            </div>
                        </div>
                    )}

                    {currentStep === 5 && (
                        <div className="space-y-6">
                            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                                <h3 className="text-lg font-medium text-green-900 dark:text-green-100 mb-4">
                                    🎉 Ready to Publish!
                                </h3>
                                <div className="space-y-3 text-sm text-green-700 dark:text-green-300">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4" />
                                        <span>Course title: {courseData.title}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4" />
                                        <span>Category: {courseData.category}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4" />
                                        <span>Sections: {sections.length}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4" />
                                        <span>Lessons: {sections.reduce((total, section) => total + section.lessons.length, 0)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4" />
                                        <span>Price: ${courseData.price}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                                <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">Before Publishing</h4>
                                <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                                    <li>• Make sure all lesson content is uploaded</li>
                                    <li>• Review your course description and pricing</li>
                                    <li>• Test your promotional video</li>
                                    <li>• You can always edit your course after publishing</li>
                                </ul>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
                <div>
                    {currentStep > 1 && (
                        <Button variant="outline" onClick={prevStep}>
                            Previous
                        </Button>
                    )}
                </div>
                <div className="flex gap-4">
                    <Button variant="ghost" onClick={onCancel}>
                        Cancel
                    </Button>
                    {currentStep < steps.length ? (
                        <Button onClick={nextStep} disabled={!canProceed()}>
                            Next
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} disabled={isLoading || !canProceed()}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Creating Course...
                                </>
                            ) : (
                                'Publish Course'
                            )}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
}
