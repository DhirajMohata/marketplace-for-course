const axios = require('axios')

const BASE_URL = 'http://localhost:9000'
const API_KEY = 'pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a'

// Mock instructor credentials - you'll need to register this instructor first
const INSTRUCTOR = {
    email: 'instructor@example.com',
    password: 'password123',
    first_name: 'John',
    last_name: 'Doe',
    user_type: 'instructor'
}

const EXAMPLE_COURSES = [
    {
        title: 'Complete JavaScript Mastery',
        subtitle: 'From Beginner to Advanced - Master JavaScript and Build Real Projects',
        description: 'Master JavaScript from the ground up. This comprehensive course covers everything from basic syntax to advanced concepts like closures, promises, async/await, and modern ES6+ features. Build real-world projects and become a confident JavaScript developer.',
        category: 'Development',
        level: 'All Levels',
        language: 'English',
        price: 79.99,
        status: 'published',
        thumbnail_url: '/uploads/js-course-thumb.jpg',
        sections: [
            {
                title: 'JavaScript Fundamentals',
                order_index: 0,
                lessons: [
                    { title: 'Introduction to JavaScript', type: 'video', is_previewable: true, duration_minutes: 15, order_index: 0 },
                    { title: 'Variables and Data Types', type: 'video', is_previewable: false, duration_minutes: 20, order_index: 1 },
                    { title: 'Functions and Scope', type: 'video', is_previewable: false, duration_minutes: 25, order_index: 2 }
                ]
            },
            {
                title: 'Advanced JavaScript Concepts',
                order_index: 1,
                lessons: [
                    { title: 'Closures and Higher Order Functions', type: 'video', is_previewable: false, duration_minutes: 30, order_index: 0 },
                    { title: 'Promises and Async/Await', type: 'video', is_previewable: false, duration_minutes: 35, order_index: 1 },
                    { title: 'ES6+ Features', type: 'video', is_previewable: false, duration_minutes: 28, order_index: 2 }
                ]
            }
        ]
    },
    {
        title: 'React Development Bootcamp',
        subtitle: 'Build Modern Web Applications with React, Redux, and TypeScript',
        description: 'Learn React from scratch and build production-ready applications. This course covers React fundamentals, hooks, context API, Redux for state management, and TypeScript integration. Perfect for developers looking to master modern frontend development.',
        category: 'Development',
        level: 'Intermediate',
        language: 'English',
        price: 99.99,
        status: 'published',
        thumbnail_url: '/uploads/react-course-thumb.jpg',
        sections: [
            {
                title: 'React Fundamentals',
                order_index: 0,
                lessons: [
                    { title: 'What is React?', type: 'video', is_previewable: true, duration_minutes: 12, order_index: 0 },
                    { title: 'Components and JSX', type: 'video', is_previewable: false, duration_minutes: 18, order_index: 1 },
                    { title: 'Props and State', type: 'video', is_previewable: false, duration_minutes: 22, order_index: 2 }
                ]
            },
            {
                title: 'Advanced React Patterns',
                order_index: 1,
                lessons: [
                    { title: 'React Hooks Deep Dive', type: 'video', is_previewable: false, duration_minutes: 32, order_index: 0 },
                    { title: 'Context API and State Management', type: 'video', is_previewable: false, duration_minutes: 28, order_index: 1 },
                    { title: 'Redux and Redux Toolkit', type: 'video', is_previewable: false, duration_minutes: 40, order_index: 2 }
                ]
            }
        ]
    },
    {
        title: 'Node.js Backend Development',
        subtitle: 'Build Scalable APIs and Microservices with Node.js and Express',
        description: 'Master backend development with Node.js. Learn to build RESTful APIs, work with databases, implement authentication, handle file uploads, and deploy to production. Includes MongoDB, Express.js, and modern development practices.',
        category: 'Development',
        level: 'Intermediate',
        language: 'English',
        price: 89.99,
        status: 'published',
        thumbnail_url: '/uploads/nodejs-course-thumb.jpg',
        sections: [
            {
                title: 'Node.js Basics',
                order_index: 0,
                lessons: [
                    { title: 'Introduction to Node.js', type: 'video', is_previewable: true, duration_minutes: 14, order_index: 0 },
                    { title: 'NPM and Package Management', type: 'video', is_previewable: false, duration_minutes: 16, order_index: 1 },
                    { title: 'Express.js Fundamentals', type: 'video', is_previewable: false, duration_minutes: 24, order_index: 2 }
                ]
            }
        ]
    },
    {
        title: 'Digital Marketing Mastery',
        subtitle: 'Complete Guide to SEO, Social Media, and Online Advertising',
        description: 'Learn digital marketing from industry experts. This comprehensive course covers SEO, Google Ads, Facebook Advertising, content marketing, email marketing, and analytics. Perfect for entrepreneurs and marketing professionals.',
        category: 'Marketing',
        level: 'Beginner',
        language: 'English',
        price: 69.99,
        status: 'published',
        thumbnail_url: '/uploads/marketing-course-thumb.jpg',
        sections: [
            {
                title: 'Marketing Fundamentals',
                order_index: 0,
                lessons: [
                    { title: 'Digital Marketing Overview', type: 'video', is_previewable: true, duration_minutes: 18, order_index: 0 },
                    { title: 'Understanding Your Audience', type: 'video', is_previewable: false, duration_minutes: 22, order_index: 1 }
                ]
            }
        ]
    },
    {
        title: 'UI/UX Design Principles',
        subtitle: 'Create Beautiful and User-Friendly Digital Experiences',
        description: 'Learn the fundamentals of UI/UX design. This course covers design thinking, user research, wireframing, prototyping, and design tools like Figma. Build a portfolio of stunning designs and learn industry best practices.',
        category: 'Design',
        level: 'Beginner',
        language: 'English',
        price: 74.99,
        status: 'draft',
        thumbnail_url: '/uploads/design-course-thumb.jpg',
        sections: [
            {
                title: 'Design Fundamentals',
                order_index: 0,
                lessons: [
                    { title: 'Introduction to UI/UX Design', type: 'video', is_previewable: true, duration_minutes: 20, order_index: 0 },
                    { title: 'Design Thinking Process', type: 'video', is_previewable: false, duration_minutes: 25, order_index: 1 }
                ]
            }
        ]
    }
]

async function makeRequest(method, endpoint, data = null, token = null) {
    const headers = {
        'Content-Type': 'application/json',
        'x-publishable-api-key': API_KEY,
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`
    }

    try {
        const response = await axios({
            method,
            url: `${BASE_URL}${endpoint}`,
            data,
            headers
        })
        return { success: true, data: response.data }
    } catch (error) {
        console.error(`Error ${method} ${endpoint}:`, error.response?.data || error.message)
        return { success: false, error: error.response?.data || error.message }
    }
}

async function registerInstructor() {
    console.log('Registering instructor...')
    const result = await makeRequest('POST', '/seller/auth/register', INSTRUCTOR)

    if (result.success) {
        console.log('✅ Instructor registered successfully')
        return result.data.token
    } else {
        // Try to login if already exists
        console.log('Instructor might already exist, trying to login...')
        const loginResult = await makeRequest('POST', '/seller/auth/login', {
            email: INSTRUCTOR.email,
            password: INSTRUCTOR.password
        })

        if (loginResult.success) {
            console.log('✅ Instructor logged in successfully')
            return loginResult.data.token
        } else {
            console.error('❌ Failed to register/login instructor')
            return null
        }
    }
}

async function createCourse(courseData, token) {
    console.log(`Creating course: ${courseData.title}`)

    // Create the basic course
    const coursePayload = {
        title: courseData.title,
        subtitle: courseData.subtitle,
        description: courseData.description,
        slug: courseData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        category: courseData.category,
        level: courseData.level,
        language: courseData.language,
        price: courseData.price,
        status: courseData.status,
        thumbnail_url: courseData.thumbnail_url
    }

    const courseResult = await makeRequest('POST', '/seller/courses', coursePayload, token)

    if (!courseResult.success) {
        console.error(`❌ Failed to create course: ${courseData.title}`)
        return null
    }

    const courseId = courseResult.data.course.id
    console.log(`✅ Course created: ${courseData.title} (ID: ${courseId})`)

    // Create sections and lessons
    for (const sectionData of courseData.sections) {
        console.log(`  Creating section: ${sectionData.title}`)

        const sectionResult = await makeRequest('POST', '/seller/sections', {
            course_id: courseId,
            title: sectionData.title,
            order_index: sectionData.order_index
        }, token)

        if (sectionResult.success) {
            const sectionId = sectionResult.data.section.id
            console.log(`  ✅ Section created: ${sectionData.title}`)

            // Create lessons for this section
            for (const lessonData of sectionData.lessons) {
                console.log(`    Creating lesson: ${lessonData.title}`)

                const lessonResult = await makeRequest('POST', '/seller/lessons', {
                    section_id: sectionId,
                    title: lessonData.title,
                    type: lessonData.type,
                    is_previewable: lessonData.is_previewable,
                    duration_minutes: lessonData.duration_minutes,
                    order_index: lessonData.order_index
                }, token)

                if (lessonResult.success) {
                    console.log(`    ✅ Lesson created: ${lessonData.title}`)
                } else {
                    console.error(`    ❌ Failed to create lesson: ${lessonData.title}`)
                }
            }
        } else {
            console.error(`  ❌ Failed to create section: ${sectionData.title}`)
        }
    }

    return courseId
}

async function main() {
    console.log('🚀 Creating example courses...\n')

    // Register/login instructor
    const token = await registerInstructor()
    if (!token) {
        console.error('Failed to get instructor token. Exiting.')
        return
    }

    console.log('\n📚 Creating courses...\n')

    // Create all example courses
    for (const courseData of EXAMPLE_COURSES) {
        await createCourse(courseData, token)
        console.log('') // Empty line for readability
    }

    console.log('🎉 All example courses created successfully!')
    console.log('\nYou can now:')
    console.log('1. Login to the seller portal with: instructor@example.com / password123')
    console.log('2. View the created courses in the seller dashboard')
    console.log('3. Browse the published courses in the buyer portal')
}

// Run the script
main().catch(console.error)
