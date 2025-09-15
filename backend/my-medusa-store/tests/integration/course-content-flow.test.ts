import { medusaIntegrationTestRunner } from "@medusajs/test-utils"
import { TestSetup, makeAuthHeaders } from "../helpers/test-setup"
import { jest } from "@jest/globals"

jest.setTimeout(30000)

medusaIntegrationTestRunner({
    testSuite: ({ getContainer, api }) => {
        let testSetup: TestSetup

        beforeEach(() => {
            testSetup = new TestSetup(getContainer())
        })

        afterEach(async () => {
            await testSetup.cleanup()
        })

        describe("Course content creation flow", () => {
            test("register/login instructor → create course → add section → add lesson → fetch full content", async () => {
                // Register instructor via API
                const registerResponse = await api.post("/seller/auth/register", {
                    email: `instr-${Date.now()}@example.com`,
                    password: "password123",
                    first_name: "Alice",
                    last_name: "Teacher",
                    bio: "Teaches coding"
                })
                expect(registerResponse.status).toBe(201)

                // Login instructor
                const loginResponse = await api.post("/seller/auth/login", {
                    email: registerResponse.data.user.email,
                    password: "password123"
                })
                expect(loginResponse.status).toBe(200)
                const instructorToken = loginResponse.data.token
                const instructorId = loginResponse.data.user.id

                // Create course
                const courseResponse = await api.post(
                    "/seller/courses",
                    {
                        title: "Integration Testing 101",
                        subtitle: "Learn to test end-to-end",
                        slug: `integration-testing-101-${Date.now()}`,
                        description: "Covers setup and flows",
                        language: "English",
                        level: "Beginner",
                        status: "published"
                    },
                    { headers: makeAuthHeaders(instructorToken) }
                )
                expect(courseResponse.status).toBe(201)
                const courseId = courseResponse.data.course.id

                // Create section
                const sectionResponse = await api.post(
                    "/seller/sections",
                    {
                        course_id: courseId,
                        title: "Getting Started",
                        description: "Introduction to the course",
                        order_index: 1
                    },
                    { headers: makeAuthHeaders(instructorToken) }
                )
                expect(sectionResponse.status).toBe(201)
                const sectionId = sectionResponse.data.section.id

                // Create lesson
                const lessonResponse = await api.post(
                    "/seller/lessons",
                    {
                        section_id: sectionId,
                        title: "Welcome Video",
                        type: "video",
                        description: "Overview of the course",
                        video_url: "https://example.com/welcome.mp4",
                        is_previewable: true,
                        duration_minutes: 5,
                        order_index: 1
                    },
                    { headers: makeAuthHeaders(instructorToken) }
                )
                expect(lessonResponse.status).toBe(201)

                // Verify sections list
                const listSections = await api.get(
                    `/seller/sections?course_id=${courseId}`,
                    { headers: makeAuthHeaders(instructorToken) }
                )
                expect(listSections.status).toBe(200)
                expect(listSections.data.sections.length).toBe(1)
                expect(listSections.data.sections[0].id).toBe(sectionId)

                // Verify course details (store endpoint returns course only; service can fetch content)
                const service = getContainer().resolve("courses") as any
                const full = await service.getCourseWithContent(courseId)
                expect(full.id).toBe(courseId)
                expect(full.sections.length).toBe(1)
                expect(full.sections[0].lessons.length).toBe(1)
                expect(full.sections[0].lessons[0].title).toBe("Welcome Video")
            })
        })
    }
})


