import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { authenticateInstructor, AuthenticatedRequest } from "../../../middleware/auth"
import multer from 'multer'
import path from 'path'
import fs from 'fs'

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(process.cwd(), 'uploads')
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true })
        }
        cb(null, uploadDir)
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        const ext = path.extname(file.originalname)
        cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`)
    }
})

const upload = multer({
    storage,
    limits: {
        fileSize: 100 * 1024 * 1024 // 100MB limit
    },
    fileFilter: (req, file, cb) => {
        // Allow videos, images, and documents
        const allowedMimes = [
            'video/mp4',
            'video/webm',
            'video/quicktime',
            'video/avi',
            'video/mov',
            'image/jpeg',
            'image/jpg',
            'image/png',
            'image/webp',
            'image/gif',
            'application/pdf',
            'text/plain'
        ]

        if (allowedMimes.includes(file.mimetype)) {
            cb(null, true)
        } else {
            cb(new Error(`File type ${file.mimetype} not allowed. Supported types: ${allowedMimes.join(', ')}`))
        }
    }
})

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Publishable-Api-Key, x-publishable-api-key')
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.status(200).end()
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Credentials', 'true')

    try {
        // Apply authentication middleware  
        await new Promise<void>((resolve, reject) => {
            authenticateInstructor(req as AuthenticatedRequest, res, (err?: any) => {
                if (err) {
                    const statusCode = err.statusCode || 401
                    res.status(statusCode).json({ error: err.message || "Authentication required" })
                    reject(err)
                } else {
                    resolve()
                }
            })
        })

        const authReq = req as AuthenticatedRequest

        // Handle file upload
        const uploadMiddleware = upload.single('file')

        await new Promise<void>((resolve, reject) => {
            uploadMiddleware(req as any, res as any, (err) => {
                if (err) {
                    reject(err)
                } else {
                    resolve()
                }
            })
        })

        const file = (req as any).file

        if (!file) {
            return res.status(400).json({
                error: "No file uploaded"
            })
        }

        // Return file URL that points to our file serving endpoint
        const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`

        console.log(`File uploaded successfully: ${file.filename} for instructor: ${authReq.user?.id}`)

        res.status(200).json({
            url: fileUrl,
            filename: file.filename,
            originalname: file.originalname,
            mimetype: file.mimetype,
            size: file.size
        })
    } catch (error) {
        console.error("Error uploading file:", error)
        // Don't send response if authentication already handled it
        if (!res.headersSent) {
            res.status(500).json({
                error: error instanceof Error ? error.message : "Failed to upload file"
            })
        }
    }
}