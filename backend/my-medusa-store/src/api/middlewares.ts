import { defineMiddlewares } from "@medusajs/framework/http"
import type { MedusaRequest, MedusaResponse, MedusaNextFunction } from "@medusajs/framework/http"

function allowCors(
    req: MedusaRequest,
    res: MedusaResponse,
    next: MedusaNextFunction
) {
    const requestOrigin = (req.headers.origin as string) || ""
    const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:3000,http://localhost:3001")
        .split(",")
        .map((o) => o.trim())
        .filter(Boolean)

    const isAllowed = requestOrigin && allowedOrigins.includes(requestOrigin)
    const originToSet = isAllowed ? requestOrigin : "null"

    res.setHeader("Access-Control-Allow-Origin", originToSet)
    res.setHeader("Vary", "Origin")
    res.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, OPTIONS, PATCH"
    )
    res.setHeader(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization, Cache-Control, Pragma, X-Publishable-Api-Key, x-publishable-api-key"
    )
    res.setHeader("Access-Control-Allow-Credentials", "true")
    res.setHeader("Access-Control-Max-Age", "86400")

    if (req.method === "OPTIONS") {
        res.status(200).end()
        return
    }

    next()
}

export default defineMiddlewares({
    routes: [
        {
            matcher: /.*/,
            middlewares: [allowCors],
        },
    ],
})


