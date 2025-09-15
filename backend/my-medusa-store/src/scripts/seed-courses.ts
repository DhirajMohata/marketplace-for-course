import { ExecArgs } from "@medusajs/framework/types"
import CoursesModuleService from "../modules/courses/service"
import { COURSES_MODULE } from "../modules/courses"

export default async function seedCourses({ container }: ExecArgs) {
    const service: CoursesModuleService = container.resolve(COURSES_MODULE)

    const courses = [
        {
            title: "Complete JavaScript Course",
            subtitle: "From Beginner to Advanced",
            slug: "complete-javascript-course",
            description: "Learn JavaScript from scratch with hands-on projects and real-world examples.",
            language: "English",
            level: "Beginner",
            thumbnail_url: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400",
            promo_video_url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
            status: "published",
            instructor_id: "instructor_1",
        },
        {
            title: "React.js Mastery",
            subtitle: "Build Modern Web Applications",
            slug: "reactjs-mastery",
            description: "Master React.js by building real projects. Covers hooks, context, and advanced patterns.",
            language: "English",
            level: "Intermediate",
            thumbnail_url: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
            promo_video_url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
            status: "published",
            instructor_id: "instructor_2",
        },
        {
            title: "Node.js Backend Development",
            subtitle: "API Development with Express & MongoDB",
            slug: "nodejs-backend-development",
            description: "Build scalable backend APIs with Node.js, Express, and MongoDB. Includes authentication and testing.",
            language: "English",
            level: "Advanced",
            thumbnail_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400",
            promo_video_url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4",
            status: "published",
            instructor_id: "instructor_3",
        },
    ]

    const createdCourses = []
    for (const courseData of courses) {
        try {
            const course = await service.createCourse(courseData)
            createdCourses.push(course)
            console.log(`Created course: ${course.title}`)
        } catch (error) {
            console.error(`Failed to create course ${courseData.title}:`, error)
        }
    }

    console.log(`Successfully seeded ${createdCourses.length} courses`)
    return createdCourses
}
