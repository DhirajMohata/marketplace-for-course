import { MedusaService } from "@medusajs/framework/utils"
import Course from "./models/course"
import CourseSection from "./models/course-section"
import CourseLesson from "./models/course-lesson"
import Enrollment from "./models/enrollment"

class CoursesModuleService extends MedusaService({
    Course,
    CourseSection,
    CourseLesson,
    Enrollment,
}) {
    async getCoursesByInstructor(where: any = {}) {
        try {
            // Use the generated listCourses method from Service Factory
            const courses = await this.listCourses({
                ...where,
                take: null // get all results
            })

            // Ensure we return an array
            const coursesArray = Array.isArray(courses) ? courses : [courses].filter(Boolean)
            return [coursesArray, coursesArray.length]
        } catch (error) {
            console.error("Error listing courses:", error)
            // Return empty list as fallback
            return [[], 0]
        }
    }

    async getAllCourses(where: any = {}) {
        try {
            // Use the generated listCourses method from Service Factory
            const courses = await this.listCourses(where)

            // Ensure we return an array
            const coursesArray = Array.isArray(courses) ? courses : [courses].filter(Boolean)
            return coursesArray
        } catch (error) {
            console.error("Error fetching all courses:", error)
            throw new Error(`Failed to fetch courses: ${error.message}`)
        }
    }

    async getCourseById(id: string) {
        try {
            // Use the Service Factory generated method - should be retrieveCourse
            return await this.retrieveCourse(id)
        } catch (error) {
            console.error("Error retrieving course:", error)
            return null
        }
    }

    async createCourse(input: any) {
        try {
            // Generate a unique ID 
            const courseId = `course_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

            // Prepare course data with all fields
            const courseData = {
                id: courseId,
                title: input.title,
                subtitle: input.subtitle || null,
                slug: input.slug,
                description: input.description || null,
                language: input.language || null,
                level: input.level || null,
                category: input.category || null,
                thumbnail_url: input.thumbnail_url || null,
                promo_video_url: input.promo_video_url || null,
                status: input.status || 'draft',
                price: input.price || 0,
                duration_minutes: input.duration_minutes || null,
                total_students: 0,
                total_revenue: 0,
                rating: null,
                total_ratings: 0,
                product_id: input.product_id || null,
                instructor_id: input.instructor_id
            }

            // Use the Service Factory generated method
            const courseCreated = await this.createCourses([courseData])
            console.log("Course saved to database:", courseCreated[0]?.id)
            return courseCreated[0]

        } catch (error) {
            console.error("Error creating course:", error.message)
            throw new Error(`Failed to create course: ${error.message}`)
        }
    }

    async updateCourse(id: string, input: any) {
        try {
            const course = await this.updateCourses([{ id, ...input }])
            return course[0]
        } catch (error) {
            console.error("Error updating course:", error.message)
            throw new Error(`Failed to update course: ${error.message}`)
        }
    }

    async deleteCourse(id: string) {
        try {
            await this.deleteCourses([id])
            return { success: true }
        } catch (error) {
            console.error("Error deleting course:", error.message)
            throw new Error(`Failed to delete course: ${error.message}`)
        }
    }

    async getEnrollments(where: any = {}) {
        try {
            // Use Service Factory generated method
            return await this.listEnrollments(where || {})
        } catch (error) {
            console.error("Error listing enrollments:", error)
            return []
        }
    }

    async listEnrollmentsByCustomer(customerId: string) {
        try {
            const where = customerId ? { customer_id: customerId } : {}
            return await this.getEnrollments(where)
        } catch (error) {
            console.error("Error listing enrollments:", error)
            return []
        }
    }

    async createEnrollment(input: any) {
        try {
            // Generate a unique ID 
            const enrollmentId = `enrollment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

            const enrollmentData = {
                id: enrollmentId,
                customer_id: input.customer_id,
                course_id: input.course_id,
                status: input.status || 'active',
                enrolled_at: new Date(),
                progress: input.progress || 0
            }

            // Use the Service Factory generated method
            const enrollmentCreated = await this.createEnrollments([enrollmentData])
            console.log("Enrollment saved to database:", enrollmentCreated[0]?.id)
            return enrollmentCreated[0]

        } catch (error) {
            console.error("Error creating enrollment:", error.message)
            throw new Error(`Failed to create enrollment: ${error.message}`)
        }
    }

    // Course Section Methods
    async createSection(input: any) {
        try {
            // Generate a unique ID 
            const sectionId = `section_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

            const sectionData = {
                id: sectionId,
                course_id: input.course_id,
                title: input.title,
                description: input.description || null,
                order_index: input.order_index || 0
            }

            // Use the Service Factory generated method
            const sectionCreated = await this.createCourseSections([sectionData])
            console.log("Section saved to database:", sectionCreated[0]?.id)
            return sectionCreated[0]

        } catch (error) {
            console.error("Error creating section:", error.message)
            throw new Error(`Failed to create section: ${error.message}`)
        }
    }

    async getSectionsByCourse(courseId: string) {
        try {
            // Use Service Factory generated method
            const sections = await this.listCourseSections({ course_id: courseId })
            // Sort by order_index
            return sections.sort((a: any, b: any) => (a.order_index || 0) - (b.order_index || 0))
        } catch (error) {
            console.error("Error getting sections:", error)
            return []
        }
    }

    async updateSection(id: string, input: any) {
        try {
            const section = await this.updateCourseSections([{ id, ...input }])
            return section[0]
        } catch (error) {
            console.error("Error updating section:", error.message)
            throw new Error(`Failed to update section: ${error.message}`)
        }
    }

    async deleteSection(id: string) {
        try {
            await this.deleteCourseSections([id])
            return { success: true }
        } catch (error) {
            console.error("Error deleting section:", error.message)
            throw new Error(`Failed to delete section: ${error.message}`)
        }
    }

    async retrieveSection(id: string) {
        try {
            return await this.retrieveCourseSection(id)
        } catch (error) {
            console.error("Error retrieving section:", error)
            return null
        }
    }

    // Course Lesson Methods
    async createLesson(input: any) {
        try {
            // Generate a unique ID 
            const lessonId = `lesson_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

            const lessonData = {
                id: lessonId,
                section_id: input.section_id,
                title: input.title,
                type: input.type || 'video',
                description: input.description || null,
                video_url: input.video_url || null,
                content_url: input.content_url || null,
                is_previewable: input.is_previewable || false,
                duration_minutes: input.duration_minutes || null,
                order_index: input.order_index || 0
            }

            // Use the Service Factory generated method
            const lessonCreated = await this.createCourseLessons([lessonData])
            console.log("Lesson saved to database:", lessonCreated[0]?.id)
            return lessonCreated[0]

        } catch (error) {
            console.error("Error creating lesson:", error.message)
            throw new Error(`Failed to create lesson: ${error.message}`)
        }
    }

    async getLessonsBySection(sectionId: string) {
        try {
            // Use Service Factory generated method
            const lessons = await this.listCourseLessons({ section_id: sectionId })
            // Sort by order_index
            return lessons.sort((a: any, b: any) => (a.order_index || 0) - (b.order_index || 0))
        } catch (error) {
            console.error("Error getting lessons:", error)
            return []
        }
    }

    async updateLesson(id: string, input: any) {
        try {
            const lesson = await this.updateCourseLessons([{ id, ...input }])
            return lesson[0]
        } catch (error) {
            console.error("Error updating lesson:", error.message)
            throw new Error(`Failed to update lesson: ${error.message}`)
        }
    }

    async deleteLesson(id: string) {
        try {
            await this.deleteCourseLessons([id])
            return { success: true }
        } catch (error) {
            console.error("Error deleting lesson:", error.message)
            throw new Error(`Failed to delete lesson: ${error.message}`)
        }
    }

    // Get full course with sections and lessons
    async getCourseWithContent(courseId: string) {
        try {
            const course = await this.getCourseById(courseId)
            const sections = await this.getSectionsByCourse(courseId)

            // Get lessons for each section
            const sectionsWithLessons = await Promise.all(
                sections.map(async (section: any) => {
                    const lessons = await this.getLessonsBySection(section.id)
                    return { ...section, lessons }
                })
            )

            return { ...course, sections: sectionsWithLessons }
        } catch (error) {
            console.error("Error getting course with content:", error)
            throw error
        }
    }
}

export default CoursesModuleService
