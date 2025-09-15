import CoursesModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const COURSES_MODULE = "courses"

export default Module(COURSES_MODULE, {
    service: CoursesModuleService,
})


