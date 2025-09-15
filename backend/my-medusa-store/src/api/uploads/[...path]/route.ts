import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { existsSync } from "fs"
import { join } from "path"
import { createReadStream } from "fs"
import mime from "mime-types"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
    try {
        // Get the file path from the dynamic route
        const { path } = req.params as { path: string[] }
        const filename = Array.isArray(path) ? path.join('/') : path

        // Construct the full path to the file
        const filePath = join(process.cwd(), 'uploads', filename)

        // Check if file exists
        if (!existsSync(filePath)) {
            return res.status(404).json({ error: 'File not found' })
        }

        // Get the MIME type
        const mimeType = mime.lookup(filePath) || 'application/octet-stream'

        // Set headers
        res.setHeader('Content-Type', mimeType)
        res.setHeader('Access-Control-Allow-Origin', '*')
        res.setHeader('Cache-Control', 'public, max-age=3600') // Cache for 1 hour

        // Stream the file
        const stream = createReadStream(filePath)
        stream.pipe(res)

    } catch (error) {
        console.error('Error serving file:', error)
        res.status(500).json({ error: 'Internal server error' })
    }
}

export async function OPTIONS(req: MedusaRequest, res: MedusaResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.status(200).end()
}