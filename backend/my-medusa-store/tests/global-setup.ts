import { config } from "dotenv"
import path from "path"

export default async function globalSetup() {
    console.log("🧪 Setting up global test environment...")

    // Load test environment variables
    config({ path: path.join(__dirname, "..", ".env.test") })

    // Set test database URL if not already set
    if (!process.env.DATABASE_URL) {
        process.env.DATABASE_URL = "postgres://postgres:postgres@localhost:5432/medusa_test"
    }

    // Ensure we're in test mode
    process.env.NODE_ENV = "test"

    console.log("✅ Global test setup complete")
}
